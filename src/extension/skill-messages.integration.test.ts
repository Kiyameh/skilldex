import assert from "node:assert/strict";
import * as vscode from "vscode";
import { FOCUS_CHAT_INPUT_COMMAND, SKILLDEX_CONFIGURATION_SECTION } from "./constants.js";
import { insertTextIntoChat } from "./insert-text-into-chat.js";
import { readSkillMessages, SKILL_MESSAGES_SETTING } from "./read-skill-messages.js";
import { saveSkillMessages } from "./save-skill-messages.js";

function skilldexConfiguration(): vscode.WorkspaceConfiguration {
  return vscode.workspace.getConfiguration(SKILLDEX_CONFIGURATION_SECTION);
}

suite("SkillDex skill messages and chat launch", () => {
  teardown(async () => {
    await skilldexConfiguration().update(
      SKILL_MESSAGES_SETTING,
      undefined,
      vscode.ConfigurationTarget.Global,
    );
  });

  test("puts the text on the clipboard while focusing the chat and restores the clipboard", async () => {
    const previousClipboard = "clipboard before launch";
    await vscode.env.clipboard.writeText(previousClipboard);
    const clipboardWhenChatWasFocused: string[] = [];
    const registration = vscode.commands.registerCommand(FOCUS_CHAT_INPUT_COMMAND, async () => {
      clipboardWhenChatWasFocused.push(await vscode.env.clipboard.readText());
    });

    try {
      await insertTextIntoChat("/git-commit");
    } finally {
      registration.dispose();
    }

    assert.deepEqual(clipboardWhenChatWasFocused, ["/git-commit"]);
    assert.equal(await vscode.env.clipboard.readText(), previousClipboard);
  });

  test("restores the clipboard and rejects when the chat cannot be focused", async () => {
    const previousClipboard = "clipboard before failed launch";
    await vscode.env.clipboard.writeText(previousClipboard);
    const registration = vscode.commands.registerCommand(FOCUS_CHAT_INPUT_COMMAND, () => {
      throw new Error("chat unavailable");
    });

    try {
      await assert.rejects(insertTextIntoChat("/git-commit"), /chat unavailable/u);
    } finally {
      registration.dispose();
    }

    assert.equal(await vscode.env.clipboard.readText(), previousClipboard);
  });

  test("persists skill messages at user level and reads them back", async () => {
    await saveSkillMessages({ "git-commit": "con el nombre Andoni" });

    assert.deepEqual(readSkillMessages(skilldexConfiguration()), {
      "git-commit": "con el nombre Andoni",
    });
  });

  test("removes a key when the next messages omit it", async () => {
    await saveSkillMessages({ "git-commit": "uno", other: "dos" });
    await saveSkillMessages({ other: "dos" });

    assert.deepEqual(readSkillMessages(skilldexConfiguration()), { other: "dos" });
  });
});
