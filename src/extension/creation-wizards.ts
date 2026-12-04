import { access, cp, rm } from "node:fs/promises";
import path from "node:path";
import type { CatalogItemKind } from "../shared/index.js";
import { SKILL_FILE_NAME } from "./catalog-paths.js";

export const SKILL_CREATION_WIZARD_NAME = "skill-creation-wizard";
export const RULE_CREATION_WIZARD_NAME = "rule-creation-wizard";
export const CREATION_WIZARD_NAMES = [
  SKILL_CREATION_WIZARD_NAME,
  RULE_CREATION_WIZARD_NAME,
] as const;
export type CreationWizardName = (typeof CREATION_WIZARD_NAMES)[number];

export const FACTORY_WIZARDS_DIRECTORY_SEGMENTS = ["media", "creation-wizards"] as const;
const CURSOR_DIRECTORY_NAME = ".cursor";
const SKILLS_DIRECTORY_NAME = "skills";

export function creationWizardNameForKind(kind: CatalogItemKind): CreationWizardName {
  if (kind === "skill") return SKILL_CREATION_WIZARD_NAME;
  return RULE_CREATION_WIZARD_NAME;
}

export function factoryWizardsDirectory(extensionPath: string): string {
  return path.join(extensionPath, ...FACTORY_WIZARDS_DIRECTORY_SEGMENTS);
}

export function userCreationWizardDirectory(
  homeDirectory: string,
  name: CreationWizardName,
): string {
  return path.join(homeDirectory, CURSOR_DIRECTORY_NAME, SKILLS_DIRECTORY_NAME, name);
}

export function userCreationWizardSkillPath(
  homeDirectory: string,
  name: CreationWizardName,
): string {
  return path.join(userCreationWizardDirectory(homeDirectory, name), SKILL_FILE_NAME);
}

export function factoryCreationWizardDirectory(
  factoryRoot: string,
  name: CreationWizardName,
): string {
  return path.join(factoryRoot, name);
}

async function skillFileExists(skillPath: string): Promise<boolean> {
  try {
    await access(skillPath);
    return true;
  } catch {
    return false;
  }
}

async function copyFactoryWizard(
  factoryRoot: string,
  homeDirectory: string,
  name: CreationWizardName,
): Promise<void> {
  await cp(
    factoryCreationWizardDirectory(factoryRoot, name),
    userCreationWizardDirectory(homeDirectory, name),
    { recursive: true },
  );
}

export async function seedMissingCreationWizard(
  homeDirectory: string,
  factoryRoot: string,
  name: CreationWizardName,
): Promise<void> {
  if (await skillFileExists(userCreationWizardSkillPath(homeDirectory, name))) return;
  await copyFactoryWizard(factoryRoot, homeDirectory, name);
}

export async function seedMissingCreationWizards(
  homeDirectory: string,
  factoryRoot: string,
): Promise<void> {
  for (const name of CREATION_WIZARD_NAMES)
    await seedMissingCreationWizard(homeDirectory, factoryRoot, name);
}

export async function resetCreationWizard(
  homeDirectory: string,
  factoryRoot: string,
  name: CreationWizardName,
): Promise<void> {
  await rm(userCreationWizardDirectory(homeDirectory, name), { recursive: true, force: true });
  await copyFactoryWizard(factoryRoot, homeDirectory, name);
}
