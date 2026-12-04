# Proposal

## Why

SkillDex solo analiza `.cursor/` de la carpeta de workspace elegida. Cursor también guarda skills y rules de usuario en `~/.cursor/skills/` y `~/.cursor/rules/`, y el panel no las lista ni deja gestionarlas. Quien usa skills o rules globales no tiene un origen en el selector ni un vacío explícito cuando esas carpetas no existen.

## What Changes

- El selector de origen añade una entrada fija **Globales (usuario)**. Al elegirla, el catálogo sale solo de `~/.cursor/skills/` y `~/.cursor/rules/` (home del usuario). No se mezcla con el repo.
- Las entradas de workspace se etiquetan **`repo: [nombre]`**. El título cerrado usa la misma etiqueta que la opción elegida.
- El selector aparece cuando hay al menos dos orígenes (un repo más Globales). Con un solo origen (solo Globales, sin carpetas de workspace) el título es esa etiqueta y no hay desplegable.
- Un origen sin ficheros sigue siendo elegible y muestra el panel vacío ya existente (`No hay skills todavía` / `No hay rules todavía`). En Globales se mantienen las pestañas Skills y Rules.
- Descubrimiento, watchers, toggle y abrir fichero usan la raíz de ese origen. En Globales la raíz es el home; el directorio de herramienta es siempre `.cursor`, no `skilldex.ai-tool-directory`.
- **BREAKING** (UI): con una sola carpeta de workspace el encabezado deja de ser un título estático; pasa a ser selector porque Globales es un segundo origen.
- Fuera de alcance: texto de Customize → User Rules, `~/.cursor/skills-cursor/`, plugins, `~/.agents/skills/`, Team Rules, y fusionar catálogos de varios orígenes.

## Capabilities

### New Capabilities

- (ninguna)

### Modified Capabilities

- `dashboard-ui`: etiquetas del selector, visibilidad del control con Globales, título cerrado, vacío de catálogo en todos los orígenes incluidos Globales
- `host-webview-contract`: el snapshot de orígenes incluye Globales con un id que no es URI de workspace; elegir ese id es válido
- `rules-skills-discovery`: con Globales el catálogo sale de `~/.cursor/` del home; ausencia de árboles da listas vacías
- `live-sync`: los watchers siguen al origen elegido, incluido el home, y se reenganchan al cambiar
- `toggle-enabled`: el toggle escribe en el fichero del origen elegido (también bajo el home)
- `open-in-editor`: abrir resuelve la ruta contra el origen elegido (también bajo el home)
- `extension-settings`: `skilldex.ai-tool-directory` no retargetea Globales; ahí el directorio es `.cursor`

## Impact

- Host: origen de análisis (workspace o home), persistencia del id sintético de Globales, watchers con base `Uri` del home
- Contrato Host↔Webview: el snapshot de carpetas pasa a ser snapshot de orígenes (repos + Globales)
- Webview: etiquetas `repo:` / `Globales (usuario)`, umbral del desplegable, paneles vacíos sin estado especial
- Tests de host, contrato y UI; fixtures de home aisladas, nunca el `~/.cursor/` real de la persona que desarrolla
