import ErrorActions from "./ErrorActions";
import ErrorBadge from "./ErrorBadge";
import ErrorContent from "./ErrorContent";
import { TerminalWindow } from "../shared/Terminal/TerminalWindow";
import {
  notFoundTitle,
  notFoundLines,
  notFoundTypingCommands,
} from "./notFoundContent";
import type { ErrorButton, NotFoundProps } from "../../types/error-types";

export default function NotFound({ title, content, buttons }: NotFoundProps) {
  const allButtons: ErrorButton[] = [
    {
      link: "/",
      text: "Back to root",
      variant: "primary",
    },
    ...(buttons ?? []),
  ];

  return (
    <div className="grid">
      <section className="not-found">
        <div className="not-found-text">
          <ErrorBadge />
          <ErrorContent title={title} content={content} />
          <ErrorActions buttons={allButtons} />
        </div>

        <div className="not-found-terminal">
          <TerminalWindow
            title={notFoundTitle}
            lines={notFoundLines}
            typingCommands={notFoundTypingCommands}
          />
        </div>
      </section>
    </div>
  );
}
