import type { Disposable, Memento, Uri, WorkspaceFolder } from "vscode";
import {
  isUserGlobalCatalogOriginId,
  userGlobalCatalogOriginEntry,
  type WorkspaceFolderSnapshot,
} from "../shared/index.js";

export const SELECTED_WORKSPACE_FOLDER_STATE_KEY = "skilldex.selectedWorkspaceFolder";

export interface CatalogAnalysisRoot {
  fsPath: string;
  uri: Uri;
  useDefaultCursorDirectory: boolean;
}

export interface SelectedWorkspaceFolderChange {
  selectionChanged: boolean;
}

export interface SelectedWorkspaceFolder {
  getSnapshot: () => WorkspaceFolderSnapshot;
  getSelectedFolder: () => WorkspaceFolder | undefined;
  getAnalysisRoot: () => CatalogAnalysisRoot;
  select: (id: string) => void;
  onDidChange: (listener: (change: SelectedWorkspaceFolderChange) => void) => Disposable;
  dispose: () => void;
}

export interface SelectedWorkspaceFolderOptions {
  getWorkspaceFolders: () => readonly WorkspaceFolder[];
  getUserHomePath: () => string;
  workspaceState: Memento;
  onDidChangeWorkspaceFolders: (listener: () => void) => Disposable;
}

function fileUri(fsPath: string): Uri {
  return {
    fsPath,
    scheme: "file",
    toString: () => `file://${fsPath}`,
  } as Uri;
}

export function createSelectedWorkspaceFolder(
  options: SelectedWorkspaceFolderOptions,
): SelectedWorkspaceFolder {
  const stored = options.workspaceState.get(SELECTED_WORKSPACE_FOLDER_STATE_KEY);
  let selectedUri = typeof stored === "string" ? stored : undefined;
  let lastEffectiveId = effectiveSelectedId();
  let disposed = false;
  const listeners = new Set<(change: SelectedWorkspaceFolderChange) => void>();

  const folderSubscription = options.onDidChangeWorkspaceFolders(() => {
    publishFolderChange();
  });

  function folderId(folder: WorkspaceFolder): string {
    return folder.uri.toString();
  }

  function userGlobalEntry() {
    return userGlobalCatalogOriginEntry(options.getUserHomePath());
  }

  function originIds(folders: readonly WorkspaceFolder[]): string[] {
    return [...folders.map(folderId), userGlobalEntry().id];
  }

  function effectiveSelectedId(): string {
    const folders = options.getWorkspaceFolders();
    const ids = originIds(folders);
    if (selectedUri !== undefined && ids.includes(selectedUri)) return selectedUri;
    const firstFolder = folders[0];
    if (firstFolder !== undefined) return folderId(firstFolder);
    return userGlobalEntry().id;
  }

  function notify(change: SelectedWorkspaceFolderChange): void {
    if (disposed) return;
    for (const listener of listeners) listener(change);
  }

  function persistSelection(id: string): void {
    selectedUri = id;
    void options.workspaceState.update(SELECTED_WORKSPACE_FOLDER_STATE_KEY, id);
  }

  function publishFolderChange(): void {
    if (disposed) return;
    const nextId = effectiveSelectedId();
    const selectionChanged = nextId !== lastEffectiveId;
    if (selectionChanged) persistSelection(nextId);
    lastEffectiveId = nextId;
    notify({ selectionChanged });
  }

  return {
    getSnapshot: () => {
      const folders = options.getWorkspaceFolders();
      return {
        folders: [
          ...folders.map((folder) => ({
            id: folderId(folder),
            name: folder.name,
            path: folder.uri.fsPath,
          })),
          userGlobalEntry(),
        ],
        selectedId: effectiveSelectedId(),
      };
    },
    getSelectedFolder: () => {
      const selectedId = effectiveSelectedId();
      if (isUserGlobalCatalogOriginId(selectedId)) return undefined;
      return options.getWorkspaceFolders().find((folder) => folderId(folder) === selectedId);
    },
    getAnalysisRoot: () => {
      const selectedFolder = options
        .getWorkspaceFolders()
        .find((folder) => folderId(folder) === effectiveSelectedId());
      if (selectedFolder !== undefined) {
        return {
          fsPath: selectedFolder.uri.fsPath,
          uri: selectedFolder.uri,
          useDefaultCursorDirectory: false,
        };
      }

      const homePath = options.getUserHomePath();
      return {
        fsPath: homePath,
        uri: fileUri(homePath),
        useDefaultCursorDirectory: true,
      };
    },
    select: (id: string) => {
      if (disposed) return;
      if (!originIds(options.getWorkspaceFolders()).includes(id)) return;
      if (effectiveSelectedId() === id) return;
      persistSelection(id);
      lastEffectiveId = id;
      notify({ selectionChanged: true });
    },
    onDidChange: (listener) => {
      listeners.add(listener);
      return {
        dispose: () => {
          listeners.delete(listener);
        },
      };
    },
    dispose: () => {
      if (disposed) return;
      disposed = true;
      folderSubscription.dispose();
      listeners.clear();
    },
  };
}
