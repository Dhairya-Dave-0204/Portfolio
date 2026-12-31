import { useState } from 'react'
import { buildMailto, isFormConfigured, sendMessage } from '@/services/contact.service'

const fields = ['name', 'email', 'subject', 'message']

export default function ContactForm() {
  const [status, setStatus] = useState('')
  const sending = status === 'Sending'

  const onSubmit = async (e) => {
    e.preventDefault()
    const form = e.target
    const data = Object.fromEntries(new FormData(form))
    if (Object.values(data).some((v) => !v.trim())) return setStatus('Fill in every field.')
    if (!isFormConfigured) {
      window.location.href = buildMailto(data)
      return setStatus('Your email app should open. Send the message from there.')
    }
    setStatus('Sending')
    try {
      await sendMessage(data)
      form.reset()
      setStatus('Message sent.')
    } catch {
      setStatus('The message was not sent. Try again or email me directly.')
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 max-w-lg">
      {fields.map((field) => (
        <label key={field} className="block capitalize">
          {field}
          {field === 'message' ? (
            <textarea name={field} rows="5" required />
          ) : (
            <input name={field} type={field === 'email' ? 'email' : 'text'} required />
          )}
        </label>
      ))}
      <button className="btn" disabled={sending}>
        {isFormConfigured ? 'Send message' : 'Open in email app'}
      </button>
      <p role="status">{status}</p>
    </form>
  )
}
