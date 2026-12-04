export const FOCUS_CHAT_INPUT_DELAY_MS = 150;
export const CLIPBOARD_RESTORE_DELAY_MS = 100;

export interface PasteTextDependencies {
  readClipboard: () => Promise<string>;
  writeClipboard: (text: string) => Promise<void>;
  focusChatInput: () => Promise<void>;
  pasteIntoFocusedElement: () => Promise<void>;
  wait: (milliseconds: number) => Promise<void>;
}

/**
 * Cursor exposes no command that appends text to the chat that is already open, so the text
 * travels through the clipboard. The previous clipboard is always restored, even on failure.
 * The wait after focusing is needed because the chat input has no "focused" event to await.
 */
export async function pasteTextIntoCurrentChat(
  text: string,
  dependencies: PasteTextDependencies,
): Promise<void> {
  const previousClipboard = await dependencies.readClipboard();
  await dependencies.writeClipboard(text);

  try {
    await dependencies.focusChatInput();
    await dependencies.wait(FOCUS_CHAT_INPUT_DELAY_MS);
    await dependencies.pasteIntoFocusedElement();
    await dependencies.wait(CLIPBOARD_RESTORE_DELAY_MS);
  } finally {
    await dependencies.writeClipboard(previousClipboard);
  }
}
