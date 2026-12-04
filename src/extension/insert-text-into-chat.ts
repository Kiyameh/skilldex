import * as vscode from "vscode";
import { FOCUS_CHAT_INPUT_COMMAND, PASTE_COMMAND } from "./constants.js";
import { pasteTextIntoCurrentChat } from "./paste-text-into-current-chat.js";

function wait(milliseconds: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

export async function insertTextIntoChat(text: string): Promise<void> {
  await pasteTextIntoCurrentChat(text, {
    readClipboard: () => Promise.resolve(vscode.env.clipboard.readText()),
    writeClipboard: (clipboardText) =>
      Promise.resolve(vscode.env.clipboard.writeText(clipboardText)),
    focusChatInput: async () => {
      await vscode.commands.executeCommand(FOCUS_CHAT_INPUT_COMMAND);
    },
    pasteIntoFocusedElement: async () => {
      await vscode.commands.executeCommand(PASTE_COMMAND);
    },
    wait,
  });
}
