import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { discoverCatalog } from "./discover-catalog.js";

const temporaryRoots: string[] = [];

async function createTempWorkspace(): Promise<string> {
  const root = await mkdtemp(path.join(os.tmpdir(), "skilldex-catalog-"));
  temporaryRoots.push(root);
  return root;
}

afterEach(async () => {
  await Promise.all(
    temporaryRoots.splice(0).map((root) => rm(root, { recursive: true, force: true })),
  );
});

describe("discoverCatalog", () => {
  it("discovers nested rules and skills with mapped metadata", async () => {
    const root = await createTempWorkspace();
    await mkdir(path.join(root, ".cursor", "rules", "nested"), { recursive: true });
    await mkdir(path.join(root, ".cursor", "skills", "nested", "demo-skill"), { recursive: true });

    await writeFile(
      path.join(root, ".cursor", "rules", "root-rule.mdc"),
      [
        "---",
        "title: Root Rule",
        "description: A root rule",
        'globs: "**/*.ts"',
        "alwaysApply: true",
        "---",
        "## Overview",
        "body",
      ].join("\n"),
    );
    await writeFile(
      path.join(root, ".cursor", "rules", "nested", "nested-rule.md"),
      [
        "---",
        "description: Nested rule",
        "globs:",
        "  - src/**",
        "  - test/**",
        "---",
        "body",
      ].join("\n"),
    );
    await writeFile(
      path.join(root, ".cursor", "skills", "nested", "demo-skill", "SKILL.md"),
      [
        "---",
        "name: demo-skill",
        "description: Nested skill",
        "metadata:",
        '  version: "1.0.0"',
        "---",
        "body",
      ].join("\n"),
    );

    const catalog = await discoverCatalog(root);

    expect(catalog.rules).toHaveLength(2);
    expect(catalog.skills).toHaveLength(1);

    const rootRule = catalog.rules.find((item) => item.id === ".cursor/rules/root-rule.mdc");
    expect(rootRule).toMatchObject({
      kind: "rule",
      enabled: true,
      title: "Root Rule",
      description: "A root rule",
      globs: ["**/*.ts"],
      sections: ["Overview"],
    });
    expect(rootRule?.path).toBe(path.join(root, ".cursor", "rules", "root-rule.mdc"));

    const nestedRule = catalog.rules.find(
      (item) => item.id === ".cursor/rules/nested/nested-rule.md",
    );
    expect(nestedRule).toMatchObject({
      kind: "rule",
      enabled: false,
      title: "nested-rule",
      description: "Nested rule",
      globs: ["src/**", "test/**"],
      sections: [],
    });

    const skillContents = [
      "---",
      "name: demo-skill",
      "description: Nested skill",
      "metadata:",
      '  version: "1.0.0"',
      "---",
      "body",
    ].join("\n");
    expect(catalog.skills[0]).toMatchObject({
      id: ".cursor/skills/nested/demo-skill/SKILL.md",
      kind: "skill",
      enabled: true,
      title: "demo-skill",
      description: "Nested skill",
      version: "1.0.0",
      category: "nested",
      characterCount: Array.from(skillContents).length,
    });
    expect(catalog.rules[0]?.characterCount).toBeUndefined();
  });

  it("counts only SKILL.md and ignores auxiliary files in the skill folder", async () => {
    const root = await createTempWorkspace();
    const skillDir = path.join(root, ".cursor", "skills", "with-aux");
    await mkdir(skillDir, { recursive: true });

    const skillContents = ["---", "name: with-aux", "---", "primary body"].join("\n");
    await writeFile(path.join(skillDir, "SKILL.md"), skillContents);
    await writeFile(path.join(skillDir, "notes.md"), "this must not affect characterCount");

    const catalog = await discoverCatalog(root);

    expect(catalog.skills).toHaveLength(1);
    expect(catalog.skills[0]?.characterCount).toBe(Array.from(skillContents).length);
  });

  it("maps native disable keys and ignores vscode rules and legacy enabled", async () => {
    const root = await createTempWorkspace();
    await mkdir(path.join(root, ".cursor", "rules"), { recursive: true });
    await mkdir(path.join(root, ".cursor", "skills", "disabled-skill"), { recursive: true });
    await mkdir(path.join(root, ".vscode", "rules"), { recursive: true });

    await writeFile(
      path.join(root, ".cursor", "rules", "disabled.mdc"),
      ["---", "alwaysApply: false", "enabled: true", "title: Disabled Rule", "---", "body"].join(
        "\n",
      ),
    );
    await writeFile(
      path.join(root, ".cursor", "skills", "disabled-skill", "SKILL.md"),
      [
        "---",
        "disable-model-invocation: true",
        "enabled: true",
        "description: Disabled skill",
        "---",
        "body",
      ].join("\n"),
    );
    await writeFile(
      path.join(root, ".vscode", "rules", "ignored.mdc"),
      ["---", "title: Should Be Ignored", "---", "body"].join("\n"),
    );

    const catalog = await discoverCatalog(root);

    expect(catalog.rules).toHaveLength(1);
    expect(catalog.rules[0]).toMatchObject({
      id: ".cursor/rules/disabled.mdc",
      enabled: false,
      title: "Disabled Rule",
      globs: [],
      sections: [],
    });
    expect(catalog.skills).toHaveLength(1);
    expect(catalog.skills[0]).toMatchObject({
      id: ".cursor/skills/disabled-skill/SKILL.md",
      enabled: false,
      title: "disabled-skill",
      description: "Disabled skill",
    });
    expect(catalog.skills[0]?.category).toBeUndefined();
  });

  it("ignores non-boolean alwaysApply and uses folder name when skill name is missing", async () => {
    const root = await createTempWorkspace();
    await mkdir(path.join(root, ".cursor", "rules"), { recursive: true });
    await mkdir(path.join(root, ".cursor", "skills", "folder-named"), { recursive: true });

    await writeFile(
      path.join(root, ".cursor", "rules", "string-always-apply.mdc"),
      ["---", 'alwaysApply: "true"', "title: Still Disabled", "---", "body"].join("\n"),
    );
    await writeFile(
      path.join(root, ".cursor", "skills", "folder-named", "SKILL.md"),
      ["---", "description: No name field", "---", "body"].join("\n"),
    );

    const catalog = await discoverCatalog(root);

    expect(catalog.rules[0]?.enabled).toBe(false);
    expect(catalog.skills[0]).toMatchObject({
      title: "folder-named",
      description: "No name field",
      enabled: true,
    });
    expect(catalog.skills[0]?.category).toBeUndefined();
  });

  it("skips unreadable or broken files without failing the catalog", async () => {
    const root = await createTempWorkspace();
    await mkdir(path.join(root, ".cursor", "rules"), { recursive: true });
    await mkdir(path.join(root, ".cursor", "skills", "good-skill"), { recursive: true });

    await writeFile(
      path.join(root, ".cursor", "rules", "broken.mdc"),
      ["---", "title: [unclosed", "---", "body"].join("\n"),
    );
    await writeFile(
      path.join(root, ".cursor", "rules", "good.mdc"),
      ["---", "title: Good Rule", "alwaysApply: true", "---", "body"].join("\n"),
    );
    await writeFile(
      path.join(root, ".cursor", "skills", "good-skill", "SKILL.md"),
      ["---", "name: good-skill", "---", "body"].join("\n"),
    );

    const catalog = await discoverCatalog(root);

    expect(catalog.rules.some((item) => item.title === "Good Rule")).toBe(true);
    expect(catalog.skills).toHaveLength(1);
  });

  it("discovers rules and skills under the configured ai tool directory", async () => {
    const root = await createTempWorkspace();
    await mkdir(path.join(root, ".cursor", "skills", "ignored"), { recursive: true });
    await mkdir(path.join(root, ".agents", "rules"), { recursive: true });
    await mkdir(path.join(root, ".agents", "skills", "kept"), { recursive: true });
    await writeFile(
      path.join(root, ".cursor", "skills", "ignored", "SKILL.md"),
      ["---", "name: ignored", "---", "body"].join("\n"),
    );
    await writeFile(
      path.join(root, ".agents", "rules", "kept.mdc"),
      ["---", "title: Kept Rule", "alwaysApply: true", "---", "body"].join("\n"),
    );
    await writeFile(
      path.join(root, ".agents", "skills", "kept", "SKILL.md"),
      ["---", "name: kept", "---", "body"].join("\n"),
    );

    const catalog = await discoverCatalog(root, ".agents");

    expect(catalog.skills.map((item) => item.id)).toEqual([".agents/skills/kept/SKILL.md"]);
    expect(catalog.rules.map((item) => item.id)).toEqual([".agents/rules/kept.mdc"]);
  });

  it("does not include a skill from a descendant .cursor tree", async () => {
    const root = await createTempWorkspace();
    await mkdir(path.join(root, ".cursor", "skills"), { recursive: true });
    await mkdir(path.join(root, "paquete", ".cursor", "skills", "other"), { recursive: true });
    await writeFile(
      path.join(root, "paquete", ".cursor", "skills", "other", "SKILL.md"),
      ["---", "name: other", "---", "body"].join("\n"),
    );

    const catalog = await discoverCatalog(root);

    expect(catalog.skills).toEqual([]);
    expect(catalog.rules).toEqual([]);
  });

  it("returns empty arrays when .cursor trees are missing", async () => {
    const root = await createTempWorkspace();
    await expect(discoverCatalog(root)).resolves.toEqual({ skills: [], rules: [] });
  });

  it("discovers home skills and rules without workspace or skills-cursor trees", async () => {
    const home = await createTempWorkspace();
    const workspaceRoot = await createTempWorkspace();
    await mkdir(path.join(home, ".cursor", "skills", "personal"), { recursive: true });
    await mkdir(path.join(home, ".cursor", "rules"), { recursive: true });
    await mkdir(path.join(home, ".cursor", "skills-cursor", "builtin"), { recursive: true });
    await mkdir(path.join(workspaceRoot, ".cursor", "skills", "project"), { recursive: true });

    await writeFile(
      path.join(home, ".cursor", "skills", "personal", "SKILL.md"),
      ["---", "name: personal", "---", "body"].join("\n"),
    );
    await writeFile(
      path.join(home, ".cursor", "rules", "tone.mdc"),
      ["---", "title: Tone", "alwaysApply: true", "---", "body"].join("\n"),
    );
    await writeFile(
      path.join(home, ".cursor", "skills-cursor", "builtin", "SKILL.md"),
      ["---", "name: builtin", "---", "body"].join("\n"),
    );
    await writeFile(
      path.join(workspaceRoot, ".cursor", "skills", "project", "SKILL.md"),
      ["---", "name: project", "---", "body"].join("\n"),
    );

    const homeCatalog = await discoverCatalog(home);
    const workspaceCatalog = await discoverCatalog(workspaceRoot);

    expect(homeCatalog.skills.map((item) => item.id)).toEqual([
      ".cursor/skills/personal/SKILL.md",
    ]);
    expect(homeCatalog.rules.map((item) => item.id)).toEqual([".cursor/rules/tone.mdc"]);
    expect(workspaceCatalog.skills.map((item) => item.id)).toEqual([
      ".cursor/skills/project/SKILL.md",
    ]);
  });
});
