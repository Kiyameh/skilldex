# Spec Delta

## ADDED Requirements

### Requirement: Create catalog item request message
El contrato compartido SHALL definir un mensaje Webview→Host que pide crear un ítem. El payload MUST incluir `kind` (`skill` o `rule`) y `description` (texto). Si `kind` es `skill`, MUST incluir `skillName` y `invocation` (`auto` o `manual`). Si `kind` es `rule`, MUST incluir `ruleName`, `ruleFile` (id relativo o `__new__`) y `newFileName` (texto; vacío si el fichero ya existe). El mensaje MUST NOT llevar el texto del chat: lo compone el Host.

#### Scenario: Skill create request is typed
- **WHEN** el Webview pide crear una skill
- **THEN** MUST enviar el mensaje de creación definido por el contrato
- **AND** el mensaje MUST incluir `kind` `skill`, `skillName`, `invocation` y `description` como textos
- **AND** el mensaje MUST NOT incluir el texto compuesto del chat

#### Scenario: Rule create request is typed
- **WHEN** el Webview pide crear una rule
- **THEN** MUST enviar el mensaje de creación definido por el contrato
- **AND** el mensaje MUST incluir `kind` `rule`, `ruleName`, `ruleFile`, `newFileName` y `description` como textos
- **AND** el mensaje MUST NOT incluir el texto compuesto del chat

#### Scenario: Malformed create request is ignored
- **WHEN** el Host recibe un mensaje de creación sin `kind` `skill` o `rule`
- **THEN** el Host MUST ignorarlo

### Requirement: Create catalog item result message
El contrato compartido SHALL definir un mensaje Host→Webview con el resultado de una creación. Un resultado correcto MUST incluir `ok: true` y `kind`. Uno fallido MUST incluir `ok: false`, `kind` y `error`, todos de tipo texto salvo `ok`.

#### Scenario: Success result is typed
- **WHEN** el Host abre el chat de creación sin error
- **THEN** MUST responder con el resultado definido por el contrato con `ok` en `true` y el `kind` pedido

#### Scenario: Failure result is typed
- **WHEN** abrir el chat de creación falla
- **THEN** MUST responder con `ok` en `false`, `kind` y un `error` de tipo texto
