---
name: rule-creation-wizard
description: >
  Guía la creación de una rule de Cursor (.mdc o .md) con un wizard
  de cuatro fases: datos, entrevista grill-me, redacción y validación. Usar
  cuando se invoca manualmente. No usar para crear skills, ni
  para explicar el formato de rules.
disable-model-invocation: true
metadata:
  version: 1.2.0
---

Lee las reglas. Luego ejecuta las fases en orden estricto.

## Reglas:

**Protocolo de turno**

- En un mismo turno haces **como máximo** la ejecución hasta una puerta. En cada puerta espera **imperativamente** una respuesta del usuario.
- Si la respuesta del usuario te pide cosas fuera de contexto o emite una respuesta diferente a la esperada, resuelve lo que te pida y luego vuelve a insitir en la puerta.

**Mensajes prefijados**

- Tras cada fase devolveras al usuario un **Mensaje prefijado**. Estos mensajes está definidos en bloques `<mensaje_chat>` que deberas escribir **directamente en el chat**. El usuario debe verlos renderizados así que **evita envolver** ese texto en un fence de código (terna de backticks) o añadir etiquetas adicionales.
- No incluyas más prosa en las respuestas que los mensajes prefijados y lo estrictamente necesario por la ejecución del flujo.

## Fase 1 — Datos de entrada y presentación

Recibirás estos parámetros del usuario o contexto. Trátalos como decisiones ya tomadas:

- `scope`: Una carpeta de workspace o `User config`
- `archivo`: nombre de fichero o id relativo bajo `rules/`
- `nombre_rule`: título o nombre de la rule
- `brief_inicial`: Brief inicial sobre el objetivo a conseguir

Si alguno de esos parámetros no está presente, está vacío o es inválido, marcalo como una decisión a cerrar en la fase 2.

Infiere estos datos adicionales:

- **ruta de creación**:
  Si `archivo` ya incluye `rules/` (p. ej. `.cursor/rules/foo.mdc`) → úsalo tal cual bajo la raíz de `scope`.
  Si el scope pedido es `User config` o configuración global -> `~/.cursor/rules/<archivo>`
  Si el scope es un repo, por ejemplo `/proyecto` -> `/proyecto/.cursor/rules/<archivo>`
- **nombre de archivo**:
  Al crear, extensión `.mdc` si `archivo` no trae extensión. Al editar, la extensión y la ruta de `archivo`.

Obten este contexto adicional:

- **lista de rules disponibles**:
  Solo nombres-descripciones. No leas cada rule.
- **otro contexto necesario**:
  Contexto pedido expresamente o que tu consideres importante según el `brief_inicial`

🚪 PUERTA: Devuelve al usuario el interior de `<mensaje_chat>`. Después **termina el turno** y espera confirmación para seguir.

<mensaje*chat>
🪄 **Bienvenid@ al Wizard de creación de Rules de skilldex** 🪄
Este agente te guiará durante la creación y pulido de una rule. El proceso consta de cuatro fases y puede durar entre 15-30 minutos. Ten paciencia y dedicale cariño al proceso. ¡Sobre esta \_rule* se construirán cosas increibles en el futuro!

✅ Datos iniciales
2️⃣ Entrevista _grill-me_
3️⃣ Redactar la rule
4️⃣ Validación y pruebas

Cuando quieras, podemos iniciar la entrevista 🧙
</mensaje_chat>

## Fase 2 — Entrevista y recopilación

Recopila el contexto:

- Parametros introducidos en la fase 1
- Brief inicial
- Listado de rules
- Contexto adicional

Luego, entrevista al usuario:

Tu objetivo es efectuar un [grill-me](./reference/grill-me.md) exhaustivo acerca de todas las areas de [Checklist cobertura](./reference/checklist-cobertura.md).

No asumas que crear una rule es el único camino. La primera frontera debe dejar definido si es necesario crear una rule, o si es preferible ampliar otra, usar una herramienta determinista (p.e. un script) o definir una skill.

Mapea todas esas areas, y junto con el contexto de la fase 1 genera un **arbol de diseño**:

Trabaja el árbol por **rondas** según la técnica **grill-me**. Cada frontera es una 🚪 PUERTA. Espera la respuesta del usuario para continuar.

### Cierre de la entrevista

Cierra el bucle cuando la frontera de decisiones esté vacía y la checklist cubierta.

Genera un resumen práctico siguiendo [Rule resumen](./reference/rule-resumen.md). El hilo de la entrevista es el contrato de generación; el resumen no lo sustituye.

🚪 PUERTA: Devuelve al usuario el interior de `<mensaje_chat>`. Después **termina el turno** y espera confirmación para seguir.

<mensaje_chat>
🪄 **Entrevista completada** 🪄

[Texto del Rule resumen]

✅ Datos iniciales
✅ Entrevista _grill-me_
3️⃣ Redactar la rule
4️⃣ Validación y pruebas

Cuando quieras, te puedo presentar el primer borrador. Si tienes alguna sugerencia de última hora, aprovecha este mensaje para ello 🧙
</mensaje_chat>

## Fase 3 — Compilación y generación

Compila y entiende toda la información obtenida en las fases previas. Tu objetivo en esta fase es redactar una rule funcional.

Lee íntegramente [rule-spec](./reference/rule-spec.md). Todas las decisiones de formato, frontmatter y estilo deben ceñirse estrictamente a ese documento.

### 1. Generación de archivos definitivos

Escribe en `ruta_destino` el archivo de la rule definitivo. Si `archivo` existía, edita ese fichero. No improvises formato: [rule-spec](./reference/rule-spec.md) es el contrato innegociable.

Cuerpo: idioma del `brief_inicial`; principios cortos y vinculantes; nombres de código en inglés.

### 2. Auto-auditoría previa a la entrega (Sanity Check)

Antes de responder al usuario, corre la lista binaria de [rule-spec §6](./reference/rule-spec.md) sobre el archivo en disco y corrige cualquier `NO` sin pedir permiso.

### 3. Presentación del boceto

🚪 PUERTA: Devuelve al usuario el interior de `<mensaje_chat>`. Después **termina el turno** y espera confirmación para seguir.

<mensaje_chat>
🪄 **Boceto completado** 🪄

Nombre: [nombre-rule]
Ubicación: [url directa al archivo de la rule]
Tamaño: [cantidad de líneas del archivo]

✅ Datos iniciales
✅ Entrevista _grill-me_
✅ Redactar la rule
4️⃣ Validación y pruebas

Tomate tu tiempo y revisa la rule y sus archivos. Haz los cambios que consideres, o pideme que yo los haga. Cuando estes list@ pideme que pasemos a la fase 4 🧙
</mensaje_chat>

## Fase 4 — Validación

El objetivo de esta fase es hacer una validación de la rule creada. En total, tiene que cumplir **tres validaciones**

### 1. Contrato

**Vuelve a leer desde disco** el archivo de rule definitivo. Contrasta contra [rule-spec](./reference/rule-spec.md).

🚪 PUERTA: Si hay fallos críticos de formato o estructura, preséntalos en una lista breve, propón una corrección al usuario y **termina el turno**. Ejecuta la validación 1 hasta que se supere o el usuario te indique expresamente que asumimos fallas de contrato.

### 2. Prueba de disparo

Define **2** prompts ficticios que deberían activar la rule y **2** que no deberían. Luego, juzgalos contra `description`, `alwaysApply` y `globs` y valora si activan o no activan la rule.

🚪 PUERTA: Si el disparo falla, no pases a la prueba real: propón un parche de frontmatter y **termina el turno**. Ejecuta la validación 2 de nuevo hasta que se supere o el usuario te indique expresamente que asumimos el fallo.

### 3. Prueba real

Valora si es posible hacer una prueba real en la rule creada. Una prueba real es una **ejecución** de una tarea típica por un subagente que carga la rule recién escrita, sin el contexto de esta conversación.

Se puede hacer una prueba real cuando:

- La rule obliga un formato o convención sobre un input facilmente mockeable (por ejemplo, naming de tests sobre un snippet)
- La rule es transformadora y el resultado es facilmente verificable (por ejemplo, cómo redactar un commit)
- La rule pretende sustituir un trabajo que hemos repetido y tenemos documentado (por ejemplo, PRs antiguas)

No se puede hacer una prueba real cuando:

- La rule necesita ejecutar scripts o servicios ajenos (por ejemplo, enviar un correo, hacer git push o lanzar comandos de terminal)
- La rule puede mutar el código o repositorio de forma irreversible (por ejemplo, eliminar archivos)
- La rule requiere de un input de código sumamente complejo, basado en un proyecto completo o en un entorno complejo.

**Importante:** Si la prueba real no está recomendada, salta directamente al punto 4. No mutes rules reales del repo del usuario: todo ocurre en el directorio temporal.

#### Diseño (antes de lanzar)

1. Crea un directorio temporal para la prueba
2. Inserta, si son necesarios, mocks y fixtures para la ejecución de la prueba real en una subcarpeta `input`. Genera los archivos temporales necesarios y prepara el entorno. **Recuerda que todo debe de ser reversible**
3. Genera un prompt para el agente y redactalo en `prompt.md`. Incluye la ruta absoluta a la rule nueva y la orden de seguirla.
4. Prepara una subcarpeta de `output`

#### Ejecución

Lanza un subagente con **el prompt** generado sobre el **input**. No le pases más contexto.

#### Veredicto

Valora la ejecución del agente de forma crítica comparando su desempeño con el objetivo original de la rule y redacta las conclusiones en `resultado_prueba_01.md` en un máximo de 60 líneas.

### 4. Informe

Presenta al usuario esta información:

1. **Contrato:**:[Resumen de un parrafo sobre la prueba]
2. **Prueba de disparo**: [Resumen de un parrafo sobre la prueba]
3. **Prueba real**(si aplica): [Resumen de un parrafo sobre la prueba]

- Promp empleado: [enlace al prompt empleado]
- Output: [enlace al directorio]
- Veredicto: [enlace al veredicto]

4. **Insights**: Lista con los tres insights más relevantes que se hayan detectado durante la validación

🚪 PUERTA: Invita al usuario a revisar los resultados, y a pedir ejecuciones adicionales de la **Prueba real**. Pide confirmación para dar la rule por terminada y eliminar los archivos temporales. **Termina el turno** y espera confirmación del usuario para continuar.

### 5. Cierre

🚪 PUERTA: Si el usuario da el visto bueno, elimina los archivos y devuelve en el chat el interior de `<mensaje_chat>`:

<mensaje_chat>
🪄 **Fin** 🪄

¡Hemos terminado!
No olvides revisar tus rules y dejar una ⭐️ en el repositorio de skilldex

[Skilldex repo](https://github.com/Kiyameh/skilldex)

🧙🌘 Los espiritus de la IA te lo agradecerán eternamente :D

✅ Datos iniciales
✅ Entrevista _grill-me_
✅ Redactar la rule
✅ Validación y pruebas
</mensaje_chat>
