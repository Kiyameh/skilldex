import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { HOST_TO_WEBVIEW_MESSAGE_TYPES, WEBVIEW_TO_HOST_MESSAGE_TYPES } from "../shared/index.js";
import { useCreationWizard } from "./use-creation-wizard";

const postMessage = vi.fn();

vi.mock("./vscode-api", () => ({
  getVsCodeApi: () => ({
    postMessage,
    getState: () => undefined,
    setState: (state: unknown) => state,
  }),
}));

function dispatchHostMessage(data: unknown): void {
  act(() => {
    window.dispatchEvent(new MessageEvent("message", { data }));
  });
}

describe("useCreationWizard", () => {
  afterEach(() => {
    postMessage.mockReset();
  });

  it("posts an open request for the given kind", () => {
    const { result } = renderHook(() => useCreationWizard());

    act(() => {
      result.current.openCreationWizard("skill");
    });

    expect(postMessage).toHaveBeenCalledWith({
      type: WEBVIEW_TO_HOST_MESSAGE_TYPES.openCreationWizard,
      kind: "skill",
    });
  });

  it("exposes the error of a failed reset", () => {
    const { result } = renderHook(() => useCreationWizard());

    dispatchHostMessage({
      type: HOST_TO_WEBVIEW_MESSAGE_TYPES.resetCreationWizardResult,
      ok: false,
      kind: "rule",
      error: "EACCES",
    });

    expect(result.current.wizardError).toBe("EACCES");
  });
});
