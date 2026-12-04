# Spec Delta

## ADDED Requirements

### Requirement: Add control in the header
The dashboard header SHALL include a control labeled `Añadir +` immediately to the left of the settings button. Activating it MUST show a menu with `Skill` and `Regla`. The control MUST stay available when both catalog sections are hidden.

#### Scenario: Add sits left of settings
- **WHEN** the dashboard header renders
- **THEN** the `Añadir +` control MUST appear to the left of the settings button

#### Scenario: Menu lists Skill and Regla
- **WHEN** the user opens `Añadir +`
- **THEN** the menu MUST include `Skill`
- **AND** MUST include `Regla`

#### Scenario: Add remains when both sections are hidden
- **WHEN** both section preferences are disabled
- **THEN** the `Añadir +` control MUST still be present

### Requirement: Creation panel replaces catalog and live
Choosing `Skill` or `Regla` SHALL show a creation panel that fills the dashboard main area. While that panel is open, the Webview MUST NOT render the Skills or Rules lists, the Live block, or the raccoon empty state.

#### Scenario: Skill panel hides catalog
- **WHEN** the user chooses `Skill` from `Añadir +`
- **THEN** the Webview MUST show the skill creation panel
- **AND** MUST NOT show the Skills or Rules lists
- **AND** MUST NOT show the Live block

#### Scenario: Rule panel hides catalog
- **WHEN** the user chooses `Regla` from `Añadir +`
- **THEN** the Webview MUST show the rule creation panel
- **AND** MUST NOT show the Skills or Rules lists
- **AND** MUST NOT show the Live block

### Requirement: Search is hidden during creation
While a creation panel is open, the dashboard MUST NOT show the catalog search field. Closing the panel MUST restore the search field.

#### Scenario: Search hidden on skill panel
- **WHEN** the skill creation panel is open
- **THEN** the search field MUST NOT be visible

#### Scenario: Search restored after close
- **WHEN** the user closes the creation panel
- **THEN** the search field MUST be visible again

### Requirement: Skill creation form copy and fields
The skill panel SHALL state the origin, then a `Nombre de la skill` text field, a toggle asking whether agents may run it or only the user invokes it, a large description field, and `Enviar al chat`. For a workspace folder named `skilldex` the origin sentence MUST be `Vas a crear una skill en el repositorio skilldex`. For Globales it MUST be `Vas a crear una skill global`.

#### Scenario: Workspace skill origin sentence
- **WHEN** the skill panel is open and the selected origin is a workspace folder named `skilldex`
- **THEN** the panel MUST show `Vas a crear una skill en el repositorio skilldex`

#### Scenario: Global skill origin sentence
- **WHEN** the skill panel is open and the selected origin is Globales
- **THEN** the panel MUST show `Vas a crear una skill global`

#### Scenario: Skill fields are present
- **WHEN** the skill panel is open
- **THEN** it MUST include a text field labeled `Nombre de la skill`
- **AND** a control for agent versus manual invocation
- **AND** a large description field
- **AND** a button named `Enviar al chat`

### Requirement: Rule creation form copy and fields
The rule panel SHALL state the origin, then `¿Dónde quieres ponerla?` with existing rule files of the current origin plus `Nuevo archivo de reglas`, a `Nombre del nuevo archivo` field when that option is chosen, a `Nombre de la regla` field, a large description field, and `Enviar al chat`. For a workspace folder named `skilldex` the origin sentence MUST be `Vas a crear una regla nueva en el repositorio skilldex`. For Globales it MUST be `Vas a crear una regla global`.

#### Scenario: Workspace rule origin sentence
- **WHEN** the rule panel is open and the selected origin is a workspace folder named `skilldex`
- **THEN** the panel MUST show `Vas a crear una regla nueva en el repositorio skilldex`

#### Scenario: Global rule origin sentence
- **WHEN** the rule panel is open and the selected origin is Globales
- **THEN** the panel MUST show `Vas a crear una regla global`

#### Scenario: File picker includes existing rules and new
- **WHEN** the rule panel is open and the catalog has a rule whose visible title is `Tone`
- **THEN** the file picker MUST include `Tone`
- **AND** MUST include `Nuevo archivo de reglas`

### Requirement: Skill name kebab-case validation
The skill name SHALL be valid only when, after trimming, it matches kebab-case: lowercase ASCII letters and digits, segments separated by single hyphens, no leading or trailing hyphen. An invalid name MUST block `Enviar al chat` and MUST show a validation message. A valid name MUST allow `Enviar al chat` when the description is also non-empty after trim.

#### Scenario: Valid kebab-case enables submit
- **WHEN** the skill name is `git-commit` and the description has non-whitespace text
- **THEN** `Enviar al chat` MUST be enabled

#### Scenario: Uppercase name is invalid
- **WHEN** the skill name is `Git-Commit`
- **THEN** `Enviar al chat` MUST be disabled
- **AND** the Webview MUST show a validation message on the name field

#### Scenario: Empty description blocks submit
- **WHEN** the skill name is `git-commit` and the description is only spaces
- **THEN** `Enviar al chat` MUST be disabled

### Requirement: Rule form requires name, file, and description
`Enviar al chat` on the rule panel SHALL stay disabled until a file option is chosen, `Nombre de la regla` has non-whitespace text, and the description has non-whitespace text. If the file option is `Nuevo archivo de reglas`, the new file name MUST also have non-whitespace text. The rule name MUST NOT use the skill kebab-case rule.

#### Scenario: Complete rule form enables submit
- **WHEN** the file option is `Nuevo archivo de reglas`, the new file name is `tone.mdc`, the rule name is `Tone`, and the description has non-whitespace text
- **THEN** `Enviar al chat` MUST be enabled

#### Scenario: Empty rule name blocks submit
- **WHEN** the rule name is only spaces
- **THEN** `Enviar al chat` MUST be disabled

### Requirement: Close creation with the X control
The creation panel SHALL include a control named `Cerrar` that dismisses the panel. Activating it MUST restore the previous main content and MUST NOT send a create request.

#### Scenario: X closes the skill panel
- **WHEN** the skill panel is open and the user activates `Cerrar`
- **THEN** the skill panel MUST NOT remain visible
- **AND** the Webview MUST NOT send a create request

#### Scenario: X closes the rule panel
- **WHEN** the rule panel is open and the user activates `Cerrar`
- **THEN** the rule panel MUST NOT remain visible
- **AND** the Webview MUST NOT send a create request

### Requirement: Submit closes the creation panel
Activating `Enviar al chat` on a valid form SHALL send the create request and MUST close the creation panel. A failed Host result MUST appear in the existing dashboard error area after the panel has closed.

#### Scenario: Skill submit closes the panel
- **WHEN** the skill form is valid and the user activates `Enviar al chat`
- **THEN** the Webview MUST send the create-skill request
- **AND** the skill panel MUST NOT remain visible

#### Scenario: Rule submit closes the panel
- **WHEN** the rule form is valid and the user activates `Enviar al chat`
- **THEN** the Webview MUST send the create-rule request
- **AND** the rule panel MUST NOT remain visible

#### Scenario: Failed create shows the dashboard error
- **WHEN** the Host returns a failed create result after submit
- **THEN** the dashboard MUST show that error in the existing action-error area
