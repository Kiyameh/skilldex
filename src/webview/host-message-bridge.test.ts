import { afterEach, describe, expect, it, vi } from "vitest";
import { WEBVIEW_TO_HOST_MESSAGE_TYPES } from "../shared/index.js";
import {
  requestCreateCatalogItem,
  requestLaunchSkill,
  requestOpenCreationWizard,
  requestResetCreationWizard,
  requestSetSkillMessage,
} from "./host-message-bridge";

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

  it("posts a typed skill create request", () => {
    requestCreateCatalogItem({
      type: WEBVIEW_TO_HOST_MESSAGE_TYPES.createCatalogItem,
      kind: "skill",
      skillName: "git-commit",
      invocation: "auto",
      description: "Crea commits",
    });

    expect(postMessage).toHaveBeenCalledWith({
      type: WEBVIEW_TO_HOST_MESSAGE_TYPES.createCatalogItem,
      kind: "skill",
      skillName: "git-commit",
      invocation: "auto",
      description: "Crea commits",
    });
  });

  it("posts a typed rule create request", () => {
    requestCreateCatalogItem({
      type: WEBVIEW_TO_HOST_MESSAGE_TYPES.createCatalogItem,
      kind: "rule",
      ruleName: "Tone",
      ruleFile: "__new__",
      newFileName: "tone.mdc",
      description: "Ajusta el tono",
    });

    expect(postMessage).toHaveBeenCalledWith({
      type: WEBVIEW_TO_HOST_MESSAGE_TYPES.createCatalogItem,
      kind: "rule",
      ruleName: "Tone",
      ruleFile: "__new__",
      newFileName: "tone.mdc",
      description: "Ajusta el tono",
    });
  });

  it("posts open and reset wizard requests with kind only", () => {
    requestOpenCreationWizard("skill");
    requestResetCreationWizard("rule");

    expect(postMessage).toHaveBeenCalledWith({
      type: WEBVIEW_TO_HOST_MESSAGE_TYPES.openCreationWizard,
      kind: "skill",
    });
    expect(postMessage).toHaveBeenCalledWith({
      type: WEBVIEW_TO_HOST_MESSAGE_TYPES.resetCreationWizard,
      kind: "rule",
    });
  });
});
