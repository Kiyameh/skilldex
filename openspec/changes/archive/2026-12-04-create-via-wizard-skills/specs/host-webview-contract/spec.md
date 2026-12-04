# Spec Delta

## ADDED Requirements

### Requirement: Open creation wizard request message
El contrato compartido SHALL definir un mensaje Webview→Host que pide abrir la wizard de creación. El payload MUST incluir `kind` (`skill` o `rule`). El mensaje MUST NOT llevar un path ni el texto del `SKILL.md`.

#### Scenario: Skill wizard open request is typed
- **WHEN** el Webview pide editar la wizard de skill
- **THEN** MUST enviar el mensaje de abrir wizard definido por el contrato
- **AND** el mensaje MUST incluir `kind` `skill`
- **AND** MUST NOT incluir un path de fichero

#### Scenario: Rule wizard open request is typed
- **WHEN** el Webview pide editar la wizard de rule
- **THEN** el mensaje MUST incluir `kind` `rule`

#### Scenario: Malformed open wizard request is ignored
- **WHEN** el Host recibe un mensaje de abrir wizard sin `kind` `skill` o `rule`
- **THEN** el Host MUST ignorarlo

### Requirement: Open creation wizard result message
El contrato compartido SHALL definir un mensaje Host→Webview con el resultado de abrir una wizard. Un resultado correcto MUST incluir `ok: true` y `kind`. Uno fallido MUST incluir `ok: false`, `kind` y `error` en texto.

#### Scenario: Open wizard success is typed
- **WHEN** el Host abre la wizard de skill sin error
- **THEN** MUST responder con `ok` en `true` y `kind` `skill`

#### Scenario: Open wizard failure is typed
- **WHEN** abrir la wizard de rule falla
- **THEN** MUST responder con `ok` en `false`, `kind` `rule` y un `error` de tipo texto

### Requirement: Reset creation wizard request message
El contrato compartido SHALL definir un mensaje Webview→Host que pide restablecer la wizard de creación. El payload MUST incluir `kind` (`skill` o `rule`). El mensaje MUST NOT llevar el contenido de fábrica.

#### Scenario: Skill wizard reset request is typed
- **WHEN** el Webview pide restablecer la wizard de skill
- **THEN** MUST enviar el mensaje de restablecer wizard definido por el contrato
- **AND** el mensaje MUST incluir `kind` `skill`

#### Scenario: Malformed reset wizard request is ignored
- **WHEN** el Host recibe un mensaje de restablecer wizard sin `kind` `skill` o `rule`
- **THEN** el Host MUST ignorarlo

### Requirement: Reset creation wizard result message
El contrato compartido SHALL definir un mensaje Host→Webview con el resultado de restablecer una wizard. Un resultado correcto MUST incluir `ok: true` y `kind`. Uno fallido MUST incluir `ok: false`, `kind` y `error` en texto.

#### Scenario: Reset wizard success is typed
- **WHEN** el Host restablece la wizard de skill sin error
- **THEN** MUST responder con `ok` en `true` y `kind` `skill`

#### Scenario: Reset wizard failure is typed
- **WHEN** restablecer la wizard de rule falla al escribir
- **THEN** MUST responder con `ok` en `false`, `kind` `rule` y un `error` de tipo texto
