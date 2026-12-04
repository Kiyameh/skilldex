# create-catalog-item Specification

## Purpose

Permitir crear una skill o una rule en el origen seleccionado mediante un briefing al agente: el Host compone una plantilla y abre un chat nuevo que lanza al modelo, sin escribir el fichero desde SkillDex.

## Requirements

### Requirement: Host does not write the catalog file
Cuando el Webview pide crear una skill o una rule, el Host SHALL componer el texto de briefing y abrirlo en un chat nuevo. El Host MUST NOT crear, copiar ni editar el `SKILL.md` ni el fichero de rules del ítem pedido. El Host MAY escribir solo las dos skills wizard bajo el home `.cursor/skills/` al sembrar, al abrir una wizard ausente o al restablecer de fábrica.

#### Scenario: Skill briefing does not create SKILL.md
- **WHEN** el Webview pide crear una skill
- **THEN** el Host MUST NOT crear un directorio de skill ni un `SKILL.md` para el nombre pedido en el formulario

#### Scenario: Rule briefing does not write a rule file
- **WHEN** el Webview pide crear una rule
- **THEN** el Host MUST NOT crear ni modificar un `.mdc` o `.md` de rules para esa rule

### Requirement: Outgoing briefing envelope
El texto enviado al chat SHALL empezar con `Ejecuta la /skill-creation-wizard con estos parámetros:` o `Ejecuta la /rule-creation-wizard con estos parámetros:`, un salto de línea y una lista de líneas `- clave: valor`. El texto MUST NOT incluir `Teniendo en cuenta estos parámetros:` ni `Ejecuta los siguientes pasos:`. El Host MUST NOT incrustar el cuerpo de un `SKILL.md` de wizard en el mensaje.

#### Scenario: Skill envelope lists parameters
- **WHEN** el Webview pide crear una skill llamada `git-commit` con invocación `auto` y brief `Crea commits` en una carpeta de workspace llamada `skilldex`
- **THEN** el texto MUST incluir `Ejecuta la /skill-creation-wizard con estos parámetros:`
- **AND** MUST incluir `- scope: skilldex`
- **AND** MUST incluir `- nombre_skill: git-commit`
- **AND** MUST incluir `- modo_invocacion: auto`
- **AND** MUST incluir `- brief_inicial: Crea commits`
- **AND** MUST NOT incluir `Ejecuta los siguientes pasos:`

#### Scenario: Rule envelope lists parameters
- **WHEN** el Webview pide crear una rule llamada `Tone` con archivo `tone.mdc` y brief `Ajusta el tono`
- **THEN** el texto MUST incluir `Ejecuta la /rule-creation-wizard con estos parámetros:`
- **AND** MUST incluir `- archivo: tone.mdc`
- **AND** MUST incluir `- nombre_rule: Tone`
- **AND** MUST incluir `- brief_inicial: Ajusta el tono`

### Requirement: Skill briefing substitutes form fields
En el sobre de skill, `nombre_skill` MUST ser el nombre, `brief_inicial` el brief, `modo_invocacion` `auto` o `manual`, y `scope` el nombre de la carpeta de workspace o `User config`.

#### Scenario: Workspace skill scope
- **WHEN** el origen elegido es una carpeta de workspace llamada `skilldex`
- **THEN** el sobre MUST incluir `- scope: skilldex`

#### Scenario: User-config skill scope
- **WHEN** el origen elegido es Globales
- **THEN** el sobre MUST incluir `- scope: User config`

#### Scenario: Auto invocation token
- **WHEN** el formulario pide ejecución por agentes
- **THEN** el sobre MUST incluir `- modo_invocacion: auto`

#### Scenario: Manual invocation token
- **WHEN** el formulario pide ejecución solo al invocar
- **THEN** el sobre MUST incluir `- modo_invocacion: manual`

### Requirement: Rule briefing substitutes form fields
En el sobre de rule, `nombre_rule` y `brief_inicial` MUST sustituirse como en skill. `archivo` MUST ser el id relativo del fichero elegido, o el nombre del archivo nuevo si se eligió crear uno. El Host MUST NOT interpretar si `nombre_rule` es título, sección o nombre de fichero.

#### Scenario: Existing rule file id
- **WHEN** el formulario elige el fichero de catálogo cuyo id es `.cursor/rules/core-rules.mdc`
- **THEN** el sobre MUST incluir `- archivo: .cursor/rules/core-rules.mdc`

#### Scenario: New rule file name
- **WHEN** el formulario elige `Nuevo archivo de reglas` y el nombre del nuevo archivo es `tone.mdc`
- **THEN** el sobre MUST incluir `- archivo: tone.mdc`

#### Scenario: User-config rule scope
- **WHEN** el origen elegido es Globales
- **THEN** el sobre MUST incluir `- scope: User config`

### Requirement: New chat launches the agent
El Host SHALL abrir un chat de agente **nuevo** con el texto compuesto como consulta y MUST lanzar al agente si el comando del editor lo permite. El Host MUST NOT pegar el briefing en el chat que ya estaba abierto.

#### Scenario: Skill briefing opens a new chat
- **WHEN** el Webview pide crear una skill y el comando de chat nuevo acepta una consulta
- **THEN** el Host MUST abrir un chat nuevo cuyo contenido inicial es el texto compuesto
- **AND** MUST pedir que el agente arranque con esa consulta

#### Scenario: Rule briefing opens a new chat
- **WHEN** el Webview pide crear una rule y el comando de chat nuevo acepta una consulta
- **THEN** el Host MUST abrir un chat nuevo cuyo contenido inicial es el texto compuesto
- **AND** MUST pedir que el agente arranque con esa consulta

#### Scenario: Current chat is left alone
- **WHEN** el Host abre el briefing de creación
- **THEN** el Host MUST NOT usar el flujo de pegado en el chat actual de lanzar una skill

### Requirement: Creation failure is reported
Si el comando de chat nuevo rechaza o no está disponible, el Host SHALL responder al Webview con un resultado fallido que incluya `kind` y un `error` en texto. El Host MUST NOT lanzar una excepción sin capturar.

#### Scenario: Chat command fails
- **WHEN** el Webview pide crear una skill y el comando de chat nuevo rechaza
- **THEN** el Host MUST responder con `ok` en `false`, `kind` `skill` y un `error` en texto

#### Scenario: Creation succeeds
- **WHEN** el chat nuevo se abre con la consulta sin error
- **THEN** el Host MUST responder con `ok` en `true` y el `kind` pedido

### Requirement: Factory creation wizards
The extension SHALL ship two factory skills named `skill-creation-wizard` and `rule-creation-wizard`. Each MUST be a folder containing `SKILL.md`. Factory frontmatter MUST set `disable-model-invocation` to `true`. The Host MUST treat those names as the invocation targets for create.

#### Scenario: Skill wizard is packaged
- **WHEN** the extension package is inspected
- **THEN** it MUST include a factory `SKILL.md` for `skill-creation-wizard`

#### Scenario: Rule wizard is packaged
- **WHEN** the extension package is inspected
- **THEN** it MUST include a factory `SKILL.md` for `rule-creation-wizard`

#### Scenario: Factory wizards are manual
- **WHEN** a factory wizard `SKILL.md` is read
- **THEN** its frontmatter MUST set `disable-model-invocation` to exactly `true`

### Requirement: Seed wizards into user skills when missing
On activation outside tests, the Host SHALL copy each factory wizard into the user home `.cursor/skills/<name>/` only when that folder has no `SKILL.md`. The Host MUST NOT overwrite an existing user `SKILL.md`. The Host MUST NOT seed into a workspace `.cursor/skills/`.

#### Scenario: Missing wizards are copied
- **WHEN** activation runs outside tests and the home has no `skill-creation-wizard/SKILL.md`
- **THEN** the Host MUST copy the factory skill tree to `~/.cursor/skills/skill-creation-wizard/`

#### Scenario: Existing user wizard is kept
- **WHEN** activation runs and the home already has `skill-creation-wizard/SKILL.md` with custom body
- **THEN** the Host MUST NOT replace that file

#### Scenario: Workspace skills are not seeded
- **WHEN** activation runs and a workspace folder has `.cursor/skills/`
- **THEN** the Host MUST NOT copy the wizards into that workspace folder

### Requirement: Tests do not seed the real user home
When the extension runs in test mode, the Host MUST NOT copy creation wizards into the developer's real home `.cursor/skills/`.

#### Scenario: Test activation skips seed
- **WHEN** the extension activates in test mode
- **THEN** the Host MUST NOT write `skill-creation-wizard` or `rule-creation-wizard` under the real user home

### Requirement: Open creation wizard in the native editor
When the Webview asks to edit a creation wizard, the Host SHALL copy the factory tree if that user `SKILL.md` is missing, then open the user-home `SKILL.md` with `showTextDocument`. The Host MUST NOT open a workspace copy with the same folder name. The Host MUST NOT provide a Webview editor for the wizard body.

#### Scenario: Edit opens the home skill wizard
- **WHEN** the Webview asks to edit the skill wizard and the home file exists
- **THEN** the Host MUST open `~/.cursor/skills/skill-creation-wizard/SKILL.md`

#### Scenario: Edit opens the home rule wizard
- **WHEN** the Webview asks to edit the rule wizard and the home file exists
- **THEN** the Host MUST open `~/.cursor/skills/rule-creation-wizard/SKILL.md`

#### Scenario: Edit seeds then opens a missing wizard
- **WHEN** the Webview asks to edit the skill wizard and the home file is missing
- **THEN** the Host MUST copy the factory tree
- **AND** MUST open the resulting home `SKILL.md`

### Requirement: Reset creation wizard from factory
When the Webview asks to reset a creation wizard, the Host SHALL replace the user-home tree with the factory copy. The Host MUST NOT open the file as part of reset. Confirmation MUST already have happened in the Webview; the Host MUST treat the request as confirmed.

#### Scenario: Reset overwrites the home wizard
- **WHEN** the Webview asks to reset the skill wizard
- **THEN** the Host MUST write the factory `SKILL.md` over `~/.cursor/skills/skill-creation-wizard/SKILL.md`

#### Scenario: Reset does not open the editor
- **WHEN** the Webview asks to reset the rule wizard
- **THEN** the Host MUST NOT open `rule-creation-wizard/SKILL.md` as part of that request
