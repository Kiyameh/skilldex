# live-sync Specification

## Purpose

Mantener el dashboard sincronizado con cambios en disco bajo `.cursor/rules/` y `.cursor/skills/` mediante FileSystemWatcher.

## Requirements

### Requirement: Watch rules and skills paths
The Host SHALL register filesystem watchers covering `.cursor/rules/` and `.cursor/skills/` (including nested skill `SKILL.md` paths).

#### Scenario: Watchers registered on activate
- **WHEN** the SkillDex extension is active with a workspace folder
- **THEN** FileSystemWatchers MUST be registered for the Rules and Skills roots under `.cursor/`

### Requirement: External changes refresh catalog
When watched files are created, changed, or deleted, the Host SHALL refresh discovery/parse and push an updated catalog to the Webview.

#### Scenario: External edit updates card
- **WHEN** a user edits a Skill `description` in the native editor and saves
- **THEN** the Webview Skills section MUST update to show the new description without requiring a manual panel reload

#### Scenario: External delete removes card
- **WHEN** a watched Rule file is deleted on disk
- **THEN** that Rule MUST disappear from the Rules section after the Host processes the event

### Requirement: Debounce rapid events
The Host SHALL debounce or coalesce rapid watcher events to avoid UI thrashing.

#### Scenario: Burst of events yields stable refresh
- **WHEN** multiple filesystem events fire in quick succession for the watched trees
- **THEN** the Host MUST still deliver a coherent catalog update to the Webview (not unbounded per-event storms)

### Requirement: Dispose watchers on deactivate
Watchers SHALL be disposed when the extension deactivates or the panel lifecycle requires cleanup per design.

#### Scenario: Deactivate cleans watchers
- **WHEN** the extension deactivates
- **THEN** registered FileSystemWatchers MUST be disposed

### Requirement: Watchers follow Globales
When the selected origin is Globales, the Host SHALL watch the user home `.cursor/rules/` and `.cursor/skills/` only. A change under those trees MUST refresh the home catalog. A change under an open workspace folder MUST NOT change the Globales catalog.

#### Scenario: An edit under Globales refreshes that catalog
- **WHEN** Globales is selected and a watched skill or rule file under the user home `.cursor/` changes
- **THEN** the Host MUST push a catalog discovered from the user home

#### Scenario: A home edit is ignored while a workspace origin is selected
- **WHEN** a workspace folder is selected and a file under the user home `.cursor/skills/` changes
- **THEN** the catalog shown for that workspace folder MUST NOT change because of that event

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
