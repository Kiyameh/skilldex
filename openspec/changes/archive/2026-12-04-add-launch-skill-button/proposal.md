# Proposal

## Why

Hoy SkillDex permite activar, desactivar y abrir skills, pero no lanzarlas. Para usar una skill hay que ir al chat de Cursor y escribir `/nombre-skill` a mano, a menudo con el mismo texto de apoyo cada vez (por ejemplo, "con el nombre Andoni"). Un botón de lanzamiento por skill, con un mensaje por defecto configurable, convierte el panel en un punto de entrada directo a las skills.

## What Changes

- Cada card de skill añade, en la zona que se despliega al hacer hover o foco, dos botones nuevos junto a `Editar`: **Launch** (icono `pokeball.svg`) y **Default message** (icono `text-scan-2.svg`). `Auto/Manual` sigue siendo el único control siempre visible.
- **Launch** escribe el texto en el input del **chat de Cursor que ya está abierto** y **no lo envía**. Cursor no expone un comando para añadir texto a un chat existente, así que el texto viaja por el portapapeles: se guarda el portapapeles actual, se escribe el texto, se enfoca el input del chat (`composer.focusComposer`), se pega (`editor.action.clipboardPasteAction`) y se restaura el portapapeles.
- El texto se compone a partir de un mensaje por defecto asociado al nombre de la skill:
  - El marcador `[skill]` del mensaje se sustituye por `/<nombre-skill>`.
  - Si el mensaje no contiene `[skill]`, se antepone `/<nombre-skill>` seguido de un espacio.
  - Si la skill no tiene mensaje (o está vacío), se inserta solo `/<nombre-skill>`.
- **Default message** abre un popover anclado al botón con un input para editar el mensaje de esa skill. Guardar persiste el valor; guardarlo vacío elimina la clave.
- Los mensajes se guardan en un setting nuevo, `skilldex.skillMessages`: un objeto JSON `{ "<nombre-skill>": "<mensaje>" }`.
- El Host envía al Webview una instantánea de los mensajes al iniciar la sesión y cada vez que el setting cambia.
- Si enfocar el chat o pegar falla, el portapapeles se restaura igualmente y el Webview recibe un error que muestra en el área de errores existente.

## Capabilities

### New Capabilities

- `launch-skill`: lanzar una skill desde el panel escribiendo el texto en el chat de Cursor que está abierto, composición del texto a partir del mensaje por defecto de la skill, y persistencia de esos mensajes.

### Modified Capabilities

- `dashboard-ui`: las cards de skill incorporan los controles Launch y Default message en el área desplegable, y el popover de edición del mensaje.
- `host-webview-contract`: mensajes nuevos para lanzar una skill, guardar un mensaje, el resultado del lanzamiento y la instantánea de mensajes.
- `extension-settings`: nuevo setting `skilldex.skillMessages`.

## Impact

- **Host** (`src/extension`): lectura y escritura del setting, composición del texto de lanzamiento, inserción del texto en el chat actual a través del portapapeles, nuevos casos en `host-message-adapter.ts` y cableado en `dashboard-view-provider.ts`.
- **Contrato** (`src/shared`): `messages.ts` y `type-guards.ts` con los mensajes nuevos.
- **Webview** (`src/webview`): `skill-card.tsx`, un botón de lanzamiento, un botón y popover de mensaje, un icono nuevo (`text-scan-2`), un hook de mensajes y funciones nuevas en `host-message-bridge.ts`.
- **Manifiesto**: `package.json` contribuye `skilldex.skillMessages`.
- **Dependencias**: ninguna nueva.
- **Fuera de alcance**: abrir un chat nuevo, enviar el mensaje automáticamente, mensajes por defecto incluidos de fábrica, mensajes para Rules.
