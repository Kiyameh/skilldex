# Spec Delta

## ADDED Requirements

### Requirement: Snapshot includes the user global origin
The catalog-origin snapshot SHALL append Globales after the open workspace folders. That entry's `id` MUST be `skilldex:user-global`, `name` MUST be `Globales (usuario)`, and `path` MUST be the user home directory. When no workspace folder is open, `folders` MUST contain only that entry and `selectedId` MUST be `skilldex:user-global`.

#### Scenario: Globales is always present
- **WHEN** the Host sends the snapshot
- **THEN** the last entry MUST have `id` `skilldex:user-global`
- **AND** its `name` MUST be `Globales (usuario)`

#### Scenario: No workspace folder still has Globales
- **WHEN** no workspace folder is open
- **THEN** `folders` MUST contain only Globales
- **AND** `selectedId` MUST be `skilldex:user-global`

## MODIFIED Requirements

### Requirement: Workspace folder snapshot message
The shared contract SHALL define a Host→Webview message whose discriminant identifies a workspace-folder snapshot. The payload MUST be `folders`, an array of `{ id: string, name: string, path: string }`, and `selectedId`, a string equal to one entry `id`. Workspace folder fields MUST keep URI, name, and filesystem path. `selectedId` MUST NOT be `null`. The use of `any` for this payload is forbidden.

#### Scenario: Snapshot fields are typed
- **WHEN** the Host sends the catalog origins
- **THEN** the message MUST be the workspace-folder snapshot defined by the shared contract
- **AND** each folder MUST include `id`, `name`, and `path` as strings
- **AND** `selectedId` MUST be the `id` of one of those folders

### Requirement: Select workspace folder message
The shared contract SHALL define a Webview→Host message that asks the Host to select a catalog origin. The payload MUST be the origin `id` string, which MAY be a workspace folder URI or `skilldex:user-global`. The message MUST NOT carry catalog items.

#### Scenario: Select request is typed
- **WHEN** the Webview asks to analyze another catalog origin
- **THEN** it MUST send the select-workspace-folder message defined by the shared contract
- **AND** the message MUST include that origin `id`
- **AND** the message MUST NOT include skills or rules

### Requirement: Host pushes a workspace folder snapshot
The Host SHALL send a workspace-folder snapshot when the dashboard Webview session starts, when the set of open workspace folders changes, and when the selected origin changes. On session start, `selectedId` MUST be the last selection stored for that window when that origin is still in `folders`; otherwise it MUST be the first open workspace folder, or `skilldex:user-global` when none are open. An `id` that is not in `folders` MUST NOT change `selectedId` and MUST NOT replace the catalog.

#### Scenario: Snapshot when the session starts
- **WHEN** the dashboard Webview session starts
- **THEN** the Host MUST send a workspace-folder snapshot that includes the open workspace folders and Globales

#### Scenario: Stored selection is restored
- **WHEN** the session starts, a previous selection was stored for that window, and that origin is still in `folders`
- **THEN** `selectedId` MUST be that origin's `id`

#### Scenario: Missing stored selection uses the first folder
- **WHEN** the session starts, there is no stored selection that still matches an origin in `folders`, and at least one workspace folder is open
- **THEN** `selectedId` MUST be the `id` of the first workspace folder

#### Scenario: No folder sends a null selection
- **WHEN** the session starts and no workspace folder is open
- **THEN** `folders` MUST contain only Globales
- **AND** `selectedId` MUST be `skilldex:user-global`

#### Scenario: Adding a folder keeps the current selection
- **WHEN** a workspace folder is added and the current selection is still in `folders`
- **THEN** the Host MUST send a new snapshot that includes the added folder and Globales
- **AND** `selectedId` MUST stay the current origin's `id`

#### Scenario: Removing the selected folder falls back to the first
- **WHEN** the selected workspace folder is removed and at least one other workspace folder remains open
- **THEN** the Host MUST send a snapshot whose `selectedId` is the `id` of the first remaining workspace folder

#### Scenario: Unknown id does not switch the catalog
- **WHEN** the Webview sends a select request whose `id` is not one of the snapshot entries
- **THEN** the Host MUST keep the current `selectedId`
- **AND** the Host MUST NOT replace the catalog with items from another origin

#### Scenario: Stored Globales is restored
- **WHEN** the session starts and the stored selection is `skilldex:user-global`
- **THEN** `selectedId` MUST be `skilldex:user-global`
