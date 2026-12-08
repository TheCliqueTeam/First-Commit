import { SendIcon } from "../../../assets/icons/pages/email/SendIcon";
import { useComposeForm } from "../hooks/useComposeForm";
import FormField from "./FormField";
import SubmitStatus from "./SubmitStatus";
import TopicChips from "./TopicChips";

export default function ComposeForm() {
  const { form, status, handleChange, setTopic, handleSubmit } = useComposeForm();
  const isSending = status === "sending";

  return (
    <form className="compose" onSubmit={handleSubmit} aria-labelledby="compose-title">
      <div className="compose__bar">
        <span className="compose__dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <span id="compose-title">&gt;_ ~/compose-message</span>
      </div>

      <div className="compose__body">
        <TopicChips value={form.topic} onChange={setTopic} />

        <div className="compose__row">
          <FormField id="email-name" label="Your Name">
            <input
              className="compose__input"
              id="email-name"
              name="name"
              type="text"
              placeholder="Lili put"
              autoComplete="name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </FormField>

          <FormField id="email-address" label="Email Address">
            <input
              className="compose__input"
              id="email-address"
              name="email"
              type="email"
              placeholder="liliputexample@gmail.com"
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </FormField>
        </div>

        <FormField id="email-subject" label="Subject">
          <input
            className="compose__input"
            id="email-subject"
            name="subject"
            type="text"
            placeholder="Let's build an online superpocket together"
            value={form.subject}
            onChange={handleChange}
          />
        </FormField>

        <FormField id="email-message" label="Your Message">
          <textarea
            className="compose__input compose__textarea"
            id="email-message"
            name="message"
            rows={6}
            value={form.message}
            onChange={handleChange}
            required
          />
        </FormField>

        <button className="compose__send" type="submit" disabled={isSending}>
          {isSending ? "Sending…" : "Send message"}
          <SendIcon aria-hidden="true" />
        </button>

        <SubmitStatus status={status} />
      </div>
    </form>
  );
}