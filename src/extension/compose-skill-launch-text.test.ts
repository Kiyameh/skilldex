import { describe, expect, it } from "vitest";
import { composeSkillLaunchText } from "./compose-skill-launch-text.js";

describe("composeSkillLaunchText", () => {
  it("replaces the placeholder with the skill invocation", () => {
    expect(
      composeSkillLaunchText("git-commit", "Por favor lanza [skill] con el nombre Andoni"),
    ).toBe("Por favor lanza /git-commit con el nombre Andoni");
  });

  it("replaces every placeholder", () => {
    expect(composeSkillLaunchText("git-commit", "[skill] y después [skill]")).toBe(
      "/git-commit y después /git-commit",
    );
  });

  it("prepends the skill when the message has no placeholder", () => {
    expect(composeSkillLaunchText("git-commit", "con el nombre Andoni")).toBe(
      "/git-commit con el nombre Andoni",
    );
  });

  it("uses the default message when there is no message", () => {
    expect(composeSkillLaunchText("git-commit", undefined)).toBe(
      "Usa la skill /git-commit, por favor",
    );
  });

  it("uses the default message when the message is empty", () => {
    expect(composeSkillLaunchText("git-commit", "")).toBe("Usa la skill /git-commit, por favor");
  });

  it("uses the default message when the message is only whitespace", () => {
    expect(composeSkillLaunchText("git-commit", "   \n ")).toBe(
      "Usa la skill /git-commit, por favor",
    );
  });

  it("trims the message before composing", () => {
    expect(composeSkillLaunchText("git-commit", "  hola  ")).toBe("/git-commit hola");
  });
});
