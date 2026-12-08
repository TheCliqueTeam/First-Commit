import { usePrefersReducedMotion } from "../../../hooks/usePrefersReduceMotion";
import { useTypewriter } from "../../../hooks/useTypeWriter";

interface TerminalTypingPromptProps {
  commands: readonly string[];
}

export function TerminalTypingPrompt({ commands }: TerminalTypingPromptProps) {
  const reducedMotion = usePrefersReducedMotion();
  const typed = useTypewriter(commands, { enabled: !reducedMotion });

  return (
    <span className="terminal__line terminal__line--typing" aria-hidden="true">
      <span className="terminal__prompt">$</span>
      <span className="terminal__typed">
        {reducedMotion ? commands[0] ?? "" : typed}
        <span className="terminal__cursor" />
      </span>
    </span>
  );
}