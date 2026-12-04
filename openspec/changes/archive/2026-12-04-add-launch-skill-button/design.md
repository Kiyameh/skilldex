# Design

## Context

Ver `proposal.md` para la motivación. Estado actual relevante:

- `SkillCard` muestra `EnabledToggle` en la cabecera y, en un contenedor `overflow-hidden` con `max-h-0` que se abre con `group-hover` / `group-focus-within`, la descripción, la línea de tamaño y `EditButton`.
- El Host se comunica por mensajes tipados (`src/shared/messages.ts`, validados en `type-guards.ts`) y los resuelve en `host-message-adapter.ts`, que recibe sus dependencias de VS Code por inyección (`HostMessageAdapterOptions`). `executeCommand` ya existe, pero devuelve `void` y no puede reportar errores.
- Los settings de SkillDex se leen en `read-skilldex-settings.ts` con coerción defensiva y se reenvían al Webview cuando cambia `skilldex.*`.
- El nombre visible de una skill es `item.title` (frontmatter `name` o nombre de carpeta). La `id` es una ruta.
- `workbench.action.chat.open` con `{ query }` crea un chat nuevo. Para escribir en el chat ya abierto, Cursor solo expone `composer.focusComposer` (enfoca el input del composer seleccionado) y el pegado estándar `editor.action.clipboardPasteAction`; no hay comando que reciba texto para un chat existente (`Cmd+L` solo adjunta la selección del editor como contexto).

## Goals / Non-Goals

**Goals:**

- Un camino vertical completo: botón en la card → mensaje al Host → texto escrito en el chat actual de Cursor.
- Que la composición del texto y la lectura del setting sean funciones puras, testeables sin VS Code.
- Que el popover no rompa el despliegue por hover/foco de la card.

**Non-Goals:**

- Abrir un chat nuevo o enviar el mensaje.
- Un setting para elegir entre chat actual y chat nuevo (YAGNI).
- Soportar editores distintos de Cursor: `composer.focusComposer` es un comando interno de Cursor; SkillDex solo se valida contra Cursor.
- Mensajes para Rules o mensajes por defecto incluidos de fábrica.

## Decisions

### D1. El Host compone el texto; el Webview solo envía el nombre de la skill

`webview/launchSkill` lleva únicamente `skillName`. El Host lee `skilldex.skillMessages` y compone el texto con una función pura `composeSkillLaunchText(skillName, message)`.

- **Por qué:** el setting es la fuente única de verdad. Así el Webview no puede lanzar un texto desactualizado si el setting se editó a mano justo antes.
- **Alternativa descartada:** que el Webview envíe el texto ya compuesto. Duplica la regla de `[skill]` en dos sitios y permite que un mensaje malformado llegue a ejecutar el comando.

### D2. Setting `skilldex.skillMessages`, ámbito `application`, clave por nombre visible

Es un objeto `{ [skillName]: string }` en `package.json` con `additionalProperties: { type: "string" }`. El ámbito `application` coincide con los settings de visibilidad: el mensaje es personal ("con el nombre Andoni") y no debe viajar en `.vscode/settings.json` del repositorio.

- **Escritura:** `configuration.update("skillMessages", next, ConfigurationTarget.Global)`. Con ámbito `application`, la escritura siempre cae en el nivel de usuario, así que no hay que decidir entre usuario y workspace.
- **Clave por nombre y no por `id`:** el usuario lo definió así y es más legible en `settings.json`. Dos skills con el mismo nombre en carpetas distintas comparten mensaje; se acepta porque las skills de Cursor ya se invocan por nombre.
- **Alternativa descartada:** un fichero `.cursor/skilldex.json`. Obliga a vigilar un fichero más, queda dentro del directorio que SkillDex ya escanea y versiona un dato personal.

### D3. Mensajes en una instantánea separada, no dentro de `SkilldexSettings`

Se añade `host/skillMessages` con `{ messages }`. El requisito existente de la instantánea de settings fija su payload en tres booleanos; ampliarlo obligaría a modificar tres requisitos y sus tests, y mezclaría preferencias de visibilidad con datos de usuario.

- Se reutiliza `subscribeToConfigurationChanges` ya existente, filtrando por `skilldex.skillMessages`, para reenviar la instantánea tras un guardado o una edición manual.
- En el Webview, un hook `useSkillMessages` guarda el último valor y lo pasa hacia `SkillsSection` → `SkillCard`.

### D4. Inserción en el chat actual vía portapapeles, tras una dependencia propia

El adaptador necesita saber si la inserción falló para devolver un `launchResult` fallido. Se añade a `HostMessageAdapterOptions` la dependencia `insertTextIntoChat: (text: string) => Promise<void>`. `executeCommand` actual no se toca, para no alterar el flujo de abrir settings.

La implementación se divide en dos piezas:

- `paste-text-into-current-chat.ts`: lógica pura con dependencias inyectadas (leer/escribir portapapeles, enfocar el chat, pegar, esperar). Secuencia: guardar portapapeles → escribir el texto → `composer.focusComposer` → esperar `FOCUS_CHAT_INPUT_DELAY_MS` (150 ms) → `editor.action.clipboardPasteAction` → esperar `CLIPBOARD_RESTORE_DELAY_MS` (100 ms) → restaurar el portapapeles en un `finally`.
- `insert-text-into-chat.ts`: adaptador que conecta esas dependencias con `vscode.env.clipboard` y `vscode.commands`.

- **Alternativa descartada:** `workbench.action.chat.open` con `{ query }`: siempre crea un chat nuevo, no escribe en el actual.
- **Alternativa descartada:** `Cmd+L` (`composer.startComposerPrompt2`): solo adjunta la selección del editor como contexto, no acepta texto.
- **Alternativa descartada:** setting `launchTarget` para elegir: sin necesidad actual.

- **Alternativa descartada:** cambiar la firma de `executeCommand`. Tocaría el flujo de settings y sus tests sin necesidad.

### D5. Composición del texto

```
composeSkillLaunchText(skillName, message):
  invocation = "/" + skillName
  text = (message ?? "").trim()
  if text is empty:            return invocation
  if text contains "[skill]":  return text with every "[skill]" -> invocation
  return invocation + " " + text
```

Se recorta el mensaje antes de decidir, de modo que un mensaje con solo espacios equivale a no tener mensaje. La constante `[skill]` vive en `src/shared` porque la usa también el popover para su texto de ayuda.

### D6. Popover propio, dentro de la card y fuera del contenedor con `overflow-hidden`

Se descarta la Popover API nativa porque requiere posicionar a mano en la capa superior y el webview ya resuelve el desplegable de carpetas con un `ul` absoluto (`App.tsx`). El popover es un elemento `role="dialog"` posicionado de forma absoluta bajo el botón.

- **Ubicación en el DOM:** hijo directo del `article` (que pasa a ser `relative`), no del contenedor desplegable. Ese contenedor tiene `overflow-hidden` y recortaría el popover.
- **Que la card no se pliegue:** el despliegue usa `group-focus-within`. Al abrir, el foco se mueve al input, que sigue siendo descendiente del `article`, así que la card queda abierta aunque el puntero salga. Al cerrar, el foco vuelve al botón Default message.
- **Cierre:** Escape, Cancelar, Guardar y clic fuera. El estado `isMessagePopoverOpen` y el borrador viven en un componente `SkillMessagePopover`; la card solo conoce si está abierto.
- **Accesibilidad:** el botón lleva `aria-haspopup="dialog"` y `aria-expanded`; el popover tiene `aria-label`; el input tiene `<label>`.

### D7. Altura del área desplegable

`max-h-40` se queda corto con una fila de tres botones bajo la descripción. Se sube al valor mínimo que no recorte la fila y se verifica visualmente en el Extension Development Host (`open-extension-dev-host`).

### D8. Textos visibles

Los nombres de los botones son `Launch`, `Default message` y `Editar`; se asumen a partir de la petición y se centralizan como constantes por si se prefieren en español.

## Risks / Trade-offs

- **[`composer.focusComposer` es un comando interno de Cursor y puede cambiar]** → Se aísla tras `insertTextIntoChat` y el fallo se reporta al usuario en vez de silenciarse.
- **[El pegado depende de que el input tenga el foco]** → Se espera 150 ms entre enfocar y pegar; validado a mano en el Dev Host. En máquinas lentas podría hacer falta más margen.
- **[Usar el portapapeles puede pisar lo que el usuario tenía copiado]** → Se restaura siempre (también si falla) tras 100 ms; una copia hecha por el usuario en ese intervalo se perdería.
- **[El texto es plano]** → Se pega `/<nombre>` como texto; la validación manual confirmó que el flujo funciona, sin afirmar nada sobre cómo lo representa el chat.
- **[Dos skills con el mismo nombre comparten mensaje]** → Se acepta; se documenta en el texto de ayuda del setting.
- **[El popover absoluto puede recortarse en el borde del scroll del panel]** → Se ancla al borde derecho de la card y se limita su ancho; se verifica en el Dev Host con una card en el último puesto de la lista.
