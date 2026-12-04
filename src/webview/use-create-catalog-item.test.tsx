import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { HOST_TO_WEBVIEW_MESSAGE_TYPES, WEBVIEW_TO_HOST_MESSAGE_TYPES } from "../shared/index.js";
import { useCreateCatalogItem } from "./use-create-catalog-item";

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

describe("useCreateCatalogItem", () => {
  afterEach(() => {
    postMessage.mockReset();
  });

  it("requests creation with the form payload", () => {
    const { result } = renderHook(() => useCreateCatalogItem());

    act(() => {
      result.current.createCatalogItem({
        kind: "skill",
        skillName: "git-commit",
        invocation: "auto",
        description: "Crea commits",
      });
    });

    expect(postMessage).toHaveBeenCalledWith({
      type: WEBVIEW_TO_HOST_MESSAGE_TYPES.createCatalogItem,
      kind: "skill",
      skillName: "git-commit",
      invocation: "auto",
      description: "Crea commits",
    });
    expect(result.current.createError).toBeUndefined();
  });

  it("exposes the error of a failed create", () => {
    const { result } = renderHook(() => useCreateCatalogItem());

    dispatchHostMessage({
      type: HOST_TO_WEBVIEW_MESSAGE_TYPES.createCatalogItemResult,
      ok: false,
      kind: "skill",
      error: "command not found",
    });

    expect(result.current.createError).toBe("command not found");
  });

  it("clears the error after a successful create result", () => {
    const { result } = renderHook(() => useCreateCatalogItem());
    dispatchHostMessage({
      type: HOST_TO_WEBVIEW_MESSAGE_TYPES.createCatalogItemResult,
      ok: false,
      kind: "skill",
      error: "command not found",
    });

    dispatchHostMessage({
      type: HOST_TO_WEBVIEW_MESSAGE_TYPES.createCatalogItemResult,
      ok: true,
      kind: "skill",
    });

    expect(result.current.createError).toBeUndefined();
  });
});
