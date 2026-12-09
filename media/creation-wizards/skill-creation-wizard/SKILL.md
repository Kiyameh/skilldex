---
name: skill-creation-wizard
description: >
  Guía la creación de una skill de Cursor con un wizard
  de cuatro fases: datos, entrevista grill-me, redacción y validación. Usar
  cuando se invoca manualmente. No usar para crear rules, ni
  para editar una skill ya existente, ni para explicar el formato
  de skills.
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
- `nombre_skill`: nombre kebab-case
- `modo_invocacion`: `auto` o `manual`
- `brief_inicial`: Brief inicial sobre el objetivo a conseguir

Si alguno de esos parámetros no está presente, está vacío o es inválido, marcalo como una decisión a cerrar en la fase 2.

Infiere estos datos adicionales:

- **ruta de creación**:
  Si el scope pedido es `User config` o configuración global -> `~/.cursor/skills/<nombre_skill>/`
  Si el scope es un repo, por ejemplo `/proyecto` -> `/proyecto/.cursor/skills/<nombre_skill>/`
  Si se ha pedido expresamente una categoria o subfolder -> `/proyecto/.cursor/skills/<categoria>/<nombre_skill>/`
- **nombre de archivo**:
  El archivo principal es `<ruta-destino>/SKILL.md`.

Obten este contexto adicional:

- **lista de skills disponibles**:
  Solo nombres-descripciones. No leas cada skill.
- **otro contexto necesario**:
  Contexto pedido expresamente o que tu consideres importante según el `brief_inicial`

🚪 PUERTA: Devuelve al usuario el interior de `<mensaje_chat>`. Después **termina el turno** y espera confirmación para seguir.

<mensaje_chat>
🪄 **Bienvenid@ al Wizard de creación de Skills de skilldex** 🪄
Este agente te guiará durante la creación y pulido de una skill. El proceso consta de cuatro fases y puede durar entre 15-30 minutos. Ten paciencia y dedicale cariño al proceso. ¡Sobre esta \_skill\* se construirán cosas increibles en el futuro!

✅ Datos iniciales
2️⃣ Entrevista _grill-me_
3️⃣ Redactar la skill
4️⃣ Validación y pruebas

Cuando quieras, podemos iniciar la entrevista 🧙
</mensaje_chat>

## Fase 2 — Entrevista y recopilación

Recopila el contexto:

- Parametros introducidos en la fase 1
- Brief inicial
- Listado de skills
- Contexto adicional

Luego, entrevista al usuario:

Tu objetivo es efectuar un [grill-me](./reference/grill-me.md) exhaustivo acerca de todas las areas de [Checklist cobertura](./reference/checklist-cobertura.md).

No asumas que crear una skill es el único camino. La primera frontera debe dejar definido si es necesario crear una skill, o si es preferible ampliar otra, usar una herramientar determinista (p.e. un script) o definir una rule.

Mapea todas esas areas, y junto con el contexto de la fase 1 genera un **arbol de diseño**:

Trabaja el árbol por **rondas** según la técnica **grill-me**. Cada frontera es una 🚪 PUERTA. Espera la respuesta del usuario para continuar.

### Cierre de la entrevista

Cierra el bucle cuando la frontera de decisiones esté vacía y la checklist cubierta.

Genera un resumen práctico siguiendo [Skill resumen](./reference/skill-resumen.md). El hilo de la entrevista es el contrato de generación; el resumen no lo sustituye.

🚪 PUERTA: Devuelve al usuario el interior de `<mensaje_chat>`. Después **termina el turno** y espera confirmación para seguir.

<mensaje_chat>
🪄 **Entrevista completada** 🪄

[Texto del Skill resumen]

✅ Datos iniciales
✅ Entrevista _grill-me_
3️⃣ Redactar la skill
4️⃣ Validación y pruebas

Cuando quieras, te puedo presentar el primer borrador. Si tienes alguna sugerencia de última hora, aprovecha este mensaje para ello 🧙
</mensaje_chat>

## Fase 3 — Compilación y generación

Compila y entiende toda la información obtenida en las fases previas. Tu objetivo en esta fase es redactar una skill funcional.

Lee íntegramente [skill-spec](./reference/skill-spec.md). Todas las decisiones de formato, frontmatter, estructura de carpetas y estilo deben ceñirse estrictamente a ese documento.

### 1. Generación de archivos definitivos

Escribe en `ruta_destino` los archivos de la skill definitivos. No improvises formato: [skill-spec](./reference/skill-spec.md) es el contrato innegociable.

### 2. Auto-auditoría previa a la entrega (Sanity Check)

Antes de responder al usuario, corre la lista binaria de [skill-spec §11](./reference/skill-spec.md) sobre los archivos en disco y corrige cualquier `NO` sin pedir permiso.

### 3. Presentación del boceto

🚪 PUERTA: Devuelve al usuario el interior de `<mensaje_chat>`. Después **termina el turno** y espera confirmación para seguir.

<mensaje_chat>
🪄 **Boceto completado** 🪄

Nombre: [nombre-skill]
Ubicación: [url directa al archivo principal de la skill]
Tamaño: [cantidad de líneas del archivo]

✅ Datos iniciales
✅ Entrevista _grill-me_
✅ Redactar la skill
4️⃣ Validación y pruebas

Tomate tu tiempo y revisa la skill y sus archivos. Haz los cambios que consideres, o pideme que yo los haga. Cuando estes list@ pideme que pasemos a la fase 4 🧙
</mensaje_chat>

## Fase 4 — Validación

El objetivo de esta fase es hacer una validación de la skill creada. En total, tiene que cumplir **tres validaciones**

### 1. Contrato

**Vuelve a leer desde disco** el `SKILL.md` definitivo y todos los archivos en `references/`, `scripts/` o `assets/`. Contrasta contra [skill-spec](./reference/skill-spec.md).

🚪 PUERTA: Si hay fallos críticos de formato o estructura, preséntalos en una lista breve, propón una corrección al usuario y **termina el turno**. Ejecuta la validación 1 hasta que se supere o el usuario te indique expresamente que asumimos fallas de contrato.

### 2. Prueba de disparo

Define **2** prompts ficticios que deberían activar la skill y **2** que no deberían. Luego, juzgalos contra el bloque de `description` y valora si activan o no activan la skill.

🚪 PUERTA: Si el disparo falla, no pases al walkthrough: propón un parche de `description` y **termina el turno**. Ejecuta la validación 2 de nuevo hasta que se supere o el usuario te indique expresamente que asumimos el fallo.

### 3. Prueba real

Valora si es posible haceer una prueba real en la skill creada. Una prueba real es una **ejecución** de la skill recién escrita por un subagente sin el contexto de esta conversación.

Se puede hacer una pruba real cuando:

- La skill no modifica ningún archivo o sirve para obtener datos. La skill es de solo lectura. (por ejemplo, una skill de research)
- La skill es transformadora, pero el input es facilmente mockeable (por ejemplo, una skill que realiza modificaciones en un texto)
- La skill genera código que es facilmente verificable (por ejemplo, una skill para crear un componente)
- La skill requiere de un entorno de ejecución que ya tenemos configurado y disponible (por ejemplo, una suite de testing)
- La skill pretende sustituir un trabajo que hemos repetido y tenemos documentado (por ejemplo, PRs antiguas)

No se puede hacer una prueba real cuando:

- La skill necesita ejecutar scripts o servicios ajenos (por ejemplo, enviar un correo, hacer git push o lanzar comandos de terminal)
- La skill puede mutar el código o repositorio de forma irreversible (por ejemplo, eliminar archivos)
- La skill requiere de un input de código sumamente complejo, basado en un proyecto completo o en un entorno complejo.

**Importante:** Si la prueba real no está recomendada, salta directamente al punto 4.

#### Diseño (antes de lanzar)

1. Crea un directorio temporal para la prueba
2. Inserta, si son necesarios, mocks y fistures para la ejecución de la prueba real en una subcarpeta `input`. Genera los archivos temporales necesarios y prepara el entorno. **Recuerda que todo debe de ser reversible**
3. Genera un prompt para el agente y redactalo en `prompt.md`
4. Prepara una subcarpeta de `output`

#### Ejecución

Lanza un subagente con **el prompt** generado sobre el **input**. No le pases más contexto.

#### Veredicto

Valora la ejecución del agente de forma crítica comparando su desempeño con el objetivo original de la skill y redacta las conclusiones en `resultado_prueba_01.md` en un máximo de 60 líneas.

### 4. Informe

Presenta al usuario esta información:

1. **Contrato:**:[Resumen de un parrafo sobre la prueba]
2. **Prueba de disparo**: [Resumen de un parrafo sobre la prueba]
3. **Prueba real**(si aplica): [Resumen de un parrafo sobre la prueba]

- Promp empleado: [enlace al prompt empleado]
- Output: [enlace al directorio]
- Veredicto: [enlace al veredicto]

4. **Insights**: Lista con los tres insights más relevantes que se hayan detectado durante la validación

🚪 PUERTA: Invita al usuario a revisar los resultados, y a pedir ejecuciones adicionales de la **Prueba real**. Pide confirmación para dar la skill por terminada y eliminar los archivos temporales. **Termina el turno** y espera confirmación del usuario para continuar.

### 5. Cierre

🚪 PUERTA: Si el usuario da el visto bueno, elimina los archivos y devuelve en el chat el interior de `<mensaje_chat>`:

<mensaje_chat>
🪄 **Fin** 🪄

¡Hemos terminado!
No olvides revisar tus skills y dejar una ⭐️ en el repositorio de skilldex

[Skilldex repo](https://github.com/Kiyameh/skilldex)

🧙🌘 Los espiritus de la IA te lo agradecerán eternamente :D

✅ Datos iniciales
✅ Entrevista _grill-me_
✅ Redactar la skill
✅ Validación y pruebas
</mensaje_chat>
