# create-catalog-item Specification

## Purpose

Permitir crear una skill o una rule en el origen seleccionado mediante un briefing al agente: el Host compone una plantilla y abre un chat nuevo que lanza al modelo, sin escribir el fichero desde SkillDex.

## Requirements

### Requirement: Host does not write the catalog file
Cuando el Webview pide crear una skill o una rule, el Host SHALL componer el texto de briefing y abrirlo en un chat nuevo. El Host MUST NOT crear, copiar ni editar `SKILL.md` ni ficheros de rules en el origen.

#### Scenario: Skill briefing does not create SKILL.md
- **WHEN** el Webview pide crear una skill
- **THEN** el Host MUST NOT crear un directorio de skill ni un `SKILL.md`

#### Scenario: Rule briefing does not write a rule file
- **WHEN** el Webview pide crear una rule
- **THEN** el Host MUST NOT crear ni modificar un `.mdc` o `.md` de rules

### Requirement: Two in-code briefing templates
El Host SHALL guardar dos plantillas de briefing en el código, una para skill y otra para rule. Cada plantilla MUST incluir un comentario al inicio que liste los `[params]` que sustituye. Las plantillas MUST NOT leerse de un setting en este change.

#### Scenario: Skill template documents its params
- **WHEN** un desarrollador abre la plantilla de skill
- **THEN** MUST ver un comentario que liste `[scope]`, `[skillName]`, `[invocationMode]` y `[initialBrief]`

#### Scenario: Rule template documents its params
- **WHEN** un desarrollador abre la plantilla de rule
- **THEN** MUST ver un comentario que liste `[scope]`, `[nombreArchivo]`, `[ruleName]` y `[initialBrief]`

#### Scenario: Templates are not a user setting
- **WHEN** el Host compone un briefing
- **THEN** MUST usar las plantillas del código
- **AND** MUST NOT leer un setting de usuario para el texto de la plantilla

### Requirement: Outgoing briefing envelope
El texto enviado al chat SHALL empezar con `Teniendo en cuenta estos parámetros:`, una lista de líneas `- clave: valor`, una línea en blanco, `Ejecuta los siguientes pasos:` y el texto de la plantilla con los marcadores sustituidos. Cada aparición de un marcador en la plantilla MUST sustituirse.

#### Scenario: Skill envelope lists parameters
- **WHEN** el Webview pide crear una skill llamada `git-commit` con invocación `auto` y brief `Crea commits` en una carpeta de workspace llamada `skilldex`
- **THEN** el texto MUST incluir `- scope: skilldex`
- **AND** MUST incluir `- nombre_skill: git-commit`
- **AND** MUST incluir `- modo_invocacion: auto`
- **AND** MUST incluir `- brief_inicial: Crea commits`
- **AND** MUST incluir `Ejecuta los siguientes pasos:`

#### Scenario: Rule envelope lists parameters
- **WHEN** el Webview pide crear una rule llamada `Tone` con archivo `tone.mdc` y brief `Ajusta el tono`
- **THEN** el texto MUST incluir `- archivo: tone.mdc`
- **AND** MUST incluir `- nombre_rule: Tone`
- **AND** MUST incluir `- brief_inicial: Ajusta el tono`

### Requirement: Skill briefing substitutes form fields
En la plantilla de skill, `[skillName]` MUST ser el nombre, `[initialBrief]` el brief, `[invocationMode]` `auto` o `manual`, y `[scope]` el nombre de la carpeta de workspace o `User config`.

#### Scenario: Workspace skill scope
- **WHEN** el origen elegido es una carpeta de workspace llamada `skilldex`
- **THEN** `[scope]` MUST sustituirse por `skilldex`

#### Scenario: User-config skill scope
- **WHEN** el origen elegido es Globales
- **THEN** `[scope]` MUST sustituirse por `User config`

#### Scenario: Auto invocation token
- **WHEN** el formulario pide ejecución por agentes
- **THEN** `[invocationMode]` MUST sustituirse por `auto`

#### Scenario: Manual invocation token
- **WHEN** el formulario pide ejecución solo al invocar
- **THEN** `[invocationMode]` MUST sustituirse por `manual`

### Requirement: Rule briefing substitutes form fields
En la plantilla de rule, `[ruleName]` y `[initialBrief]` MUST sustituirse como en skill. `[nombreArchivo]` MUST ser el id relativo del fichero elegido, o el nombre del archivo nuevo si se eligió crear uno. El Host MUST NOT interpretar si `[ruleName]` es título, sección o nombre de fichero: eso lo decide el texto de la plantilla.

#### Scenario: Existing rule file id
- **WHEN** el formulario elige el fichero de catálogo cuyo id es `.cursor/rules/core-rules.mdc`
- **THEN** `[nombreArchivo]` MUST sustituirse por `.cursor/rules/core-rules.mdc`

#### Scenario: New rule file name
- **WHEN** el formulario elige `Nuevo archivo de reglas` y el nombre del nuevo archivo es `tone.mdc`
- **THEN** `[nombreArchivo]` MUST sustituirse por `tone.mdc`

#### Scenario: User-config rule scope
- **WHEN** el origen elegido es Globales
- **THEN** `[scope]` MUST sustituirse por `User config`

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
