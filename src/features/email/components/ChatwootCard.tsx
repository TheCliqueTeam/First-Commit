import { useState } from "react";
import { ChatIcon } from "../../../assets/icons/pages/email/ChatIcon";
import { RightArrowIcon } from "../../../assets/icons/arrows/RightArrowsIcon";
import InfoCard from "./InfoCard";

const linkedinProfiles = [
  { name: "Yasaman", url: "https://www.linkedin.com/in/yasaman-nasiripey" },
  { name: "Sara", url: "https://www.linkedin.com/in/sara-moradkhani-40809224a/" },
  { name: "Mahsa", url: "https://www.linkedin.com/in/mahsa-mousavinia/" },
  { name: "Eleena", url: "https://www.linkedin.com/in/eleena-hozhabri-07aa50367/" },
];

export default function ChatwootCard() {
  const [selectedProfile, setSelectedProfile] = useState("");

  const handleMessage = () => {
    if (!selectedProfile) return;

    window.open(selectedProfile, "_blank", "noopener,noreferrer");
  };

  return (
    <InfoCard
      variant="chat"
      label="Quick Chat"
      labelId="quick-chat-label"
      icon={<ChatIcon className="info-card__icon" />}
    >
      <h2 className="info-card__heading">Connect on LinkedIn</h2>
      <p className="info-card__text">
        Want to talk in a professional environment? Choose a contributor!
      </p>

      <div className="info-card__actions">
        <select
          className="info-button info-button--light"
          value={selectedProfile}
          onChange={(e) => setSelectedProfile(e.target.value)}
          aria-label="Choose a contributor"
        >
          <option value="">Choose a contributor</option>
          {linkedinProfiles.map((profile) => (
            <option key={profile.name} value={profile.url}>
              {profile.name}
            </option>
          ))}
        </select>

        <button
          className="info-button info-button--light"
          type="button"
          onClick={handleMessage}
          disabled={!selectedProfile}
        >
          Message
          <RightArrowIcon width={12} height={12} aria-hidden="true" />
        </button>
      </div>
    </InfoCard>
  );
}
