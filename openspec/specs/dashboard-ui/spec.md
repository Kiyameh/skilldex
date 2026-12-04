# dashboard-ui Specification

## Purpose

Renderizar el dashboard con dos secciones diferenciadas (Skills primaria, Rules secundaria), cards de metadatos habituales, controles de toggle de `enabled` y acción Abrir/Editar hacia el editor nativo.

## Requirements

### Requirement: Two differentiated sections
When both section preferences are enabled, the Webview SHALL present two clearly differentiated sections: Skills and Rules. The Skills section SHALL be visually primary (appears first / emphasized) and a tab list MUST be present. When only one section preference is enabled, the Webview SHALL present only that section and MUST NOT show a tab list. A section whose preference is disabled MUST NOT be rendered.

#### Scenario: Skills section appears before Rules
- **WHEN** both section preferences are enabled and the dashboard renders a catalog
- **THEN** the Skills section MUST be distinguishable from the Rules section
- **AND** the Skills section MUST appear before the Rules section
- **AND** a tab list MUST be present

#### Scenario: Only the skills section is visible
- **WHEN** the skills preference is enabled, the rules preference is disabled, and a catalog is available
- **THEN** the Skills section MUST be shown
- **AND** the Rules section MUST NOT be rendered
- **AND** a tab list MUST NOT be shown

#### Scenario: Only the rules section is visible
- **WHEN** the rules preference is enabled, the skills preference is disabled, and a catalog is available
- **THEN** the Rules section MUST be shown
- **AND** the Skills section MUST NOT be rendered
- **AND** a tab list MUST NOT be shown

### Requirement: Skill cards show habitual metadata
Each Skill card SHALL show at least `name`, `description` (revealed on hover/focus), and enabled/disabled state. When version is present it SHALL appear muted to the right of the name.

#### Scenario: Skill card content
- **WHEN** a skill catalog item is rendered
- **THEN** the card MUST display its name and enabled state
- **AND** the description MUST remain available on hover or focus

### Requirement: Rule cards show habitual metadata including globs
Each Rule card SHALL show at least the title, a sections list (or `No hay secciones`), globs, and enabled/disabled state. Globs SHALL appear below the sections list.

#### Scenario: Rule card content
- **WHEN** a rule catalog item is rendered
- **THEN** the card MUST display its title, sections list or `No hay secciones`, its globs (or an empty-state indication), and enabled state
- **AND** globs MUST appear below the sections list

### Requirement: Rule cards list document sections
Each Rule card SHALL replace the description field with a read-only list of section titles extracted from the rule document. Section items MUST NOT be interactive (no click-to-open).

#### Scenario: Sections replace description
- **WHEN** a rule catalog item with one or more sections is rendered
- **THEN** the card MUST show those section titles as a list
- **AND** the card MUST NOT show the frontmatter description in that slot

#### Scenario: No sections empty copy
- **WHEN** a rule catalog item has zero sections
- **THEN** the card MUST show the text `No hay secciones`

### Requirement: Skill cards show version beside the name
When a skill catalog item includes a version, the Skill card SHALL display it with a muted tone immediately to the right of the skill name. When version is absent, the card MUST NOT reserve empty space for it.

#### Scenario: Version present
- **WHEN** a skill catalog item has a version string
- **THEN** the card MUST show that version to the right of the name in a muted style

#### Scenario: Version absent
- **WHEN** a skill catalog item has no version
- **THEN** the card MUST show the name without a version placeholder

### Requirement: Skill cards show invocation size on hover
Each Skill card SHALL show, below the description inside the hover/focus reveal, a single line with the skill’s character count and approximate token cost. The line MUST use the format `<chars> caracteres (~<tokens> tokens)`, where both numbers use `es-ES` grouping (e.g. `1.024`). Tokens MUST be `round(characterCount / 2.8)` using half-away-from-zero for positive values (1.5 → 2). The tilde MUST always appear. The line MUST remain visible in that reveal when `characterCount` is `0`. The line MUST use the Tailwind class `text-blue-500`. Rule cards MUST NOT show this line.

#### Scenario: Size line under description on hover
- **WHEN** a skill catalog item with `characterCount` 1024 is revealed by hover or focus
- **THEN** the card MUST show `1.024 caracteres (~366 tokens)` below the description
- **AND** that line MUST use `text-blue-500`

#### Scenario: Size line hidden until hover or focus
- **WHEN** a skill card is rendered without hover or focus on the card
- **THEN** the size line MUST NOT be visible outside the description reveal

#### Scenario: Zero count still shown
- **WHEN** a skill catalog item has `characterCount` 0 and the card is revealed by hover or focus
- **THEN** the card MUST show `0 caracteres (~0 tokens)` below the description

#### Scenario: Tilde always present
- **WHEN** `characterCount` divides evenly by 2.8
- **THEN** the displayed line MUST still include `~` before the token number

#### Scenario: Rule cards omit size line
- **WHEN** a rule catalog item is rendered
- **THEN** the card MUST NOT show a character or token size line

### Requirement: Skills grouped by category
The Skills section SHALL group skill cards by category. Category headers SHALL use Title Case. Groups MUST NOT be collapsible. The Rules section MUST remain a flat list.

#### Scenario: Categorized skills render under headers
- **WHEN** the catalog contains skills with distinct categories
- **THEN** the Skills section MUST render a Title Case header per category
- **AND** each skill card MUST appear under its category header
- **AND** group headers MUST NOT provide a collapse control

#### Scenario: Root skills use Sin categoría
- **WHEN** the catalog contains skills with no category
- **THEN** those skills MUST appear under a header labeled `Sin categoría`

#### Scenario: Rules stay ungrouped
- **WHEN** the dashboard renders rules whose files live in nested folders
- **THEN** the Rules section MUST list rule cards without category headers

### Requirement: Empty states per section
Each visible section SHALL show an empty state when its list is empty. A hidden section MUST NOT show its empty state.

#### Scenario: No skills yet
- **WHEN** the Skills section is visible and the catalog contains zero skills
- **THEN** the Skills section MUST show an empty-state message (not a blank void)

#### Scenario: Hidden skills section skips its empty state
- **WHEN** the Skills section is hidden and the catalog contains zero skills
- **THEN** the Skills empty-state message MUST NOT be rendered

### Requirement: Cards expose toggle control
Skill and Rule cards SHALL include an accessible toggle control wired to the toggle message contract.

#### Scenario: Toggle is operable from card
- **WHEN** a catalog card is rendered after this change
- **THEN** it MUST provide a keyboard-accessible control that initiates the toggle request

### Requirement: Open control on cards
Each Skill and Rule card SHALL expose an Open control that sends the open message.

#### Scenario: Open control present
- **WHEN** a catalog card is rendered after this change
- **THEN** it MUST include an accessible Open action

### Requirement: Re-render on catalog push
The dashboard SHALL replace its rendered Skills and Rules lists when it receives a Host catalog update push.

#### Scenario: UI reflects pushed catalog
- **WHEN** the Webview receives a catalog update message
- **THEN** both sections MUST re-render to match the new payload

### Requirement: Catalog search field
El dashboard SHALL mostrar un campo de texto bajo el título y por encima de las listas del catálogo. El placeholder MUST ser `Encuentra algo...`. El campo MUST NOT mostrar una etiqueta visible ni un control de envío. El campo MUST exponer el nombre accesible `Encuentra algo...`.

#### Scenario: Idle search field
- **WHEN** el dashboard muestra un catálogo y el campo de búsqueda está vacío
- **THEN** el campo MUST mostrar el placeholder `Encuentra algo...`
- **AND** el campo MUST NOT mostrar una etiqueta visible ni un botón de enviar

### Requirement: Live catalog filter
El dashboard SHALL filtrar las listas al cambiar el texto del campo, sin acción de envío. Una consulta MUST aplicarse tanto a Skills como a Rules, y MUST conservarse al pasar de una lista a la otra. La consulta activa es el texto recortado de espacios en los extremos. Una consulta vacía, o formada solo por espacios, MUST mostrar el catálogo completo.

La comparación MUST ser una subcadena sin distinguir mayúsculas. Una skill MUST coincidir si su nombre visible o su campo `description` contiene la consulta. Una rule MUST coincidir solo si su título visible contiene la consulta. El texto de relleno `Sin descripción`, las secciones, los globs, la descripción de frontmatter de una rule y las cabeceras de categoría MUST NOT contar como coincidencia. El nombre o título visible incluye el mismo respaldo que ya muestra la card cuando falta el campo principal.

#### Scenario: Skill matches visible name
- **WHEN** la consulta es `react` y una skill tiene nombre visible `React Conventions`
- **THEN** esa skill MUST permanecer visible
- **AND** una skill cuyo nombre y `description` no contienen esa subcadena MUST NOT permanecer visible

#### Scenario: Skill matches description
- **WHEN** la consulta es `acceso` y una skill tiene nombre visible `Otra` y `description` `Control de acceso`
- **THEN** esa skill MUST permanecer visible

#### Scenario: Rule matches title only
- **WHEN** la consulta es `glob` y una rule tiene título visible `Ejemplo`, descripción de frontmatter `filtra por globs` y globs `**/*.ts`
- **THEN** esa rule MUST NOT permanecer visible

#### Scenario: Rule title match
- **WHEN** la consulta es `ejemplo` y una rule tiene título visible `Ejemplo`
- **THEN** esa rule MUST permanecer visible

#### Scenario: Placeholder description is not searchable
- **WHEN** la consulta es `descripción` y una skill no tiene campo `description`
- **THEN** esa skill MUST NOT permanecer visible solo porque la card muestra `Sin descripción`

#### Scenario: Whitespace is not a search
- **WHEN** el campo contiene solo espacios
- **THEN** las listas MUST mostrar los mismos ítems que con el campo vacío

#### Scenario: Query survives list switch
- **WHEN** hay una consulta activa y el usuario pasa de la lista de Skills a la de Rules
- **THEN** el campo MUST conservar el texto
- **AND** la lista de Rules MUST mostrarse ya filtrada por esa consulta

### Requirement: No matches message
Si una lista del catálogo tiene ítems y la consulta activa no deja ninguno, esa lista SHALL mostrar el texto `No hemos encontrado nada :(`. Ese mensaje MUST NOT sustituir al vacío de catálogo cuando la lista no tiene ítems.

#### Scenario: Filter misses every item
- **WHEN** la lista de Skills tiene ítems y ninguno coincide con la consulta activa
- **THEN** la lista MUST mostrar `No hemos encontrado nada :(`
- **AND** MUST NOT mostrar `No hay skills todavía`

#### Scenario: Catalog empty stays unchanged
- **WHEN** la lista de Skills no tiene ítems y la consulta está activa
- **THEN** la lista MUST seguir mostrando su vacío de catálogo
- **AND** MUST NOT mostrar `No hemos encontrado nada :(`

### Requirement: Empty skill categories stay hidden
Mientras la consulta está activa, una cabecera de categoría MUST NOT mostrarse si ninguna skill de ese grupo coincide.

#### Scenario: Category without matches
- **WHEN** la consulta deja sin coincidencias a todas las skills de una categoría
- **THEN** esa cabecera de categoría MUST NOT mostrarse

### Requirement: Settings button in the header
The dashboard header SHALL include a button that shows the settings-2 icon and requests opening settings. Its accessible name MUST be `Configuración`. The button MUST stay available when both sections are hidden.

#### Scenario: Header button requests settings
- **WHEN** the user activates the header settings button
- **THEN** the Webview MUST send the open-settings request

#### Scenario: Header button remains when both sections are hidden
- **WHEN** both section preferences are disabled
- **THEN** the header settings button MUST still be present

### Requirement: Empty state when both sections are hidden
When both section preferences are disabled and a settings snapshot has been received, the dashboard MUST NOT render the Skills or Rules sections. It SHALL show the text `No tienes ningún panel seleccionado, así que toma un mapache :D`, the raccoon image at 160 CSS pixels wide with accessible name `Mapache`, and a button labeled `Ir a la config` that requests opening settings.

#### Scenario: Both hidden shows the raccoon empty state
- **WHEN** both section preferences are disabled and a settings snapshot has been received
- **THEN** the dashboard MUST show the text `No tienes ningún panel seleccionado, así que toma un mapache :D`
- **AND** it MUST show the raccoon image with accessible name `Mapache` at 160 CSS pixels wide
- **AND** it MUST show a button named `Ir a la config`
- **AND** it MUST NOT render the Skills or Rules sections

#### Scenario: Empty-state button requests settings
- **WHEN** the user activates `Ir a la config`
- **THEN** the Webview MUST send the open-settings request

### Requirement: Sections render only after a settings snapshot
The dashboard MUST NOT render the Skills or Rules sections until it has received a settings snapshot. A later snapshot MUST update which sections are visible without reloading the panel.

#### Scenario: Catalog before settings does not show sections
- **WHEN** a catalog arrives and no settings snapshot has arrived
- **THEN** the Skills and Rules sections MUST NOT be rendered

#### Scenario: A later snapshot hides Rules
- **WHEN** both sections are visible and a later settings snapshot disables Rules
- **THEN** the Rules section MUST no longer be rendered
- **AND** the Skills section MUST remain visible
- **AND** a tab list MUST NOT be shown

### Requirement: Origin option labels
Cada opción de origen de workspace SHALL mostrarse como `repo: ` seguido del nombre de esa carpeta. La opción de usuario SHALL mostrarse como `Globales (usuario)`. El título cerrado MUST usar la misma etiqueta que la opción elegida. El nombre accesible del control MUST incluir esa etiqueta.

#### Scenario: Workspace option uses the repo prefix
- **WHEN** el snapshot incluye una carpeta de workspace llamada `skilldex`
- **THEN** esa opción MUST mostrarse como `repo: skilldex`

#### Scenario: User option uses the Globales label
- **WHEN** el snapshot incluye el origen de usuario
- **THEN** esa opción MUST mostrarse como `Globales (usuario)`

#### Scenario: Closed title matches the selected option
- **WHEN** el origen elegido es una carpeta de workspace llamada `skilldex`
- **THEN** el título cerrado MUST ser `repo: skilldex`

#### Scenario: Closed title for Globales
- **WHEN** el origen elegido es el de usuario
- **THEN** el título cerrado MUST ser `Globales (usuario)`

### Requirement: Empty catalog for every origin
Cuando hay un catálogo disponible, cada sección visible SHALL mostrar su vacío si esa lista no tiene ítems, también con Globales y con una carpeta de workspace sin `.cursor`. El dashboard MUST NOT sustituir ese vacío por un estado de espera permanente ni ocultar las pestañas solo porque el origen no tenga ficheros.

#### Scenario: Empty skills on a workspace origin
- **WHEN** el origen elegido es una carpeta de workspace sin skills y la sección Skills está visible
- **THEN** la sección Skills MUST mostrar su vacío de catálogo

#### Scenario: Empty skills on Globales
- **WHEN** el origen elegido es Globales, el catálogo no tiene skills y la sección Skills está visible
- **THEN** la sección Skills MUST mostrar su vacío de catálogo

#### Scenario: Empty rules on Globales
- **WHEN** el origen elegido es Globales, el catálogo no tiene rules y la sección Rules está visible
- **THEN** la sección Rules MUST mostrar su vacío de catálogo
- **AND** la pestaña Rules MUST seguir disponible si la preferencia de Rules está activa

### Requirement: Header title shows the selected workspace folder
Cuando hay al menos un origen en el snapshot, el título del encabezado SHALL ser la etiqueta del origen elegido. El logo de SkillDex MUST permanecer visible. La ruta completa de ese origen MUST estar disponible como descripción del título. El campo de búsqueda MUST seguir debajo del título. Sin orígenes en el snapshot, el título MUST ser `SkillDex`.

#### Scenario: One open folder replaces the SkillDex title
- **WHEN** el workspace tiene una sola carpeta raíz
- **THEN** el título del encabezado MUST mostrar la etiqueta `repo: ` de esa carpeta
- **AND** el título MUST NOT ser el texto `SkillDex`
- **AND** el encabezado MUST ofrecer un control para elegir origen porque Globales es un segundo origen
- **AND** el logo de SkillDex MUST seguir visible

#### Scenario: No open folder keeps the SkillDex title
- **WHEN** el workspace no tiene ninguna carpeta raíz
- **THEN** el título del encabezado MUST ser `Globales (usuario)`
- **AND** el encabezado MUST NOT ofrecer un control para elegir origen
- **AND** el título MUST NOT ser el texto `SkillDex`

#### Scenario: Title describes the folder path
- **WHEN** hay un origen elegido
- **THEN** el título MUST exponer la ruta completa de ese origen como descripción

### Requirement: Folder choice lists every open workspace root
Con dos o más orígenes en el snapshot, el título del encabezado SHALL ser el control para elegir el origen del análisis. Su nombre accesible MUST incluir la etiqueta del origen elegido. La lista MUST incluir cada carpeta raíz abierta, en el orden del workspace, también las que no tienen `.cursor`, y MUST incluir Globales como última entrada. Elegir una entrada MUST pedir al Host que ese origen pase a ser el del análisis.

#### Scenario: Several roots open a choice
- **WHEN** el workspace tiene dos o más carpetas raíz
- **THEN** el título MUST ser un control cuyo nombre accesible incluye la etiqueta del origen elegido
- **AND** activarlo MUST listar todas las carpetas raíz abiertas, en el orden del workspace
- **AND** MUST listar Globales después de esas carpetas

#### Scenario: A root without .cursor stays in the list
- **WHEN** una carpeta raíz abierta no tiene árbol `.cursor`
- **THEN** esa carpeta MUST aparecer en la lista

#### Scenario: Choosing a folder requests that root
- **WHEN** el usuario elige una carpeta de la lista
- **THEN** el Webview MUST pedir al Host que esa carpeta sea la del análisis

#### Scenario: One workspace folder still offers a choice
- **WHEN** el workspace tiene una sola carpeta raíz
- **THEN** el título MUST ser un control para elegir origen
- **AND** la lista MUST incluir esa carpeta y Globales

#### Scenario: Choosing Globales requests that origin
- **WHEN** el usuario elige Globales
- **THEN** el Webview MUST pedir al Host que Globales sea el origen del análisis

### Requirement: Duplicate folder names show the parent directory
Si dos o más carpetas de workspace de la lista comparten nombre, cada una de esas entradas SHALL mostrar `repo: ` y el nombre, y también el nombre de su directorio padre. Una entrada de workspace cuyo nombre no se repite MUST mostrar solo `repo: ` y el nombre. Globales MUST NOT usar el padre para desambiguar.

#### Scenario: Shared names are disambiguated
- **WHEN** dos carpetas raíz abiertas se llaman igual
- **THEN** cada una de esas entradas MUST mostrar el nombre de su directorio padre además de `repo: ` y el nombre de la carpeta

#### Scenario: A unique name stays plain
- **WHEN** el nombre de una carpeta raíz no coincide con el de ninguna otra carpeta abierta
- **THEN** su entrada MUST mostrar `repo: ` y el nombre de la carpeta, sin el directorio padre

### Requirement: Folder switch clears the search and the previous catalog
Al pasar a otro origen, el dashboard SHALL vaciar el campo de búsqueda y MUST NOT seguir mostrando skills ni rules del origen anterior mientras llega el catálogo nuevo. Un toggle que estuviera pendiente MUST NOT mostrarse como pendiente en el catálogo nuevo.

#### Scenario: Search is cleared on switch
- **WHEN** el campo de búsqueda tiene texto y el usuario elige otro origen
- **THEN** el campo MUST quedar vacío al mostrar el catálogo del origen nuevo

#### Scenario: Previous catalog does not linger
- **WHEN** el usuario elige otro origen y el catálogo nuevo todavía no ha llegado
- **THEN** el dashboard MUST NOT mostrar las skills ni las rules del origen anterior

#### Scenario: A pending toggle does not carry over
- **WHEN** el usuario elige otro origen mientras un toggle sigue pendiente
- **THEN** el catálogo del origen nuevo MUST NOT mostrar ese toggle como pendiente

### Requirement: Skills panel groups the list with Live
Cuando la sección Skills está visible y `skilldex.showLiveArea` está activa, su panel SHALL agrupar en un solo contenedor la lista scrolleable de skills y el bloque Live, con Live debajo de la lista. El panel de Rules MUST NOT incluir ese bloque ni ese contenedor. Ocultar Skills, u ocultar el área Live, MUST ocultar el bloque Live. El scroll de la lista de skills MUST NOT desplazarse con el bloque Live.

#### Scenario: Live stays under the scrolling skill list
- **WHEN** la sección Skills está visible y la lista de skills desborda
- **THEN** la lista MUST hacer scroll en su propio hueco
- **AND** el bloque Live MUST permanecer debajo de ese hueco, fuera del scroll

#### Scenario: Rules panel has no Live container
- **WHEN** se muestra la sección Rules
- **THEN** el panel MUST NOT incluir el contenedor que agrupa la lista de skills con Live

### Requirement: Launch control on skill cards
Cada card de skill SHALL incluir un botón `Enviar al chat` con el icono `send.svg`, dentro de la columna derecha que se revela al pasar el ratón o al enfocar la card. Es el botón primario de la card y MUST usar el estilo de botón primario de VS Code (`--vscode-button-background`), distinto del resto de controles. Activarlo MUST enviar la petición de lanzamiento con el nombre visible de la skill. Las cards de Rules MUST NOT mostrar este botón.

#### Scenario: Launch button sends the request
- **WHEN** el usuario activa `Enviar al chat` en la card de la skill `git-commit`
- **THEN** el Webview MUST enviar la petición de lanzamiento con el nombre `git-commit`

#### Scenario: Launch is hidden until reveal
- **WHEN** una card de skill se renderiza sin hover ni foco
- **THEN** el botón `Enviar al chat` MUST permanecer oculto visualmente
- **AND** MUST seguir siendo alcanzable por teclado

#### Scenario: Rule cards have no launch button
- **WHEN** se renderiza una card de rule
- **THEN** la card MUST NOT incluir el botón `Enviar al chat`

### Requirement: Default message control and popover
Cada card de skill SHALL incluir un botón `Editar msg` con el icono `message.svg`, dentro de la columna derecha desplegable. Activarlo MUST abrir un popover anclado al botón con un campo de texto que muestra el mensaje actual de la skill, o queda vacío si no tiene. El popover MUST tener un botón Guardar y un botón Cancelar, y MUST mostrar el texto `Añade un mensaje por defecto para el agente. Usa [skill] donde quieras que se introduzca la llamada a la skill`.

#### Scenario: Popover shows the current message
- **WHEN** la skill `git-commit` tiene mensaje `con el nombre Andoni` y el usuario activa `Editar msg`
- **THEN** el popover MUST abrirse con el campo de texto con ese valor

#### Scenario: Popover starts empty without a message
- **WHEN** la skill no tiene mensaje y el usuario activa `Editar msg`
- **THEN** el campo de texto del popover MUST estar vacío

#### Scenario: Save sends the message
- **WHEN** el usuario escribe un texto en el popover y activa Guardar
- **THEN** el Webview MUST enviar la petición de guardado con el nombre de la skill y ese texto
- **AND** el popover MUST cerrarse

#### Scenario: Cancel discards the change
- **WHEN** el usuario edita el texto y activa Cancelar
- **THEN** el Webview MUST NOT enviar ninguna petición de guardado
- **AND** el popover MUST cerrarse

#### Scenario: Escape closes the popover
- **WHEN** el popover está abierto y el usuario pulsa Escape
- **THEN** el popover MUST cerrarse sin enviar ninguna petición de guardado

### Requirement: Popover keeps the card revealed
Mientras el popover de mensaje de una skill esté abierto, la card MUST permanecer desplegada aunque el puntero salga de ella. El foco MUST moverse al campo de texto al abrir y volver al botón `Editar msg` al cerrar.

#### Scenario: Card stays expanded while editing
- **WHEN** el popover está abierto y el puntero sale de la card
- **THEN** el área desplegable MUST seguir visible

#### Scenario: Focus management
- **WHEN** el usuario abre el popover
- **THEN** el foco MUST estar en el campo de texto
- **AND** al cerrarlo el foco MUST volver al botón `Editar msg`

### Requirement: Launch failure is shown
Cuando el Webview recibe un resultado de lanzamiento fallido, el dashboard SHALL mostrar su mensaje de error en el área de errores de acciones, con `role="alert"`.

#### Scenario: Error is displayed
- **WHEN** llega un resultado de lanzamiento con `ok` en `false` y un `error`
- **THEN** el dashboard MUST mostrar ese texto en una región con `role="alert"`

### Requirement: Card control order
En una card de skill, los controles MUST apilarse en una columna a la derecha, en este orden: Auto/Manual, `Editar Skill`, `Editar msg`, `Enviar al chat`. Auto/Manual MUST seguir siendo el único visible sin hover ni foco. La descripción MUST permanecer a la izquierda del área desplegable.

#### Scenario: Only Auto/Manual visible by default
- **WHEN** una card de skill se renderiza sin hover ni foco
- **THEN** solo el control Auto/Manual MUST ser visible

#### Scenario: Reveal order
- **WHEN** la card está revelada
- **THEN** los controles MUST aparecer en el orden Auto/Manual, `Editar Skill`, `Editar msg`, `Enviar al chat`, uno debajo del otro en la columna derecha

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
