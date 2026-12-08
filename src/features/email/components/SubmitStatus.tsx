import type { SubmitStatus as Status } from "../types/email";

const MESSAGES: Record<Status, string> = {
  idle: "",
  sending: "Sending your message…",
  success: "Message sent! We'll get back to you soon.",
  error: "Something went wrong. Please try again or email us directly.",
};

interface SubmitStatusProps {
  status: Status;
}

export default function SubmitStatus({ status }: SubmitStatusProps) {
  return (
    <p className={`compose__status compose__status--${status}`} role="status" aria-live="polite">
      {MESSAGES[status]}
    </p>
  );
}