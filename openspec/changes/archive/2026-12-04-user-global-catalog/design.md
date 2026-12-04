# Design

## Context

Hoy el análisis es una carpeta de workspace: `createSelectedWorkspaceFolder` persiste su URI, `getWorkspaceRoot()` alimenta descubrimiento, toggle y abrir, y el live sync observa `RelativePattern` sobre esa `WorkspaceFolder.uri`. Sin carpetas, `selectedId` es `null` y no hay catálogo. El webview solo abre el desplegable con dos o más raíces. Ver proposal.md para el motivo. Los requisitos están en los deltas de este change.

## Goals / Non-Goals

**Goals:**

- Un origen de análisis a la vez, workspace o home, leído por descubrimiento, watchers, toggle y abrir.
- Reutilizar el snapshot y el mensaje de selección actuales, ampliados con Globales.
- Probar el origen de usuario con un home inyectado, nunca el `~/.cursor/` real de quien desarrolla.

**Non-Goals:**

- Mensajes nuevos con otro discriminante.
- Fusionar catálogos o vigilar todos los orígenes a la vez.
- Leer Customize User Rules, plugins o `skills-cursor`.

## Decisions

- El id de Globales es el texto fijo `skilldex:user-global`. No es un URI `file:`. Alternativa descartada: usar `Uri.file(homedir)` como id. Chocaría si alguien abre el home como carpeta de workspace.
- El snapshot `host/workspaceFolders` sigue igual de forma. `folders` son las raíces abiertas, en orden del workspace, más Globales al final. `selectedId` deja de ser `null`: sin raíces abiertas es el sentinel. `name` de Globales es `Globales (usuario)` y `path` es el home. El webview calcula `repo: ` solo para ids que no son el sentinel.
- `createSelectedWorkspaceFolder.select` acepta el sentinel. La clave de `workspaceState` no cambia. Si el valor guardado es el sentinel, se restaura. Si es un URI que sigue abierto, se restaura. Si no, la primera raíz, o Globales si no hay ninguna.
- La raíz de análisis es un valor con `fsPath` y `uri`. Para un workspace es esa carpeta. Para Globales, `fsPath` es el home inyectado (en producción `os.homedir()`) y `uri` es `Uri.file` de esa ruta. `discoverCatalog`, toggle y abrir reciben ese `fsPath`. En Globales el directorio de herramienta es siempre `.cursor`.
- El live sync deja de exigir `WorkspaceFolder`. Engancha `RelativePattern(uri, glob)` sobre la uri del origen. En Globales los globs son `.cursor/rules/**` y `.cursor/skills/**` sobre el home, no el valor de `skilldex.ai-tool-directory`. Al reenganchar, la generación sube igual que al cambiar de repo.
- El umbral del desplegable pasa a `folders.length >= 2`. Con una raíz más Globales hay selector. Solo Globales: título estático con esa etiqueta, `title` es la ruta del home.
- Los type guards dejan de aceptar `selectedId: null`. Un snapshot sin el sentinel es inválido.
- Los tests de host inyectan un directorio temporal como home. Los de UI usan el sentinel en el snapshot. Nadie escribe ni lee el home real de la máquina.

## Risks / Trade-offs

- [El FileSystemWatcher no observa bien rutas fuera del workspace] → Misma API `RelativePattern` con una `Uri` de carpeta; si un entorno no dispara eventos, el catálogo aún se pide al elegir origen y al handshake. Documentar el riesgo en la revisión de tests de integración.
- [Cursor no aplica `~/.cursor/rules` en el agente] → SkillDex solo gestiona ficheros. El vacío y el toggle siguen siendo correctos aunque el modelo ignore esas rules.
- [Alguien abre el home como carpeta de workspace] → Dos entradas distintas: `repo: <nombre del home>` y Globales. Los ids no coinciden. El catálogo de cada una puede solaparse en disco; es el mismo árbol, origen a origen, sin fusión.
- [Un refresco del origen anterior llega tarde] → Misma mitigación de generación que el selector de carpetas.

## Migration Plan

Quien ya tenía una carpeta persistida sigue en esa carpeta. El sentinel solo aparece si lo elige o si no queda ninguna raíz. Revertir el change deja de reconocer el sentinel y vuelve a la primera carpeta.

## Open Questions

Ninguna. El texto de Customize y otros árboles de skills quedan fuera a propósito.
