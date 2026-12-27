// Verstuurt de drie aanvraagformulieren via Resend. RESEND_API_KEY is een secret in Cloudflare Pages.
const TO = 'ata.marketing@hotmail.com'
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/

// Verplichte velden per formulier; alles wat hier niet bij hoort wordt geweigerd.
const FORMS = [
  { subject: 'Aanvraag profielanalyse', company: 'company', intro: 'Nieuwe aanvraag voor een gratis profielanalyse.', required: ['first_name', 'last_name', 'email', 'phone_code', 'phone', 'website', 'company', 'country', 'city', 'zakelijke_aanvraag'], optional: ['timeline', 'gevonden_via'] },
  { subject: 'Samenwerkingsaanvraag', company: 'Bedrijfsnaam', intro: 'Nieuwe samenwerkingsaanvraag via de Nederlandse vragenlijst.', required: ['Bedrijf en klanten', 'Hulp nodig bij', 'Belangrijkste doel', 'Naam', 'Bedrijfsnaam', 'email', 'Zakelijke aanvraag'], optional: ['Website', 'Gevonden via'] },
  { subject: 'Samenwerkingsaanvraag (EN)', company: 'Business name', intro: 'Nieuwe samenwerkingsaanvraag via de Engelse vragenlijst.', required: ['Business and customers', 'Needs help with', 'Main goal', 'Name', 'Business name', 'email', 'Zakelijke aanvraag'], optional: ['Website', 'Gevonden via'] }
]

// Leesbare namen voor de technische veldnamen van het profielformulier.
const LABELS = {
  first_name: 'Voornaam', last_name: 'Achternaam', email: 'E-mailadres', phone_code: 'Landcode', phone: 'Telefoon',
  website: 'Website', company: 'Bedrijfsnaam', country: 'Land', city: 'Gemeente', timeline: 'Wanneer starten',
  gevonden_via: 'Gevonden via', zakelijke_aanvraag: 'Zakelijke aanvraag'
}
const TIMELINE = { asap: 'Zo snel mogelijk', within_a_month: 'Binnen een maand', later: 'Later' }

const reply = (status, body) => new Response(JSON.stringify(body), {
  status,
  headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }
})

export async function onRequestPost({ request, env }) {
  const origin = request.headers.get('Origin')
  if (origin !== new URL(request.url).origin) return reply(403, { success: false })
  if (!env.RESEND_API_KEY) return reply(503, { success: false, code: 'not_configured' })
  if (Number(request.headers.get('Content-Length')) > 60000) return reply(413, { success: false })

  let data
  try {
    data = await request.formData()
  } catch {
    return reply(400, { success: false })
  }
  // Spamveld ingevuld: niets versturen, de bot niet wijzer maken.
  if (data.get('_honey')) return reply(200, { success: true })

  const fields = [...data].filter(([name]) => !name.startsWith('_'))
  const names = fields.map(([name]) => name)
  const value = name => String(data.get(name) || '').trim()
  const known = FORMS.find(({ required, optional }) =>
    required.every(value) && names.every(name => required.includes(name) || optional.includes(name)))
  const email = value('email')
  if (!known || new Set(names).size !== names.length || fields.some(([, v]) => typeof v !== 'string' || v.length > 2000) ||
      !EMAIL.test(email) || email.length > 254) return reply(400, { success: false })

  const lines = fields.filter(([, v]) => v.trim())
    .map(([name, v]) => `${LABELS[name] || name}: ${(name === 'timeline' && TIMELINE[v]) || v.trim()}`)
  const company = value(known.company).replace(/\s+/g, ' ').slice(0, 80)
  const key = request.headers.get('Idempotency-Key')

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
        ...(/^[\w-]{8,100}$/.test(key || '') && { 'Idempotency-Key': key })
      },
      body: JSON.stringify({
        from: env.MAIL_FROM || 'ATA Marketing <aanvraag@mail.atamarketing.be>',
        to: [TO],
        reply_to: email,
        subject: `${known.subject}: ${company}`,
        text: [known.intro, lines.join('\n'), 'Verzonden via het formulier op atamarketing.be. Beantwoorden gaat rechtstreeks naar de aanvrager.'].join('\n\n')
      }),
      signal: AbortSignal.timeout(10000)
    })
    const result = await response.json()
    if (!response.ok || !result.id) {
      console.error('Resend', response.status, result.name)
      return reply(502, { success: false })
    }
    return reply(200, { success: true })
  } catch (error) {
    console.error('Resend', error.name)
    return reply(502, { success: false })
  }
}
