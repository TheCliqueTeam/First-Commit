interface ChatwootWidget {
  toggle: (state?: "open" | "close") => void;
}

export function openChatwoot(): void {
  const chatwoot = (window as unknown as { $chatwoot?: ChatwootWidget }).$chatwoot;
  chatwoot?.toggle("open");
}
