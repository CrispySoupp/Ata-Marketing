const form = document.querySelector('#questions')
const steps = [...form.querySelectorAll('.step')]
const fields = steps.map(step => step.querySelector('textarea, input'))
const intro = document.querySelector('#intro')
const done = document.querySelector('#done')
const back = document.querySelector('#back')
const next = document.querySelector('#next')
const count = form.querySelector('.count')
const bar = form.querySelector('.progress')
const invalid = document.querySelector('#invalid')
const failed = document.querySelector('#failed')
let current = 0
let sending = false

function show(index) {
  form.classList.toggle('back', index < current)
  current = index
  steps.forEach((step, i) => { step.hidden = i !== index })
  invalid.hidden = true
  failed.hidden = true
  count.textContent = count.dataset.template.replace('{n}', index + 1).replace('{total}', steps.length)
  bar.setAttribute('aria-valuenow', index + 1)
  bar.firstElementChild.style.transform = `scaleX(${(index + 1) / steps.length})`
  next.textContent = index === steps.length - 1 ? next.dataset.send : next.dataset.next
  fields[index].focus()
}

function problem(field) {
  field.value = field.value.trim()
  let message = ''
  if (field.required && !field.value) message = invalid.dataset.required
  else if (field.type === 'email' && (!field.validity.valid || !/@[^@\s]+\.[^@\s]+$/.test(field.value))) message = invalid.dataset.email
  else if (field.validity.patternMismatch) message = invalid.dataset.website
  field.setAttribute('aria-invalid', Boolean(message))
  return message
}

function reject(index, message) {
  show(index)
  invalid.textContent = message
  invalid.hidden = false
}

document.querySelector('#start').addEventListener('click', () => {
  intro.hidden = true
  form.hidden = false
  show(0)
})

back.addEventListener('click', () => {
  if (current > 0) return show(current - 1)
  form.hidden = true
  intro.hidden = false
})

form.addEventListener('submit', async event => {
  event.preventDefault()
  if (sending) return
  const message = problem(fields[current])
  if (message) return reject(current, message)
  if (current < steps.length - 1) return show(current + 1)
  for (let i = 0; i < fields.length; i++) {
    const earlier = problem(fields[i])
    if (earlier) return reject(i, earlier)
  }
  const b2b = form.querySelector('#b2b')
  if (!b2b.checked) return reject(fields.length - 1, b2b.dataset.message)
  sending = true
  next.disabled = back.disabled = true
  window.ataBusy(next, true)
  next.textContent = next.dataset.busy
  failed.hidden = true
  const spam = Boolean(form.querySelector('[name="_honey"]')?.value)
  const sent = await window.ataSend(form)
  window.ataBusy(next, false)
  if (sent) {
    form.reset()
    form.hidden = true
    done.hidden = false
    done.focus()
    if (!spam) window.ataAnalytics?.track('aanvraag_samenwerking')
    return
  }
  failed.hidden = false
  next.textContent = next.dataset.send
  sending = next.disabled = back.disabled = false
})

// Voorselectie vanuit een pakketknop (?pakket=...).
const pakket = { 'ai-seo-focus': 'AI SEO Focus', 'ai-seo-complete': 'AI SEO Complete' }[new URLSearchParams(location.search).get('pakket')]
if (pakket && !fields[1].value) fields[1].value = (document.documentElement.lang === 'en' ? 'I am interested in ' : 'Ik heb interesse in ') + pakket + '.'
