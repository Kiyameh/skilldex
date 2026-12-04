# Tasks

## 1. Contrato compartido

- [x] 1.1 Añadir en `messages.ts` las constantes y tipos `webview/openCreationWizard`, `webview/resetCreationWizard`, `host/openCreationWizardResult` y `host/resetCreationWizardResult` (`kind` `skill`|`rule`, resultado `ok` discriminado); incluirlos en las uniones; verificar con `npm run typecheck`
- [x] 1.2 Añadir type guards y tests en `type-guards.test.ts` para payloads válidos e inválidos (kind ausente, path extra no requerido, result sin `error` cuando `ok` es false)

## 2. Fábrica, semilla y restablecer

- [x] 2.1 Crear `media/creation-wizards/skill-creation-wizard/SKILL.md` y `rule-creation-wizard/SKILL.md` con `disable-model-invocation: true` y un cuerpo mínimo que liste las claves del sobre; verificar en test que ambos frontmatters marcan invocación manual
- [x] 2.2 Implementar copia de árbol de fábrica hacia `{home}/.cursor/skills/<name>/` (crear si falta, no pisar `SKILL.md` existente, reemplazar entero en reset); verificar con un home temporal: missing→copy, existing→keep, reset→factory
- [x] 2.3 Llamar la semilla desde `activate` solo fuera de `ExtensionMode.Test` con `os.homedir()` y `context.extensionUri`; verificar en el test de integración de la extensión que el modo Test no escribe esas carpetas bajo el home real

## 3. Sobre de invocación

- [x] 3.1 Reescribir `composeCreateBriefing` para emitir `Ejecuta la /skill-creation-wizard con estos parámetros:` o `/rule-creation-wizard` más la lista `- clave: valor`; borrar `create-briefing-templates.ts`; verificar en `compose-create-briefing.test.ts` skill workspace/Globales, auto/manual, rule id/`__new__`, y que el texto no incluye `Ejecuta los siguientes pasos:` ni el cuerpo de fábrica
- [x] 3.2 Actualizar el test de integración de create para que el `query` del chat nuevo contenga `/skill-creation-wizard` y las claves, no la plantilla TS antigua

## 4. Host: abrir y restablecer wizard

- [x] 4.1 Al recibir `openCreationWizard`, sembrar esa wizard si falta y abrir el `SKILL.md` del home con `showTextDocument`; no usar el origen seleccionado; verificar en `host-message-adapter.test.ts` skill, rule, missing→copy+open, y resultado de fallo
- [x] 4.2 Al recibir `resetCreationWizard`, sustituir el árbol de usuario por el de fábrica sin abrir el editor; verificar overwrite y resultado de fallo de escritura
- [x] 4.3 Cablear open/reset en el adapter y el view provider; verificar que `createCatalogItem` sigue abriendo chat nuevo y no llama a `insertTextIntoChat`

## 5. Webview: Editar y Restablecer

- [x] 5.1 Exponer `openCreationWizard` y `resetCreationWizard` en el puente y un hook de resultado (error de open/reset); verificar payloads y que un fallo expone `error`
- [x] 5.2 Añadir `Editar` y `Restablecer` en ambos formularios (chrome compartido), siempre habilitados, sin cerrar el panel ni enviar create; verificar en tests de formulario/App las etiquetas y que Editar postea `kind` skill o rule
- [x] 5.3 Pedir confirmación en el Webview antes de `resetCreationWizard`; cancelar no postea; confirmar postea; un reset fallido se muestra en el área de errores con el panel abierto; verificar esos tres caminos en `App.test.tsx`

## 6. Verificación final

- [x] 6.1 Ejecutar `npm run lint`, `npm run typecheck`, `npm run test:unit` y `npm run test:integration` y verificar que pasan sin avisos nuevos

## Workflow follow-up

- Archivar el cambio y sincronizar las specs principales.
- Completar el cuerpo de las wizards de fábrica (comportamiento del agente) fuera de este change si hace falta más que documentar los parámetros.
