import type { CatalogItem, CatalogItemKind, CatalogPayload } from "./catalog.js";
import type { SkillMessages } from "./skill-messages.js";

export const HOST_TO_WEBVIEW_MESSAGE_TYPES = {
  ready: "host/ready",
  catalog: "host/catalog",
  toggleResult: "host/toggleResult",
  openResult: "host/openResult",
  settings: "host/settings",
  workspaceFolders: "host/workspaceFolders",
  liveFeed: "host/liveFeed",
  launchResult: "host/launchResult",
  skillMessages: "host/skillMessages",
  createCatalogItemResult: "host/createCatalogItemResult",
  openCreationWizardResult: "host/openCreationWizardResult",
  resetCreationWizardResult: "host/resetCreationWizardResult",
} as const;

export const WEBVIEW_TO_HOST_MESSAGE_TYPES = {
  ready: "webview/ready",
  catalogRequest: "webview/catalogRequest",
  toggleEnabled: "webview/toggleEnabled",
  openItem: "webview/openItem",
  openSettings: "webview/openSettings",
  selectWorkspaceFolder: "webview/selectWorkspaceFolder",
  setLiveWatching: "webview/setLiveWatching",
  resetLiveFeed: "webview/resetLiveFeed",
  openLiveActivation: "webview/openLiveActivation",
  launchSkill: "webview/launchSkill",
  setSkillMessage: "webview/setSkillMessage",
  createCatalogItem: "webview/createCatalogItem",
  openCreationWizard: "webview/openCreationWizard",
  resetCreationWizard: "webview/resetCreationWizard",
} as const;

export const CREATE_CATALOG_ITEM_INVOCATIONS = ["auto", "manual"] as const;
export type CreateCatalogItemInvocation = (typeof CREATE_CATALOG_ITEM_INVOCATIONS)[number];
export const NEW_RULE_FILE_TOKEN = "__new__";

export interface SkilldexSettings {
  showSkills: boolean;
  showRules: boolean;
  showLiveArea: boolean;
}

export type HostReadyMessage = {
  type: (typeof HOST_TO_WEBVIEW_MESSAGE_TYPES)["ready"];
};

export type HostCatalogMessage = {
  type: (typeof HOST_TO_WEBVIEW_MESSAGE_TYPES)["catalog"];
  skills: CatalogPayload["skills"];
  rules: CatalogPayload["rules"];
};

export type HostToggleResultSuccessMessage = {
  type: (typeof HOST_TO_WEBVIEW_MESSAGE_TYPES)["toggleResult"];
  ok: true;
  item: CatalogItem;
};

export type HostToggleResultFailureMessage = {
  type: (typeof HOST_TO_WEBVIEW_MESSAGE_TYPES)["toggleResult"];
  ok: false;
  id: string;
  enabled: boolean;
  error: string;
};

export type HostToggleResultMessage =
  HostToggleResultSuccessMessage | HostToggleResultFailureMessage;

export type HostOpenResultSuccessMessage = {
  type: (typeof HOST_TO_WEBVIEW_MESSAGE_TYPES)["openResult"];
  ok: true;
  id: string;
};

export type HostOpenResultFailureMessage = {
  type: (typeof HOST_TO_WEBVIEW_MESSAGE_TYPES)["openResult"];
  ok: false;
  id: string;
  error: string;
};

export type HostOpenResultMessage = HostOpenResultSuccessMessage | HostOpenResultFailureMessage;

export type HostSettingsMessage = {
  type: (typeof HOST_TO_WEBVIEW_MESSAGE_TYPES)["settings"];
  showSkills: boolean;
  showRules: boolean;
  showLiveArea: boolean;
};

export const USER_GLOBAL_CATALOG_ORIGIN_ID = "skilldex:user-global";
export const USER_GLOBAL_CATALOG_ORIGIN_NAME = "Globales (usuario)";

export type WorkspaceFolderSnapshotEntry = {
  id: string;
  name: string;
  path: string;
};

export type WorkspaceFolderSnapshot = {
  folders: WorkspaceFolderSnapshotEntry[];
  selectedId: string;
};

export type HostWorkspaceFoldersMessage = {
  type: (typeof HOST_TO_WEBVIEW_MESSAGE_TYPES)["workspaceFolders"];
  folders: WorkspaceFolderSnapshotEntry[];
  selectedId: string;
};

export function isUserGlobalCatalogOriginId(id: string): boolean {
  return id === USER_GLOBAL_CATALOG_ORIGIN_ID;
}

export function userGlobalCatalogOriginEntry(homePath: string): WorkspaceFolderSnapshotEntry {
  return {
    id: USER_GLOBAL_CATALOG_ORIGIN_ID,
    name: USER_GLOBAL_CATALOG_ORIGIN_NAME,
    path: homePath,
  };
}

export type LiveFeedChip = {
  id: string;
  name: string;
  workspaceName: string;
  activatedAt: string;
};

export type LiveFeedSnapshot = {
  watching: boolean;
  chips: LiveFeedChip[];
};

export type HostLiveFeedMessage = {
  type: (typeof HOST_TO_WEBVIEW_MESSAGE_TYPES)["liveFeed"];
  watching: boolean;
  chips: LiveFeedChip[];
};

export type HostLaunchResultSuccessMessage = {
  type: (typeof HOST_TO_WEBVIEW_MESSAGE_TYPES)["launchResult"];
  ok: true;
  skillName: string;
};

export type HostLaunchResultFailureMessage = {
  type: (typeof HOST_TO_WEBVIEW_MESSAGE_TYPES)["launchResult"];
  ok: false;
  skillName: string;
  error: string;
};

export type HostLaunchResultMessage =
  HostLaunchResultSuccessMessage | HostLaunchResultFailureMessage;

export type HostSkillMessagesMessage = {
  type: (typeof HOST_TO_WEBVIEW_MESSAGE_TYPES)["skillMessages"];
  messages: SkillMessages;
};

export type HostCreateCatalogItemResultSuccessMessage = {
  type: (typeof HOST_TO_WEBVIEW_MESSAGE_TYPES)["createCatalogItemResult"];
  ok: true;
  kind: CatalogItemKind;
};

export type HostCreateCatalogItemResultFailureMessage = {
  type: (typeof HOST_TO_WEBVIEW_MESSAGE_TYPES)["createCatalogItemResult"];
  ok: false;
  kind: CatalogItemKind;
  error: string;
};

export type HostCreateCatalogItemResultMessage =
  | HostCreateCatalogItemResultSuccessMessage
  | HostCreateCatalogItemResultFailureMessage;

export type HostOpenCreationWizardResultSuccessMessage = {
  type: (typeof HOST_TO_WEBVIEW_MESSAGE_TYPES)["openCreationWizardResult"];
  ok: true;
  kind: CatalogItemKind;
};

export type HostOpenCreationWizardResultFailureMessage = {
  type: (typeof HOST_TO_WEBVIEW_MESSAGE_TYPES)["openCreationWizardResult"];
  ok: false;
  kind: CatalogItemKind;
  error: string;
};

export type HostOpenCreationWizardResultMessage =
  | HostOpenCreationWizardResultSuccessMessage
  | HostOpenCreationWizardResultFailureMessage;

export type HostResetCreationWizardResultSuccessMessage = {
  type: (typeof HOST_TO_WEBVIEW_MESSAGE_TYPES)["resetCreationWizardResult"];
  ok: true;
  kind: CatalogItemKind;
};

export type HostResetCreationWizardResultFailureMessage = {
  type: (typeof HOST_TO_WEBVIEW_MESSAGE_TYPES)["resetCreationWizardResult"];
  ok: false;
  kind: CatalogItemKind;
  error: string;
};

export type HostResetCreationWizardResultMessage =
  | HostResetCreationWizardResultSuccessMessage
  | HostResetCreationWizardResultFailureMessage;

export type HostToWebviewMessage =
  | HostReadyMessage
  | HostCatalogMessage
  | HostToggleResultMessage
  | HostOpenResultMessage
  | HostSettingsMessage
  | HostWorkspaceFoldersMessage
  | HostLiveFeedMessage
  | HostLaunchResultMessage
  | HostSkillMessagesMessage
  | HostCreateCatalogItemResultMessage
  | HostOpenCreationWizardResultMessage
  | HostResetCreationWizardResultMessage;

export type WebviewReadyMessage = {
  type: (typeof WEBVIEW_TO_HOST_MESSAGE_TYPES)["ready"];
};

export type WebviewCatalogRequestMessage = {
  type: (typeof WEBVIEW_TO_HOST_MESSAGE_TYPES)["catalogRequest"];
};

export type WebviewToggleEnabledMessage = {
  type: (typeof WEBVIEW_TO_HOST_MESSAGE_TYPES)["toggleEnabled"];
  id: string;
  enabled: boolean;
};

export type WebviewOpenItemMessage = {
  type: (typeof WEBVIEW_TO_HOST_MESSAGE_TYPES)["openItem"];
  id: string;
};

export type WebviewOpenSettingsMessage = {
  type: (typeof WEBVIEW_TO_HOST_MESSAGE_TYPES)["openSettings"];
};

export type WebviewSelectWorkspaceFolderMessage = {
  type: (typeof WEBVIEW_TO_HOST_MESSAGE_TYPES)["selectWorkspaceFolder"];
  id: string;
};

export type WebviewSetLiveWatchingMessage = {
  type: (typeof WEBVIEW_TO_HOST_MESSAGE_TYPES)["setLiveWatching"];
  watching: boolean;
};

export type WebviewResetLiveFeedMessage = {
  type: (typeof WEBVIEW_TO_HOST_MESSAGE_TYPES)["resetLiveFeed"];
};

export type WebviewOpenLiveActivationMessage = {
  type: (typeof WEBVIEW_TO_HOST_MESSAGE_TYPES)["openLiveActivation"];
  id: string;
};

export type WebviewLaunchSkillMessage = {
  type: (typeof WEBVIEW_TO_HOST_MESSAGE_TYPES)["launchSkill"];
  skillName: string;
};

export type WebviewSetSkillMessageMessage = {
  type: (typeof WEBVIEW_TO_HOST_MESSAGE_TYPES)["setSkillMessage"];
  skillName: string;
  message: string;
};

export type WebviewCreateSkillMessage = {
  type: (typeof WEBVIEW_TO_HOST_MESSAGE_TYPES)["createCatalogItem"];
  kind: "skill";
  skillName: string;
  invocation: CreateCatalogItemInvocation;
  description: string;
};

export type WebviewCreateRuleMessage = {
  type: (typeof WEBVIEW_TO_HOST_MESSAGE_TYPES)["createCatalogItem"];
  kind: "rule";
  ruleName: string;
  ruleFile: string;
  newFileName: string;
  description: string;
};

export type WebviewCreateCatalogItemMessage = WebviewCreateSkillMessage | WebviewCreateRuleMessage;

export type WebviewOpenCreationWizardMessage = {
  type: (typeof WEBVIEW_TO_HOST_MESSAGE_TYPES)["openCreationWizard"];
  kind: CatalogItemKind;
};

export type WebviewResetCreationWizardMessage = {
  type: (typeof WEBVIEW_TO_HOST_MESSAGE_TYPES)["resetCreationWizard"];
  kind: CatalogItemKind;
};

export type WebviewToHostMessage =
  | WebviewReadyMessage
  | WebviewCatalogRequestMessage
  | WebviewToggleEnabledMessage
  | WebviewOpenItemMessage
  | WebviewOpenSettingsMessage
  | WebviewSelectWorkspaceFolderMessage
  | WebviewSetLiveWatchingMessage
  | WebviewResetLiveFeedMessage
  | WebviewOpenLiveActivationMessage
  | WebviewLaunchSkillMessage
  | WebviewSetSkillMessageMessage
  | WebviewCreateCatalogItemMessage
  | WebviewOpenCreationWizardMessage
  | WebviewResetCreationWizardMessage;
