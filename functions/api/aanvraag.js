// Verstuurt de drie aanvraagformulieren via Resend. Zonder RESEND_API_KEY antwoordt
// deze functie 'not_configured' en valt de browser terug op FormSubmit.
const TO = 'ata.marketing@hotmail.com'
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/

const reply = (status, body) => new Response(JSON.stringify(body), {
  status,
  headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }
})

export async function onRequestPost({ request, env }) {
  const origin = request.headers.get('Origin')
  if (origin && origin !== new URL(request.url).origin) return reply(403, { success: false })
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

  const email = String(data.get('email') || '').trim()
  const b2b = data.get('zakelijke_aanvraag') || data.get('Zakelijke aanvraag')
  if (!EMAIL.test(email) || email.length > 254 || !b2b) return reply(400, { success: false })

  const lines = [...data]
    .filter(([name, value]) => !name.startsWith('_') && typeof value === 'string' && value.trim())
    .slice(0, 30)
    .map(([name, value]) => `${name.slice(0, 60)}: ${value.slice(0, 2000)}`)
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
        from: env.MAIL_FROM || 'ATA Marketing <onboarding@resend.dev>',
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
