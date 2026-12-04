# Spec Delta

## ADDED Requirements

### Requirement: Launch skill request message
El contrato compartido SHALL definir un mensaje Webview→Host que pide lanzar una skill. Su payload MUST ser `skillName`, un texto. El mensaje MUST NOT llevar el texto compuesto: lo compone el Host.

#### Scenario: Launch request is typed
- **WHEN** el Webview pide lanzar una skill
- **THEN** MUST enviar el mensaje de lanzamiento definido por el contrato
- **AND** el mensaje MUST incluir `skillName` como texto
- **AND** el mensaje MUST NOT incluir el texto del chat

#### Scenario: Malformed launch request is ignored
- **WHEN** el Host recibe un mensaje de lanzamiento sin `skillName` de tipo texto
- **THEN** el Host MUST ignorarlo

### Requirement: Launch skill result message
El contrato compartido SHALL definir un mensaje Host→Webview con el resultado de un lanzamiento. Un resultado correcto MUST incluir `ok: true` y `skillName`. Uno fallido MUST incluir `ok: false`, `skillName` y `error`, todos de tipo texto salvo `ok`.

#### Scenario: Success result is typed
- **WHEN** el Host lanza una skill sin error
- **THEN** MUST responder con el resultado definido por el contrato con `ok` en `true` y `skillName`

#### Scenario: Failure result is typed
- **WHEN** el lanzamiento falla
- **THEN** MUST responder con `ok` en `false`, `skillName` y un `error` de tipo texto

### Requirement: Set skill message request message
El contrato compartido SHALL definir un mensaje Webview→Host que pide guardar el mensaje de una skill. Su payload MUST ser `skillName` y `message`, ambos textos.

#### Scenario: Save request is typed
- **WHEN** el Webview pide guardar un mensaje
- **THEN** MUST enviar el mensaje definido por el contrato con `skillName` y `message` como textos

#### Scenario: Malformed save request is ignored
- **WHEN** el Host recibe una petición de guardado donde `skillName` o `message` no son texto
- **THEN** el Host MUST ignorarla

### Requirement: Skill messages snapshot message
El contrato compartido SHALL definir un mensaje Host→Webview con una instantánea de los mensajes por defecto. Su payload MUST ser `messages`, un objeto con valores de tipo texto indexado por nombre de skill. El uso de `any` en este payload está prohibido.

#### Scenario: Snapshot is typed
- **WHEN** el Host envía los mensajes por defecto
- **THEN** el mensaje MUST ser la instantánea definida por el contrato
- **AND** `messages` MUST ser un objeto cuyos valores son textos

#### Scenario: Snapshot with invalid values is rejected
- **WHEN** el Webview recibe una instantánea cuyo `messages` contiene un valor que no es texto
- **THEN** el Webview MUST ignorar ese mensaje

### Requirement: Host pushes a skill messages snapshot
El Host SHALL enviar una instantánea de los mensajes por defecto cuando empieza la sesión del Webview y cada vez que cambia el valor de `skilldex.skillMessages`.

#### Scenario: Snapshot when the session starts
- **WHEN** empieza la sesión del Webview del dashboard
- **THEN** el Host MUST enviar una instantánea con los mensajes efectivos

#### Scenario: Snapshot after a save
- **WHEN** el Host guarda un mensaje y el setting cambia
- **THEN** el Host MUST enviar una nueva instantánea con los mensajes efectivos

#### Scenario: Snapshot after a manual edit
- **WHEN** el usuario edita `skilldex.skillMessages` directamente en los settings
- **THEN** el Host MUST enviar una nueva instantánea con los mensajes efectivos
