import { describe, expect, it, vi } from "vitest";
import { OPEN_NEW_AGENT_CHAT_COMMAND } from "./constants.js";
import { executeOpenAgentChatWithQuery } from "./execute-open-agent-chat-with-query.js";

describe("executeOpenAgentChatWithQuery", () => {
  it("calls the new-chat command with the composed query", async () => {
    const executeCommand = vi.fn(async () => undefined);

    await executeOpenAgentChatWithQuery("briefing git-commit", executeCommand);

    expect(executeCommand).toHaveBeenCalledWith(OPEN_NEW_AGENT_CHAT_COMMAND, {
      query: "briefing git-commit",
    });
  });

  it("propagates a rejected command", async () => {
    const executeCommand = vi.fn(async () => {
      throw new Error("command not found");
    });

    await expect(executeOpenAgentChatWithQuery("briefing", executeCommand)).rejects.toThrow(
      "command not found",
    );
  });
});
