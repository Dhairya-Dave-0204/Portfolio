import { profile } from "@/data/profile";
const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim();
export const isFormConfigured = Boolean(accessKey);

export const normalizeMessage = (data) =>
  Object.fromEntries(
    ["name", "email", "subject", "message"].map((key) => [
      key,
      String(data[key] ?? "").trim(),
    ]),
  );

export function validateMessage(data) {
  const { name, email, subject, message } = normalizeMessage(data);
  const errors = {};
  if (name.length < 2 || name.length > 100)
    errors.name = "Enter a name between 2 and 100 characters.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254)
    errors.email = "Enter a valid email address.";
  if (subject.length < 3 || subject.length > 150)
    errors.subject = "Enter a subject between 3 and 150 characters.";
  if (message.length < 10 || message.length > 3000)
    errors.message = "Enter a message between 10 and 3000 characters.";
  return errors;
}

export function buildMailto(data) {
  const { name, email, subject, message } = normalizeMessage(data);
  return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`${message}\n\n${name} (${email})`)}`;
}

export async function sendMessage(data) {
  if (!isFormConfigured) throw new Error("Contact form is not configured");
  if (Object.keys(validateMessage(data)).length)
    throw new Error("Invalid contact data");
  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ ...normalizeMessage(data), access_key: accessKey }),
  });
  if (!response.ok) throw new Error("Submission failed");
  const result = await response.json();
  if (result.success !== true) throw new Error("Submission failed");
}
