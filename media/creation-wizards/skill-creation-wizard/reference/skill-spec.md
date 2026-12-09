# Especificación técnica de una skill Skilldex

Fuente de verdad de **formato** para la fase 3 de `skill-creation-wizard`. El lector es el agente que **genera archivos**. No reentrevista. No improvises frontmatter ni árbol.

- La **entrevista** manda contenido, guardrails, HITL, `grado_de_libertad`, idioma del cuerpo, `ruta_destino` y recursos.
- Este documento manda forma, recorte y progressive disclosure.
- Choque de formato → **este spec**. Choque de negocio → **entrevista**, escrito con el formato de aquí.
- El resumen de fase 2 es solo la puerta humana. **No** es la fuente de verdad para generar.

`DEBE` = obligatorio. `DEBERÍA` = default salvo contradicción explícita de la entrevista. `NO DEBE` = prohibido.

Target: Cursor Agent Skills + catálogo Skilldex. No uses convenciones de Copilot, Project Knowledge, `~/.agents/skills/` ni `skills-cursor`.

---

## 1. Entradas (ya decididas)

No preguntes ni recalcules:

| Campo               | Uso                                                                   |
| ------------------- | --------------------------------------------------------------------- |
| `nombre_skill`      | Id kebab-case = carpeta de la skill = `name`                          |
| `modo_invocacion`   | `manual` \| `auto`                                                    |
| `ruta_destino`      | Carpeta absoluta de la skill (fase 1 / entrevista)                    |
| `grado_de_libertad` | `rigido` \| `mixto` \| `descubrimiento`                               |
| Idioma del cuerpo   | El de la entrevista; default **español** si la entrevista fue en español |
| Recursos acordados  | Qué hay (o no) en `references/`, `scripts/`, `assets/`                |

---

## 2. Ruta y archivo principal

Usa `ruta_destino` de la entrevista. No re-derives `scope`.

- Archivo principal: `<ruta_destino>/SKILL.md`
- `NO DEBE` escribir `<ruta_destino>/<nombre_skill>/SKILL.md`
- `name` `DEBE` ser idéntico al nombre de la **carpeta padre** de `SKILL.md`

Categoría (Skilldex): primer segmento de ruta bajo `skills/` cuando hay anidación (`…/skills/stack/foo/SKILL.md` → `stack`). Skill en la raíz de `skills/` → sin categoría. **No** pongas `category` en el YAML.

Árbol mínimo:

```text
<ruta_destino>/
└── SKILL.md
```

Con recursos **solo** si la entrevista los pide o §4 obliga a extraer:

```text
<ruta_destino>/
├── SKILL.md
├── scripts/
├── references/
└── assets/
```

- `NO DEBE` crear carpetas vacías ni un segundo `SKILL.md`.
- Nombres de archivos/carpetas y código: **inglés**. Markdown de instrucciones: idioma del cuerpo.

---

## 3. Progressive disclosure

El ejecutor carga nivel 1 siempre, 2 al activar, 3 solo si `SKILL.md` se lo ordena.

| Nivel            | Cuándo            | Qué                                  | Límite                                  |
| ---------------- | ----------------- | ------------------------------------ | --------------------------------------- |
| 1. Metadata      | Siempre (disparo) | `name` + `description`               | `description` ≤ 1024 caracteres         |
| 2. Instrucciones | Al activar        | Cuerpo de `SKILL.md`                 | **< 500 líneas** (frontmatter + cuerpo) |
| 3. Recursos      | A demanda         | `references/`, `scripts/`, `assets/` | Un tema por archivo en `references/`    |

Hard cap: `SKILL.md` `DEBE` tener **menos de 500 líneas**. Si el borrador pasa de **~250**, `DEBE` extraer a `references/` (cualquier grado).

Skilldex calcula `characterCount` sobre **todo** el `SKILL.md` (code points Unicode; sin auxiliares). No es campo YAML. Motivo extra para no hinchar el cuerpo.

### Qué va dónde

| Contenido                                     | Destino                                            |
| --------------------------------------------- | -------------------------------------------------- |
| Disparo (qué hace / cuándo)                   | Solo `description`                                 |
| Caso habitual, HITL, prohibiciones, I/O corto | `SKILL.md`                                         |
| Lookup, variantes, APIs, ejemplos largos      | `references/`                                      |
| Operación determinista                        | `scripts/` + una línea de invocación en `SKILL.md` |
| Plantilla o binario para copiar/usar          | `assets/`                                          |
| Conocimiento genérico del modelo              | Nada                                               |

`SKILL.md` `DEBE` incluir punteros **cuándo leer/ejecutar** cada recurso.

`references/`: un `.md` por tema; enlace directo desde `SKILL.md`; si > 100 líneas, `DEBERÍA` abrir con TOC (h2). `NO DEBE` haber cadenas `SKILL.md` → A → B.

`scripts/`: el ejecutor los **corre**; no los incrustes. Autocontenidos o dependencia en una línea. Sin comentarios de “qué hace el código”.

`assets/`: copiar/rellenar, no leer como procedimiento.

---

## 4. `grado_de_libertad`

Un solo campo. Valores exactos: `rigido` \| `mixto` \| `descubrimiento`.

| Valor            | Forma del cuerpo                                                             | Longitud objetivo               | Extraer a `references/`                       |
| ---------------- | ---------------------------------------------------------------------------- | ------------------------------- | --------------------------------------------- |
| `rigido`         | Pasos **numerados** 1…n, orden fijo, comandos exactos                        | 40–150 líneas                   | Solo anexos que no se ejecutan siempre        |
| `mixto`          | Camino crítico numerado **más** principios en tramos flexibles (etiquetados) | 80–250 líneas                   | Variantes, excepciones, ejemplos              |
| `descubrimiento` | Principios, heurísticas, árbol de decisión; no receta única numerada         | 40–200 líneas (índice + reglas) | El grueso del dominio; lecturas condicionales |

Todos: hard cap 500; umbral de extracción ~250.

- `rigido`: `NO DEBE` dejar un paso fijado como “elige la mejor herramienta”. Fallo = el guardrail de la entrevista como paso.
- `mixto`: numerar solo lo no negociable. Selector explícito hacia references (“Si AWS, lee `references/aws.md`”).
- `descubrimiento`: `NO DEBE` fingir un pipeline de N pasos obligatorios. El ejecutor no carga todo `references/` de golpe.

HITL de la entrevista: paso/principio explícito. Parar y preguntar. No “puedes preguntar si quieres”.

---

## 5. Frontmatter

YAML entre `---` al inicio. `metadata.*` = **strings** (versión entre comillas).

| Clave                      | Regla                                                                                                                                                                                                                                                                                  |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`                     | `DEBE` = `nombre_skill` = carpeta padre. Solo `[a-z0-9-]`. 1–64. Sin `--`. Sin guion al borde.                                                                                                                                                                                         |
| `description`              | `DEBE`. §6. ≤ 1024 caracteres del valor.                                                                                                                                                                                                                                               |
| `disable-model-invocation` | `manual` → `DEBE` `true`. `auto` → `DEBE` **omitir** la clave (no escribir `false`).                                                                                                                                                                                                   |
| `paths`                    | Solo si la entrevista acota por archivos **y** se usa el campo Cursor. Lista YAML de globs o string con comas. `NO DEBE` usar `globs`. Skilldex **no** cataloga `paths` ni `globs` en skills (los `globs` del panel son de **rules**). La acotación `DEBE` ir también en `description`. |
| `metadata.version`         | `DEBE` string. Nuevas: `"1.0.0"` salvo otra versión en la entrevista.                                                                                                                                                                                                                  |
| `metadata.domain`          | `NO DEBE` exigirlo. Skilldex **no** lo cataloga. Solo si la entrevista lo pide o el proyecto ya usa esa convención.                                                                                                                                                                    |

`NO DEBE` escribir: `enabled`, `version` en la raíz, `category`, `globs`. No inventes `license`, `compatibility`, `allowed-tools`, `icon` ni `color`.

### Auto

```yaml
---
name: nombre-skill
description: >
  Hace X. Usar cuando el usuario pide A, B o C.
  No usar cuando D.
metadata:
  version: "1.0.0"
---
```

### Manual

```yaml
---
name: nombre-skill
description: >
  Hace X. Usar cuando se invoca /nombre-skill o cuando el usuario pide A.
disable-model-invocation: true
metadata:
  version: "1.0.0"
---
```

---

## 6. `description` (disparo)

Único texto de descubrimiento. El modelo la ve **antes** de abrir el cuerpo.

`DEBE`: tercera persona impersonal (“Compila…”, “Genera…”); **qué** y **cuándo** (verbos del usuario, archivos, slash); exclusiones cortas si hay anti-ejemplos; 1–1024 caracteres (preferir 200–600).

`NO DEBE`: primera/segunda persona (“Puedo”, “Usa esto”); título vago; listar el procedimiento.

Prueba mecánica: con **solo** la `description`, los ejemplos + del usuario activarían y los − no. Si falla, reescribe la `description`.

---

## 7. Cuerpo

`H1` en el idioma del cuerpo. Imperativo (“Lee”, “Ejecuta”, “Para y pregunta”, “No escribas”).

Orden si aplican — no rellenes secciones vacías:

1. `H1`
2. Contrato I/O corto (si no es obvio)
3. Flujo según `grado_de_libertad`
4. Cuándo leer/ejecutar `references/` y `scripts/`
5. Guardrails concretos de la entrevista
6. Falta de información / fallo de un paso
7. Plantilla de salida si `rigido` o `mixto` lo exige

`NO DEBE`: Overview, About, “When to use” que copie la `description`, placeholders, metadiscurso.

Sí cabe una **condición de ejecución** (no de descubrimiento), p. ej. “NUNCA hagas commit si no te lo pidieron”.

Enlaces: relativos a la raíz de la skill; **un** nivel (`references/foo.md`, `scripts/validate.py`); el fichero `DEBE` existir en el mismo paso de generación; cada link con condición de uso.

Snippets en el cuerpo: solo lo que deba seguirse al pie. Scripts reales → `scripts/`.

---

## 8. Idioma

| Superficie                                      | Idioma                                 |
| ----------------------------------------------- | -------------------------------------- |
| Carpetas, archivos, `name`, claves YAML, código | Inglés                                 |
| `description` y cuerpos markdown                | Idioma de la entrevista (default español) |
| Mensajes al usuario que la skill mande emitir   | Idioma del cuerpo                      |

---

## 9. Recorte

Quita la frase si el ejecutor no falla sin ella, si es conocimiento general, si es una rama → `references/`, o si es determinista → `scripts/`.

`NO DEBE`: `TODO` / `TBD` / `[insertar]` / “pendiente”; comentarios de qué hace el código; tutoriales genéricos; “Esta skill está diseñada para…”; emojis salvo UI fijada en la entrevista.

---

## 10. Catálogo Skilldex (hechos)

No añadas campos “para el panel”.

| Disco                                                   | Catálogo                                        |
| ------------------------------------------------------- | ----------------------------------------------- |
| `name`, `description`                                   | Display                                         |
| `metadata.version` (string)                             | `version`; ausente o no string → sin version    |
| Primer segmento bajo `.cursor/skills/` si hay anidación | `category`; raíz de `skills/` → omitida         |
| `disable-model-invocation === true`                     | `enabled: false`                                |
| Clave ausente o no `true`                               | `enabled: true`                                 |
| Code points Unicode de todo `SKILL.md`                  | `characterCount` (Host; no YAML; no auxiliares) |

`metadata.domain`, `paths`, `license`, etc. no alimentan el catálogo Skilldex.

---

## 11. Sanity checks (binarios)

Cualquier **NO** se corrige antes del boceto. N/A si no aplica.

- [ ] `SKILL.md` está en `<ruta_destino>/SKILL.md`
- [ ] Carpeta padre === `nombre_skill` === `name`
- [ ] `name` cumple `[a-z0-9-]+`, 1–64, sin `--`, sin guion al borde
- [ ] `description` no vacía, tercera persona, ≤ 1024 caracteres
- [ ] Con solo `description`: ejemplos + sí, ejemplos − no
- [ ] `manual` ⇒ `disable-model-invocation: true`; `auto` ⇒ clave ausente
- [ ] `metadata.version` es string; no hay `version` ni `enabled` ni `category` ni `globs` en YAML
- [ ] Líneas de `SKILL.md` < 500; si había > ~250, hay extracción a `references/`
- [ ] `rigido` ⇒ pasos numerados en el crítico; `descubrimiento` ⇒ no hay receta única de N pasos obligatorios
- [ ] Recursos de la entrevista existen y se enlazan desde `SKILL.md` a un nivel, con condición de uso
- [ ] No hay carpetas opcionales vacías ni placeholders
- [ ] Código/nombres de archivo en inglés; cuerpo en el idioma de la entrevista
- [ ] Guardrails, HITL e I/O de la entrevista están en el cuerpo o en un reference enlazado

Genera frontmatter + cuerpo + recursos en un paso; corre esta lista; presenta el boceto (nombre, ruta de `SKILL.md`, líneas). La fase 4 no es este spec.
