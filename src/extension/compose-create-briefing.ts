import {
  NEW_RULE_FILE_TOKEN,
  isUserGlobalCatalogOriginId,
  type WebviewCreateCatalogItemMessage,
  type WorkspaceFolderSnapshot,
} from "../shared/index.js";
import {
  RULE_CREATION_WIZARD_NAME,
  SKILL_CREATION_WIZARD_NAME,
} from "./creation-wizards.js";

export const USER_CONFIG_SCOPE = "User config";

const ENVELOPE_PREFIX = "Ejecuta la /";
const ENVELOPE_SUFFIX = " con estos parámetros:";

export function originScopeFragment(selectedId: string, folderName: string | undefined): string {
  if (isUserGlobalCatalogOriginId(selectedId)) return USER_CONFIG_SCOPE;
  return folderName ?? "";
}

function selectedFolderName(snapshot: WorkspaceFolderSnapshot): string | undefined {
  return snapshot.folders.find((folder) => folder.id === snapshot.selectedId)?.name;
}

function composeOutgoingMessage(wizardName: string, parameterLines: string[]): string {
  return `${ENVELOPE_PREFIX}${wizardName}${ENVELOPE_SUFFIX}
${parameterLines.join("\n")}`;
}

function ruleFileName(ruleFile: string, newFileName: string): string {
  if (ruleFile.length === 0 || ruleFile === NEW_RULE_FILE_TOKEN) return newFileName;
  return ruleFile;
}

export function composeCreateBriefing(
  message: WebviewCreateCatalogItemMessage,
  snapshot: WorkspaceFolderSnapshot,
): string {
  const scope = originScopeFragment(snapshot.selectedId, selectedFolderName(snapshot));

  if (message.kind === "skill")
    return composeOutgoingMessage(SKILL_CREATION_WIZARD_NAME, [
      `- scope: ${scope}`,
      `- nombre_skill: ${message.skillName}`,
      `- modo_invocacion: ${message.invocation}`,
      `- brief_inicial: ${message.description}`,
    ]);

  const nombreArchivo = ruleFileName(message.ruleFile, message.newFileName);
  return composeOutgoingMessage(RULE_CREATION_WIZARD_NAME, [
    `- scope: ${scope}`,
    `- archivo: ${nombreArchivo}`,
    `- nombre_rule: ${message.ruleName}`,
    `- brief_inicial: ${message.description}`,
  ]);
}
