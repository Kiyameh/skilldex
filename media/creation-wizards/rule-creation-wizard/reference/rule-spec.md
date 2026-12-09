# Especificación técnica de una rule de Cursor (Skilldex)

Fuente de verdad de **formato** para la fase 3 de `rule-creation-wizard`. El lector es el agente que **genera el archivo de rule**. No reentrevista. No improvises frontmatter.

- El **blueprint** manda contenido, modo de aplicación, idioma del cuerpo, `ruta_destino` y guardrails.
- Este documento manda forma YAML, mapeo de modos y recorte del cuerpo.
- Choque de formato → **este spec**. Choque de negocio → **blueprint**, escrito con el formato de aquí.

`DEBE` = obligatorio. `DEBERÍA` = default salvo contradicción explícita del blueprint. `NO DEBE` = prohibido.

Target: Cursor Rules + catálogo Skilldex. Extensiones `.mdc` o `.md` bajo `<origen>/.cursor/rules/`.

---

## 1. Ruta y archivo

Usa `ruta_destino` del blueprint. Un solo archivo. `NO DEBE` escribir fuera de esa ruta ni crear un `SKILL.md`.

- Crear: extensión **`.mdc`** si `archivo` no trae extensión.
- Editar: respetar extensión y ruta de `archivo`. Semilla = contenido actual. `NO DEBE` borrar secciones que el brief no cubre, salvo que el usuario lo pida.

---

## 2. Frontmatter

YAML entre `---` al inicio. Cuerpo Markdown después.

| Clave         | Regla                                                                                                                                                  |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `alwaysApply` | Solo boolean YAML. `true` únicamente en modo always. En globs: `false` explícito. En agent-requested y manual: `NO DEBE` escribir `alwaysApply: true`. |
| `globs`       | Solo modo globs. String o lista YAML de strings. `NO DEBE` inventar patrones.                                                                          |
| `description` | String. `DEBE` en agent-requested. `DEBERÍA` en los demás si el blueprint la fijó. Tercera persona; qué y cuándo.                                      |
| `title`       | Solo si el blueprint pide un título distinto del stem del archivo.                                                                                     |

`NO DEBE` escribir: `enabled`, `disable-model-invocation`, `version`, `category`, `name` de skill, `metadata`.

Skilldex cataloga `alwaysApply === true` como enabled y `globs` como lista. Ignora `enabled` legacy.

---

## 3. Modos de aplicación

La entrevista elige **uno**. No inventes el modo.

| Modo            | Frontmatter                                                                        |
| --------------- | ---------------------------------------------------------------------------------- |
| always          | `alwaysApply: true`. Sin `globs`.                                                  |
| globs           | `alwaysApply: false` y `globs`.                                                    |
| agent-requested | `description` presente. No `alwaysApply: true`. Sin `globs`.                       |
| manual          | Sin `alwaysApply: true` y sin `globs`. `description` solo si el blueprint la pide. |

---

## 4. Cuerpo

`H1` en el idioma del blueprint (default: idioma del `brief_inicial`). Imperativo. Principios cortos y vinculantes (qué hacer / qué no).

`NO DEBE`: tutorial, Overview/About, copiar la `description` en un “When to use”, placeholders, comentarios de “qué hace el código”.

Nombres de código, archivos y APIs: **inglés**. Prosa: idioma del blueprint.

---

## 5. Recorte

Quita la frase si el agente no falla sin ella o si es conocimiento general.

`NO DEBE`: `TODO` / `TBD` / `[insertar]`; emojis salvo que el blueprint los fije.

---

## 6. Sanity checks (binarios)

Cualquier **NO** se corrige antes del boceto.

- [ ] El archivo está en `ruta_destino` del blueprint
- [ ] Crear → `.mdc` (salvo extensión ya en `archivo`); editar → misma ruta/extensión
- [ ] Frontmatter solo con claves permitidas; sin `enabled` ni `disable-model-invocation`
- [ ] Modo del blueprint ⇔ tabla §3
- [ ] `description` (si existe) en tercera persona
- [ ] Cuerpo en el idioma del blueprint; principios, no tutorial
- [ ] Editar: no se borró lo que el brief no cubría, salvo petición explícita
- [ ] No hay archivos extra ni escritura fuera de `ruta_destino`
