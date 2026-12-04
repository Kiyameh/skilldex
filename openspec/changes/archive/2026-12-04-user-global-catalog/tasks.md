# Tasks

## 1. Contrato y origen sintético

- [x] 1.1 Exportar el id estable `skilldex:user-global` desde el contrato compartido. En los type guards, `selectedId` MUST ser un string (ya no `null`) y el snapshot MUST incluir una entrada con ese id. Verificar en `src/shared/type-guards.test.ts` que un snapshot solo con Globales pasa, que `selectedId: null` se rechaza y que un select con ese id pasa.
- [x] 1.2 Ampliar el módulo de carpeta elegida: el snapshot añade Globales al final (`name` `Globales (usuario)`, `path` el home inyectado). `select` acepta el sentinel. Sin raíces abiertas, `selectedId` es el sentinel. Un URI guardado que sigue abierto se restaura; el sentinel guardado también. Quitar la última raíz deja Globales. Un id desconocido no cambia la selección. Verificar con el test colocated de ese módulo, inyectando un directorio temporal como home.

## 2. Raíz de análisis, catálogo y watchers

- [x] 2.1 Exponer una raíz de análisis (`fsPath` + `uri`) desde el módulo: carpeta de workspace o home. En Globales, descubrimiento, toggle y abrir usan ese `fsPath` y el directorio `.cursor`, ignorando `skilldex.ai-tool-directory`. Verificar en `src/extension/host-message-adapter.test.ts` que elegir el sentinel hace que `discoverCatalog`, `setItemEnabled` y `openCatalogItem` reciban el home inyectado, y que una skill del workspace no entra en ese catálogo.
- [x] 2.2 Hacer que el live sync observe la `uri` de la raíz de análisis (no solo `WorkspaceFolder`). En Globales los globs son `.cursor/rules/**` y `.cursor/skills/**` sobre el home. Sin raíces de workspace, igual publica un catálogo (listas vacías si no hay árboles). Verificar en `src/extension/catalog-live-sync.test.ts` el reenganche a un uri de home, que un evento del repo anterior no publica, y que un origen sin `.cursor` empuja listas vacías.
- [x] 2.3 Cubrir descubrimiento de Globales: skills y rules bajo el home `.cursor/`, vacío si faltan los árboles, exclusión de `skills-cursor` y de skills de un workspace abierto. Verificar en `src/extension/discover-catalog.test.ts` con un home temporal, nunca el `~/.cursor/` real.

## 3. Encabezado y vacíos

- [x] 3.1 Etiquetar orígenes en el webview: `repo: <nombre>` para workspace (más el padre si el nombre se duplica) y `Globales (usuario)` para el sentinel. Verificar con el test de la función de etiqueta esos casos y que Globales no usa el padre.
- [x] 3.2 El `h1` usa esas etiquetas. Con dos o más entradas (una raíz más Globales) hay `listbox`. Con solo Globales, título estático `Globales (usuario)` y `title` con la ruta del home. Elegir Globales envía el sentinel. Verificar en `src/webview/App.test.tsx` el selector con una sola raíz, la lista `repo:` + Globales, el caso sin raíces, y el `postMessage` al elegir Globales.
- [x] 3.3 Con catálogo vacío de Globales o de un repo sin `.cursor`, Skills y Rules muestran sus vacíos existentes y las pestañas siguen si las preferencias lo permiten. Verificar en `src/webview/App.test.tsx` (o el test de pestañas) `No hay skills todavía` y `No hay rules todavía` con snapshot Globales y listas vacías.

## 4. Corte completo

- [x] 4.1 Verificar el corte con `npm run test:unit` y `npm run test:integration` en verde.
