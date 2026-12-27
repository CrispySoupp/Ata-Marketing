const copy = Array.from(document.querySelectorAll('[data-en]'), element => ({
  element,
  dutch: element.innerHTML,
  english: element.dataset.en
}))
const placeholders = Array.from(document.querySelectorAll('[data-placeholder-en]'), input => ({
  input,
  dutch: input.placeholder
}))

function setLang(language) {
  const english = language === 'en'
  document.documentElement.lang = language
  for (const item of copy) {
    item.element.innerHTML = english ? item.english : item.dutch
  }
  for (const { input, dutch } of placeholders) {
    input.placeholder = english ? input.dataset.placeholderEn : dutch
  }
  document.querySelectorAll('.lang-btn').forEach(button => {
    const active = button.dataset.language === language
    button.classList.toggle('active', active)
    button.setAttribute('aria-pressed', active)
  })
  document.getElementById('lang-toggle').setAttribute('aria-label', english ? 'Language' : 'Taal')
  document.dispatchEvent(new Event('languagechange'))
  try {
    sessionStorage.setItem('ata-language', language)
  } catch {
    // The buttons also work when browser storage is disabled.
  }
}

function restoreLanguage() {
  let language = 'nl'
  try {
    if (sessionStorage.getItem('ata-language') === 'en') language = 'en'
  } catch {
    // Use Dutch by default.
  }
  if (document.documentElement.lang !== language) setLang(language)
}

if (document.querySelector('button[data-language]')) {
  document.querySelectorAll('.lang-btn').forEach(button => {
    button.addEventListener('click', () => setLang(button.dataset.language))
  })
  restoreLanguage()
  window.addEventListener('pageshow', restoreLanguage)
} else {
  try { sessionStorage.setItem('ata-language', document.documentElement.lang === 'en' ? 'en' : 'nl') } catch {}
}

const form = document.querySelector('#apply-form, #hero-form')
if (form) {
  const submit = form.querySelector('button[type="submit"]')
  const error = form.querySelector('[role="alert"]')
  let sending = false
  form.addEventListener('submit', async event => {
    event.preventDefault()
    if (sending) return
    error.hidden = true
    if (form.id === 'apply-form') {
      const missing = ['phone-code', 'country'].find(id => !document.getElementById(id + '-value').value)
      if (missing) {
        document.getElementById(missing + '-btn').focus()
        document.getElementById('selection-error').hidden = false
        return
      }
      document.getElementById('selection-error').hidden = true
    }
    sending = submit.disabled = true
    window.ataBusy(submit, true)
    const spam = Boolean(form.querySelector('[name="_honey"]')?.value)
    const outcome = await window.ataSend(form)
    window.ataBusy(submit, false)
    if (outcome === 'ok') {
      form.style.display = 'none'
      const success = document.querySelector('#hero-success, #form-success')
      success.style.display = 'block'
      success.tabIndex = -1
      success.focus({ preventScroll: true })
      success.scrollIntoView({ block: 'center' })
      if (!spam) window.ataAnalytics?.track('aanvraag_profielanalyse')
      return
    }
    error.hidden = false
    if (outcome === 'unknown') {
      // Knop blijft uit: nogmaals versturen kan een dubbele aanvraag geven.
      error.textContent = window.ataUnknownText()
      return
    }
    sending = submit.disabled = false
  })
}
