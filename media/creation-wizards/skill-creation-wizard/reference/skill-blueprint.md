# Skill blueprint

Decisiones de la entrevista (fase 2). La fase 3 compila la skill con este texto más skill-spec. Este archivo no es un `SKILL.md`.

Hay dos capas. **A** no se pega al usuario. **B** es lo único que entra en el mensaje «Entrevista completada».

---

## A. Instrucciones para el wizard

No copies esta sección (ni el ejemplo del final) al usuario.

### Qué emitir

1. Rellena **solo** la plantilla de **B** con decisiones ya tomadas (respuesta del usuario, parámetro de fase 1, o hecho consultado). No inventes.
2. Sustituye `<…>`. Encabezados y nombres de campo de **B**: exactos, en español.
3. Pega **únicamente** ese blueprint relleno donde el wizard indica `[Texto del Skill blueprint]`.
4. Si falta un dato obligatorio y no está en Ungrillable, la entrevista no está cerrada: no emitas **B**.

### Parámetros (no repreguntar)

Si constan, cópialos. No pidas confirmación ni variantes.

| Parámetro         | Dónde va en B                                               |
| ----------------- | ----------------------------------------------------------- |
| `nombre_skill`    | Identidad                                                   |
| `scope`           | Identidad; de él se deriva la ruta                          |
| `modo_invocacion` | Identidad (`auto` \| `manual`). No lo repitas en Activación |
| `brief_inicial`   | Identidad                                                   |

### Ruta de destino (derivar, no preguntar)

- `scope` = `User config` → `~/.cursor/skills/<nombre_skill>/`
- si no → `<raíz-de-esa-carpeta>/.cursor/skills/<nombre_skill>/`
- **categoria:** primer segmento bajo `skills/` solo si la entrevista lo decidió. Default: vacío (sin categoría). No la inventes.

### `estado_wizard` y Aborto

- `continuar` — hay que crear esta skill. **No** incluyas el bloque `## Aborto` en la salida.
- `abortar` — no crear (rule, script, extender otra, partir, o no hacer). En la salida **solo**: Identidad + Encaje + Aborto + Cobertura. El wizard no pasa a fase 3.

### Obligatorio vs omitir

Cada fila de Cobertura: `resuelto` | `no_aplica` | `ungrillable` (mapa 1:1 con contexto-necesario).

| Marca         | Cuerpo del bloque                                                                    |
| ------------- | ------------------------------------------------------------------------------------ |
| `resuelto`    | Todos los campos de ese bloque                                                       |
| `no_aplica`   | Omite el cuerpo. En Cobertura, una frase de por qué                                  |
| `ungrillable` | Cuerpo mínimo o vacío; la decisión va a **Ungrillable**. No reabrir en la entrevista |

Con `continuar`, bloques presentes: Identidad, Encaje, Activación y disparo, Contrato, Flujo y libertad, Recursos, Guardrails, Caso habitual, Ungrillable, Cobertura. Sin `## Aborto`.

### Campos

- Una línea: `**clave:** valor`. Listas en viñetas cortas. Tablas: las de **B**.
- `grado_de_libertad:` exactamente `rigido` \| `mixto` \| `descubrimiento`. Sin otros valores. Sin explicar la semántica.
- Disparo: **2** prompts que SÍ y **2** que NO, como los diría un usuario. Los usa la fase 4.
- Recursos: intención (`references/` para X), no nombres de archivo ni formato de `SKILL.md`. Si no hay: `**lista:** ninguno`.
- Caso habitual: **una tarea** + `prompt_usuario` exacto. No un párrafo abstracto.
- Ungrillable: `fase_3` (boceto) o `fase_4` (walkthrough / prueba real). Sin ítems: una fila `— | ninguno | — | —`.

---

## B. Plantilla de salida

Lo que sigue (relleno) es el único texto que va al usuario dentro de «Entrevista completada». Incluye `## Aborto` **solo** si `estado_wizard` es `abortar`.

```
# Blueprint: <nombre_skill>

**estado_wizard:** continuar | abortar

## Aborto

**conclusion:** no_crear | extender_existente | partir_en_varias | rule | script | otro
**recurso_o_camino:** <rule / script / skill existente / recorte / nada>
**motivo:** <1–3 frases>
**siguiente_paso_humano:** <una frase>

## Identidad

**nombre_skill:** <kebab-case>
**scope:** <User config | nombre de carpeta de workspace>
**ruta_destino:** <derivada>
**categoria:** <ruta bajo skills/ | (vacío)>
**modo_invocacion:** auto | manual
**brief_inicial:** <copiado>

## Encaje

**problema:** <qué duele hoy>
**proposito:** <una frase>
**conclusion_encaje:** crear_esta_skill | no_crear | extender_existente | partir_en_varias | rule | script
**solape_catalogo:** <hasta 3 skills (nombre + description) y por qué no bastan, o «ningún solape»>
**alternativas_descartadas:**

| alternativa | por qué se descarta |
| --- | --- |
| <rule / script / skill X / varias skills / no hacer> | <motivo> |

## Activación y disparo

**globs:** <patrones, o «ninguno»>
**circunstancias:** <cuándo aplica, o «cualquiera del disparo»>
**prompts_si:**
1. «<prompt que DEBE disparar>»
2. «<prompt que DEBE disparar>»
**prompts_no:**
1. «<prompt que NO debe disparar>»
2. «<prompt que NO debe disparar>»

## Contrato

**entrada:** <qué recibe>
**salida:** <artefacto o efecto observable>
**fuera_de_contrato:** <qué no produce; omitir el campo si no hubo acotación>

## Flujo y libertad

**grado_de_libertad:** rigido | mixto | descubrimiento
**pasos_acordados:**
- <intención, no heading de SKILL.md>
**preguntar_cuando:**
- <HITL; o «ninguna pregunta; ejecutar hasta el artefacto»>
**no_preguntar_cuando:**
- <autonomía acordada; omitir si no hay HITL>

## Recursos previstos

**lista:**
- **tipo:** references | scripts | assets
  **intencion:** <qué aporta al agente>

## Guardrails

**prohibiciones:**
- <qué no hacer>
**casos_borde:**
- <situación → conducta>
**si_falta_informacion:** <preguntar | abortar | asumir X>
**si_falla_un_paso:** <parar | reintentar | degradar>

## Caso habitual

**tarea:** <una tarea concreta>
**prompt_usuario:** «<mensaje exacto de invocación>»
**notas_fixture:** <qué estado hace falta para ensayar>
**omitir_prueba_real_si:** <mutación crítica, o «no omitir»>

## Ungrillable

| decision | motivo_ungrillable | fase | cierre |
| --- | --- | --- | --- |
| <…> | <hace falta ver X> | fase_3 \| fase_4 | <qué confirmar entonces> |

## Cobertura

| seccion_checklist | estado | evidencia |
| --- | --- | --- |
| Encaje y proposito | resuelto \| no_aplica \| ungrillable | <campo o aborto> |
| Activacion, frontera y scope | resuelto \| no_aplica \| ungrillable | <modo_invocacion + prompts> |
| Contrato entrada/salida | resuelto \| no_aplica \| ungrillable | <entrada/salida> |
| Flujo y grado de libertad | resuelto \| no_aplica \| ungrillable | <grado_de_libertad + HITL> |
| Recursos y dependencias | resuelto \| no_aplica \| ungrillable | <lista o ninguno> |
| Guardrails y casos borde | resuelto \| no_aplica \| ungrillable | <prohibiciones> |
| Casos de prueba | resuelto \| no_aplica \| ungrillable | <tarea + prompt_usuario> |
| Identidad y destino | resuelto \| no_aplica \| ungrillable | <ruta_destino> |
```

---

## Ejemplo mínimo

No se pega al usuario. Ficticio; `grado_de_libertad: rigido`.

```
# Blueprint: resumen-diff-pr

**estado_wizard:** continuar

## Identidad

**nombre_skill:** resumen-diff-pr
**scope:** skilldex
**ruta_destino:** <raíz-skilldex>/.cursor/skills/resumen-diff-pr/
**categoria:**
**modo_invocacion:** auto
**brief_inicial:** Al pedir un PR, redactar la descripción a partir del diff de la rama.

## Encaje

**problema:** Las descripciones de PR salen vacías o genéricas.
**proposito:** Redactar el cuerpo del PR desde el diff local, en español, sin abrir el PR.
**conclusion_encaje:** crear_esta_skill
**solape_catalogo:** `commit-message` — «genera mensajes de commit»; no cubre el cuerpo del PR.
**alternativas_descartadas:**

| alternativa | por qué se descarta |
| --- | --- |
| rule de «escribe buenos PRs» | no lee el diff ni fija el formato |
| extender commit-message | dispara en commit, no en PR |
| script git solo | no redacta ni aplica el tono acordado |

## Activación y disparo

**globs:** ninguno
**circunstancias:** el usuario pide descripción, body o resumen de un PR de la rama actual
**prompts_si:**
1. «Redacta la descripción del PR de esta rama»
2. «Prepara el body del pull request con lo que hay en el diff»
**prompts_no:**
1. «Haz commit de estos cambios»
2. «¿Cómo configuro GitHub Actions en este repo?»

## Contrato

**entrada:** diff de la rama actual contra su base; el prompt del usuario
**salida:** markdown del body del PR en el chat (título + secciones), sin `gh pr create`
**fuera_de_contrato:** no abre el PR, no edita archivos del repo

## Flujo y libertad

**grado_de_libertad:** rigido
**pasos_acordados:**
- determinar base y obtener diff
- agrupar cambios por área
- redactar título + Qué / Por qué / Cómo probar
- mostrar el markdown y parar
**preguntar_cuando:**
- no hay diff, o hay más de una base plausible
**no_preguntar_cuando:**
- tono, idioma (español) y secciones: ya fijados

## Recursos previstos

**lista:** ninguno

## Guardrails

**prohibiciones:**
- no ejecutar `gh pr create` ni push
- no inventar archivos que no estén en el diff
**casos_borde:**
- diff vacío → decilo y no inventes un body
**si_falta_informacion:** preguntar la rama base; no asumir `main` si hay duda
**si_falla_un_paso:** si git falla, mostrar el error y parar

## Caso habitual

**tarea:** En una rama con 3 archivos TS tocados, producir el markdown del PR en español.
**prompt_usuario:** «Redacta la descripción del PR de esta rama»
**notas_fixture:** repo git temporal con una rama y un diff no vacío frente a main
**omitir_prueba_real_si:** no omitir

## Ungrillable

| decision | motivo_ungrillable | fase | cierre |
| --- | --- | --- | --- |
| — | ninguno | — | — |

## Cobertura

| seccion_checklist | estado | evidencia |
| --- | --- | --- |
| Encaje y proposito | resuelto | conclusion_encaje = crear_esta_skill |
| Activacion, frontera y scope | resuelto | modo_invocacion auto; 2/2 prompts |
| Contrato entrada/salida | resuelto | diff → markdown, sin abrir PR |
| Flujo y grado de libertad | resuelto | rigido; HITL solo sin diff o base ambigua |
| Recursos y dependencias | resuelto | ninguno |
| Guardrails y casos borde | resuelto | no gh/push; diff vacío |
| Casos de prueba | resuelto | prompt_usuario del caso habitual |
| Identidad y destino | resuelto | ruta_destino derivada, sin categoría |
```
