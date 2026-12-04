import type { SkillMessages } from "../shared/index.js";
import type { SkilldexConfiguration } from "./read-skilldex-settings.js";

export const SKILL_MESSAGES_SETTING = "skillMessages";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function coerceSkillMessages(value: unknown): SkillMessages {
  if (!isRecord(value)) return {};

  const messages: SkillMessages = {};
  for (const [skillName, message] of Object.entries(value)) {
    if (typeof message === "string") messages[skillName] = message;
  }
  return messages;
}

export function readSkillMessages(configuration: SkilldexConfiguration): SkillMessages {
  return coerceSkillMessages(configuration.get(SKILL_MESSAGES_SETTING));
}
