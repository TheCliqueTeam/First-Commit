export type TerminalLine =
  | { kind: "command"; text: string; quote?: string }
  | { kind: "output" | "muted"; text: string }
  | { kind: "output" | "muted" | "error"; text: string };
