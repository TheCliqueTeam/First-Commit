import type { ComposeFormState } from "../types/email";

export function buildMailtoUrl(to: string, form: ComposeFormState): string {
  const subject = `[${form.topic}] ${form.subject || "New message"}`;
  const body = `${form.message}\n\n— ${form.name} (${form.email})`;

  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
