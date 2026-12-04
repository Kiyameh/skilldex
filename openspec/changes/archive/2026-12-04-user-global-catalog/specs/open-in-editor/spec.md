# Spec Delta

## MODIFIED Requirements

### Requirement: Open resolves against the selected workspace folder
The Host SHALL resolve an open item id against the selected origin's root. The native editor MUST open that origin's file and MUST NOT open a file with the same relative id from another origin.

#### Scenario: Open shows the selected copy
- **WHEN** two open workspace folders each contain `.cursor/rules/sample.mdc`, folder B is selected, and the user chooses Open on that rule
- **THEN** the Host MUST open folder B's `sample.mdc` with `showTextDocument`
- **AND** the Host MUST NOT open folder A's `sample.mdc` for that request

#### Scenario: Open shows the home copy on Globales
- **WHEN** Globales is selected, the home contains `.cursor/rules/tone.mdc`, and the user chooses Open on that rule
- **THEN** the Host MUST open the home `tone.mdc` with `showTextDocument`
