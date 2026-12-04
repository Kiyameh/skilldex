import { SKILL_PLACEHOLDER } from "../shared/index.js";

const DEFAULT_SKILL_LAUNCH_MESSAGE = `Usa la skill ${SKILL_PLACEHOLDER}, por favor`;

export function composeSkillLaunchText(skillName: string, message: string | undefined): string {
  const invocation = `/${skillName}`;
  const trimmedMessage = (message ?? "").trim();
  const messageToSend = trimmedMessage.length === 0 ? DEFAULT_SKILL_LAUNCH_MESSAGE : trimmedMessage;

  if (!messageToSend.includes(SKILL_PLACEHOLDER)) return `${invocation} ${messageToSend}`;

  return messageToSend.replaceAll(SKILL_PLACEHOLDER, invocation);
}
