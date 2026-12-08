import { ChatIcon } from "../../../assets/icons/pages/email/ChatIcon";
import { RightArrowIcon } from "../../../assets/icons/arrows/RightArrowsIcon.";
import { openChatwoot } from "../utils/openChatwoot";
import InfoCard from "./InfoCard";

export default function ChatwootCard() {
  return (
    <InfoCard
      variant="chat"
      label="Quick Chat"
      labelId="quick-chat-label"
      icon={<ChatIcon className="info-card__icon" />}
    >
      <h2 className="info-card__heading">Try Chatwoot</h2>
      <p className="info-card__text">
        Have a quick question about a repo
        <br />
        or want to brainstorm in real time?
      </p>

      <div className="info-card__actions">
        <button
          className="info-button info-button--light"
          type="button"
          onClick={openChatwoot}
        >
          Start Live Chat
          <RightArrowIcon width={12} height={12} aria-hidden="true" />
        </button>
      </div>
    </InfoCard>
  );
}
