import type { SkillMessages } from "../shared/index.js";

export function withSkillMessage(
  messages: SkillMessages,
  skillName: string,
  message: string,
): SkillMessages {
  const otherMessages = Object.fromEntries(
    Object.entries(messages).filter(([name]) => name !== skillName),
  );
  const trimmedMessage = message.trim();

  if (trimmedMessage.length === 0) return otherMessages;
  return { ...otherMessages, [skillName]: trimmedMessage };
}
