import { CATALOG_ITEM_KINDS, type CatalogItem, type CatalogItemKind } from "./catalog.js";
import {
  CREATE_CATALOG_ITEM_INVOCATIONS,
  HOST_TO_WEBVIEW_MESSAGE_TYPES,
  WEBVIEW_TO_HOST_MESSAGE_TYPES,
  type CreateCatalogItemInvocation,
  type HostCatalogMessage,
  type HostCreateCatalogItemResultMessage,
  type HostOpenCreationWizardResultMessage,
  type HostResetCreationWizardResultMessage,
  type HostLaunchResultMessage,
  type HostLiveFeedMessage,
  type HostOpenResultMessage,
  type HostSettingsMessage,
  type HostSkillMessagesMessage,
  type HostToggleResultMessage,
  type HostToWebviewMessage,
  type HostWorkspaceFoldersMessage,
  type LiveFeedChip,
  type WebviewCreateCatalogItemMessage,
  type WebviewLaunchSkillMessage,
  type WebviewOpenCreationWizardMessage,
  type WebviewResetCreationWizardMessage,
  type WebviewOpenItemMessage,
  type WebviewOpenLiveActivationMessage,
  type WebviewResetLiveFeedMessage,
  type WebviewSelectWorkspaceFolderMessage,
  type WebviewSetLiveWatchingMessage,
  type WebviewSetSkillMessageMessage,
  type WebviewToHostMessage,
  type WebviewToggleEnabledMessage,
  USER_GLOBAL_CATALOG_ORIGIN_ID,
  type WorkspaceFolderSnapshotEntry,
} from "./messages.js";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isCatalogItemKind(value: unknown): value is CatalogItemKind {
  return typeof value === "string" && (CATALOG_ITEM_KINDS as readonly string[]).includes(value);
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((entry) => typeof entry === "string");
}

function isNonNegativeInteger(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= 0;
}

export function isCatalogItem(value: unknown): value is CatalogItem {
  if (!isRecord(value)) return false;
  if (typeof value["id"] !== "string") return false;
  if (!isCatalogItemKind(value["kind"])) return false;
  if (typeof value["path"] !== "string") return false;
  if (typeof value["enabled"] !== "boolean") return false;
  if (value["title"] !== undefined && typeof value["title"] !== "string") return false;
  if (value["description"] !== undefined && typeof value["description"] !== "string") return false;
  if (value["globs"] !== undefined && !isStringArray(value["globs"])) return false;
  if (value["sections"] !== undefined && !isStringArray(value["sections"])) return false;
  if (value["version"] !== undefined && typeof value["version"] !== "string") return false;
  if (value["category"] !== undefined && typeof value["category"] !== "string") return false;
  if (value["characterCount"] !== undefined && !isNonNegativeInteger(value["characterCount"]))
    return false;
  return true;
}

function isCatalogItemArray(value: unknown): value is CatalogItem[] {
  return Array.isArray(value) && value.every(isCatalogItem);
}

function isHostCatalogMessage(value: Record<string, unknown>): value is HostCatalogMessage {
  if (value["type"] !== HOST_TO_WEBVIEW_MESSAGE_TYPES.catalog) return false;
  return isCatalogItemArray(value["skills"]) && isCatalogItemArray(value["rules"]);
}

function isHostToggleResultMessage(
  value: Record<string, unknown>,
): value is HostToggleResultMessage {
  if (value["type"] !== HOST_TO_WEBVIEW_MESSAGE_TYPES.toggleResult) return false;
  if (value["ok"] === true) return isCatalogItem(value["item"]);
  if (value["ok"] !== false) return false;
  return (
    typeof value["id"] === "string" &&
    typeof value["enabled"] === "boolean" &&
    typeof value["error"] === "string"
  );
}

function isWebviewToggleEnabledMessage(
  value: Record<string, unknown>,
): value is WebviewToggleEnabledMessage {
  return (
    value["type"] === WEBVIEW_TO_HOST_MESSAGE_TYPES.toggleEnabled &&
    typeof value["id"] === "string" &&
    typeof value["enabled"] === "boolean"
  );
}

function isHostOpenResultMessage(value: Record<string, unknown>): value is HostOpenResultMessage {
  if (value["type"] !== HOST_TO_WEBVIEW_MESSAGE_TYPES.openResult) return false;
  if (typeof value["id"] !== "string") return false;
  if (value["ok"] === true) return true;
  if (value["ok"] !== false) return false;
  return typeof value["error"] === "string";
}

function isWebviewOpenItemMessage(value: Record<string, unknown>): value is WebviewOpenItemMessage {
  return (
    value["type"] === WEBVIEW_TO_HOST_MESSAGE_TYPES.openItem && typeof value["id"] === "string"
  );
}

function isWorkspaceFolderSnapshotEntry(value: unknown): value is WorkspaceFolderSnapshotEntry {
  if (!isRecord(value)) return false;
  return (
    typeof value["id"] === "string" &&
    typeof value["name"] === "string" &&
    typeof value["path"] === "string"
  );
}

function isHostWorkspaceFoldersMessage(
  value: Record<string, unknown>,
): value is HostWorkspaceFoldersMessage {
  if (value["type"] !== HOST_TO_WEBVIEW_MESSAGE_TYPES.workspaceFolders) return false;
  if (!Array.isArray(value["folders"]) || !value["folders"].every(isWorkspaceFolderSnapshotEntry))
    return false;
  const lastFolder = value["folders"][value["folders"].length - 1];
  if (lastFolder === undefined || lastFolder.id !== USER_GLOBAL_CATALOG_ORIGIN_ID) return false;
  if (typeof value["selectedId"] !== "string") return false;
  return value["folders"].some((folder) => folder.id === value["selectedId"]);
}

function isWebviewSelectWorkspaceFolderMessage(
  value: Record<string, unknown>,
): value is WebviewSelectWorkspaceFolderMessage {
  return (
    value["type"] === WEBVIEW_TO_HOST_MESSAGE_TYPES.selectWorkspaceFolder &&
    typeof value["id"] === "string"
  );
}

function isHostSettingsMessage(value: Record<string, unknown>): value is HostSettingsMessage {
  return (
    value["type"] === HOST_TO_WEBVIEW_MESSAGE_TYPES.settings &&
    typeof value["showSkills"] === "boolean" &&
    typeof value["showRules"] === "boolean" &&
    typeof value["showLiveArea"] === "boolean"
  );
}

function isActivatedAt(value: unknown): value is string {
  return typeof value === "string" && !Number.isNaN(Date.parse(value));
}

function isLiveFeedChip(value: unknown): value is LiveFeedChip {
  if (!isRecord(value)) return false;
  return (
    typeof value["id"] === "string" &&
    typeof value["name"] === "string" &&
    typeof value["workspaceName"] === "string" &&
    isActivatedAt(value["activatedAt"])
  );
}

function isHostLiveFeedMessage(value: Record<string, unknown>): value is HostLiveFeedMessage {
  if (value["type"] !== HOST_TO_WEBVIEW_MESSAGE_TYPES.liveFeed) return false;
  if (typeof value["watching"] !== "boolean") return false;
  return Array.isArray(value["chips"]) && value["chips"].every(isLiveFeedChip);
}

function hasOnlyKeys(value: Record<string, unknown>, keys: readonly string[]): boolean {
  return Object.keys(value).every((key) => keys.includes(key));
}

function isWebviewSetLiveWatchingMessage(
  value: Record<string, unknown>,
): value is WebviewSetLiveWatchingMessage {
  return (
    value["type"] === WEBVIEW_TO_HOST_MESSAGE_TYPES.setLiveWatching &&
    typeof value["watching"] === "boolean" &&
    hasOnlyKeys(value, ["type", "watching"])
  );
}

function isWebviewOpenLiveActivationMessage(
  value: Record<string, unknown>,
): value is WebviewOpenLiveActivationMessage {
  return (
    value["type"] === WEBVIEW_TO_HOST_MESSAGE_TYPES.openLiveActivation &&
    typeof value["id"] === "string" &&
    hasOnlyKeys(value, ["type", "id"])
  );
}

function isWebviewResetLiveFeedMessage(
  value: Record<string, unknown>,
): value is WebviewResetLiveFeedMessage {
  return (
    value["type"] === WEBVIEW_TO_HOST_MESSAGE_TYPES.resetLiveFeed && hasOnlyKeys(value, ["type"])
  );
}

function isStringRecord(value: unknown): value is Record<string, string> {
  if (!isRecord(value)) return false;
  return Object.values(value).every((entry) => typeof entry === "string");
}

function isHostLaunchResultMessage(
  value: Record<string, unknown>,
): value is HostLaunchResultMessage {
  if (value["type"] !== HOST_TO_WEBVIEW_MESSAGE_TYPES.launchResult) return false;
  if (typeof value["skillName"] !== "string") return false;
  if (value["ok"] === true) return true;
  if (value["ok"] !== false) return false;
  return typeof value["error"] === "string";
}

function isHostSkillMessagesMessage(
  value: Record<string, unknown>,
): value is HostSkillMessagesMessage {
  return (
    value["type"] === HOST_TO_WEBVIEW_MESSAGE_TYPES.skillMessages &&
    isStringRecord(value["messages"])
  );
}

function isWebviewLaunchSkillMessage(
  value: Record<string, unknown>,
): value is WebviewLaunchSkillMessage {
  return (
    value["type"] === WEBVIEW_TO_HOST_MESSAGE_TYPES.launchSkill &&
    typeof value["skillName"] === "string" &&
    hasOnlyKeys(value, ["type", "skillName"])
  );
}

function isWebviewSetSkillMessageMessage(
  value: Record<string, unknown>,
): value is WebviewSetSkillMessageMessage {
  return (
    value["type"] === WEBVIEW_TO_HOST_MESSAGE_TYPES.setSkillMessage &&
    typeof value["skillName"] === "string" &&
    typeof value["message"] === "string" &&
    hasOnlyKeys(value, ["type", "skillName", "message"])
  );
}

function isCreateCatalogItemInvocation(value: unknown): value is CreateCatalogItemInvocation {
  return (
    typeof value === "string" &&
    (CREATE_CATALOG_ITEM_INVOCATIONS as readonly string[]).includes(value)
  );
}

function isHostCreateCatalogItemResultMessage(
  value: Record<string, unknown>,
): value is HostCreateCatalogItemResultMessage {
  if (value["type"] !== HOST_TO_WEBVIEW_MESSAGE_TYPES.createCatalogItemResult) return false;
  if (!isCatalogItemKind(value["kind"])) return false;
  if (value["ok"] === true) return true;
  if (value["ok"] !== false) return false;
  return typeof value["error"] === "string";
}

function isCreationWizardKindMessage(
  value: Record<string, unknown>,
  type: string,
): boolean {
  return (
    value["type"] === type &&
    isCatalogItemKind(value["kind"]) &&
    hasOnlyKeys(value, ["type", "kind"])
  );
}

function isCreationWizardResultMessage(
  value: Record<string, unknown>,
  type: string,
): boolean {
  if (value["type"] !== type) return false;
  if (!isCatalogItemKind(value["kind"])) return false;
  if (value["ok"] === true) return true;
  if (value["ok"] !== false) return false;
  return typeof value["error"] === "string";
}

function isHostOpenCreationWizardResultMessage(
  value: Record<string, unknown>,
): value is HostOpenCreationWizardResultMessage {
  return isCreationWizardResultMessage(
    value,
    HOST_TO_WEBVIEW_MESSAGE_TYPES.openCreationWizardResult,
  );
}

function isHostResetCreationWizardResultMessage(
  value: Record<string, unknown>,
): value is HostResetCreationWizardResultMessage {
  return isCreationWizardResultMessage(
    value,
    HOST_TO_WEBVIEW_MESSAGE_TYPES.resetCreationWizardResult,
  );
}

function isWebviewOpenCreationWizardMessage(
  value: Record<string, unknown>,
): value is WebviewOpenCreationWizardMessage {
  return isCreationWizardKindMessage(value, WEBVIEW_TO_HOST_MESSAGE_TYPES.openCreationWizard);
}

function isWebviewResetCreationWizardMessage(
  value: Record<string, unknown>,
): value is WebviewResetCreationWizardMessage {
  return isCreationWizardKindMessage(value, WEBVIEW_TO_HOST_MESSAGE_TYPES.resetCreationWizard);
}

function isWebviewCreateCatalogItemMessage(
  value: Record<string, unknown>,
): value is WebviewCreateCatalogItemMessage {
  if (value["type"] !== WEBVIEW_TO_HOST_MESSAGE_TYPES.createCatalogItem) return false;
  if (typeof value["description"] !== "string") return false;
  if (value["kind"] === "skill") {
    return (
      typeof value["skillName"] === "string" &&
      isCreateCatalogItemInvocation(value["invocation"]) &&
      hasOnlyKeys(value, ["type", "kind", "skillName", "invocation", "description"])
    );
  }
  if (value["kind"] !== "rule") return false;
  return (
    typeof value["ruleName"] === "string" &&
    typeof value["ruleFile"] === "string" &&
    typeof value["newFileName"] === "string" &&
    hasOnlyKeys(value, ["type", "kind", "ruleName", "ruleFile", "newFileName", "description"])
  );
}

export function isHostToWebviewMessage(value: unknown): value is HostToWebviewMessage {
  if (!isRecord(value)) return false;
  if (value["type"] === HOST_TO_WEBVIEW_MESSAGE_TYPES.ready) return true;
  if (isHostCatalogMessage(value)) return true;
  if (isHostToggleResultMessage(value)) return true;
  if (isHostOpenResultMessage(value)) return true;
  if (isHostSettingsMessage(value)) return true;
  if (isHostLiveFeedMessage(value)) return true;
  if (isHostLaunchResultMessage(value)) return true;
  if (isHostSkillMessagesMessage(value)) return true;
  if (isHostCreateCatalogItemResultMessage(value)) return true;
  if (isHostOpenCreationWizardResultMessage(value)) return true;
  if (isHostResetCreationWizardResultMessage(value)) return true;
  return isHostWorkspaceFoldersMessage(value);
}

export function isWebviewToHostMessage(value: unknown): value is WebviewToHostMessage {
  if (!isRecord(value)) return false;
  if (value["type"] === WEBVIEW_TO_HOST_MESSAGE_TYPES.ready) return true;
  if (value["type"] === WEBVIEW_TO_HOST_MESSAGE_TYPES.catalogRequest) return true;
  if (value["type"] === WEBVIEW_TO_HOST_MESSAGE_TYPES.openSettings) return true;
  if (isWebviewToggleEnabledMessage(value)) return true;
  if (isWebviewOpenItemMessage(value)) return true;
  if (isWebviewSetLiveWatchingMessage(value)) return true;
  if (isWebviewResetLiveFeedMessage(value)) return true;
  if (isWebviewOpenLiveActivationMessage(value)) return true;
  if (isWebviewLaunchSkillMessage(value)) return true;
  if (isWebviewSetSkillMessageMessage(value)) return true;
  if (isWebviewCreateCatalogItemMessage(value)) return true;
  if (isWebviewOpenCreationWizardMessage(value)) return true;
  if (isWebviewResetCreationWizardMessage(value)) return true;
  return isWebviewSelectWorkspaceFolderMessage(value);
}
