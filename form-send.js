// Gedeelde verzending voor de aanvraagformulieren.
// Uitkomst: 'ok' (bevestigd), 'failed' (opnieuw proberen kan) of 'unknown' (mogelijk toch verzonden).
(() => {
  const FALLBACK = 'https://formsubmit.co/ajax/ata.marketing@hotmail.com'
  // FormSubmit doet er vaak 15 tot 30 seconden over; korter afbreken geeft valse foutmeldingen.
  const FALLBACK_TIMEOUT = 75000
  const ids = new WeakMap()

  async function post(url, form, headers, timeout) {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), timeout)
    try {
      const response = await fetch(url, { method: 'POST', headers, body: new FormData(form), signal: controller.signal })
      const result = await response.json().catch(() => null)
      return { response, result, ok: response.ok && String(result?.success) === 'true' }
    } finally {
      clearTimeout(timer)
    }
  }

  // Dezelfde inhoud houdt dezelfde sleutel, zodat opnieuw proberen geen tweede mail geeft.
  function id(form) {
    const content = JSON.stringify([...new FormData(form)])
    if (ids.get(form)?.content !== content) {
      ids.set(form, { content, key: Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 12) })
    }
    return ids.get(form).key
  }

  window.ataSend = async form => {
    try {
      const { response, result, ok } = await post('/api/aanvraag', form, { Accept: 'application/json', 'Idempotency-Key': id(form) }, 20000)
      if (ok) return 'ok'
      const unavailable = result?.code === 'not_configured' || response.status === 404 || response.status === 405
      if (!unavailable) return 'failed'
    } catch {
      return 'failed'
    }
    try {
      const { result, ok } = await post(FALLBACK, form, { Accept: 'application/json' }, FALLBACK_TIMEOUT)
      if (ok) return 'ok'
      return result ? 'failed' : 'unknown'
    } catch {
      return navigator.onLine ? 'unknown' : 'failed'
    }
  }

  // Laadstatus op de verzendknop; altijd uitzetten voor er een melding verschijnt.
  window.ataBusy = (button, busy) => {
    button.classList.toggle('sending', busy)
    button.setAttribute('aria-busy', busy)
    button.parentElement.querySelector('.send-note')?.remove()
    if (!busy) return
    const note = document.createElement('p')
    note.className = 'send-note'
    note.setAttribute('role', 'status')
    note.textContent = document.documentElement.lang === 'en'
      ? 'Sending. This can take up to a minute; please keep this page open.'
      : 'Bezig met versturen. Dit kan tot een minuut duren; houd deze pagina open.'
    note.style.cssText = 'font-size:13px;opacity:.8;margin-top:10px;flex-basis:100%'
    button.after(note)
  }

  window.ataUnknownText = () => document.documentElement.lang === 'en'
    ? 'I could not confirm delivery. Your request may have arrived, so please do not send it again. Email me at ata.marketing@hotmail.com if you hear nothing.'
    : 'De verzending is niet bevestigd. Je aanvraag is mogelijk toch aangekomen, verstuur ze dus niet opnieuw. Hoor je niets, mail dan naar ata.marketing@hotmail.com.'

  const style = document.createElement('style')
  style.textContent = 'button.sending::after{content:"";display:inline-block;width:14px;height:14px;margin-left:10px;vertical-align:-2px;border:2px solid currentColor;border-right-color:transparent;border-radius:50%;animation:ata-spin .8s linear infinite}button[aria-busy="true"]{cursor:progress;opacity:.8}@keyframes ata-spin{to{transform:rotate(360deg)}}'
  document.head.append(style)
})()
