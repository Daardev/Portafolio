import { inject } from '@vercel/analytics'
import { initSwingingLamp } from './scenes/flashlightScene.js'

// Initialize Vercel Web Analytics
inject()

function setStatus(statusElement, message, tone = 'neutral') {
  if (!statusElement) return
  statusElement.textContent = message
  statusElement.dataset.tone = tone
}

function initContactForm() {
  const form = document.getElementById('contact-form')
  if (!(form instanceof HTMLFormElement)) return

  const statusElement = document.getElementById('contact-form-status')
  const successText = document.getElementById('contact-success-text')?.textContent?.trim()
  const errorText = document.getElementById('contact-error-text')?.textContent?.trim()
  const sendingText = document.getElementById('contact-sending-text')?.textContent?.trim()
  const submitButton = form.querySelector('button[type="submit"]')

  form.addEventListener('submit', async (event) => {
    event.preventDefault()
    if (!form.reportValidity()) return

    if (submitButton instanceof HTMLButtonElement) {
      submitButton.disabled = true
    }

    setStatus(statusElement, sendingText || 'Enviando...', 'neutral')

    const formData = new FormData(form)
    const payload = {
      name: String(formData.get('name') || ''),
      email: String(formData.get('email') || ''),
      subject: String(formData.get('subject') || ''),
      message: String(formData.get('message') || ''),
      website: String(formData.get('website') || ''),
    }

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })
      const result = await response.json().catch(() => ({}))

      if (!response.ok || !result.ok) {
        throw new Error(result.message || 'Error al enviar el mensaje.')
      }

      form.reset()
      setStatus(statusElement, successText || 'Mensaje enviado correctamente.', 'success')
    } catch (error) {
      console.error(error)
      setStatus(statusElement, errorText || 'No se pudo enviar. Int\u00e9ntalo nuevamente.', 'error')
    } finally {
      if (submitButton instanceof HTMLButtonElement) {
        submitButton.disabled = false
      }
    }
  })
}

initSwingingLamp()
initContactForm()
