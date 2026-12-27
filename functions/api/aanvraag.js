// Verstuurt de drie aanvraagformulieren via Resend. Zonder RESEND_API_KEY antwoordt
// deze functie 'not_configured' en valt de browser terug op FormSubmit.
const TO = 'ata.marketing@hotmail.com'
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/

// Verplichte velden per formulier; alles wat hier niet bij hoort wordt geweigerd.
const FORMS = [
  { required: ['first_name', 'last_name', 'email', 'phone_code', 'phone', 'website', 'company', 'country', 'city', 'zakelijke_aanvraag'], optional: ['timeline', 'gevonden_via'] },
  { required: ['Bedrijf en klanten', 'Hulp nodig bij', 'Belangrijkste doel', 'Naam', 'Bedrijfsnaam', 'email', 'Zakelijke aanvraag'], optional: ['Website', 'Gevonden via'] },
  { required: ['Business and customers', 'Needs help with', 'Main goal', 'Name', 'Business name', 'email', 'Zakelijke aanvraag'], optional: ['Website', 'Gevonden via'] }
]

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

  const lines = fields.filter(([, v]) => v.trim()).map(([name, v]) => `${name}: ${v}`)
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
        subject: String(data.get('_subject') || 'Nieuwe aanvraag — ATA Marketing').slice(0, 150),
        text: lines.join('\n\n')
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
