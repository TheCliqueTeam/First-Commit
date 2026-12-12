import ChatwootCard from "./ChatwootCard";
import ComposeForm from "./ComposeForm";
import DirectEmailCard from "./DirectEmailCard";
import EmailHeader from "./EmailHeader";
import StatusPill from "./StatusPill";

export default function Email() {
  return (
    <div className="grid">
      <main className="email-page">
        <div className="email-page__inner" aria-labelledby="email-page-title">
          <EmailHeader />

          <div className="email-page__layout">
            <ComposeForm />

            <aside
              className="email-page__side"
              aria-label="Other ways to reach us"
            >
              <DirectEmailCard />
              <ChatwootCard />
              <StatusPill />
            </aside>
          </div>
        </div>
      </main>
    </div>
  );
}
