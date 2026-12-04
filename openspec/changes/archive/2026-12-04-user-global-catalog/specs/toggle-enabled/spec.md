# Spec Delta

## MODIFIED Requirements

### Requirement: Toggle resolves against the selected workspace folder
The Host SHALL resolve a toggle item id against the selected origin's root. The write MUST update that origin's file and MUST NOT update a file with the same relative id in another origin.

#### Scenario: Toggle writes only the selected copy
- **WHEN** two open workspace folders each contain `.cursor/skills/demo/SKILL.md`, folder B is selected, and the user toggles that skill
- **THEN** the Host MUST persist the native activation key in folder B's file
- **AND** folder A's file MUST remain unchanged

#### Scenario: Toggle writes the home copy on Globales
- **WHEN** Globales is selected, the home contains `.cursor/skills/personal/SKILL.md`, an open workspace folder contains a file with the same relative id, and the user toggles that skill
- **THEN** the Host MUST persist the native activation key in the home file
- **AND** the workspace file MUST remain unchanged
