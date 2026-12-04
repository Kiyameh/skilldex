import { describe, expect, it } from "vitest";
import {
  NEW_RULE_FILE_TOKEN,
  USER_GLOBAL_CATALOG_ORIGIN_ID,
  userGlobalCatalogOriginEntry,
  type WorkspaceFolderSnapshot,
} from "../shared/index.js";
import { composeCreateBriefing } from "./compose-create-briefing.js";
import {
  RULE_CREATE_BRIEFING_TEMPLATE,
  SKILL_CREATE_BRIEFING_TEMPLATE,
} from "./create-briefing-templates.js";

const GLOBAL_ORIGIN = userGlobalCatalogOriginEntry("/tmp/home");
const WORKSPACE_FOLDER = {
  id: "file:///tmp/skilldex",
  name: "skilldex",
  path: "/tmp/skilldex",
};

const WORKSPACE_SNAPSHOT: WorkspaceFolderSnapshot = {
  folders: [WORKSPACE_FOLDER, GLOBAL_ORIGIN],
  selectedId: WORKSPACE_FOLDER.id,
};

const GLOBAL_SNAPSHOT: WorkspaceFolderSnapshot = {
  folders: [WORKSPACE_FOLDER, GLOBAL_ORIGIN],
  selectedId: USER_GLOBAL_CATALOG_ORIGIN_ID,
};

describe("composeCreateBriefing", () => {
  it("exports generic skill and rule templates", () => {
    expect(SKILL_CREATE_BRIEFING_TEMPLATE).toContain("[skillName]");
    expect(RULE_CREATE_BRIEFING_TEMPLATE).toContain("[ruleName]");
    expect(RULE_CREATE_BRIEFING_TEMPLATE).toContain("[nombreArchivo]");
  });

  it("substitutes a workspace skill briefing including auto invocation", () => {
    const text = composeCreateBriefing(
      {
        type: "webview/createCatalogItem",
        kind: "skill",
        skillName: "git-commit",
        invocation: "auto",
        description: "Crea commits",
      },
      WORKSPACE_SNAPSHOT,
    );

    expect(text).toContain("- scope: skilldex");
    expect(text).toContain("- nombre_skill: git-commit");
    expect(text).toContain("- modo_invocacion: auto");
    expect(text).toContain("- brief_inicial: Crea commits");
    expect(text).toContain("Ejecuta los siguientes pasos:");
    expect(text).not.toContain("[scope]");
    expect(text).not.toContain("[skillName]");
  });

  it("substitutes a user-config skill briefing with manual invocation", () => {
    const text = composeCreateBriefing(
      {
        type: "webview/createCatalogItem",
        kind: "skill",
        skillName: "git-commit",
        invocation: "manual",
        description: "Crea commits",
      },
      GLOBAL_SNAPSHOT,
    );

    expect(text).toContain("- scope: User config");
    expect(text).not.toContain("- scope: skilldex");
    expect(text).toContain("- modo_invocacion: manual");
  });

  it("substitutes an existing rule file id", () => {
    const text = composeCreateBriefing(
      {
        type: "webview/createCatalogItem",
        kind: "rule",
        ruleName: "Tone",
        ruleFile: ".cursor/rules/core-rules.mdc",
        newFileName: "",
        description: "Ajusta el tono",
      },
      WORKSPACE_SNAPSHOT,
    );

    expect(text).toContain("- archivo: .cursor/rules/core-rules.mdc");
    expect(text).toContain("- nombre_rule: Tone");
    expect(text).not.toContain("[nombreArchivo]");
  });

  it("uses the new file name as archivo", () => {
    const text = composeCreateBriefing(
      {
        type: "webview/createCatalogItem",
        kind: "rule",
        ruleName: "Tone",
        ruleFile: NEW_RULE_FILE_TOKEN,
        newFileName: "tone.mdc",
        description: "Ajusta el tono",
      },
      GLOBAL_SNAPSHOT,
    );

    expect(text).toContain("- archivo: tone.mdc");
    expect(text).toContain("- scope: User config");
    expect(text).not.toContain("[nombreArchivo]");
  });

  it("replaces every occurrence of the same placeholder", () => {
    const text = composeCreateBriefing(
      {
        type: "webview/createCatalogItem",
        kind: "skill",
        skillName: "git-commit",
        invocation: "auto",
        description: "Crea commits",
      },
      WORKSPACE_SNAPSHOT,
    );

    expect(text.match(/git-commit/g)?.length).toBeGreaterThanOrEqual(1);
    expect(text.includes("[skillName]")).toBe(false);
  });
});
