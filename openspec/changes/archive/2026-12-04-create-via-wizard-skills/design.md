# Design

## Context

Ver `proposal.md` para la motivación y los deltas de `create-catalog-item`, `dashboard-ui` y `host-webview-contract`.

Estado actual relevante:

- `composeCreateBriefing` envuelve `SKILL_CREATE_BRIEFING_TEMPLATE` / `RULE_CREATE_BRIEFING_TEMPLATE` (`create-briefing-templates.ts`) con `Teniendo en cuenta estos parámetros:` y `Ejecuta los siguientes pasos:`.
- Create abre chat nuevo vía `openAgentChatWithQuery`; launch pega en el chat actual. Este change no toca launch.
- `openItem` resuelve el id contra el origen seleccionado. Las wizards viven siempre en el home `.cursor/skills/`, también si el panel está en un repo.
- `activate` ya escribe `~/.cursor/hooks.json` fuera de `ExtensionMode.Test`.

## Goals / Non-Goals

**Goals:**

- Sustituir el cuerpo largo por invocación `/skill-creation-wizard` o `/rule-creation-wizard` más la lista de params que ya existe.
- Sembrar y restablecer dos árboles de fábrica; abrirlos con `showTextDocument`.
- Botones `Editar` / `Restablecer` en los formularios existentes.

**Non-Goals:**

- Editor de plantillas en el Webview.
- Filtrar las wizards del catálogo Globales.
- Override por workspace.
- Reutilizar `launchSkill` / `insertTextIntoChat`.
- Cambiar las claves del sobre (`scope`, `nombre_skill`, `modo_invocacion`, `brief_inicial`, `archivo`, `nombre_rule`).
- Redactar el comportamiento completo del agente dentro del `SKILL.md` de fábrica más allá de un cuerpo mínimo que documente esas claves.

## Decisions

### D1. Fábrica en `media/creation-wizards/`

Dos carpetas empaquetadas:

```
media/creation-wizards/skill-creation-wizard/SKILL.md
media/creation-wizards/rule-creation-wizard/SKILL.md
```

El Host las lee con `context.extensionUri`. `package.json` ya incluye `media`.

- **Por qué:** mismo canal que iconos; el VSIX las lleva; Restablecer tiene una fuente estable.
- **Alternativa descartada:** constantes TS otra vez. Vuelve el problema que este change elimina.
- **Alternativa descartada:** `~/.cursor/skilldex/` fuera de `skills/`. El punto es que Cursor las vea como skills.

Frontmatter de fábrica: `name` kebab del folder, `disable-model-invocation: true`. Cuerpo: lista de parámetros que el sobre va a mandar (contrato para quien edite la skill).

### D2. Semilla al activar, home inyectable

Función pura `seedCreationWizards({ homeDirectory, factoryDirectory, write })` que, por cada wizard, si no existe `home/.cursor/skills/<name>/SKILL.md`, copia el árbol de fábrica. `activate` la llama con `os.homedir()` **solo si** `context.extensionMode !== Test`.

- **Por qué:** mismo patrón que el hook; los tests de integración no ensucian el home real.
- **Alternativa descartada:** sembrar en el primer Añadir. Un `/skill-creation-wizard` a mano antes de abrir el formulario fallaría.
- **Alternativa descartada:** `globalStorageUri`. Cursor no indexa ese path como skill.

Path de usuario fijo: `{home}/.cursor/skills/<name>/SKILL.md`. Globales ya ignora `skilldex.ai-tool-directory`.

### D3. Sobre corto; borrar plantillas TS

`composeCreateBriefing` deja de sustituir placeholders en un cuerpo. Devuelve:

```
Ejecuta la /skill-creation-wizard con estos parámetros:
- scope: ...
- nombre_skill: ...
- modo_invocacion: ...
- brief_inicial: ...
```

(o `/rule-creation-wizard` con `archivo` y `nombre_rule`). Constantes para los dos nombres de invocación y el prefijo `Ejecuta la /`. Eliminar `create-briefing-templates.ts` y los headings `Teniendo en cuenta…` / `Ejecuta los siguientes pasos:`.

- **Por qué:** una sola fuente de instrucciones (el `SKILL.md`); el Host no interpreta el wizard.
- **Alternativa descartada:** seguir sustituyendo `[scope]` dentro del SKILL.md. Obligaría a leer y reescribir el fichero en cada envío.

### D4. Mensajes dedicados, no `openItem`

Constantes:

- `webview/openCreationWizard` / `host/openCreationWizardResult`
- `webview/resetCreationWizard` / `host/resetCreationWizardResult`

Payload de ida: `{ kind: "skill" | "rule" }`. Resultado: mismo recorte que create (`ok`, `kind`, `error` si falla).

- **Por qué:** `openItem` abre el origen seleccionado; aquí el origen es siempre el home.
- **Alternativa descartada:** id mágico en `openItem`. Contaminaría open-in-editor.

Editar: si falta el `SKILL.md` de usuario, sembrar esa wizard y abrir. Restablecer: reemplazar el árbol de usuario por el de fábrica (rm + copy), sin abrir.

### D5. Confirmación de Restablecer en el Webview

`window.confirm` (o un `role="alertdialog"` equivalente) **antes** de postear `resetCreationWizard`. Cancelar no habla con el Host.

- **Por qué:** cancelar no debe pintarse como error de acción; el Host no necesita un tercer estado.
- **Alternativa descartada:** `showWarningMessage` en el Host. Más fiel a VS Code, pero el resultado `ok: false` de cancelaría el área de errores salvo un protocolo extra.

Copy sugerido (ajustable en implementación): `Esto sustituirá skill-creation-wizard por la versión de fábrica. ¿Continuar?`

### D6. Botones en el chrome del formulario

`Editar` y `Restablecer` junto a `Enviar al chat` en `creation-form-chrome.tsx`, habilitados siempre (no dependen de kebab-case). No cierran el panel.

## Risks / Trade-offs

- [El usuario borra la wizard y lanza Añadir antes de que el agente la tenga] → Create no re-siembra hoy. Editar y el próximo `activate` la recuperan. Si duele, un semilla perezosa en `composeCreateBriefing` es un change aparte.
- [Cursor no indexa skills nuevas hasta recargar] → Riesgo de producto de Cursor; SkillDex no controla el índice. Sembrar en activate da margen antes del primer Añadir.
- [Restablecer borra extras en la carpeta de la skill] → Aceptado: el spec pide sustituir el árbol de fábrica.
- [Confirmación `window.confirm` en webview se ve nativa del browser] → Aceptado frente a mezclar cancel con errores.

## Migration Plan

Nada que migrar desde settings. Quien haya editado `create-briefing-templates.ts` en un fork pierde ese texto; el default pasa al `SKILL.md` de fábrica. Revertir el change deja de sembrar; los ficheros de usuario en `~/.cursor/skills/` permanecen.

## Open Questions

Ninguna.
