const DEFAULT_TO_EMAIL = 'darwingmunoza@gmail.com'

const MAX_LENGTH = {
  name: 120,
  email: 160,
  subject: 160,
  message: 4000,
}

function normalizeText(value, maxLength) {
  if (typeof value !== 'string') return ''
  return value.trim().replace(/\s+/g, ' ').slice(0, maxLength)
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

function getRequestBody(req) {
  if (!req?.body) return {}
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body)
    } catch {
      return {}
    }
  }
  return req.body
}

async function sendWithResend({ apiKey, from, to, subject, html, replyTo }) {
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject,
      html,
      reply_to: replyTo,
    }),
  })

  if (!response.ok) {
    const details = await response.text()
    throw new Error(`Resend error: ${response.status} ${details}`)
  }
}

export async function processContactRequest(rawBody, env = process.env) {
  const body = typeof rawBody === 'object' && rawBody ? rawBody : {}
  const name = normalizeText(body.name, MAX_LENGTH.name)
  const email = normalizeText(body.email, MAX_LENGTH.email).toLowerCase()
  const subject = normalizeText(body.subject, MAX_LENGTH.subject)
  const message = normalizeText(body.message, MAX_LENGTH.message)
  const website = normalizeText(body.website, 100)

  if (website) {
    return { status: 200, data: { ok: true } }
  }

  if (!name || !email || !subject || !message) {
    return {
      status: 400,
      data: { ok: false, message: 'Completa todos los campos obligatorios.' },
    }
  }

  if (!isValidEmail(email)) {
    return {
      status: 400,
      data: { ok: false, message: 'Ingresa un correo válido.' },
    }
  }

  const resendApiKey = env.RESEND_API_KEY
  const from = env.CONTACT_FROM_EMAIL
  const to = env.CONTACT_TO_EMAIL || DEFAULT_TO_EMAIL

  if (!resendApiKey || !from) {
    return {
      status: 500,
      data: {
        ok: false,
        message: 'Falta configurar RESEND_API_KEY y CONTACT_FROM_EMAIL en el servidor.',
      },
    }
  }

  try {
    const safeMessage = message.replace(/\n/g, '<br />')
    const html = `
      <h2>Nuevo mensaje desde el portafolio</h2>
      <p><strong>Nombre:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Asunto:</strong> ${subject}</p>
      <p><strong>Mensaje:</strong><br />${safeMessage}</p>
    `

    await sendWithResend({
      apiKey: resendApiKey,
      from,
      to,
      subject: `[Portfolio] ${subject}`,
      html,
      replyTo: email,
    })

    return {
      status: 200,
      data: { ok: true, message: 'Mensaje enviado correctamente.' },
    }
  } catch (error) {
    console.error('Contact API error:', error)
    return {
      status: 500,
      data: {
        ok: false,
        message: 'No se pudo enviar el mensaje. Inténtalo nuevamente.',
      },
    }
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ ok: false, message: 'Método no permitido.' })
  }

  const payload = getRequestBody(req)
  const result = await processContactRequest(payload, process.env)
  return res.status(result.status).json(result.data)
}
