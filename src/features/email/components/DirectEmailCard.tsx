import { EmailIcon } from "../../../assets/icons/social/EmailIcon";
import { CopyIcon } from "../../../assets/icons/pages/email/CopyIcon";
import { ExternalIcon } from "../../../assets/icons/pages/email/ExternalIcon";
import { CONTACT_EMAIL } from "../types/emailContent";
import { useCopyToClipboard } from "../hooks/useCopyToClipboard";
import InfoCard from "./InfoCard";

export default function DirectEmailCard() {
  const { copied, copy } = useCopyToClipboard();

  return (
    <InfoCard
      variant="email"
      label="Direct Email"
      labelId="direct-email-label"
      icon={<EmailIcon className="info-card__icon" width={14} height={13} />}
    >
      <p className="info-card__email">{CONTACT_EMAIL}</p>
      <p className="info-card__text">
        Prefer your own mail client?
        <br />
        Copy our team inbox address or send directly.
      </p>

      <div className="info-card__actions">
        <button
          className="info-button info-button--light"
          type="button"
          onClick={() => copy(CONTACT_EMAIL)}
        >
          <CopyIcon aria-hidden="true" />
          {copied ? "Copied!" : "Copy Email"}
        </button>
        <a className="info-button info-button--dark" href={`mailto:${CONTACT_EMAIL}`}>
          Open Mail App
          <ExternalIcon aria-hidden="true" />
        </a>
        <span className="visually-hidden" role="status" aria-live="polite">
          {copied ? "Email address copied to clipboard" : ""}
        </span>
      </div>
    </InfoCard>
  );
}
