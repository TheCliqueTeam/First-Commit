import { useEffect, useState } from "react";

interface TypewriterOptions {
  enabled?: boolean;
  typeMs?: number;
  holdMs?: number;
}

export function useTypewriter(
  commands: readonly string[],
  { enabled = true, typeMs = 70, holdMs = 1500 }: TypewriterOptions = {},
): string {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");

  useEffect(() => {
    const command = commands[index];
    if (!enabled || command === undefined) return;

    const isTyping = text.length < command.length;

    const id = setTimeout(
      () => {
        if (isTyping) {
          setText(command.slice(0, text.length + 1));
        } else {
          setText("");
          setIndex((i) => (i + 1) % commands.length);
        }
      },
      isTyping ? typeMs : holdMs,
    );

    return () => clearTimeout(id);
  }, [text, index, commands, enabled, typeMs, holdMs]);

  return text;
}