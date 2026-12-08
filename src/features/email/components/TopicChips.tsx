import { TOPICS } from "../types/emailContent";
import type { Topic } from "../types/email";

interface TopicChipsProps {
  value: Topic;
  onChange: (topic: Topic) => void;
}

export default function TopicChips({ value, onChange }: TopicChipsProps) {
  return (
    <fieldset className="compose__topics">
      <legend className="compose__label">What is this about?</legend>
      <div className="compose__chips">
        {TOPICS.map((topic) => (
          <label key={topic} className="chip">
            <input
              className="chip__input"
              type="radio"
              name="topic"
              value={topic}
              checked={value === topic}
              onChange={() => onChange(topic)}
            />
            <span className="chip__text">{topic}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}