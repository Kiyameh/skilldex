import { afterEach, describe, expect, it, vi } from "vitest";
import { WEBVIEW_TO_HOST_MESSAGE_TYPES } from "../shared/index.js";
import { requestLaunchSkill, requestSetSkillMessage } from "./host-message-bridge";

const postMessage = vi.fn();

vi.mock("./vscode-api", () => ({
  getVsCodeApi: () => ({
    postMessage,
    getState: () => undefined,
    setState: (state: unknown) => state,
  }),
}));

describe("host message bridge skill requests", () => {
  afterEach(() => {
    postMessage.mockReset();
  });

  it("posts a typed launch request carrying only the skill name", () => {
    requestLaunchSkill("git-commit");

    expect(postMessage).toHaveBeenCalledWith({
      type: WEBVIEW_TO_HOST_MESSAGE_TYPES.launchSkill,
      skillName: "git-commit",
    });
  });

  it("posts a typed set message request with the skill name and text", () => {
    requestSetSkillMessage("git-commit", "con el nombre Andoni");

    expect(postMessage).toHaveBeenCalledWith({
      type: WEBVIEW_TO_HOST_MESSAGE_TYPES.setSkillMessage,
      skillName: "git-commit",
      message: "con el nombre Andoni",
    });
  });
});
