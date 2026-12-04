import { describe, expect, it } from "vitest";
import {
  HOST_TO_WEBVIEW_MESSAGE_TYPES,
  USER_GLOBAL_CATALOG_ORIGIN_ID,
  USER_GLOBAL_CATALOG_ORIGIN_NAME,
  WEBVIEW_TO_HOST_MESSAGE_TYPES,
} from "./messages.js";
import { isCatalogItem, isHostToWebviewMessage, isWebviewToHostMessage } from "./type-guards.js";

const SAMPLE_CATALOG_ITEM = {
  id: ".cursor/rules/example.mdc",
  kind: "rule" as const,
  path: "/tmp/workspace/.cursor/rules/example.mdc",
  enabled: true,
  title: "Example",
  globs: ["**/*.ts"],
};

describe("isHostToWebviewMessage", () => {
  it("accepts a well-formed host ready handshake", () => {
    expect(isHostToWebviewMessage({ type: HOST_TO_WEBVIEW_MESSAGE_TYPES.ready })).toBe(true);
  });

  it("accepts a well-formed host catalog message", () => {
    expect(
      isHostToWebviewMessage({
        type: HOST_TO_WEBVIEW_MESSAGE_TYPES.catalog,
        skills: [],
        rules: [SAMPLE_CATALOG_ITEM],
      }),
    ).toBe(true);
  });

  it("accepts a well-formed toggle result success message", () => {
    expect(
      isHostToWebviewMessage({
        type: HOST_TO_WEBVIEW_MESSAGE_TYPES.toggleResult,
        ok: true,
        item: SAMPLE_CATALOG_ITEM,
      }),
    ).toBe(true);
  });

  it("accepts a well-formed toggle result failure message", () => {
    expect(
      isHostToWebviewMessage({
        type: HOST_TO_WEBVIEW_MESSAGE_TYPES.toggleResult,
        ok: false,
        id: SAMPLE_CATALOG_ITEM.id,
        enabled: false,
        error: "write failed",
      }),
    ).toBe(true);
  });

  it("accepts a well-formed open result success message", () => {
    expect(
      isHostToWebviewMessage({
        type: HOST_TO_WEBVIEW_MESSAGE_TYPES.openResult,
        ok: true,
        id: SAMPLE_CATALOG_ITEM.id,
      }),
    ).toBe(true);
  });

  it("accepts a well-formed open result failure message", () => {
    expect(
      isHostToWebviewMessage({
        type: HOST_TO_WEBVIEW_MESSAGE_TYPES.openResult,
        ok: false,
        id: SAMPLE_CATALOG_ITEM.id,
        error: "file not found",
      }),
    ).toBe(true);
  });

  it("accepts a settings snapshot with the typed visibility fields", () => {
    expect(
      isHostToWebviewMessage({
        type: HOST_TO_WEBVIEW_MESSAGE_TYPES.settings,
        showSkills: true,
        showRules: false,
        showLiveArea: true,
      }),
    ).toBe(true);
  });

  it("rejects a boolean payload or a settings visibility value that is not a boolean", () => {
    expect(isHostToWebviewMessage(true)).toBe(false);
    expect(
      isHostToWebviewMessage({
        type: HOST_TO_WEBVIEW_MESSAGE_TYPES.settings,
        showSkills: "yes",
        showRules: true,
        showLiveArea: true,
      }),
    ).toBe(false);
    expect(
      isHostToWebviewMessage({
        type: HOST_TO_WEBVIEW_MESSAGE_TYPES.settings,
        showSkills: true,
        showRules: true,
        showLiveArea: "yes",
      }),
    ).toBe(false);
  });

  it("accepts a snapshot that only contains Globales", () => {
    expect(
      isHostToWebviewMessage({
        type: HOST_TO_WEBVIEW_MESSAGE_TYPES.workspaceFolders,
        folders: [
          {
            id: USER_GLOBAL_CATALOG_ORIGIN_ID,
            name: USER_GLOBAL_CATALOG_ORIGIN_NAME,
            path: "/tmp/home",
          },
        ],
        selectedId: USER_GLOBAL_CATALOG_ORIGIN_ID,
      }),
    ).toBe(true);
  });

  it("rejects a workspace folder snapshot whose selectedId is null", () => {
    expect(
      isHostToWebviewMessage({
        type: HOST_TO_WEBVIEW_MESSAGE_TYPES.workspaceFolders,
        folders: [
          {
            id: USER_GLOBAL_CATALOG_ORIGIN_ID,
            name: USER_GLOBAL_CATALOG_ORIGIN_NAME,
            path: "/tmp/home",
          },
        ],
        selectedId: null,
      }),
    ).toBe(false);
  });

  it("rejects a workspace folder snapshot whose folders value is not an array", () => {
    expect(
      isHostToWebviewMessage({
        type: HOST_TO_WEBVIEW_MESSAGE_TYPES.workspaceFolders,
        folders: { id: "file:///tmp/alpha", name: "alpha", path: "/tmp/alpha" },
        selectedId: USER_GLOBAL_CATALOG_ORIGIN_ID,
      }),
    ).toBe(false);
  });

  it("rejects payloads that are not host messages", () => {
    expect(isHostToWebviewMessage(null)).toBe(false);
    expect(isHostToWebviewMessage(undefined)).toBe(false);
    expect(isHostToWebviewMessage("host/ready")).toBe(false);
    expect(isHostToWebviewMessage([])).toBe(false);
    expect(isHostToWebviewMessage({ type: WEBVIEW_TO_HOST_MESSAGE_TYPES.ready })).toBe(false);
    expect(isHostToWebviewMessage({ type: "unknown" })).toBe(false);
    expect(
      isHostToWebviewMessage({
        type: HOST_TO_WEBVIEW_MESSAGE_TYPES.catalog,
        skills: "nope",
        rules: [],
      }),
    ).toBe(false);
    expect(
      isHostToWebviewMessage({
        type: HOST_TO_WEBVIEW_MESSAGE_TYPES.toggleResult,
        ok: true,
        item: { ...SAMPLE_CATALOG_ITEM, kind: "other" },
      }),
    ).toBe(false);
  });
});

describe("isWebviewToHostMessage", () => {
  it("accepts ready, catalog request, toggle enabled, and open item messages", () => {
    expect(isWebviewToHostMessage({ type: WEBVIEW_TO_HOST_MESSAGE_TYPES.ready })).toBe(true);
    expect(isWebviewToHostMessage({ type: WEBVIEW_TO_HOST_MESSAGE_TYPES.catalogRequest })).toBe(
      true,
    );
    expect(
      isWebviewToHostMessage({
        type: WEBVIEW_TO_HOST_MESSAGE_TYPES.toggleEnabled,
        id: SAMPLE_CATALOG_ITEM.id,
        enabled: false,
      }),
    ).toBe(true);
    expect(
      isWebviewToHostMessage({
        type: WEBVIEW_TO_HOST_MESSAGE_TYPES.openItem,
        id: SAMPLE_CATALOG_ITEM.id,
      }),
    ).toBe(true);
    expect(isWebviewToHostMessage({ type: WEBVIEW_TO_HOST_MESSAGE_TYPES.openSettings })).toBe(true);
    expect(
      isWebviewToHostMessage({
        type: WEBVIEW_TO_HOST_MESSAGE_TYPES.selectWorkspaceFolder,
        id: "file:///tmp/alpha",
      }),
    ).toBe(true);
    expect(
      isWebviewToHostMessage({
        type: WEBVIEW_TO_HOST_MESSAGE_TYPES.selectWorkspaceFolder,
        id: USER_GLOBAL_CATALOG_ORIGIN_ID,
      }),
    ).toBe(true);
  });

  it("rejects payloads that are not webview-to-host messages", () => {
    expect(isWebviewToHostMessage(true)).toBe(false);
    expect(isWebviewToHostMessage(null)).toBe(false);
    expect(isWebviewToHostMessage({ type: HOST_TO_WEBVIEW_MESSAGE_TYPES.ready })).toBe(false);
    expect(isWebviewToHostMessage({ type: "unknown" })).toBe(false);
    expect(
      isWebviewToHostMessage({
        type: WEBVIEW_TO_HOST_MESSAGE_TYPES.toggleEnabled,
        id: SAMPLE_CATALOG_ITEM.id,
      }),
    ).toBe(false);
    expect(
      isWebviewToHostMessage({
        type: WEBVIEW_TO_HOST_MESSAGE_TYPES.openItem,
      }),
    ).toBe(false);
    expect(
      isWebviewToHostMessage({
        type: WEBVIEW_TO_HOST_MESSAGE_TYPES.selectWorkspaceFolder,
      }),
    ).toBe(false);
    expect(
      isWebviewToHostMessage({
        type: WEBVIEW_TO_HOST_MESSAGE_TYPES.selectWorkspaceFolder,
        id: 12,
      }),
    ).toBe(false);
  });
});

describe("live feed messages", () => {
  it("accepts a live feed snapshot ordered newest first", () => {
    expect(
      isHostToWebviewMessage({
        type: HOST_TO_WEBVIEW_MESSAGE_TYPES.liveFeed,
        watching: true,
        chips: [
          {
            id: "activation-2",
            name: "maquetado",
            workspaceName: "repo",
            activatedAt: "2026-10-30T10:08:00.000Z",
          },
          {
            id: "activation-1",
            name: "maquetado",
            workspaceName: "repo",
            activatedAt: "2026-10-30T10:07:00.000Z",
          },
        ],
      }),
    ).toBe(true);
    expect(
      isHostToWebviewMessage({
        type: HOST_TO_WEBVIEW_MESSAGE_TYPES.liveFeed,
        watching: false,
        chips: [],
      }),
    ).toBe(true);
  });

  it("rejects a live feed snapshot with an untyped field", () => {
    expect(
      isHostToWebviewMessage({
        type: HOST_TO_WEBVIEW_MESSAGE_TYPES.liveFeed,
        watching: "yes",
        chips: [],
      }),
    ).toBe(false);
    expect(
      isHostToWebviewMessage({
        type: HOST_TO_WEBVIEW_MESSAGE_TYPES.liveFeed,
        watching: true,
        chips: [{ id: "activation-1", name: "maquetado" }],
      }),
    ).toBe(false);
    expect(
      isHostToWebviewMessage({
        type: HOST_TO_WEBVIEW_MESSAGE_TYPES.liveFeed,
        watching: true,
        chips: [{ id: "activation-1", name: "maquetado", workspaceName: "repo" }],
      }),
    ).toBe(false);
    expect(
      isHostToWebviewMessage({
        type: HOST_TO_WEBVIEW_MESSAGE_TYPES.liveFeed,
        watching: true,
        chips: [
          {
            id: "activation-1",
            name: "maquetado",
            workspaceName: "repo",
            activatedAt: "ayer",
          },
        ],
      }),
    ).toBe(false);
    expect(
      isHostToWebviewMessage({
        type: HOST_TO_WEBVIEW_MESSAGE_TYPES.liveFeed,
        watching: true,
        chips: [{ id: "activation-1" }],
      }),
    ).toBe(false);
    expect(
      isHostToWebviewMessage({
        type: HOST_TO_WEBVIEW_MESSAGE_TYPES.liveFeed,
        watching: true,
        chips: { id: "activation-1", name: "maquetado" },
      }),
    ).toBe(false);
  });

  it("accepts the watching request and the reset request", () => {
    expect(
      isWebviewToHostMessage({
        type: WEBVIEW_TO_HOST_MESSAGE_TYPES.setLiveWatching,
        watching: false,
      }),
    ).toBe(true);
    expect(isWebviewToHostMessage({ type: WEBVIEW_TO_HOST_MESSAGE_TYPES.resetLiveFeed })).toBe(
      true,
    );
    expect(
      isWebviewToHostMessage({
        type: WEBVIEW_TO_HOST_MESSAGE_TYPES.openLiveActivation,
        id: "activation-1",
      }),
    ).toBe(true);
  });

  it("rejects a reset payload and chips inside control messages", () => {
    expect(
      isWebviewToHostMessage({
        type: WEBVIEW_TO_HOST_MESSAGE_TYPES.resetLiveFeed,
        watching: true,
      }),
    ).toBe(false);
    expect(
      isWebviewToHostMessage({
        type: WEBVIEW_TO_HOST_MESSAGE_TYPES.resetLiveFeed,
        chips: [],
      }),
    ).toBe(false);
    expect(
      isWebviewToHostMessage({
        type: WEBVIEW_TO_HOST_MESSAGE_TYPES.setLiveWatching,
        watching: true,
        chips: [{ id: "activation-1", name: "maquetado" }],
      }),
    ).toBe(false);
    expect(
      isWebviewToHostMessage({
        type: WEBVIEW_TO_HOST_MESSAGE_TYPES.setLiveWatching,
        watching: "no",
      }),
    ).toBe(false);
  });
});

describe("isCatalogItem", () => {
  it("accepts a well-formed catalog item", () => {
    expect(isCatalogItem(SAMPLE_CATALOG_ITEM)).toBe(true);
  });

  it("accepts optional presentation fields when well-typed", () => {
    expect(
      isCatalogItem({
        ...SAMPLE_CATALOG_ITEM,
        sections: ["Alpha", "Beta"],
        version: "1.0.0",
        category: "stack",
      }),
    ).toBe(true);
    expect(isCatalogItem({ ...SAMPLE_CATALOG_ITEM, sections: [] })).toBe(true);
  });

  it("accepts characterCount when omitted or a non-negative integer", () => {
    expect(isCatalogItem(SAMPLE_CATALOG_ITEM)).toBe(true);
    expect(isCatalogItem({ ...SAMPLE_CATALOG_ITEM, characterCount: 0 })).toBe(true);
    expect(isCatalogItem({ ...SAMPLE_CATALOG_ITEM, characterCount: 1024 })).toBe(true);
  });

  it("rejects malformed catalog items", () => {
    expect(isCatalogItem(null)).toBe(false);
    expect(isCatalogItem({ ...SAMPLE_CATALOG_ITEM, kind: "other" })).toBe(false);
    expect(isCatalogItem({ ...SAMPLE_CATALOG_ITEM, enabled: "yes" })).toBe(false);
    expect(isCatalogItem({ ...SAMPLE_CATALOG_ITEM, globs: [1] })).toBe(false);
    expect(isCatalogItem({ ...SAMPLE_CATALOG_ITEM, sections: [1] })).toBe(false);
    expect(isCatalogItem({ ...SAMPLE_CATALOG_ITEM, version: 1 })).toBe(false);
    expect(isCatalogItem({ ...SAMPLE_CATALOG_ITEM, category: null })).toBe(false);
    expect(isCatalogItem({ ...SAMPLE_CATALOG_ITEM, characterCount: -1 })).toBe(false);
    expect(isCatalogItem({ ...SAMPLE_CATALOG_ITEM, characterCount: 1.5 })).toBe(false);
    expect(isCatalogItem({ ...SAMPLE_CATALOG_ITEM, characterCount: Infinity })).toBe(false);
    expect(isCatalogItem({ ...SAMPLE_CATALOG_ITEM, characterCount: "1024" })).toBe(false);
  });
});

describe("launch skill and skill message messages", () => {
  it("accepts a launch skill request", () => {
    expect(
      isWebviewToHostMessage({
        type: WEBVIEW_TO_HOST_MESSAGE_TYPES.launchSkill,
        skillName: "git-commit",
      }),
    ).toBe(true);
  });

  it("rejects a launch skill request without a text skill name or with extra keys", () => {
    expect(isWebviewToHostMessage({ type: WEBVIEW_TO_HOST_MESSAGE_TYPES.launchSkill })).toBe(false);
    expect(
      isWebviewToHostMessage({ type: WEBVIEW_TO_HOST_MESSAGE_TYPES.launchSkill, skillName: 1 }),
    ).toBe(false);
    expect(
      isWebviewToHostMessage({
        type: WEBVIEW_TO_HOST_MESSAGE_TYPES.launchSkill,
        skillName: "git-commit",
        text: "/git-commit",
      }),
    ).toBe(false);
  });

  it("accepts a set skill message request", () => {
    expect(
      isWebviewToHostMessage({
        type: WEBVIEW_TO_HOST_MESSAGE_TYPES.setSkillMessage,
        skillName: "git-commit",
        message: "con el nombre Andoni",
      }),
    ).toBe(true);
  });

  it("rejects a set skill message request with non-text fields", () => {
    expect(
      isWebviewToHostMessage({
        type: WEBVIEW_TO_HOST_MESSAGE_TYPES.setSkillMessage,
        skillName: "git-commit",
      }),
    ).toBe(false);
    expect(
      isWebviewToHostMessage({
        type: WEBVIEW_TO_HOST_MESSAGE_TYPES.setSkillMessage,
        skillName: 1,
        message: "hola",
      }),
    ).toBe(false);
    expect(
      isWebviewToHostMessage({
        type: WEBVIEW_TO_HOST_MESSAGE_TYPES.setSkillMessage,
        skillName: "git-commit",
        message: null,
      }),
    ).toBe(false);
  });

  it("accepts launch results for success and failure", () => {
    expect(
      isHostToWebviewMessage({
        type: HOST_TO_WEBVIEW_MESSAGE_TYPES.launchResult,
        ok: true,
        skillName: "git-commit",
      }),
    ).toBe(true);
    expect(
      isHostToWebviewMessage({
        type: HOST_TO_WEBVIEW_MESSAGE_TYPES.launchResult,
        ok: false,
        skillName: "git-commit",
        error: "command not found",
      }),
    ).toBe(true);
  });

  it("rejects malformed launch results", () => {
    expect(
      isHostToWebviewMessage({
        type: HOST_TO_WEBVIEW_MESSAGE_TYPES.launchResult,
        ok: false,
        skillName: "git-commit",
      }),
    ).toBe(false);
    expect(
      isHostToWebviewMessage({ type: HOST_TO_WEBVIEW_MESSAGE_TYPES.launchResult, ok: true }),
    ).toBe(false);
    expect(
      isHostToWebviewMessage({
        type: HOST_TO_WEBVIEW_MESSAGE_TYPES.launchResult,
        ok: "yes",
        skillName: "git-commit",
      }),
    ).toBe(false);
  });

  it("accepts a skill messages snapshot with text values", () => {
    expect(
      isHostToWebviewMessage({
        type: HOST_TO_WEBVIEW_MESSAGE_TYPES.skillMessages,
        messages: { "git-commit": "con el nombre Andoni" },
      }),
    ).toBe(true);
    expect(
      isHostToWebviewMessage({ type: HOST_TO_WEBVIEW_MESSAGE_TYPES.skillMessages, messages: {} }),
    ).toBe(true);
  });

  it("rejects a skill messages snapshot with a non-text value or a non-object payload", () => {
    expect(
      isHostToWebviewMessage({
        type: HOST_TO_WEBVIEW_MESSAGE_TYPES.skillMessages,
        messages: { "git-commit": 3 },
      }),
    ).toBe(false);
    expect(
      isHostToWebviewMessage({
        type: HOST_TO_WEBVIEW_MESSAGE_TYPES.skillMessages,
        messages: ["a"],
      }),
    ).toBe(false);
    expect(isHostToWebviewMessage({ type: HOST_TO_WEBVIEW_MESSAGE_TYPES.skillMessages })).toBe(
      false,
    );
  });
});

describe("create catalog item messages", () => {
  it("accepts a skill create request", () => {
    expect(
      isWebviewToHostMessage({
        type: WEBVIEW_TO_HOST_MESSAGE_TYPES.createCatalogItem,
        kind: "skill",
        skillName: "git-commit",
        invocation: "auto",
        description: "Crea commits",
      }),
    ).toBe(true);
  });

  it("accepts a rule create request", () => {
    expect(
      isWebviewToHostMessage({
        type: WEBVIEW_TO_HOST_MESSAGE_TYPES.createCatalogItem,
        kind: "rule",
        ruleName: "Tone",
        ruleFile: ".cursor/rules/core-rules.mdc",
        newFileName: "",
        description: "Ajusta el tono",
      }),
    ).toBe(true);
  });

  it("rejects a create request without kind, with a bad invocation, or a rule without ruleFile", () => {
    expect(
      isWebviewToHostMessage({
        type: WEBVIEW_TO_HOST_MESSAGE_TYPES.createCatalogItem,
        skillName: "git-commit",
        invocation: "auto",
        description: "Crea commits",
      }),
    ).toBe(false);
    expect(
      isWebviewToHostMessage({
        type: WEBVIEW_TO_HOST_MESSAGE_TYPES.createCatalogItem,
        kind: "skill",
        skillName: "git-commit",
        invocation: "sometimes",
        description: "Crea commits",
      }),
    ).toBe(false);
    expect(
      isWebviewToHostMessage({
        type: WEBVIEW_TO_HOST_MESSAGE_TYPES.createCatalogItem,
        kind: "rule",
        ruleName: "Tone",
        description: "Ajusta el tono",
      }),
    ).toBe(false);
  });

  it("accepts create results for success and failure", () => {
    expect(
      isHostToWebviewMessage({
        type: HOST_TO_WEBVIEW_MESSAGE_TYPES.createCatalogItemResult,
        ok: true,
        kind: "skill",
      }),
    ).toBe(true);
    expect(
      isHostToWebviewMessage({
        type: HOST_TO_WEBVIEW_MESSAGE_TYPES.createCatalogItemResult,
        ok: false,
        kind: "rule",
        error: "command not found",
      }),
    ).toBe(true);
  });

  it("rejects a create result without kind or error", () => {
    expect(
      isHostToWebviewMessage({
        type: HOST_TO_WEBVIEW_MESSAGE_TYPES.createCatalogItemResult,
        ok: true,
      }),
    ).toBe(false);
    expect(
      isHostToWebviewMessage({
        type: HOST_TO_WEBVIEW_MESSAGE_TYPES.createCatalogItemResult,
        ok: false,
        kind: "skill",
      }),
    ).toBe(false);
  });
});

describe("creation wizard messages", () => {
  it("accepts open and reset requests with only kind", () => {
    expect(
      isWebviewToHostMessage({
        type: WEBVIEW_TO_HOST_MESSAGE_TYPES.openCreationWizard,
        kind: "skill",
      }),
    ).toBe(true);
    expect(
      isWebviewToHostMessage({
        type: WEBVIEW_TO_HOST_MESSAGE_TYPES.resetCreationWizard,
        kind: "rule",
      }),
    ).toBe(true);
  });

  it("rejects a wizard request without kind or with a path", () => {
    expect(
      isWebviewToHostMessage({
        type: WEBVIEW_TO_HOST_MESSAGE_TYPES.openCreationWizard,
      }),
    ).toBe(false);
    expect(
      isWebviewToHostMessage({
        type: WEBVIEW_TO_HOST_MESSAGE_TYPES.openCreationWizard,
        kind: "skill",
        path: "/tmp/wizard/SKILL.md",
      }),
    ).toBe(false);
  });

  it("accepts wizard results for success and failure", () => {
    expect(
      isHostToWebviewMessage({
        type: HOST_TO_WEBVIEW_MESSAGE_TYPES.openCreationWizardResult,
        ok: true,
        kind: "skill",
      }),
    ).toBe(true);
    expect(
      isHostToWebviewMessage({
        type: HOST_TO_WEBVIEW_MESSAGE_TYPES.resetCreationWizardResult,
        ok: false,
        kind: "rule",
        error: "EACCES",
      }),
    ).toBe(true);
  });

  it("rejects a wizard result without kind or error", () => {
    expect(
      isHostToWebviewMessage({
        type: HOST_TO_WEBVIEW_MESSAGE_TYPES.openCreationWizardResult,
        ok: true,
      }),
    ).toBe(false);
    expect(
      isHostToWebviewMessage({
        type: HOST_TO_WEBVIEW_MESSAGE_TYPES.resetCreationWizardResult,
        ok: false,
        kind: "skill",
      }),
    ).toBe(false);
  });
});
