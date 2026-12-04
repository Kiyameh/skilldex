# launch-skill Specification

## Purpose

Permitir lanzar una skill desde el panel de SkillDex escribiendo el texto en el chat de Cursor que ya está abierto, y gestionar el mensaje por defecto que acompaña a cada skill.

## Requirements

### Requirement: Launch writes the composed text into the current chat
Cuando el Webview pide lanzar una skill, el Host SHALL escribir el texto compuesto en el input del chat de Cursor que ya está abierto. El Host MUST NOT crear un chat nuevo y MUST NOT enviar el mensaje.

#### Scenario: Launch writes the text into the open chat
- **WHEN** el Webview pide lanzar la skill `git-commit` y esa skill no tiene mensaje
- **THEN** el Host MUST enfocar el input del chat actual y pegar en él el texto `Usa la skill /git-commit, por favor`

#### Scenario: Launch does not create a chat
- **WHEN** el Host escribe el texto para una skill
- **THEN** el Host MUST NOT crear un chat nuevo

#### Scenario: Launch does not submit
- **WHEN** el Host escribe el texto en el chat
- **THEN** el Host MUST NOT ejecutar ningún comando que envíe el texto

### Requirement: Insertion goes through the clipboard and preserves it
Como Cursor no expone un comando para añadir texto a un chat existente, el Host SHALL escribir el texto compuesto en el portapapeles, enfocar el input del chat, esperar un instante a que reciba el foco y pegar. Después MUST restaurar el contenido que el portapapeles tenía antes del lanzamiento, aunque enfocar o pegar falle.

#### Scenario: Order of operations
- **WHEN** el Host inserta un texto en el chat
- **THEN** el texto MUST estar en el portapapeles cuando se enfoca el input
- **AND** el pegado MUST ocurrir después de enfocar el input y de la espera

#### Scenario: Clipboard is restored after a launch
- **WHEN** el portapapeles contenía `texto previo` antes del lanzamiento y la inserción termina
- **THEN** el portapapeles MUST contener `texto previo`

#### Scenario: Clipboard is restored after a failure
- **WHEN** enfocar el input o pegar falla
- **THEN** el portapapeles MUST contener el texto que tenía antes del lanzamiento

### Requirement: Launch text composition
El texto de lanzamiento SHALL componerse a partir del nombre de la skill y de su mensaje por defecto. Cada aparición de `[skill]` en el mensaje MUST sustituirse por `/<nombre-skill>`. Si el mensaje no contiene `[skill]`, el texto MUST ser `/<nombre-skill>`, un espacio y el mensaje. Si la skill no tiene mensaje, o el mensaje solo contiene espacios, el texto MUST ser `Usa la skill /<nombre-skill>, por favor`.

#### Scenario: Placeholder is replaced
- **WHEN** el mensaje de `git-commit` es `Por favor lanza [skill] con el nombre Andoni`
- **THEN** el texto MUST ser `Por favor lanza /git-commit con el nombre Andoni`

#### Scenario: Every placeholder is replaced
- **WHEN** el mensaje es `[skill] y después [skill]`
- **THEN** el texto MUST contener `/git-commit` en ambas posiciones

#### Scenario: Message without placeholder gets the skill prepended
- **WHEN** el mensaje de `git-commit` es `con el nombre Andoni`
- **THEN** el texto MUST ser `/git-commit con el nombre Andoni`

#### Scenario: Missing message uses the default sentence
- **WHEN** la skill `git-commit` no tiene clave en `skilldex.skillMessages`
- **THEN** el texto MUST ser `Usa la skill /git-commit, por favor`

#### Scenario: Blank message uses the default sentence
- **WHEN** el mensaje de `git-commit` solo contiene espacios
- **THEN** el texto MUST ser `Usa la skill /git-commit, por favor`

### Requirement: Launch failure is reported
Si enfocar el input del chat o pegar el texto falla, el Host SHALL responder al Webview con un resultado de lanzamiento fallido que incluya el nombre de la skill y un mensaje de error. El Host MUST NOT lanzar una excepción sin capturar.

#### Scenario: Chat command fails
- **WHEN** el Webview pide lanzar una skill y el comando para enfocar el chat o el de pegar rechaza la ejecución
- **THEN** el Host MUST responder con un resultado de lanzamiento con `ok` en `false`, el nombre de la skill y un `error` en texto

#### Scenario: Launch succeeds
- **WHEN** el texto se ha pegado sin error
- **THEN** el Host MUST responder con un resultado de lanzamiento con `ok` en `true` y el nombre de la skill

### Requirement: Skill messages live in a setting
Los mensajes por defecto SHALL almacenarse en el setting `skilldex.skillMessages`, un objeto cuyas claves son nombres de skill y cuyos valores son textos. La clave MUST ser el nombre visible de la skill (`name` del frontmatter o, en su defecto, el nombre de su carpeta). Un valor que no sea texto, o un setting que no sea un objeto, MUST ignorarse.

#### Scenario: Message is read by skill name
- **WHEN** `skilldex.skillMessages` es `{ "git-commit": "con el nombre Andoni" }`
- **THEN** el mensaje de la skill `git-commit` MUST ser `con el nombre Andoni`

#### Scenario: Non-text value is ignored
- **WHEN** `skilldex.skillMessages` es `{ "git-commit": 3 }`
- **THEN** la skill `git-commit` MUST tratarse como si no tuviera mensaje

#### Scenario: Non-object setting is ignored
- **WHEN** el valor guardado de `skilldex.skillMessages` no es un objeto
- **THEN** ninguna skill MUST tener mensaje

### Requirement: Saving a skill message
Cuando el Webview pide guardar un mensaje para una skill, el Host SHALL escribirlo en `skilldex.skillMessages` a nivel de usuario, conservando las demás claves. Si el mensaje, tras recortar espacios en los extremos, queda vacío, el Host MUST eliminar la clave de esa skill.

#### Scenario: Message is persisted
- **WHEN** el Webview pide guardar `con el nombre Andoni` para `git-commit`
- **THEN** `skilldex.skillMessages` MUST contener `git-commit` con ese valor
- **AND** las claves de otras skills MUST permanecer intactas

#### Scenario: Empty message removes the key
- **WHEN** el Webview pide guardar un mensaje vacío para una skill que tenía mensaje
- **THEN** `skilldex.skillMessages` MUST NOT contener la clave de esa skill

### Requirement: Launch works without an open workspace
El lanzamiento de una skill MUST NOT depender de que haya una carpeta de workspace abierta.

#### Scenario: Launch with no folder
- **WHEN** no hay carpeta abierta y el Webview pide lanzar una skill
- **THEN** el Host MUST intentar escribir el texto en el chat igualmente
