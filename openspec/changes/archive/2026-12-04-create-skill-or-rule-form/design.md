# Design

## Context

Ver `proposal.md` para la motivación y los deltas de `dashboard-ui`, `host-webview-contract` y `create-catalog-item` para el comportamiento.

Estado actual relevante:

- El encabezado vive en `App.tsx`: origen a la izquierda, `Configuración` + `ConnectionBadge` a la derecha, búsqueda debajo. El área principal es catálogo, Live o el vacío del mapache.
- Lanzar una skill **no** abre chat nuevo: `insertTextIntoChat` pega en el composer actual (`composer.focusComposer`). El design de launch documentó que `workbench.action.chat.open` con `{ query }` **sí** abre un chat nuevo; aquí ese es el comportamiento deseado.
- El origen elegido ya incluye Globales (`skilldex:user-global`). El formulario usa ese origen; no hay un segundo selector.
- `HostMessageAdapterOptions.insertTextIntoChat` y `executeCommand` (void, settings) no sirven para reportar el fallo de un comando con argumentos de objeto.

## Goals / Non-Goals

**Goals:**

- Corte vertical: Añadir → formulario → mensaje tipado → plantilla pura → chat nuevo con `query`.
- Plantillas editables en un solo módulo, con comentario de `[params]`, sin settings.
- Validación kebab-case y UI de overlay testeables en el Webview sin VS Code.

**Non-Goals:**

- Escribir `SKILL.md` o `.mdc` desde el Host.
- Setting `skilldex.createSkillTemplate` / equivalente (siguiente change).
- Reutilizar `webview/launchSkill` o el pegado al chat actual.
- Campo extra de nombre de fichero para rules: `[ruleName]` + `[ruleFile]` y el texto de la plantilla lo interpretan.

## Decisions

### D1. Mensaje de creación distinto del de launch

`webview/createCatalogItem` lleva `kind` y los campos del form. `host/createCatalogItemResult` devuelve `ok`, `kind` y `error` si falla. El Webview no envía el texto del chat.

- **Por qué:** launch y create tienen destino de chat distinto y payloads distintos. Un flag `mode` en launch mezclaría contratos.
- **Alternativa descartada:** reutilizar `launchSkill` con un texto ya compuesto. Rompe el requisito de que el Host componga, y el flujo de pegado.

Constantes sugeridas: `webview/createCatalogItem`, `host/createCatalogItemResult`.

### D2. Plantillas como constantes de módulo, composición pura

Un módulo Host (p. ej. `create-briefing-templates.ts`) exporta dos strings. Encima de cada uno, un comentario de bloque lista los params. Un `composeCreateBriefing(kind, fields)` sustituye **todas** las apariciones de `[origin]`, `[skillName]`, `[invocation]`, `[description]` o `[ruleFile]`, `[ruleName]`.

`[origin]` se resuelve en el Host a partir del origen seleccionado (`isUserGlobalCatalogOriginId` → `global`; si no, `repositorio ${folder.name}`), no lo manda el Webview. Así el copy no se desincroniza si el título del encabezado cambia.

`[invocation]`: `auto` | `manual`. `[ruleFile]`: id relativo del catálogo o la constante `__new__`.

- **Por qué:** el siguiente change puede leer las mismas claves desde un setting sin cambiar el contrato del Webview.
- **Alternativa descartada:** Markdown en `media/`. Obligaría a empaquetar y leer ficheros en tests de Host.
- **Alternativa descartada:** que el Webview mande `[origin]` ya resuelto. Duplica la regla de Globales.

Las plantillas iniciales son genéricas (el usuario las afinará a mano): incluyen los params y piden al agente crear la skill o la rule en el origen indicado, y dejar que el texto de la plantilla decida si `[ruleName]` es título, sección o fichero.

### D3. Chat nuevo inyectado, no el `executeCommand` actual

Nueva dependencia `openAgentChatWithQuery: (query: string) => Promise<void>` en el adaptador. Implementación: `vscode.commands.executeCommand("workbench.action.chat.open", { query })`. El nombre del comando se concentra en `constants.ts`.

- **Por qué:** `executeCommand` de settings es `(string, string) => void` y no propaga rechazos. Launch ya aisló el chat detrás de una función inyectada; create hace lo mismo con otra, porque el comando y el payload no coinciden.
- **Alternativa descartada:** pegar en el chat actual. Contamina la conversación abierta y contradice el spec.
- **Alternativa descartada:** `composer.focusComposer` + clipboard. No crea chat nuevo.

Si Cursor deja de aceptar `{ query }` o deja de lanzar el agente, el fallo se reporta como `createCatalogItemResult` con `ok: false`. No hay fallback silencioso a pegar.

### D4. Overlay en `App`, no un Webview segundo

Estado local `creationMode: "skill" | "rule" | null`. Con modo distinto de `null`, `main` renderiza el formulario a `flex-1 min-h-0`; no se montan `CatalogTabs` ni el mapache. El campo de búsqueda no se renderiza. El encabezado (origen, Añadir, config, badge) sigue.

- **Cerrar:** botón `Cerrar` (X) pone el modo a `null`. No envía mensaje.
- **Enviar:** si el form es válido, postea, pone el modo a `null` y deja el error al hook de resultado (mismo patrón que `useLaunchSkill`).
- **Añadir con el panel abierto:** elegir Skill o Archivo de reglas cambia el modo (resetea campos). No hace falta un segundo cierre.

- **Por qué:** un solo Webview, mismo handshake y catálogo (el selector de rules lee `catalog.rules` del origen actual).
- **Alternativa descartada:** panel VS Code adicional. Más ciclo de vida y duplicaría el contrato.

Si el origen del encabezado cambia con el form abierto, el copy y la lista de ficheros se derivan del snapshot actual (no se cierra el form).

### D5. Validación en el Webview

`isKebabCaseSkillName(value)`: recorte y `/^[a-z0-9]+(?:-[a-z0-9]+)*$/`. El Host no revalida el nombre más allá de que los campos sean texto: el briefing se manda igual; la UI es quien bloquea Enviar.

Rules: nombre y descripción no vacíos tras trim; `ruleFile` siempre tiene valor (por defecto `Nuevo archivo de reglas` / `__new__`).

### D6. Desplegable Añadir como listbox, a la izquierda de config

Mismo patrón que el selector de origen: botón + `role="listbox"` / opciones, no un `<select>` nativo (se ve mal en webview). Nombre accesible `Añadir`.

## Risks / Trade-offs

- [`workbench.action.chat.open` no lanza el agente, solo abre el input] → El spec pide lanzar si el comando lo permite. Test de integración: el comando se invoca con `{ query }`. Si en un Cursor futuro hay un comando más explícito de “new agent run”, se cambia solo el adaptador.
- [El comando no existe fuera de Cursor] → Igual que launch: SkillDex se valida contra Cursor; el error llega al área de errores.
- [Plantillas en código = despliegue para cambiar el briefing] → Aceptado; el siguiente change las sube a settings.
- [El agente escribe fuera del origen] → Mitigado por `[origin]` y la frase de la plantilla; SkillDex no valida el path escrito.

## Migration Plan

Nada que migrar. Revertir el change quita el control y los mensajes; launch skill no se toca.

## Open Questions

Ninguna. El texto concreto de las plantillas genéricas se afina en implementación y se puede editar en el módulo sin cambiar specs.
