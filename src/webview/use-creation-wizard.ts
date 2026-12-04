import { useCallback, useEffect, useState } from "react";
import {
  HOST_TO_WEBVIEW_MESSAGE_TYPES,
  type CatalogItemKind,
} from "../shared/index.js";
import {
  requestOpenCreationWizard,
  requestResetCreationWizard,
  subscribeToHostMessages,
} from "./host-message-bridge";

export interface UseCreationWizardResult {
  wizardError: string | undefined;
  openCreationWizard: (kind: CatalogItemKind) => void;
  resetCreationWizard: (kind: CatalogItemKind) => void;
}

export function useCreationWizard(): UseCreationWizardResult {
  const [wizardError, setWizardError] = useState<string | undefined>(undefined);

  useEffect(() => {
    return subscribeToHostMessages((message) => {
      if (
        message.type !== HOST_TO_WEBVIEW_MESSAGE_TYPES.openCreationWizardResult &&
        message.type !== HOST_TO_WEBVIEW_MESSAGE_TYPES.resetCreationWizardResult
      )
        return;
      setWizardError(message.ok ? undefined : message.error);
    });
  }, []);

  const openCreationWizard = useCallback((kind: CatalogItemKind) => {
    setWizardError(undefined);
    requestOpenCreationWizard(kind);
  }, []);

  const resetCreationWizard = useCallback((kind: CatalogItemKind) => {
    setWizardError(undefined);
    requestResetCreationWizard(kind);
  }, []);

  return { wizardError, openCreationWizard, resetCreationWizard };
}
