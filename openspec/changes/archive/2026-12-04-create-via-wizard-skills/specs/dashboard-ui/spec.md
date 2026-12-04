# Spec Delta

## ADDED Requirements

### Requirement: Creation forms expose Edit and Reset
Each creation panel SHALL include a muted yellow-outline notice at the bottom of the dashboard that names the factory wizard in use. That notice MUST include a control named `Editar skill` and a control named `Restablecer`. `Enviar al chat` MUST remain under the form fields. The skill notice MUST target the skill wizard. The rule notice MUST target the rule wizard. Activating either template control MUST NOT close the panel and MUST NOT send a create request.

#### Scenario: Skill panel shows wizard actions
- **WHEN** the skill creation panel is open
- **THEN** it MUST include a control named `Editar skill`
- **AND** MUST include a control named `Restablecer`
- **AND** MUST include the text `skill-creation-wizard`
- **AND** MUST include `para ayudarte en la creación de la skill`

#### Scenario: Rule panel shows wizard actions
- **WHEN** the rule creation panel is open
- **THEN** it MUST include a control named `Editar skill`
- **AND** MUST include a control named `Restablecer`
- **AND** MUST include the text `rule-creation-wizard`
- **AND** MUST include `para ayudarte en la creación de la regla`

#### Scenario: Edit does not submit create
- **WHEN** the skill panel is open and the user activates `Editar skill`
- **THEN** the Webview MUST send the open-creation-wizard request for `skill`
- **AND** MUST NOT send a create request
- **AND** the skill panel MUST remain visible

#### Scenario: Reset asks for confirmation before sending
- **WHEN** the rule panel is open and the user activates `Restablecer`
- **THEN** the Webview MUST ask for confirmation before sending any reset request
- **AND** MUST NOT send a create request
- **AND** the rule panel MUST remain visible

#### Scenario: Dismissed reset does not call the Host
- **WHEN** the user activates `Restablecer` on the skill panel and dismisses the confirmation
- **THEN** the Webview MUST NOT send the reset-creation-wizard request

#### Scenario: Confirmed reset calls the Host
- **WHEN** the user activates `Restablecer` on the skill panel and confirms
- **THEN** the Webview MUST send the reset-creation-wizard request for `skill`

### Requirement: Wizard action failures are shown
If opening or resetting a creation wizard fails, the dashboard SHALL show the Host `error` in the existing action-error area. The creation panel MUST stay open.

#### Scenario: Failed reset shows the dashboard error
- **WHEN** the Host returns a failed reset result while the skill panel is open
- **THEN** the dashboard MUST show that error in the existing action-error area
- **AND** the skill panel MUST remain visible

### Requirement: Cancel closes the creation panel
Each creation form SHALL include a control named `Cancelar` immediately to the left of `Enviar al chat`. Activating it MUST dismiss the panel and MUST NOT send a create request. `Cancelar` MUST NOT use the primary button background.

#### Scenario: Cancel closes the skill panel
- **WHEN** the skill panel is open and the user activates `Cancelar`
- **THEN** the skill panel MUST NOT remain visible
- **AND** the Webview MUST NOT send a create request

#### Scenario: Cancel closes the rule panel
- **WHEN** the rule panel is open and the user activates `Cancelar`
- **THEN** the rule panel MUST NOT remain visible
- **AND** the Webview MUST NOT send a create request

### Requirement: No Webview editor for creation wizards
The creation panels MUST NOT include a text field or other Webview editor for the wizard `SKILL.md` body. Editing the wizard MUST happen in the native editor after `Editar skill`.

#### Scenario: Skill panel has no wizard body field
- **WHEN** the skill creation panel is open
- **THEN** the Webview MUST NOT show a field whose purpose is to edit the skill wizard body
