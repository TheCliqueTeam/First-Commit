import ErrorActions from "./ErrorActions";
import ErrorBadge from "./ErrorBadge";
import ErrorContent from "./ErrorContent";
import { TerminalWindow } from "../../features/home/components/Starter/Terminal/TerminalWindow";
import "../../styles/layout/notFound.css";
import { notFoundTitle, notFoundLines, notFoundTypingCommands } from "./notFoundContent";
export default function NotFound() {
  return (
    <section className="not-found">
      <div className="not-found-text">
        <ErrorBadge />
        <ErrorContent />
        <ErrorActions />
      </div>
      <div className="not-found-terminal">
        <TerminalWindow
          title={notFoundTitle}
          lines={notFoundLines}
          typingCommands={notFoundTypingCommands}
        />
      </div>
    </section>
  )
}