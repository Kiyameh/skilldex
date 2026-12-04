import { describe, expect, it } from "vitest";
import { withSkillMessage } from "./update-skill-message.js";

describe("withSkillMessage", () => {
  it("adds a message and keeps the others", () => {
    expect(withSkillMessage({ other: "hola" }, "git-commit", "con el nombre Andoni")).toEqual({
      other: "hola",
      "git-commit": "con el nombre Andoni",
    });
  });

  it("replaces an existing message", () => {
    expect(withSkillMessage({ "git-commit": "viejo" }, "git-commit", "nuevo")).toEqual({
      "git-commit": "nuevo",
    });
  });

  it("removes the key when the message is empty", () => {
    expect(withSkillMessage({ "git-commit": "viejo", other: "hola" }, "git-commit", "")).toEqual({
      other: "hola",
    });
  });

  it("removes the key when the message is only whitespace", () => {
    expect(withSkillMessage({ "git-commit": "viejo" }, "git-commit", "  ")).toEqual({});
  });

  it("does not mutate the input", () => {
    const original = { "git-commit": "viejo" };
    withSkillMessage(original, "git-commit", "nuevo");
    expect(original).toEqual({ "git-commit": "viejo" });
  });
});
