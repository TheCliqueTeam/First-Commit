import emailjs from "@emailjs/browser";
import type { ComposeFormState } from "../types/email";

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined;

export async function sendEmail(form: ComposeFormState): Promise<void> {
  if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
    throw new Error("EmailJS is not configured. Check your .env file.");
  }

  await emailjs.send(
    SERVICE_ID,
    TEMPLATE_ID,
    {
      category: form.topic,
      from_name: form.name,
      from_email: form.email,
      subject: form.subject || "New message",
      message: form.message,
    },
    { publicKey: PUBLIC_KEY },
  );
}