import {
  NEW_RULE_FILE_TOKEN,
  isUserGlobalCatalogOriginId,
  type WebviewCreateCatalogItemMessage,
  type WorkspaceFolderSnapshot,
} from "../shared/index.js";
import {
  RULE_CREATE_BRIEFING_TEMPLATE,
  SKILL_CREATE_BRIEFING_TEMPLATE,
} from "./create-briefing-templates.js";

export const SCOPE_PLACEHOLDER = "[scope]";
export const SKILL_NAME_PLACEHOLDER = "[skillName]";
export const INVOCATION_MODE_PLACEHOLDER = "[invocationMode]";
export const INITIAL_BRIEF_PLACEHOLDER = "[initialBrief]";
export const RULE_FILE_NAME_PLACEHOLDER = "[nombreArchivo]";
export const RULE_NAME_PLACEHOLDER = "[ruleName]";
export const USER_CONFIG_SCOPE = "User config";

const PARAMETERS_HEADING = "Teniendo en cuenta estos parámetros:";
const STEPS_HEADING = "Ejecuta los siguientes pasos:";

export function originScopeFragment(selectedId: string, folderName: string | undefined): string {
  if (isUserGlobalCatalogOriginId(selectedId)) return USER_CONFIG_SCOPE;
  return folderName ?? "";
}

function replaceAllPlaceholders(template: string, replacements: Record<string, string>): string {
  return Object.entries(replacements).reduce(
    (text, [placeholder, value]) => text.replaceAll(placeholder, value),
    template,
  );
}

function selectedFolderName(snapshot: WorkspaceFolderSnapshot): string | undefined {
  return snapshot.folders.find((folder) => folder.id === snapshot.selectedId)?.name;
}

function composeOutgoingMessage(parameterLines: string[], configuredSteps: string): string {
  return `${PARAMETERS_HEADING}
${parameterLines.join("\n")}

${STEPS_HEADING}
${configuredSteps}`;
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

  if (message.kind === "skill") {
    const replacements = {
      [SCOPE_PLACEHOLDER]: scope,
      [SKILL_NAME_PLACEHOLDER]: message.skillName,
      [INVOCATION_MODE_PLACEHOLDER]: message.invocation,
      [INITIAL_BRIEF_PLACEHOLDER]: message.description,
    };
    return composeOutgoingMessage(
      [
        `- scope: ${scope}`,
        `- nombre_skill: ${message.skillName}`,
        `- modo_invocacion: ${message.invocation}`,
        `- brief_inicial: ${message.description}`,
      ],
      replaceAllPlaceholders(SKILL_CREATE_BRIEFING_TEMPLATE, replacements),
    );
  }

  const nombreArchivo = ruleFileName(message.ruleFile, message.newFileName);
  const replacements = {
    [SCOPE_PLACEHOLDER]: scope,
    [RULE_FILE_NAME_PLACEHOLDER]: nombreArchivo,
    [RULE_NAME_PLACEHOLDER]: message.ruleName,
    [INITIAL_BRIEF_PLACEHOLDER]: message.description,
  };
  return composeOutgoingMessage(
    [
      `- scope: ${scope}`,
      `- archivo: ${nombreArchivo}`,
      `- nombre_rule: ${message.ruleName}`,
      `- brief_inicial: ${message.description}`,
    ],
    replaceAllPlaceholders(RULE_CREATE_BRIEFING_TEMPLATE, replacements),
  );
}
