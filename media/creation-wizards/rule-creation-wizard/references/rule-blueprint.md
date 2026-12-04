# Rule blueprint

Decisiones de la entrevista (fase 2). La fase 3 compila la rule con este texto más rule-spec. Este archivo no es la rule.

Hay dos capas. **A** no se pega al usuario. **B** es lo único que entra en el mensaje «Entrevista completada».

## Contenido

- [A. Instrucciones para el wizard](#a-instrucciones-para-el-wizard)
- [B. Plantilla de salida](#b-plantilla-de-salida)
- [Ejemplo mínimo](#ejemplo-mínimo)

---

## A. Instrucciones para el wizard

No copies esta sección (ni el ejemplo del final) al usuario.

### Qué emitir

1. Rellena **solo** la plantilla de **B** con decisiones ya tomadas (respuesta del usuario, parámetro de fase 1, o hecho consultado). No inventes.
2. Sustituye `<…>`. Encabezados y nombres de campo de **B**: exactos, en español.
3. Pega **únicamente** ese blueprint relleno donde el wizard indica el hueco del Rule blueprint.
4. Si falta un dato obligatorio y no está en Ungrillable, la entrevista no está cerrada: no emitas **B**.

### Parámetros (no repreguntar)

Si constan, cópialos. No pidas confirmación ni variantes.

| Parámetro       | Dónde va en B                      |
| --------------- | ---------------------------------- |
| `nombre_rule`   | Identidad                          |
| `scope`         | Identidad; de él se deriva la ruta |
| `archivo`       | Identidad                          |
| `brief_inicial` | Identidad                          |

### Ruta de destino (derivar, no preguntar)

- Si `archivo` ya incluye `rules/` → id relativo bajo la raíz de `scope`
- `scope` = `User config` → `~/.cursor/rules/<archivo>`
- si no → `<raíz-de-esa-carpeta>/.cursor/rules/<archivo>`
- Crear sin extensión en `archivo` → añadir `.mdc`

### `estado_wizard` y Aborto

- `continuar` — hay que crear o editar esta rule. **No** incluyas el bloque `## Aborto` en la salida.
- `abortar` — no crear (skill, script, extender otra, partir, o no hacer). En la salida **solo**: Identidad + Encaje + Aborto + Cobertura. El wizard no pasa a la fase 3.

### Obligatorio vs omitir

Cada fila de Cobertura: `resuelto` | `no_aplica` | `ungrillable` (mapa 1:1 con contexto-necesario).

| Marca         | Cuerpo del bloque                                                                    |
| ------------- | ------------------------------------------------------------------------------------ |
| `resuelto`    | Todos los campos de ese bloque                                                       |
| `no_aplica`   | Omite el cuerpo. En Cobertura, una frase de por qué                                  |
| `ungrillable` | Cuerpo mínimo o vacío; la decisión va a **Ungrillable**. No reabrir en la entrevista |

Con `continuar`, bloques presentes: Identidad, Encaje, Activación, Contrato, Cuerpo y tono, Guardrails, Caso habitual, Ungrillable, Cobertura. Sin `## Aborto`.

### Campos

- Una línea: `**clave:** valor`. Listas en viñetas cortas. Tablas: las de **B**.
- `modo_aplicacion:` exactamente `always` \| `globs` \| `agent-requested` \| `manual`.
- Disparo: **2** prompts que SÍ y **2** que NO, como los diría un usuario. Los usa la fase 4.
- Caso habitual: **una tarea** + `prompt_usuario` exacto.
- Ungrillable: `fase_3` (boceto) o `fase_4` (walkthrough / prueba real). Sin ítems: una fila `— | ninguno | — | —`.

---

## B. Plantilla de salida

Lo que sigue (relleno) es el único texto que va al usuario dentro de «Entrevista completada». Incluye `## Aborto` **solo** si `estado_wizard` es `abortar`.

```
# Blueprint: <nombre_rule>

**estado_wizard:** continuar | abortar

## Aborto

**conclusion:** no_crear | extender_existente | partir_en_varias | skill | script | otro
**recurso_o_camino:** <skill / script / rule existente / recorte / nada>
**motivo:** <1–3 frases>
**siguiente_paso_humano:** <una frase>

## Identidad

**nombre_rule:** <título o nombre>
**scope:** <User config | nombre de carpeta de workspace>
**archivo:** <id relativo o nombre de fichero>
**ruta_destino:** <derivada>
**operacion:** crear | editar
**brief_inicial:** <copiado>

## Encaje

**problema:** <qué duele hoy>
**proposito:** <una frase>
**conclusion_encaje:** crear_esta_rule | no_crear | extender_existente | partir_en_varias | skill | script
**solape_catalogo:** <hasta 3 rules (nombre + description) y por qué no bastan, o «ningún solape»>
**alternativas_descartadas:**

| alternativa | por qué se descarta |
| --- | --- |
| <skill / script / rule X / no hacer> | <motivo> |

## Activación

**modo_aplicacion:** always | globs | agent-requested | manual
**globs:** <patrones, o «ninguno»>
**circunstancias:** <cuándo aplica>
**prompts_si:**
1. «<prompt que DEBE disparar>»
2. «<prompt que DEBE disparar>»
**prompts_no:**
1. «<prompt que NO debe disparar>»
2. «<prompt que NO debe disparar>»

## Contrato

**obliga:** <qué debe hacer el agente cuando aplica>
**prohibe:** <qué no debe hacer>
**fuera_de_contrato:** <qué no cubre>

## Cuerpo y tono

**idioma:** <idioma del cuerpo>
**principios:**
- <principio vinculante>
**no_incluir:**
- <tutorial, excepciones no acordadas, …>

## Guardrails

**prohibiciones:**
- <qué no hacer al redactar ni al aplicar>
**casos_borde:**
- <situación → conducta>
**si_falta_informacion:** <preguntar | abortar | asumir X>

## Caso habitual

**tarea:** <una tarea concreta>
**prompt_usuario:** «<mensaje exacto>»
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
| Activacion, frontera y scope | resuelto \| no_aplica \| ungrillable | <modo_aplicacion + prompts> |
| Contrato entrada/salida | resuelto \| no_aplica \| ungrillable | <obliga/prohibe> |
| Cuerpo y tono | resuelto \| no_aplica \| ungrillable | <idioma + principios> |
| Guardrails y casos borde | resuelto \| no_aplica \| ungrillable | <prohibiciones> |
| Casos de prueba | resuelto \| no_aplica \| ungrillable | <tarea + prompt_usuario> |
| Identidad y destino | resuelto \| no_aplica \| ungrillable | <ruta_destino> |
```

---

## Ejemplo mínimo

No se pega al usuario. Ficticio.

```
# Blueprint: Test conventions

**estado_wizard:** continuar

## Identidad

**nombre_rule:** Test conventions
**scope:** skilldex
**archivo:** test-conventions.mdc
**ruta_destino:** <raíz>/.cursor/rules/test-conventions.mdc
**operacion:** crear
**brief_inicial:** Convenciones de tests en TypeScript

## Encaje

**problema:** Los tests se nombran y colocan de forma inconsistente.
**proposito:** Obligar al agente a seguir las convenciones de tests del repo.
**conclusion_encaje:** crear_esta_rule
**solape_catalogo:** ningún solape
**alternativas_descartadas:**

| alternativa | por qué se descarta |
| --- | --- |
| skill de generar tests | no fija convención permanente |
| script | no guía al agente en cada edición |

## Activación

**modo_aplicacion:** globs
**globs:** **/*.test.ts
**circunstancias:** al crear o editar tests TypeScript
**prompts_si:**
1. «Añade un test para fetchUserData»
2. «Cubre el happy path de este servicio»
**prompts_no:**
1. «Explica qué es un mock»
2. «Redacta la descripción del PR»

## Contrato

**obliga:** nombrar el test como el sujeto + `.test.`; cubrir happy path
**prohibe:** tests sin aserción; colocar tests fuera de la convención de carpeta
**fuera_de_contrato:** no elige el runner ni reescribe producción

## Cuerpo y tono

**idioma:** español
**principios:**
- El archivo de test se llama como el sujeto, con `.test.`
- Cubrir happy path; proponer edge cases al usuario
**no_incluir:**
- tutorial de Jest

## Guardrails

**prohibiciones:**
- no inventar globs más anchos que los acordados
**casos_borde:**
- archivo de test existente con otro nombre → no renombrar sin preguntar
**si_falta_informacion:** preguntar la carpeta de tests del proyecto

## Caso habitual

**tarea:** Crear un test nuevo de un servicio TypeScript respetando el nombre `.test.`
**prompt_usuario:** «Añade un test para fetchUserData»
**notas_fixture:** servicio TS y carpeta de tests vacía
**omitir_prueba_real_si:** no omitir

## Ungrillable

| decision | motivo_ungrillable | fase | cierre |
| --- | --- | --- | --- |
| — | ninguno | — | — |

## Cobertura

| seccion_checklist | estado | evidencia |
| --- | --- | --- |
| Encaje y proposito | resuelto | crear_esta_rule |
| Activacion, frontera y scope | resuelto | globs **/*.test.ts |
| Contrato entrada/salida | resuelto | nombre + happy path |
| Cuerpo y tono | resuelto | español; principios |
| Guardrails y casos borde | resuelto | no ampliar globs |
| Casos de prueba | resuelto | prompt_usuario |
| Identidad y destino | resuelto | test-conventions.mdc |
```
