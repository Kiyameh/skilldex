# Spec Delta

## ADDED Requirements

### Requirement: Launch control on skill cards
Cada card de skill SHALL incluir un botón Launch con el icono `pokeball.svg` y nombre accesible `Launch`, dentro del área que se revela al pasar el ratón o al enfocar la card. Activarlo MUST enviar la petición de lanzamiento con el nombre visible de la skill. Las cards de Rules MUST NOT mostrar este botón.

#### Scenario: Launch button sends the request
- **WHEN** el usuario activa `Launch` en la card de la skill `git-commit`
- **THEN** el Webview MUST enviar la petición de lanzamiento con el nombre `git-commit`

#### Scenario: Launch is hidden until reveal
- **WHEN** una card de skill se renderiza sin hover ni foco
- **THEN** el botón Launch MUST permanecer oculto visualmente
- **AND** MUST seguir siendo alcanzable por teclado

#### Scenario: Rule cards have no launch button
- **WHEN** se renderiza una card de rule
- **THEN** la card MUST NOT incluir el botón Launch

### Requirement: Default message control and popover
Cada card de skill SHALL incluir un botón Default message con el icono `text-scan-2.svg` y nombre accesible `Default message`, dentro del área desplegable. Activarlo MUST abrir un popover anclado al botón con un campo de texto que muestra el mensaje actual de la skill, o queda vacío si no tiene. El popover MUST tener un botón Guardar y un botón Cancelar, y MUST indicar que `[skill]` se sustituye por el nombre de la skill.

#### Scenario: Popover shows the current message
- **WHEN** la skill `git-commit` tiene mensaje `con el nombre Andoni` y el usuario activa `Default message`
- **THEN** el popover MUST abrirse con el campo de texto con ese valor

#### Scenario: Popover starts empty without a message
- **WHEN** la skill no tiene mensaje y el usuario activa `Default message`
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
Mientras el popover de mensaje de una skill esté abierto, la card MUST permanecer desplegada aunque el puntero salga de ella. El foco MUST moverse al campo de texto al abrir y volver al botón Default message al cerrar.

#### Scenario: Card stays expanded while editing
- **WHEN** el popover está abierto y el puntero sale de la card
- **THEN** el área desplegable MUST seguir visible

#### Scenario: Focus management
- **WHEN** el usuario abre el popover
- **THEN** el foco MUST estar en el campo de texto
- **AND** al cerrarlo el foco MUST volver al botón Default message

### Requirement: Launch failure is shown
Cuando el Webview recibe un resultado de lanzamiento fallido, el dashboard SHALL mostrar su mensaje de error en el área de errores de acciones, con `role="alert"`.

#### Scenario: Error is displayed
- **WHEN** llega un resultado de lanzamiento con `ok` en `false` y un `error`
- **THEN** el dashboard MUST mostrar ese texto en una región con `role="alert"`

### Requirement: Card control order
En una card de skill, el control Auto/Manual MUST seguir siendo el único visible sin hover ni foco. Dentro del área desplegable, los controles MUST aparecer en este orden: Launch, Default message, Editar.

#### Scenario: Only Auto/Manual visible by default
- **WHEN** una card de skill se renderiza sin hover ni foco
- **THEN** solo el control Auto/Manual MUST ser visible

#### Scenario: Reveal order
- **WHEN** la card está revelada
- **THEN** los controles del área desplegable MUST aparecer en el orden Launch, Default message, Editar
