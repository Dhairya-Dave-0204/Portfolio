import { profile } from '@/data/profile'
const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY

export const isFormConfigured = Boolean(accessKey)

export const buildMailto = ({ name, email, subject, message }) =>
  `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message + '\n\n' + name + ' (' + email + ')')}`

export async function sendMessage(data) {
  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ ...data, access_key: accessKey }),
  })
  if (!(await response.json()).success) throw new Error('Submission failed')
}
