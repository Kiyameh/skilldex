import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { HOST_TO_WEBVIEW_MESSAGE_TYPES, WEBVIEW_TO_HOST_MESSAGE_TYPES } from "../shared/index.js";
import { useLaunchSkill } from "./use-launch-skill";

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

describe("useLaunchSkill", () => {
  afterEach(() => {
    postMessage.mockReset();
  });

  it("requests the launch with the skill name", () => {
    const { result } = renderHook(() => useLaunchSkill());

    act(() => {
      result.current.launchSkill("git-commit");
    });

    expect(postMessage).toHaveBeenCalledWith({
      type: WEBVIEW_TO_HOST_MESSAGE_TYPES.launchSkill,
      skillName: "git-commit",
    });
    expect(result.current.launchError).toBeUndefined();
  });

  it("exposes the error of a failed launch", () => {
    const { result } = renderHook(() => useLaunchSkill());

    dispatchHostMessage({
      type: HOST_TO_WEBVIEW_MESSAGE_TYPES.launchResult,
      ok: false,
      skillName: "git-commit",
      error: "command not found",
    });

    expect(result.current.launchError).toBe("command not found");
  });

  it("clears the error after a successful launch result", () => {
    const { result } = renderHook(() => useLaunchSkill());
    dispatchHostMessage({
      type: HOST_TO_WEBVIEW_MESSAGE_TYPES.launchResult,
      ok: false,
      skillName: "git-commit",
      error: "command not found",
    });

    dispatchHostMessage({
      type: HOST_TO_WEBVIEW_MESSAGE_TYPES.launchResult,
      ok: true,
      skillName: "git-commit",
    });

    expect(result.current.launchError).toBeUndefined();
  });

  it("clears the previous error when launching again", () => {
    const { result } = renderHook(() => useLaunchSkill());
    dispatchHostMessage({
      type: HOST_TO_WEBVIEW_MESSAGE_TYPES.launchResult,
      ok: false,
      skillName: "git-commit",
      error: "command not found",
    });

    act(() => {
      result.current.launchSkill("git-commit");
    });

    expect(result.current.launchError).toBeUndefined();
  });
});
