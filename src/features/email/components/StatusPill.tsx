import { CONTRIBUTORS_COUNT, REPLY_TIME } from "../types/emailContent";

export default function StatusPill() {
  return (
    <p className="status-pill">
      <span className="status-pill__dot" aria-hidden="true" />
      {CONTRIBUTORS_COUNT} Contributors
      <span aria-hidden="true">·</span>
      Usually reply within {REPLY_TIME}
    </p>
  );
}
