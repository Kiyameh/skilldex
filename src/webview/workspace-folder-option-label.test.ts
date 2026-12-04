import { describe, expect, it } from "vitest";
import {
  USER_GLOBAL_CATALOG_ORIGIN_ID,
  USER_GLOBAL_CATALOG_ORIGIN_NAME,
  type WorkspaceFolderSnapshotEntry,
} from "../shared/index.js";
import { workspaceFolderOptionLabel } from "./workspace-folder-option-label";

const ALPHA: WorkspaceFolderSnapshotEntry = {
  id: "file:///Users/a/alpha",
  name: "alpha",
  path: "/Users/a/alpha",
};

const DEMO_A: WorkspaceFolderSnapshotEntry = {
  id: "file:///Users/a/demo",
  name: "demo",
  path: "/Users/a/demo",
};

const DEMO_B: WorkspaceFolderSnapshotEntry = {
  id: "file:///Users/b/demo",
  name: "demo",
  path: "/Users/b/demo",
};

const DEMO_ROOT: WorkspaceFolderSnapshotEntry = {
  id: "file:///demo",
  name: "demo",
  path: "/demo",
};

const GLOBAL: WorkspaceFolderSnapshotEntry = {
  id: USER_GLOBAL_CATALOG_ORIGIN_ID,
  name: USER_GLOBAL_CATALOG_ORIGIN_NAME,
  path: "/Users/me",
};

describe("workspaceFolderOptionLabel", () => {
  it("prefixes unique workspace names with repo:", () => {
    expect(workspaceFolderOptionLabel(ALPHA, [ALPHA, DEMO_A, GLOBAL])).toBe("repo: alpha");
  });

  it("adds the parent segment when the folder name is repeated", () => {
    const folders = [DEMO_A, DEMO_B, GLOBAL];
    expect(workspaceFolderOptionLabel(DEMO_A, folders)).toBe("repo: demo (a)");
    expect(workspaceFolderOptionLabel(DEMO_B, folders)).toBe("repo: demo (b)");
  });

  it("shows the full path when the parent segment is empty", () => {
    expect(workspaceFolderOptionLabel(DEMO_ROOT, [DEMO_A, DEMO_ROOT, GLOBAL])).toBe("/demo");
  });

  it("labels Globales without a parent", () => {
    expect(workspaceFolderOptionLabel(GLOBAL, [ALPHA, GLOBAL])).toBe(
      USER_GLOBAL_CATALOG_ORIGIN_NAME,
    );
  });
});
