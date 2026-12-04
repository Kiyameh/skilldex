# Tasks

## 1. Contrato compartido

- [x] 1.1 Añadir en `messages.ts` las constantes y tipos `webview/createCatalogItem` (union skill/rule con los campos de la spec) y `host/createCatalogItemResult` (éxito y fallo), e incluirlos en las uniones de mensajes; verificar con `npm run typecheck`
- [x] 1.2 Añadir type guards en `type-guards.ts` (`kind` `skill`|`rule`, textos requeridos según kind, `invocation` solo `auto`|`manual`, `ok` discriminado) y enlazarlos; verificar en `type-guards.test.ts` los payloads válidos y los inválidos (kind ausente, invocation errónea, rule sin `ruleFile`)

## 2. Plantillas y composición

- [x] 2.1 Crear `create-briefing-templates.ts` con las dos plantillas genéricas y un comentario de bloque por plantilla que liste los `[params]` de la spec; verificar que el fichero exporta ambas constantes
- [x] 2.2 Crear `compose-create-briefing.ts` que sustituye todos los marcadores, resuelve `[origin]` (`global` vs `repositorio <name>`) y usa `__new__` para archivo nuevo; verificar con `compose-create-briefing.test.ts` (skill workspace, skill Globales, invocation auto/manual, rule con id, rule `__new__`, varias apariciones del mismo marcador)
- [x] 2.3 Crear `is-kebab-case-skill-name.ts` en el Webview (o shared si se reutiliza) con `/^[a-z0-9]+(?:-[a-z0-9]+)*$/` tras trim; verificar con test (válido `git-commit`, inválido `Git-Commit`, vacío, hyphen inicial/final)

## 3. Host: chat nuevo

- [x] 3.1 Añadir `OPEN_NEW_AGENT_CHAT_COMMAND` (`workbench.action.chat.open`) en `constants.ts` y `open-agent-chat-with-query.ts` que ejecuta el comando con `{ query }`; verificar con un test unitario que se llama con el texto compuesto y que un rechazo se propaga
- [x] 3.2 Añadir `openAgentChatWithQuery` a `HostMessageAdapterOptions`; al recibir `createCatalogItem`, componer, llamar, responder éxito o capturar el rechazo; MUST NOT llamar a `insertTextIntoChat` ni escribir ficheros; verificar en `host-message-adapter.test.ts` (skill, rule, Globales, comando que rechaza, petición malformada ignorada)
- [x] 3.3 Cablear `openAgentChatWithQuery` en `dashboard-view-provider.ts`; verificar con un test de integración que el comando se invoca con `{ query }` cuyo valor contiene los campos sustituidos (sin tocar el `.cursor/` del repo)

## 4. Webview: puente y overlay

- [x] 4.1 Añadir `requestCreateCatalogItem` en `host-message-bridge.ts`; verificar en el test del puente el payload de skill y el de rule
- [x] 4.2 Crear `use-create-catalog-item.ts` (error de resultado, petición); verificar que un resultado fallido expone `error` y uno correcto lo limpia
- [x] 4.3 Añadir el control `Añadir` (listbox `Skill` / `Archivo de reglas`) a la izquierda de Configuración, visible también con ambas secciones ocultas; verificar en `App.test.tsx` posición relativa a Configuración, opciones del menú y presencia con el vacío del mapache
- [x] 4.4 Implementar el panel de skill (copy de origen, campos, toggle auto/manual, kebab-case, Enviar deshabilitado si inválido, X `Cerrar`); verificar en test del formulario/App los dos copies de origen, validación y que `Cerrar` no envía mensaje
- [x] 4.5 Implementar el panel de rule (copy de origen, selector con rules del catálogo + `Nuevo archivo de reglas` por defecto, nombre, descripción, Enviar, X); verificar títulos de rules existentes, `__new__` al enviar, y Enviar deshabilitado con nombre vacío
- [x] 4.6 Con el panel abierto, no renderizar búsqueda, catálogo, Live ni mapache; al enviar, cerrar el panel y mostrar un `createCatalogItemResult` fallido en el área de errores; verificar en `App.test.tsx` esos estados

## 5. Verificación final

- [x] 5.1 Ejecutar `npm run lint`, `npm run typecheck`, `npm run test:unit` y `npm run test:integration` y verificar que pasan sin avisos nuevos
- [x] 5.2 Abrir el Extension Development Host (skill `open-extension-dev-host`) y comprobar a mano que Añadir → Skill/Rule abre el overlay, Enviar abre un chat nuevo con el briefing y cierra el form

## Workflow follow-up

- Archivar el cambio y sincronizar las specs principales.
- Un change posterior puede exponer las plantillas como setting de usuario.
