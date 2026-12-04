import { describe, expect, it } from "vitest";
import { readSkillMessages } from "./read-skill-messages.js";

function configurationWith(value: unknown) {
  return { get: (section: string) => (section === "skillMessages" ? value : undefined) };
}

describe("readSkillMessages", () => {
  it("returns the messages keyed by skill name", () => {
    expect(readSkillMessages(configurationWith({ "git-commit": "con el nombre Andoni" }))).toEqual({
      "git-commit": "con el nombre Andoni",
    });
  });

  it("ignores entries whose value is not text", () => {
    expect(readSkillMessages(configurationWith({ "git-commit": 3, other: "hola" }))).toEqual({
      other: "hola",
    });
  });

  it.each([["text"], [3], [null], [undefined], [["a"]]])(
    "returns an empty object when the setting is %j",
    (value) => {
      expect(readSkillMessages(configurationWith(value))).toEqual({});
    },
  );
});
