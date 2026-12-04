import { OPEN_NEW_AGENT_CHAT_COMMAND } from "./constants.js";

export async function executeOpenAgentChatWithQuery(
  query: string,
  executeCommand: (command: string, argument: { query: string }) => Promise<unknown>,
): Promise<void> {
  await executeCommand(OPEN_NEW_AGENT_CHAT_COMMAND, { query });
}
