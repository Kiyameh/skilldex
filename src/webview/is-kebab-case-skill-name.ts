const KEBAB_CASE_SKILL_NAME = /^[a-z0-9]+(?:-[a-z0-9]+)*$/u;

export function isKebabCaseSkillName(value: string): boolean {
  return KEBAB_CASE_SKILL_NAME.test(value.trim());
}
