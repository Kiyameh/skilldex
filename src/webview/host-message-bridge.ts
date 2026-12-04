import {
  HOST_TO_WEBVIEW_MESSAGE_TYPES,
  WEBVIEW_TO_HOST_MESSAGE_TYPES,
  isHostToWebviewMessage,
  type HostToWebviewMessage,
  type CatalogItemKind,
  type WebviewCreateCatalogItemMessage,
  type WebviewToHostMessage,
} from "../shared/index.js";
import { getVsCodeApi } from "./vscode-api";

export function postToHost(message: WebviewToHostMessage): void {
  getVsCodeApi().postMessage(message);
}

export function subscribeToHostMessages(
  onMessage: (message: HostToWebviewMessage) => void,
): () => void {
  const listener = (event: MessageEvent<unknown>): void => {
    if (!isHostToWebviewMessage(event.data)) return;
    onMessage(event.data);
  };

  window.addEventListener("message", listener);
  return () => window.removeEventListener("message", listener);
}

export function replyToHostReady(message: HostToWebviewMessage): void {
  if (message.type !== HOST_TO_WEBVIEW_MESSAGE_TYPES.ready) return;
  postToHost({ type: WEBVIEW_TO_HOST_MESSAGE_TYPES.ready });
}

export function requestCatalog(): void {
  postToHost({ type: WEBVIEW_TO_HOST_MESSAGE_TYPES.catalogRequest });
}

export function requestToggleEnabled(id: string, enabled: boolean): void {
  postToHost({ type: WEBVIEW_TO_HOST_MESSAGE_TYPES.toggleEnabled, id, enabled });
}

export function requestOpenItem(id: string): void {
  postToHost({ type: WEBVIEW_TO_HOST_MESSAGE_TYPES.openItem, id });
}

export function requestOpenLiveActivation(id: string): void {
  postToHost({ type: WEBVIEW_TO_HOST_MESSAGE_TYPES.openLiveActivation, id });
}

export function requestOpenSettings(): void {
  postToHost({ type: WEBVIEW_TO_HOST_MESSAGE_TYPES.openSettings });
}

export function requestSelectWorkspaceFolder(id: string): void {
  postToHost({ type: WEBVIEW_TO_HOST_MESSAGE_TYPES.selectWorkspaceFolder, id });
}

export function requestSetLiveWatching(watching: boolean): void {
  postToHost({ type: WEBVIEW_TO_HOST_MESSAGE_TYPES.setLiveWatching, watching });
}

export function requestResetLiveFeed(): void {
  postToHost({ type: WEBVIEW_TO_HOST_MESSAGE_TYPES.resetLiveFeed });
}

export function requestLaunchSkill(skillName: string): void {
  postToHost({ type: WEBVIEW_TO_HOST_MESSAGE_TYPES.launchSkill, skillName });
}

export function requestSetSkillMessage(skillName: string, message: string): void {
  postToHost({ type: WEBVIEW_TO_HOST_MESSAGE_TYPES.setSkillMessage, skillName, message });
}

export function requestCreateCatalogItem(message: WebviewCreateCatalogItemMessage): void {
  postToHost(message);
}

export function requestOpenCreationWizard(kind: CatalogItemKind): void {
  postToHost({ type: WEBVIEW_TO_HOST_MESSAGE_TYPES.openCreationWizard, kind });
}

export function requestResetCreationWizard(kind: CatalogItemKind): void {
  postToHost({ type: WEBVIEW_TO_HOST_MESSAGE_TYPES.resetCreationWizard, kind });
}
