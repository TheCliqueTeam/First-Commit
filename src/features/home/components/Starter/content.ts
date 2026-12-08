import type { TerminalLine } from "../../../../types/terminal";

export const CONTRIBUTORS_COUNT = 4;

export const terminalLines: TerminalLine[] = [
  { kind: "command", text: "git init first-commit" },
  { kind: "output", text: "Initialized empty dream in ./future/.git" },
  { kind: "command", text: "git add design/ code/ ideas/" },
  { kind: "command", text: "git commit -m", quote: '"hello, world"' },
  { kind: "muted", text: "[main (root-commit) f00d001] hello, world" },
  { kind: "output", text: `${CONTRIBUTORS_COUNT} contributors, ∞ ideas` },
];

export const typingCommands: string[] = [
  "git checkout -b feature/next-chapter",
  "git add creativity/ motivation/ hardwork/",
  'git commit -m "keep building, keep growing"',
];