import type { TerminalLine } from "../../../types/terminal";
import { TerminalLineView } from "./TerminalLineView";
import { TerminalTypingPrompt } from "./TerminalTypingPrompt";
import "../../../../../styles/homepage/starter/terminal.css";
import { WindowControls } from "./WindowControls";

interface TerminalWindowProps {
  title: string;
  lines: TerminalLine[];
  typingCommands: readonly string[];
}

export function TerminalWindow({ title, lines, typingCommands }: TerminalWindowProps) {
  return (
    <figure className="terminal">
      <figcaption className="terminal__bar">
        <WindowControls />
        {title}
      </figcaption>

      <pre className="terminal__screen">
        <code className="terminal__code">
          {lines.map((line, i) => (
            <TerminalLineView key={i} line={line} />
          ))}
          <TerminalTypingPrompt commands={typingCommands} />
        </code>
      </pre>
    </figure>
  );
}