// Gedeelde verzending voor de aanvraagformulieren via /api/aanvraag (Resend).
(() => {
  const ids = new WeakMap()

  // Dezelfde inhoud houdt dezelfde sleutel, zodat opnieuw proberen geen tweede mail geeft.
  function id(form) {
    const content = JSON.stringify([...new FormData(form)])
    if (ids.get(form)?.content !== content) {
      ids.set(form, { content, key: Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 12) })
    }
    return ids.get(form).key
  }

  // true alleen na een bevestigde verzending. Opnieuw proberen met dezelfde inhoud geeft geen tweede mail.
  window.ataSend = async form => {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 15000)
    try {
      const response = await fetch('/api/aanvraag', {
        method: 'POST',
        headers: { Accept: 'application/json', 'Idempotency-Key': id(form) },
        body: new FormData(form),
        signal: controller.signal
      })
      return response.ok && (await response.json()).success === true
    } catch {
      return false
    } finally {
      clearTimeout(timer)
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
    note.textContent = document.documentElement.lang === 'en' ? 'Sending…' : 'Bezig met versturen…'
    note.style.cssText = 'font-size:13px;opacity:.8;margin-top:10px;flex-basis:100%'
    button.after(note)
  }

  const style = document.createElement('style')
  style.textContent = 'button.sending::after{content:"";display:inline-block;width:14px;height:14px;margin-left:10px;vertical-align:-2px;border:2px solid currentColor;border-right-color:transparent;border-radius:50%;animation:ata-spin .8s linear infinite}button[aria-busy="true"]{cursor:progress;opacity:.8}@keyframes ata-spin{to{transform:rotate(360deg)}}'
  document.head.append(style)
})()
