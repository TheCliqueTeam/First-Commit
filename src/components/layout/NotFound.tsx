import ErrorActions from "./ErrorActions";
import ErrorBadge from "./ErrorBadge";
import ErrorContent from "./ErrorContent";
import { TerminalWindow } from "../../features/home/components/Starter/Terminal/TerminalWindow";
import "../../styles/layout/notFound.css";
import {
  notFoundTitle,
  notFoundLines,
  notFoundTypingCommands,
} from "./notFoundContent";

type notFoundProps = {
  page: string;
  content: string
}

export default function NotFound({page, content}: notFoundProps) {
  return (
    <section className="not-found">
      <div className="not-found-text">
        <ErrorBadge />
        {page === "not found" ? (
          <>
            <ErrorContent title="Commit" content={content} />
            <ErrorActions
              link={["/", "/projects"]}
              buttonText={["Back to root", "See our projects"]}
            />
          </>
        ) : (
          <>
            <ErrorContent title="Resume" content={content} />
            <ErrorActions
              link={["/", "/contributors"]}
              buttonText={["Back to root", "See contributors"]}
            />
          </>
        )}
      </div>
      <div className="not-found-terminal">
        <TerminalWindow
          title={notFoundTitle}
          lines={notFoundLines}
          typingCommands={notFoundTypingCommands}
        />
      </div>
    </section>
  );
}
