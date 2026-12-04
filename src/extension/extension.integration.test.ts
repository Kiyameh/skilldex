import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import * as vscode from "vscode";
import { OPEN_DASHBOARD_COMMAND } from "./constants.js";
import { CREATION_WIZARD_NAMES, userCreationWizardSkillPath } from "./creation-wizards.js";

const SKILLDEX_EXTENSION_ID = "andoni.skilldex";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readContributedSetting(packageJson: unknown, settingKey: string): Record<string, unknown> {
  assert.ok(isRecord(packageJson));
  const contributes = packageJson["contributes"];
  assert.ok(isRecord(contributes));
  const configuration = contributes["configuration"];
  assert.ok(isRecord(configuration));
  const properties = configuration["properties"];
  assert.ok(isRecord(properties));
  const setting = properties[settingKey];
  assert.ok(isRecord(setting), `${settingKey} should be contributed`);
  return setting;
}

suite("SkillDex extension scaffold", () => {
  test("activates and registers the open dashboard command", async () => {
    const extension = vscode.extensions.getExtension(SKILLDEX_EXTENSION_ID);
    assert.ok(extension, "SkillDex extension should be installed in the test host");

    await extension.activate();
    assert.equal(extension.isActive, true);

    const commands = await vscode.commands.getCommands(true);
    assert.ok(
      commands.includes(OPEN_DASHBOARD_COMMAND),
      `${OPEN_DASHBOARD_COMMAND} should be registered`,
    );

    const home = os.homedir();
    for (const name of CREATION_WIZARD_NAMES) {
      const skillPath = userCreationWizardSkillPath(home, name);
      if (existsSync(skillPath)) continue;
      assert.equal(
        existsSync(path.dirname(skillPath)),
        false,
        `Test mode must not seed ${name} into the real user home`,
      );
    }
  });

  test("exposes SkillDex setting defaults after activation", async () => {
    const extension = vscode.extensions.getExtension(SKILLDEX_EXTENSION_ID);
    assert.ok(extension, "SkillDex extension should be installed in the test host");

    await extension.activate();

    const configuration = vscode.workspace.getConfiguration("skilldex");
    assert.equal(configuration.get("showSkills"), true);
    assert.equal(configuration.get("showRules"), true);
    assert.equal(configuration.get("showLiveArea"), true);
    assert.equal(configuration.get("ai-tool-directory"), ".cursor");
    assert.equal(configuration.get("remoteSkillsRepositoryUrl"), undefined);
  });

  test("contributes the skill messages setting as an object of text values", async () => {
    const extension = vscode.extensions.getExtension(SKILLDEX_EXTENSION_ID);
    assert.ok(extension, "SkillDex extension should be installed in the test host");

    await extension.activate();

    const configuration = vscode.workspace.getConfiguration("skilldex");
    assert.deepEqual(configuration.get("skillMessages"), {});

    const setting = readContributedSetting(extension.packageJSON, "skilldex.skillMessages");
    assert.equal(setting["type"], "object");
    assert.equal(setting["scope"], "application");
    assert.deepEqual(setting["additionalProperties"], { type: "string" });
  });
});
