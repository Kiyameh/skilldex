import assert from "node:assert/strict";
import { OPEN_NEW_AGENT_CHAT_COMMAND } from "./constants.js";
import { executeOpenAgentChatWithQuery } from "./execute-open-agent-chat-with-query.js";
import { composeCreateBriefing } from "./compose-create-briefing.js";
import { USER_GLOBAL_CATALOG_ORIGIN_ID, userGlobalCatalogOriginEntry } from "../shared/index.js";

suite("SkillDex create catalog item briefing", () => {
  test("composed query is passed to workbench.action.chat.open", async () => {
    const snapshot = {
      folders: [userGlobalCatalogOriginEntry("/tmp/home")],
      selectedId: USER_GLOBAL_CATALOG_ORIGIN_ID,
    };
    const query = composeCreateBriefing(
      {
        type: "webview/createCatalogItem",
        kind: "skill",
        skillName: "git-commit",
        invocation: "auto",
        description: "Crea commits",
      },
      snapshot,
    );

    assert.match(query, /\/skill-creation-wizard/u);
    assert.match(query, /git-commit/u);
    assert.match(query, /User config/u);
    assert.match(query, /Crea commits/u);
    assert.equal(query.includes("Ejecuta los siguientes pasos:"), false);

    const received: Array<{ query: string }> = [];
    await executeOpenAgentChatWithQuery(query, async (command, argument) => {
      assert.equal(command, OPEN_NEW_AGENT_CHAT_COMMAND);
      received.push(argument);
      return undefined;
    });

    assert.deepEqual(received, [{ query }]);
    assert.ok(!received[0]?.query.includes("[skillName]"));
  });
});
