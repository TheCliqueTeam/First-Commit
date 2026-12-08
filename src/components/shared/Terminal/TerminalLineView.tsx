import type { TerminalLine } from "../../../types/terminal";

interface TerminalLineViewProps {
  line: TerminalLine;
}

export function TerminalLineView({ line }: TerminalLineViewProps) {
  return (
    <span className={`terminal__line terminal__line--${line.kind}`}>
      {line.kind === "command" && (
        <span className="terminal__prompt" aria-hidden="true">$</span>
      )}
      <span>
        {line.text}
        {line.kind === "command" && line.quote && (
          <> <span className="terminal__string">{line.quote}</span></>
        )}
      </span>
    </span>
  );
}