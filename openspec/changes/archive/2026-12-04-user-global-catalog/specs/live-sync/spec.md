# Spec Delta

## ADDED Requirements

### Requirement: Watchers follow Globales
When the selected origin is Globales, the Host SHALL watch the user home `.cursor/rules/` and `.cursor/skills/` only. A change under those trees MUST refresh the home catalog. A change under an open workspace folder MUST NOT change the Globales catalog.

#### Scenario: An edit under Globales refreshes that catalog
- **WHEN** Globales is selected and a watched skill or rule file under the user home `.cursor/` changes
- **THEN** the Host MUST push a catalog discovered from the user home

#### Scenario: A home edit is ignored while a workspace origin is selected
- **WHEN** a workspace folder is selected and a file under the user home `.cursor/skills/` changes
- **THEN** the catalog shown for that workspace folder MUST NOT change because of that event

## MODIFIED Requirements

### Requirement: Watchers follow the selected workspace folder
The Host SHALL watch `.cursor/rules/` and `.cursor/skills/` of the selected origin only. When the selection changes, the Host MUST stop applying filesystem events from the previous origin and MUST watch the newly selected origin. A create, change, or delete under another open workspace folder MUST NOT change the catalog shown for the selected origin.

#### Scenario: An edit in the selected folder refreshes that catalog
- **WHEN** a watched skill or rule file under the selected folder changes
- **THEN** the Host MUST push a catalog discovered from that same folder

#### Scenario: An edit in another open folder is ignored
- **WHEN** a `.cursor` file changes in an open workspace folder that is not selected
- **THEN** the catalog shown for the selected folder MUST NOT change because of that event

#### Scenario: Switching folder drops the previous watch
- **WHEN** the selected folder changes from A to B and a watched file under A then changes
- **THEN** that change MUST NOT update the catalog
- **AND** a later change under B's `.cursor/rules/` or `.cursor/skills/` MUST refresh the catalog from B
