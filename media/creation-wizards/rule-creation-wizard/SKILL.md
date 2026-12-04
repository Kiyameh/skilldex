---
name: rule-creation-wizard
description: >
  Guía la creación o edición de una regla de Cursor (.mdc o .md) con un wizard
  de cuatro fases. Usar cuando se invoca /rule-creation-wizard o cuando SkillDex
  envía scope, archivo, nombre_rule y brief_inicial. No usar para crear skills
  ni para explicar el formato de rules.
disable-model-invocation: true
metadata:
  version: "1.0.0"
---

# Wizard de creación de rules

Ejecuta las siguientes fases en orden estricto. No escribas la rule hasta la fase 3.

## Contrato

**Entrada:** `scope`, `archivo`, `nombre_rule`, `brief_inicial`. Trátalos como decisiones ya tomadas si vienen válidos.

**Salida:** un archivo de rule en la ruta derivada. Al crear, extensión `.mdc`. Al editar, la extensión y la ruta de `archivo`.

**Fuera de contrato:** no despachas SkillDex; no escribes skills ni nada fuera de esa ruta.

## Fase 1 — Datos de entrada y presentación

1. Si falta un parámetro, está vacío o es inválido, pregunta **únicamente** ese dato. No repreguntes un valor ya disponible.
2. Deriva la **ruta de destino** y no la repreguntes:
   - Si `archivo` ya es un id relativo con `rules/` (p. ej. `.cursor/rules/foo.mdc`), úsalo tal cual bajo la raíz de `scope`.
   - Si `scope` es exactamente `User config` → `~/.cursor/rules/<archivo>` (si `archivo` no trae directorio).
   - Si no → raíz de la carpeta de workspace cuyo nombre es `scope`, más `/.cursor/rules/<archivo>` (si `archivo` no trae directorio).
3. No leas cuerpos de rules ni explores el repositorio. Como mucho, anota **nombres y `description`/`title`** del catálogo de rules (sin abrir archivos) y qué solapa con el brief.
4. El mensaje al usuario es **únicamente** esta caja. Espera confirmación para la fase 2:

```
🪄 **Bienvenid@ al Wizard de creación de Rules de skilldex** 🪄
Este agente te quiará durante la creación y pulido de una rule. El proceso consta de cuatro fases y puede durar entre 15-30 minutos. Ten paciencia y dedicale cariño al proceso. ¡Sobre esta _rule_ se construirá cosas increibles en el futuro!

✅ Datos iniciales
2️⃣ Entrevista _grill-me_
3️⃣ Redactar la rule
4️⃣ Validación y pruebas

Cuando quieras, podemos iniciar la entrevista 🧙🏼
```

## Fase 2 — Entrevista y recopilación

Entrevista al usuario hasta un entendimiento compartido. [Contexto necesario](references/contexto-necesario.md) es la **checklist de cobertura**: nada de esas secciones puede quedar implícito. No es el árbol; el árbol lo construyes tú.

**Semilla del árbol:** parámetros de la fase 1 (no repreguntes `scope`, `archivo`, `nombre_rule` ni `brief_inicial` si ya constan), el brief, el listado ligero de la fase 1 y las lagunas de la checklist.

No asumas que crear una rule es el único camino. La primera frontera debe incluir si se resuelve mejor con una skill, un script, ampliando una rule existente, o no creando. Si la conclusión es no crear esta rule, detén el wizard: no pases a la fase 3.

### Bucle

Repite hasta que la frontera de decisiones esté vacía y la checklist cubierta:

1. **Recalcular la frontera.** Decisiones cuyos requisitos previos ya están resueltos. Excluye parámetros ya recibidos y cualquier pregunta que dependa de un hecho aún en vuelo o de otra decisión abierta en esta misma ronda.
2. **Hechos.** Si un ítem se resuelve con el entorno (filesystem, herramientas, catálogo), despacha un subagente con contexto fresco. No se lo preguntes al usuario. Una exploración en curso es un requisito previo: solo esperan las preguntas que dependen de ella; el resto se pregunta ahora. El solape con rules existentes se investiga **aquí**, no en la fase 1: abre como máximo **3** archivos de rule cuyo `description` o `title` encaje con el brief. No barres el repo ni leas el resto del catálogo. No abras skills salvo para decidir abortar hacia una skill.
3. Si no quedan **decisiones** en la frontera, sal del bucle.
4. **Emitir la ronda completa** (sin tope de preguntas). Un «sí» del usuario acepta la línea `➡️`, no una opción marcada en el cuerpo.
5. **Esperar al usuario.** Es el único wait del bucle. Las decisiones son suyas: no las respondas tú.
6. Incorporar las respuestas. Si una respuesta invalida otra pregunta de la misma ronda, reabre esa rama en la siguiente.
7. Si el usuario (o tú) marca una decisión como **ungrillable** —hace falta ver un artefacto, no hablarla—, aparcala para las fases 3–4. No la reformules ronda tras ronda.

Si el usuario solo asiente a todo, inserta **una** ronda de empuje: señala las recomendaciones que ha aceptado sin elegirlas y pide que las confirme o las rechace. Luego sigue el bucle. No sustituyas sus decisiones por las tuyas.

Formato de cada ronda:

```
❓ **Q1** - **<question title>**: <question body; opciones si hacen falta>

➡️ <your recommended answer>

---

❓ **Q2** - **<question title>**: <question body>

➡️ <your recommended answer>
```

El usuario puede responder por número (`1 sí, 2 la segunda, 3 no porque…`).

### Cierre de la entrevista

La frontera vacía no autoriza a redactar. Genera el resumen siguiendo [Rule blueprint](references/rule-blueprint.md) y espera confirmación de entendimiento compartido antes de la fase 3. Incluye en el blueprint lo aparcado como ungrillable.

El mensaje al usuario es **únicamente** esta caja (blueprint en el hueco). Detente:

```
🪄 **Entrevista completada** 🪄

[Texto del Rule blueprint]

✅ Datos iniciales
✅ Entrevista _grill-me_
3️⃣ Redactar la rule
4️⃣ Validación y pruebas

Cuando quieras, te puedo presentar el primer borrador. Si tienes alguna sugerencia de última hora, aprovecha este mensaje para ello 🧙🏼
```

## Fase 3 — Compilación y generación

Compila la información de las fases previas y redacta una rule funcional.

Lee íntegramente [rule-spec](references/rule-spec.md). Todas las decisiones de formato, frontmatter y estilo deben ceñirse a ese documento.

### 1. Generación

Escribe **solo** el archivo en `ruta_destino` del blueprint. Si `archivo` existía, edita ese fichero. No improvises formato: [rule-spec](references/rule-spec.md) es la única fuente.

Cuerpo: idioma del `brief_inicial`; principios cortos y vinculantes; nombres de código en inglés.

### 2. Auto-auditoría (Sanity Check)

Antes de responder al usuario, corre la lista binaria de [rule-spec §6](references/rule-spec.md) sobre el archivo en disco y corrige cualquier `NO` sin pedir permiso.

### 3. Presentación del boceto

El mensaje al usuario es **únicamente** esta caja:

```
🪄 **Boceto completado** 🪄

Nombre: [nombre-rule]
Ubicación: [url directa al archivo de la rule]
Tamaño: [cantidad de líneas del archivo]

✅ Datos iniciales
✅ Entrevista _grill-me_
✅ Redactar la rule
4️⃣ Validación y pruebas

Tomate tu tiempo y revisa la rule y sus archivos. Haz los cambios que consideres, o pideme que yo los haga. Cuando estes list@ pideme que pasemos a la fase 4 🧙🏼
```

## Fase 4 — Validación

Ejecuta esta fase cuando el usuario confirme que ha terminado de revisar el boceto. Primero audita y ensaya en seco (sin tocar la ruta de destino). Después cubre **una** prueba real. Nunca lances tres subagentes en paralelo.

### 1. Contrato

**Vuelve a leer desde disco** el archivo de rule definitivo. Contrasta contra [rule-spec](references/rule-spec.md).

Si hay fallos críticos de formato, preséntalos en una lista breve y corrígelos con el visto bueno del usuario antes de seguir.

**Prueba de disparo:** con solo `description`, `alwaysApply` y `globs`, juzga **2** prompts que deberían activar la rule y **2** que no deberían. Usa los ejemplos de la entrevista si existen. Si el disparo falla, no pases al walkthrough: propone un parche de frontmatter y espera.

### 2. Walkthrough en seco (un caso)

En este mismo agente, recorre la rule contra **un** caso: el habitual del blueprint.

En cada paso anota qué haría el agente con la rule cargada. **Prohibido** escribir en la ruta de destino. HITL y efectos secundarios se marcan como parada.

### 3. Prueba real (un caso, un subagente)

Una prueba real es una **ejecución** de esta skill (`rule-creation-wizard`) por un subagente que no ha visto la entrevista. El walkthrough no cuenta.

**Omitir solo si** el caso exigiría mutar estado crítico de verdad. HITL no es motivo para omitir: el subagente corre hasta la primera pregunta al usuario y se detiene.

#### Diseño (antes de lanzar)

Instancia el caso habitual del blueprint como un paquete de cuatro piezas. Enséñaselo al usuario y espera confirmación o ajustes:

1. **Prompt de usuario:** el mensaje exacto de invocación. Una tarea, no un resumen del blueprint.
2. **Fixture:** directorio temporal nuevo (no la ruta de destino de la rule del usuario). El subagente tiene prohibido escribir fuera del temporal.
3. **Criterios de éxito:** 3–5 comprobaciones observables en pasado. Al menos una debe ser un guardrail (`no hizo …`).
4. **Briefing del subagente:** un único mensaje, sin historial de esta conversación, con: ruta absoluta a este `SKILL.md` y orden de seguirlo; el prompt de usuario; ruta absoluta del fixture como único sitio de escritura; los criterios; orden de parar y devolver: (a) si pediría input, la pregunta exacta; (b) si terminó, qué hizo y las rutas que tocó; (c) si se desvió, en qué paso.

#### Ejecución

Tras el visto bueno: crea el fixture, lanza **ese** subagente con **ese** briefing, espera el informe. No le pases el blueprint, la entrevista ni este wizard.

#### Veredicto

- **OK** — todos los criterios se cumplen (o paró en la pregunta HITL prevista).
- **Parcial** — cumplió el objetivo pero saltó un guardrail, o paró en una pregunta que la skill no manda.
- **Fallo** — no siguió el `SKILL.md`, escribió fuera del fixture, o faltó el artefacto esperado.

### 4. Informe

1. **Disparo:** los 4 prompts y si el frontmatter acierta.
2. **Walkthrough:** fidelidad al blueprint y paradas HITL.
3. **Prueba real:** prompt usado, veredicto, y cada criterio (`cumplido` / `fallido`) con una línea de evidencia.
4. **Guardrails:** los que se ignoraron o se apretaron de más.
5. **Parche:** qué añadir, recortar o endurecer.

Pregunta si quiere aplicar el parche o dar la rule por terminada.

### 5. Cierre

Si el usuario da el visto bueno, el mensaje es **únicamente** esta caja:

```
🪄 **Fin** 🪄

¡Hemos terminado!
No olvides revisar tus rules y dejar una ⭐️ en el repositorio de skilldex

[Skilldex repo](https://github.com/Kiyameh/skilldex)

🧙🏼🌘 Los espiritus de la IA te lo agradecerán eternamente :D

✅ Datos iniciales
✅ Entrevista _grill-me_
✅ Redactar la rule
✅ Validación y pruebas
```

## Guardrails

- No escribas fuera de la ruta derivada de `scope`+`archivo`.
- No barres el repo ni leas cuerpos en fase 1.
- En entrevista, como máximo 3 rules si hay solape real.
- No toques skills ni otros orígenes.
- No inventes el modo de aplicación ni escribas `enabled` o `disable-model-invocation` en la rule.
- Al editar, no borres lo que el brief no cubre salvo petición explícita.
- Prueba real: fixture; no mutes rules reales del repo del usuario.
- Si falta información: pregunta solo el dato que falta.
- Si falla un paso: para; no improvises formato.
