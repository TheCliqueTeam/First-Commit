import type { TerminalLine } from "../../features/home/types/terminal";

export const notFoundTitle = ">_ ~/first-commit - 404";

export const notFoundLines: TerminalLine[] = [
  { kind: "command", text: "git checkout /unknown-route" },
  { kind: "error", text: "error: pathspec 'unknown-route' did not match" },
  { kind: "error", text: "any file(s) known to git" },
  { kind: "command", text: "git status" },
  { kind: "output", text: "On branch main — 404: nothing at this path" },
  { kind: "muted", text: "hint: return to ./root or browse ./projects" },
];

export const notFoundTypingCommands: string[] =  [
  "git checkout -b new-beginning",
  'git commit -m "lost today, found tomorrow"',
  "git restore --source=nowhere",
  "warning: this path leads nowhere",
  "404: nothing to see here"
];