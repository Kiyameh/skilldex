import {
  isUserGlobalCatalogOriginId,
  type WorkspaceFolderSnapshotEntry,
} from "../shared/index.js";

export function isGlobalCatalogOrigin(folder: WorkspaceFolderSnapshotEntry | undefined): boolean {
  return folder !== undefined && isUserGlobalCatalogOriginId(folder.id);
}

export function skillCreationOriginSentence(
  folder: WorkspaceFolderSnapshotEntry | undefined,
): string {
  if (isGlobalCatalogOrigin(folder)) return "Vas a crear una skill global";
  return `Vas a crear una skill en el repositorio ${folder?.name ?? ""}`;
}

export function ruleCreationOriginSentence(
  folder: WorkspaceFolderSnapshotEntry | undefined,
): string {
  if (isGlobalCatalogOrigin(folder)) return "Vas a crear una regla global";
  return `Vas a crear una regla nueva en el repositorio ${folder?.name ?? ""}`;
}
