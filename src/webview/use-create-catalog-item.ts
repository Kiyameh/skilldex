import { useCallback, useEffect, useState } from "react";
import {
  HOST_TO_WEBVIEW_MESSAGE_TYPES,
  WEBVIEW_TO_HOST_MESSAGE_TYPES,
  type WebviewCreateRuleMessage,
  type WebviewCreateSkillMessage,
} from "../shared/index.js";
import { requestCreateCatalogItem, subscribeToHostMessages } from "./host-message-bridge";

export type CreateCatalogItemPayload =
  | Omit<WebviewCreateSkillMessage, "type">
  | Omit<WebviewCreateRuleMessage, "type">;

export interface UseCreateCatalogItemResult {
  createError: string | undefined;
  createCatalogItem: (payload: CreateCatalogItemPayload) => void;
}

export function useCreateCatalogItem(): UseCreateCatalogItemResult {
  const [createError, setCreateError] = useState<string | undefined>(undefined);

  useEffect(() => {
    return subscribeToHostMessages((message) => {
      if (message.type !== HOST_TO_WEBVIEW_MESSAGE_TYPES.createCatalogItemResult) return;
      setCreateError(message.ok ? undefined : message.error);
    });
  }, []);

  const createCatalogItem = useCallback((payload: CreateCatalogItemPayload) => {
    setCreateError(undefined);
    if (payload.kind === "skill") {
      requestCreateCatalogItem({
        type: WEBVIEW_TO_HOST_MESSAGE_TYPES.createCatalogItem,
        kind: "skill",
        skillName: payload.skillName,
        invocation: payload.invocation,
        description: payload.description,
      });
      return;
    }
    requestCreateCatalogItem({
      type: WEBVIEW_TO_HOST_MESSAGE_TYPES.createCatalogItem,
      kind: "rule",
      ruleName: payload.ruleName,
      ruleFile: payload.ruleFile,
      newFileName: payload.newFileName,
      description: payload.description,
    });
  }, []);

  return { createError, createCatalogItem };
}
