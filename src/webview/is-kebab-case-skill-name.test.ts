import { describe, expect, it } from "vitest";
import { isKebabCaseSkillName } from "./is-kebab-case-skill-name";

describe("isKebabCaseSkillName", () => {
  it("accepts git-commit", () => {
    expect(isKebabCaseSkillName("git-commit")).toBe(true);
    expect(isKebabCaseSkillName("  git-commit  ")).toBe(true);
  });

  it("rejects uppercase names", () => {
    expect(isKebabCaseSkillName("Git-Commit")).toBe(false);
  });

  it("rejects an empty name", () => {
    expect(isKebabCaseSkillName("")).toBe(false);
    expect(isKebabCaseSkillName("   ")).toBe(false);
  });

  it("rejects a leading or trailing hyphen", () => {
    expect(isKebabCaseSkillName("-git-commit")).toBe(false);
    expect(isKebabCaseSkillName("git-commit-")).toBe(false);
  });
});
