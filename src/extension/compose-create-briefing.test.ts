import { describe, expect, it } from "vitest";
import {
  NEW_RULE_FILE_TOKEN,
  USER_GLOBAL_CATALOG_ORIGIN_ID,
  userGlobalCatalogOriginEntry,
  type WorkspaceFolderSnapshot,
} from "../shared/index.js";
import { composeCreateBriefing } from "./compose-create-briefing.js";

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
  it("invokes the skill wizard with workspace parameters", () => {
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

    expect(text).toContain("Ejecuta la /skill-creation-wizard con estos parámetros:");
    expect(text).toContain("- scope: skilldex");
    expect(text).toContain("- nombre_skill: git-commit");
    expect(text).toContain("- modo_invocacion: auto");
    expect(text).toContain("- brief_inicial: Crea commits");
    expect(text).not.toContain("Ejecuta los siguientes pasos:");
    expect(text).not.toContain("disable-model-invocation");
    expect(text).not.toContain("[skillName]");
  });

  it("uses User config and manual invocation for Globales", () => {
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

  it("invokes the rule wizard with an existing file id", () => {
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

    expect(text).toContain("Ejecuta la /rule-creation-wizard con estos parámetros:");
    expect(text).toContain("- archivo: .cursor/rules/core-rules.mdc");
    expect(text).toContain("- nombre_rule: Tone");
    expect(text).not.toContain("Ejecuta los siguientes pasos:");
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
  });
});
