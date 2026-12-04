import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HOST_TO_WEBVIEW_MESSAGE_TYPES } from "../shared/index.js";
import { useSkillMessages } from "./use-skill-messages";

function dispatchHostMessage(data: unknown): void {
  act(() => {
    window.dispatchEvent(new MessageEvent("message", { data }));
  });
}

describe("useSkillMessages", () => {
  it("starts with no messages", () => {
    const { result } = renderHook(() => useSkillMessages());

    expect(result.current).toEqual({});
  });

  it("updates from each skill messages snapshot", () => {
    const { result } = renderHook(() => useSkillMessages());

    dispatchHostMessage({
      type: HOST_TO_WEBVIEW_MESSAGE_TYPES.skillMessages,
      messages: { "git-commit": "con el nombre Andoni" },
    });
    expect(result.current).toEqual({ "git-commit": "con el nombre Andoni" });

    dispatchHostMessage({ type: HOST_TO_WEBVIEW_MESSAGE_TYPES.skillMessages, messages: {} });
    expect(result.current).toEqual({});
  });

  it("ignores an invalid snapshot", () => {
    const { result } = renderHook(() => useSkillMessages());
    dispatchHostMessage({
      type: HOST_TO_WEBVIEW_MESSAGE_TYPES.skillMessages,
      messages: { "git-commit": "uno" },
    });

    dispatchHostMessage({
      type: HOST_TO_WEBVIEW_MESSAGE_TYPES.skillMessages,
      messages: { "git-commit": 3 },
    });

    expect(result.current).toEqual({ "git-commit": "uno" });
  });
});
