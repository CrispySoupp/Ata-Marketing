// Toestemming, Google Analytics 4 en conversiemeting. Op elke pagina precies een keer laden.
(() => {
  if (window.ataAnalytics) return

  const ID = 'G-WCFP2RYC5J'
  const KEY = 'ata-consent'
  const MAX_AGE = 180 * 24 * 60 * 60 * 1000
  // Alleen de productiehost stuurt iets naar Google; preview en lokaal blijven buiten de statistieken.
  const production = /^(www\.)?atamarketing\.be$/.test(location.hostname)
  const events = ['aanvraag_profielanalyse', 'aanvraag_samenwerking', 'contact_email_click', 'contact_phone_click']

  window.dataLayer = window.dataLayer || []
  function gtag() { window.dataLayer.push(arguments) }

  let memory = null
  let started = false

  function choice() {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY))
      if (saved && Date.now() - saved.time < MAX_AGE) return saved.analytics
      return null
    } catch {
      return memory
    }
  }

  function remember(value) {
    memory = value
    try {
      localStorage.setItem(KEY, JSON.stringify({ analytics: value, time: Date.now() }))
    } catch {
      // Zonder opslag geldt de keuze alleen op deze pagina.
    }
  }

  // Alleen adres en campagneparameters; andere parameters of ankers kunnen persoonsgegevens bevatten.
  function cleanLocation() {
    const kept = new URLSearchParams()
    new URLSearchParams(location.search).forEach((value, name) => {
      if (/^(utm_(source|medium|campaign|term|content|id)|gclid|fbclid)$/.test(name) && !value.includes('@')) kept.append(name, value)
    })
    const query = kept.toString()
    return location.origin + location.pathname + (query ? '?' + query : '')
  }

  function start() {
    window['ga-disable-' + ID] = false
    if (started) {
      gtag('consent', 'update', { analytics_storage: 'granted' })
      return
    }
    started = true
    gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    })
    gtag('js', new Date())
    gtag('config', ID, {
      page_location: cleanLocation(),
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_expires: 34128000
    })
    if (!production) return
    const script = document.createElement('script')
    script.async = true
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID
    document.head.append(script)
  }

  function stop() {
    window['ga-disable-' + ID] = true
    if (started) gtag('consent', 'update', { analytics_storage: 'denied' })
    const parts = location.hostname.split('.')
    const domains = [''].concat(parts.map((_, i) => '; domain=.' + parts.slice(i).join('.')))
    document.cookie.split(';').map(item => item.split('=')[0].trim()).filter(name => /^_ga(_|$)/.test(name)).forEach(name => {
      domains.forEach(domain => { document.cookie = name + '=; Max-Age=0; path=/' + domain })
    })
  }

  // Alleen vaste gebeurtenisnamen en nooit formulierwaarden.
  function track(name) {
    if (choice() === 'granted' && events.includes(name)) gtag('event', name)
  }

  window.ataAnalytics = { track }

  const style = document.createElement('style')
  style.textContent = '.ata-consent{position:fixed;left:16px;bottom:16px;z-index:1000;box-sizing:border-box;width:min(400px,calc(100vw - 32px));max-height:calc(100dvh - 32px);overflow:auto;padding:18px;background:#24211c;border:1px solid #554731;border-radius:12px;box-shadow:0 16px 36px #0008;color:#f0ece4;font:400 13px/1.55 "DM Sans",system-ui,sans-serif;text-align:left}' +
    '.ata-consent[hidden]{display:none}.ata-consent p{margin:0 0 14px;color:#d4c5a9;font-size:13px;line-height:1.55}.ata-consent strong{display:block;margin-bottom:4px;color:#f0ece4;font-size:14px}.ata-consent a{color:#c8a96e;text-decoration:underline}' +
    '.ata-consent-actions{display:grid;grid-template-columns:1fr 1fr;gap:10px}.ata-consent-actions button{min-height:44px;margin:0;padding:10px;border:1px solid #c8a96e;border-radius:8px;background:transparent;color:#f0ece4;font:700 13px "DM Sans",system-ui,sans-serif;cursor:pointer}' +
    '.ata-consent-actions button:hover{background:#c8a96e;color:#1a1814}.ata-consent :focus-visible,.ata-consent-open:focus-visible{outline:2px solid #edcd93;outline-offset:3px}' +
    '.ata-consent-open{margin:0;padding:4px 0;border:0;background:none;color:inherit;font:inherit;font-size:13px;text-align:left;text-decoration:underline;cursor:pointer}.ata-consent-loose{display:block;margin:24px auto;color:#bdb7ab}'
  document.head.append(style)

  const copy = {
    nl: ['Cookies voor statistieken', 'Met je toestemming meet ik met Google Analytics hoe de website gebruikt wordt. Weiger je, dan werkt alles gewoon.', 'Cookiebeleid', 'Weigeren', 'Accepteren', 'Cookie-instellingen', 'Huidige keuze: ', { granted: 'geaccepteerd.', denied: 'geweigerd.' }],
    en: ['Analytics cookies', 'With your consent I use Google Analytics to measure how the website is used. If you decline, everything still works.', 'Cookie policy', 'Decline', 'Accept', 'Cookie settings', 'Current choice: ', { granted: 'accepted.', denied: 'declined.' }]
  }
  const text = () => copy[document.documentElement.lang.startsWith('en') ? 'en' : 'nl']

  const banner = document.createElement('section')
  banner.className = 'ata-consent'
  banner.hidden = true
  banner.tabIndex = -1

  const openers = []
  let opener = null

  function render() {
    const [title, body, policy, decline, accept, settings, current, states] = text()
    const state = choice()
    banner.setAttribute('aria-label', title)
    banner.innerHTML = `<p><strong>${title}</strong>${body} <a href="/cookies">${policy}</a>${state ? `<br>${current}${states[state]}` : ''}</p>` +
      `<div class="ata-consent-actions"><button type="button" data-consent="denied">${decline}</button><button type="button" data-consent="granted">${accept}</button></div>`
    openers.forEach(button => { button.textContent = settings })
  }

  function open(button) {
    opener = button
    render()
    banner.hidden = false
    banner.focus()
  }

  function close() {
    banner.hidden = true
    opener?.focus()
    opener = null
  }

  banner.addEventListener('click', event => {
    const value = event.target.closest('[data-consent]')?.dataset.consent
    if (!value) return
    remember(value)
    if (value === 'granted') start()
    else stop()
    close()
  })
  banner.addEventListener('keydown', event => {
    if (event.key === 'Escape' && choice()) close()
  })

  function init() {
    const addOpener = (parent, before, loose) => {
      const button = document.createElement('button')
      button.type = 'button'
      button.className = 'ata-consent-open' + (loose ? ' ata-consent-loose' : '')
      button.addEventListener('click', () => open(button))
      parent.insertBefore(button, before)
      openers.push(button)
    }
    const link = document.querySelector('footer a[href="/cookies"]')
    if (link) addOpener(link.parentNode, link.nextSibling)
    else addOpener(document.body, null, true)
    document.querySelectorAll('[data-consent-settings]').forEach(slot => addOpener(slot, null))
    document.body.append(banner)
    render()
    banner.hidden = choice() !== null
  }

  document.addEventListener('languagechange', render)
  // Keuze die in een ander tabblad wijzigt.
  window.addEventListener('storage', event => {
    if (event.key !== KEY) return
    if (choice() === 'granted') start()
    else stop()
    banner.hidden = choice() !== null
  })
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="mailto:"], a[href^="tel:"]')
    if (link) track(link.getAttribute('href').startsWith('tel:') ? 'contact_phone_click' : 'contact_email_click')
  })

  if (choice() === 'granted') start()
  else window['ga-disable-' + ID] = true

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init)
  else init()
})()
