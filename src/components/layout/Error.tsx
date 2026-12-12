import { useNavigate } from "react-router-dom";
import { TerminalWindow } from "../shared/Terminal/TerminalWindow";
import type { TerminalLine } from "../../types/terminal";

type ErrorPageProps = {
  title?: string;
  description?: string;
  onRetry?: () => void;
};

const terminalLines: TerminalLine[] = [
  { kind: "command", text: "git status" },
  { kind: "output", text: "On branch main" },
  { kind: "error", text: "error: something went wrong" },
  {
    kind: "muted",
    text: "hint: try again or return to ./root",
  },
];

const typingCommands = ["git status", "git log --oneline", "git checkout main"];

export function ErrorPage({
  title = "Something went wrong!",
  description = "An unexpected error interrupted our journey. Don't worry, your work is safe. Try again or head back to where everything started.",
  onRetry,
}: ErrorPageProps) {
  const navigate = useNavigate();

  return (
    <div className="grid">
      <main className="error-page">
        <div className="error-page__container">
          <section className="error-page__content">
            <div className="error-page__badge">
              <span>✣</span>
              <span>HEAD · 500 internal server error</span>
            </div>

            <h1>
              Error <span>500</span> —
              <br />
              {title}
            </h1>

            <p>{description}</p>

            <div className="error-page__actions">
              <button
                className="error-page__button error-page__button--primary"
                onClick={onRetry ?? (() => window.location.reload())}
              >
                Try Again
              </button>

              <button
                className="error-page__button error-page__button--secondary"
                onClick={() => navigate("/")}
              >
                Back to root
              </button>
            </div>
          </section>

          <section className="error-page__terminal">
            <TerminalWindow
              title=">_ ~/first-commit - 500"
              lines={terminalLines}
              typingCommands={typingCommands}
            />
          </section>
        </div>
      </main>
    </div>
  );
}
