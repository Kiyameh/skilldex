import { describe, expect, it } from "vitest";
import {
  CLIPBOARD_RESTORE_DELAY_MS,
  FOCUS_CHAT_INPUT_DELAY_MS,
  pasteTextIntoCurrentChat,
  type PasteTextDependencies,
} from "./paste-text-into-current-chat.js";

function createFakeEnvironment(
  overrides: Partial<PasteTextDependencies> = {},
  initialClipboard = "previous clipboard",
) {
  const events: string[] = [];
  let clipboard = initialClipboard;

  const dependencies: PasteTextDependencies = {
    readClipboard: async () => clipboard,
    writeClipboard: async (text) => {
      clipboard = text;
      events.push(`write:${text}`);
    },
    focusChatInput: async () => {
      events.push("focus");
    },
    pasteIntoFocusedElement: async () => {
      events.push(`paste:${clipboard}`);
    },
    wait: async (milliseconds) => {
      events.push(`wait:${milliseconds}`);
    },
    ...overrides,
  };

  return { dependencies, events, readCurrentClipboard: () => clipboard };
}

describe("pasteTextIntoCurrentChat", () => {
  it("puts the text on the clipboard, focuses the chat, pastes, and restores the clipboard in order", async () => {
    const { dependencies, events } = createFakeEnvironment();

    await pasteTextIntoCurrentChat("/git-commit con el nombre Andoni", dependencies);

    expect(events).toEqual([
      "write:/git-commit con el nombre Andoni",
      "focus",
      `wait:${FOCUS_CHAT_INPUT_DELAY_MS}`,
      "paste:/git-commit con el nombre Andoni",
      `wait:${CLIPBOARD_RESTORE_DELAY_MS}`,
      "write:previous clipboard",
    ]);
  });

  it("leaves the previous clipboard in place afterwards", async () => {
    const { dependencies, readCurrentClipboard } = createFakeEnvironment();

    await pasteTextIntoCurrentChat("/git-commit", dependencies);

    expect(readCurrentClipboard()).toBe("previous clipboard");
  });

  it("restores an empty previous clipboard", async () => {
    const { dependencies, readCurrentClipboard } = createFakeEnvironment({}, "");

    await pasteTextIntoCurrentChat("/git-commit", dependencies);

    expect(readCurrentClipboard()).toBe("");
  });

  it("restores the clipboard and rethrows when focusing the chat fails", async () => {
    const { dependencies, events, readCurrentClipboard } = createFakeEnvironment({
      focusChatInput: async () => {
        throw new Error("focus failed");
      },
    });

    await expect(pasteTextIntoCurrentChat("/git-commit", dependencies)).rejects.toThrow(
      "focus failed",
    );

    expect(readCurrentClipboard()).toBe("previous clipboard");
    expect(events).not.toContain(`wait:${FOCUS_CHAT_INPUT_DELAY_MS}`);
  });

  it("restores the clipboard and rethrows when pasting fails", async () => {
    const { dependencies, readCurrentClipboard } = createFakeEnvironment({
      pasteIntoFocusedElement: async () => {
        throw new Error("paste failed");
      },
    });

    await expect(pasteTextIntoCurrentChat("/git-commit", dependencies)).rejects.toThrow(
      "paste failed",
    );

    expect(readCurrentClipboard()).toBe("previous clipboard");
  });
});
