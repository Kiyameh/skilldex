import {
  USER_GLOBAL_CATALOG_ORIGIN_NAME,
  isUserGlobalCatalogOriginId,
  type WorkspaceFolderSnapshotEntry,
} from "../shared/index.js";

const WORKSPACE_ORIGIN_PREFIX = "repo: ";

export function workspaceFolderOptionLabel(
  folder: WorkspaceFolderSnapshotEntry,
  folders: readonly WorkspaceFolderSnapshotEntry[],
): string {
  if (isUserGlobalCatalogOriginId(folder.id)) return USER_GLOBAL_CATALOG_ORIGIN_NAME;

  const label = `${WORKSPACE_ORIGIN_PREFIX}${folder.name}`;
  const duplicated =
    folders.filter(
      (entry) => !isUserGlobalCatalogOriginId(entry.id) && entry.name === folder.name,
    ).length > 1;
  if (!duplicated) return label;

  const parent = parentDirectoryName(folder.path);
  if (parent === "") return folder.path;
  return `${label} (${parent})`;
}

function parentDirectoryName(folderPath: string): string {
  const normalized = folderPath.replaceAll("\\", "/").replace(/\/+$/u, "");
  const nameSeparator = normalized.lastIndexOf("/");
  if (nameSeparator < 0) return "";

  const parent = normalized.slice(0, nameSeparator);
  if (parent === "") return "";

  const parentSeparator = parent.lastIndexOf("/");
  return parentSeparator < 0 ? parent : parent.slice(parentSeparator + 1);
}
