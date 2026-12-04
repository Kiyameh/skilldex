import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import matter from "gray-matter";
import {
  CREATION_WIZARD_NAMES,
  RULE_CREATION_WIZARD_NAME,
  SKILL_CREATION_WIZARD_NAME,
  factoryWizardsDirectory,
  resetCreationWizard,
  seedMissingCreationWizard,
  seedMissingCreationWizards,
  userCreationWizardSkillPath,
} from "./creation-wizards.js";

const temporaryRoots: string[] = [];
const FACTORY_ROOT = factoryWizardsDirectory(process.cwd());

async function createTempHome(): Promise<string> {
  const root = await mkdtemp(path.join(os.tmpdir(), "skilldex-wizards-"));
  temporaryRoots.push(root);
  return root;
}

afterEach(async () => {
  await Promise.all(
    temporaryRoots.splice(0).map((root) => rm(root, { recursive: true, force: true })),
  );
});

describe("creation wizard factory files", () => {
  it("marks both factory wizards as manual invocation", async () => {
    for (const name of CREATION_WIZARD_NAMES) {
      const contents = await readFile(path.join(FACTORY_ROOT, name, "SKILL.md"), "utf8");
      const parsed = matter(contents);
      expect(parsed.data["disable-model-invocation"]).toBe(true);
    }
  });
});

describe("seedMissingCreationWizards", () => {
  it("copies a missing wizard and keeps an existing SKILL.md", async () => {
    const home = await createTempHome();
    await seedMissingCreationWizards(home, FACTORY_ROOT);

    const skillPath = userCreationWizardSkillPath(home, SKILL_CREATION_WIZARD_NAME);
    const factoryBody = await readFile(
      path.join(FACTORY_ROOT, SKILL_CREATION_WIZARD_NAME, "SKILL.md"),
      "utf8",
    );
    expect(await readFile(skillPath, "utf8")).toBe(factoryBody);

    const customBody = "---\nname: skill-creation-wizard\n---\ncustom\n";
    await writeFile(skillPath, customBody);
    await seedMissingCreationWizard(home, FACTORY_ROOT, SKILL_CREATION_WIZARD_NAME);
    expect(await readFile(skillPath, "utf8")).toBe(customBody);
  });

  it("does not copy wizards into a workspace skills folder", async () => {
    const home = await createTempHome();
    const workspace = await createTempHome();
    await mkdir(path.join(workspace, ".cursor", "skills"), { recursive: true });
    await seedMissingCreationWizards(home, FACTORY_ROOT);

    await expect(
      readFile(path.join(workspace, ".cursor", "skills", SKILL_CREATION_WIZARD_NAME, "SKILL.md")),
    ).rejects.toThrow();
  });
});

describe("resetCreationWizard", () => {
  it("replaces the user tree with the factory copy", async () => {
    const home = await createTempHome();
    await seedMissingCreationWizards(home, FACTORY_ROOT);
    const skillPath = userCreationWizardSkillPath(home, RULE_CREATION_WIZARD_NAME);
    await writeFile(skillPath, "custom rule wizard\n");

    await resetCreationWizard(home, FACTORY_ROOT, RULE_CREATION_WIZARD_NAME);

    const factoryBody = await readFile(
      path.join(FACTORY_ROOT, RULE_CREATION_WIZARD_NAME, "SKILL.md"),
      "utf8",
    );
    expect(await readFile(skillPath, "utf8")).toBe(factoryBody);
  });
});
