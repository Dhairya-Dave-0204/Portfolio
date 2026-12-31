import { useRef, useState } from "react";
import { Send } from "lucide-react";
import {
  buildMailto,
  isFormConfigured,
  normalizeMessage,
  sendMessage,
  validateMessage,
} from "@/services/contact.service";

const fields = [
  {
    name: "name",
    label: "Your name",
    placeholder: "Jane Smith",
    autoComplete: "name",
    minLength: 2,
    maxLength: 100,
  },
  {
    name: "email",
    label: "Email address",
    placeholder: "you@example.com",
    type: "email",
    autoComplete: "email",
    maxLength: 254,
  },
  {
    name: "subject",
    label: "Subject",
    placeholder: "What would you like to discuss?",
    minLength: 3,
    maxLength: 150,
  },
  {
    name: "message",
    label: "Message",
    placeholder: "Tell me a little about what's on your mind...",
    minLength: 10,
    maxLength: 3000,
  },
];
const feedback = {
  sending: "Sending your message…",
  success: "Thanks for reaching out! Your message has been sent successfully.",
  error:
    "Your message couldn't be sent. Please try again or email me directly.",
  invalid: "Please check the highlighted fields and try again.",
  fallback:
    "Your email app should open with your message. Send it from there to complete the process.",
};

export default function ContactForm() {
  const [status, setStatus] = useState("");
  const [errors, setErrors] = useState({});
  const pending = useRef(false);
  const sending = status === "sending";

  async function onSubmit(event) {
    event.preventDefault();
    if (pending.current) return;
    const form = event.currentTarget;
    const data = normalizeMessage(Object.fromEntries(new FormData(form)));
    const nextErrors = validateMessage(data);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setStatus("invalid");
      form.elements.namedItem(Object.keys(nextErrors)[0])?.focus();
      return;
    }
    if (!isFormConfigured) {
      setStatus("fallback");
      window.location.href = buildMailto(data);
      return;
    }
    pending.current = true;
    setStatus("sending");
    try {
      await sendMessage(data);
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    } finally {
      pending.current = false;
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      aria-busy={sending}
      className="space-y-4"
    >
      <fieldset disabled={sending} className="space-y-4 min-w-0">
        {fields.map(({ name, label, type = "text", ...attributes }) => {
          const props = {
            ...attributes,
            id: `contact-${name}`,
            name,
            required: true,
            "aria-invalid": Boolean(errors[name]),
            "aria-describedby": errors[name]
              ? `contact-${name}-error`
              : undefined,
            className: `mt-2 ${errors[name] ? "!border-red-500" : ""}`,
            onChange: () => {
              setErrors((previous) => ({ ...previous, [name]: undefined }));
              if (status !== "sending") setStatus("");
            },
          };
          return (
            <div key={name}>
              <label htmlFor={props.id} className="block font-medium">
                {label}
              </label>
              {name === "message" ? (
                <textarea {...props} rows={5} />
              ) : (
                <input {...props} type={type} />
              )}
              {errors[name] && (
                <p
                  id={`contact-${name}-error`}
                  className="mt-1 text-sm text-ink"
                >
                  {errors[name]}
                </p>
              )}
            </div>
          );
        })}
        <button
          type="submit"
          className="btn inline-flex items-center gap-2 disabled:opacity-60"
          disabled={sending}
        >
          {sending ? (
            "Sending…"
          ) : isFormConfigured ? (
            <button className="inline-flex items-center gap-2 cursor-pointer">
              {" "}
              <span>Send message</span> <Send size={16} aria-hidden="true" />
            </button>
          ) : (
            "Open in email app"
          )}{" "}
        </button>
      </fieldset>
      <p className="text-sm text-mute">
        Your email address helps me get back to you.
      </p>
      <p role="status" className="text-sm text-ink">
        {feedback[status] || ""}
      </p>
    </form>
  );
}
