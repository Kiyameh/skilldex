import * as vscode from "vscode";
import type { SkillMessages } from "../shared/index.js";
import { SKILLDEX_CONFIGURATION_SECTION } from "./constants.js";
import { SKILL_MESSAGES_SETTING } from "./read-skill-messages.js";

export async function saveSkillMessages(messages: SkillMessages): Promise<void> {
  await vscode.workspace
    .getConfiguration(SKILLDEX_CONFIGURATION_SECTION)
    .update(SKILL_MESSAGES_SETTING, messages, vscode.ConfigurationTarget.Global);
}
