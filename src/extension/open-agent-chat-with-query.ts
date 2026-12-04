import * as vscode from "vscode";
import { executeOpenAgentChatWithQuery } from "./execute-open-agent-chat-with-query.js";

export async function openAgentChatWithQuery(query: string): Promise<void> {
  await executeOpenAgentChatWithQuery(query, async (command, argument) =>
    vscode.commands.executeCommand(command, argument),
  );
}
