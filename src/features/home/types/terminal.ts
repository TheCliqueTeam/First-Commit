export type TerminalLine =
  | { kind: "command"; text: string; string?: string }
  | { kind: "output" | "muted"; text: string };
