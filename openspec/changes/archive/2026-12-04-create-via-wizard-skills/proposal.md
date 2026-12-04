# Proposal

## Why

El briefing de creación vive en constantes TypeScript: no es una skill de Cursor, no se edita con el flujo habitual y el Host duplica instrucciones que deberían estar en un `SKILL.md`. Ahora que Añadir ya abre un chat nuevo, ese chat debe invocar wizards globales reales que la persona puede retocar en el editor Markdown.

## What Changes

- Empaquetar dos skills de fábrica, invocación manual: `skill-creation-wizard` y `rule-creation-wizard`.
- Al activar (fuera de tests), copiarlas a `~/.cursor/skills/` **solo si no existen**. Nunca pisarlas al actualizar SkillDex.
- El Host compone un sobre corto que invoca `/skill-creation-wizard` o `/rule-creation-wizard` y lista los parámetros del formulario. Elimina las plantillas largas y el bloque «Ejecuta los siguientes pasos».
- Sigue abriendo un **chat nuevo y lanza** al agente. Sigue **sin** escribir el `SKILL.md` o la rule que se está creando.
- En cada formulario de creación: **Editar** (abre esa wizard en el editor nativo, siempre en el home) y **Restablecer** (confirma y copia de fábrica encima).
- Sin editor de plantillas en el Webview.

## Capabilities

### New Capabilities

- (ninguna)

### Modified Capabilities

- `create-catalog-item`: wizards de usuario, semilla sin overwrite, sobre de invocación, Editar/Restablecer en Host.
- `dashboard-ui`: botones Editar y Restablecer en los formularios de creación; confirmación de restablecer.
- `host-webview-contract`: mensajes para abrir y restablecer cada wizard.

## Impact

- Host: semilla al activar, composición del sobre, abrir/restablecer paths fijos bajo el home `.cursor/skills/`.
- Webview: dos botones por formulario; mensajes nuevos; sin textarea de plantilla.
- Contrato: `webview/openCreationWizard` y `webview/resetCreationWizard` (nombres concretos en design).
- Recursos empaquetados: dos árboles `SKILL.md` de fábrica.
- Tests: no sembrar el `~/.cursor` real en `ExtensionMode.Test`.
- Launch-skill, open-in-editor del catálogo y discovery no cambian de requisito (las wizards aparecen en Globales como cualquier skill de usuario).
