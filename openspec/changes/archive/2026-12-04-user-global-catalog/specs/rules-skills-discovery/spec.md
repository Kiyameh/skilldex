# Spec Delta

## ADDED Requirements

### Requirement: Discovery uses the user home for Globales
When the selected origin is Globales, the Host SHALL discover skills under the user home `.cursor/skills/` and rules under the user home `.cursor/rules/`. The Host MUST NOT include items from any open workspace folder. The Host MUST NOT scan `skills-cursor`, plugin trees, Customize User Rules text, or `~/.agents/`. A missing home `.cursor/rules` or `.cursor/skills` tree MUST yield an empty list for that kind. Catalog item ids MUST stay relative to the user home.

#### Scenario: Only home skills are catalogued
- **WHEN** Globales is selected, the home contains `.cursor/skills/personal/SKILL.md`, and an open workspace folder contains `.cursor/skills/project/SKILL.md`
- **THEN** the catalog MUST include the home skill
- **AND** the catalog MUST NOT include the project skill

#### Scenario: Only home rules are catalogued
- **WHEN** Globales is selected and the home contains `.cursor/rules/tone.mdc`
- **THEN** the catalog MUST include that rule
- **AND** the catalog MUST NOT include rules from open workspace folders

#### Scenario: Missing home trees yield empty lists
- **WHEN** Globales is selected and the home has neither `.cursor/rules` nor `.cursor/skills`
- **THEN** the catalog `skills` list MUST be empty
- **AND** the catalog `rules` list MUST be empty

#### Scenario: Home relative ids
- **WHEN** Globales is selected and the home contains `.cursor/skills/personal/SKILL.md`
- **THEN** the catalog item id MUST be `.cursor/skills/personal/SKILL.md`
- **AND** the catalog item path MUST be that file under the user home

#### Scenario: Built-in Cursor skills stay out
- **WHEN** Globales is selected and `~/.cursor/skills-cursor/` contains a `SKILL.md`
- **THEN** that skill MUST NOT appear in the catalog

#### Scenario: Globales is not mixed into a workspace catalog
- **WHEN** a workspace folder is selected and the home contains `.cursor/skills/personal/SKILL.md`
- **THEN** the catalog MUST NOT include that home skill

## MODIFIED Requirements

### Requirement: Discovery uses the selected workspace folder
The Host SHALL discover rules and skills only under the selected origin. When that origin is a workspace folder, discovery MUST use its configured AI tool directory (`skilldex.ai-tool-directory`, default `.cursor`). Other open workspace folders MUST NOT contribute catalog items. A missing rules or skills tree MUST yield an empty list for that kind. Catalog item ids MUST stay relative to the selected origin. Nested `.cursor` trees outside that origin MUST NOT be scanned.

#### Scenario: Only the selected folder is catalogued
- **WHEN** workspace folder A contains `.cursor/skills/alpha/SKILL.md` and workspace folder B contains `.cursor/skills/beta/SKILL.md`, and B is selected
- **THEN** the catalog MUST include the skill from B
- **AND** the catalog MUST NOT include the skill from A

#### Scenario: A folder without .cursor yields an empty catalog
- **WHEN** the selected workspace folder has neither `.cursor/rules` nor `.cursor/skills`
- **THEN** the catalog `skills` list MUST be empty
- **AND** the catalog `rules` list MUST be empty

#### Scenario: The same relative id stays tied to the selected folder
- **WHEN** two open folders each contain `.cursor/skills/demo/SKILL.md` and one of them is selected
- **THEN** the catalog item id MUST be `.cursor/skills/demo/SKILL.md`
- **AND** the catalog item path MUST be the file inside the selected folder

#### Scenario: Nested .cursor trees are not a choice
- **WHEN** the selected folder's `.cursor/` tree is empty and a descendant directory contains its own `.cursor/skills/other/SKILL.md`
- **THEN** that nested skill MUST NOT appear in the catalog
