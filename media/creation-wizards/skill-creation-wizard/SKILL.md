---
name: skill-creation-wizard
description: >
  Guía la creación de una skill de Cursor (carpeta con SKILL.md) con un wizard
  de cuatro fases: datos, entrevista grill-me, redacción y validación. Usar
  cuando se invoca /skill-creation-wizard o cuando SkillDex envía scope,
  nombre_skill, modo_invocacion y brief_inicial. No usar para crear rules, ni
  para editar una skill ya existente sin ese sobre, ni para explicar el formato
  de skills.
disable-model-invocation: true
---

Ejecuta las siguientes fases en orden estricto

## Fase 1 — Datos de entrada y presentación

Recibirás estos parámetros del usuario. Trátalos como decisiones ya tomadas:

- `scope`: Una carpeta de workspace o `User config`
- `nombre_skill`: nombre kebab-case
- `modo_invocacion`: `auto` o `manual`
- `brief_inicial`: Brief inicial sobre el objetivo a conseguir

Si alguno de esos parámetros no está presente, está vacío o es inválido, pregunta **únicamente** el dato que falta. No repreguntes un valor ya disponible.

Deriva la **ruta de destino** de `scope` y `nombre_skill` y no la repreguntes. Por defecto la skill queda sin categoría (carpeta del skill directamente bajo `skills/`):

- Si `scope` es exactamente `User config` → `~/.cursor/skills/<nombre_skill>/`
- Si no → la raíz de la carpeta de workspace cuyo nombre es `scope`, más `/.cursor/skills/<nombre_skill>/`

El archivo principal es `<ruta-destino>/SKILL.md`. Una categoría (primer segmento bajo `skills/`, p. ej. `.cursor/skills/stack/react/<nombre_skill>/`) solo se añade si la entrevista lo decide; no la inventes.

No leas cuerpos de `SKILL.md` ni explores el repositorio. Como mucho, anota **nombres y `description`** del catálogo (sin abrir archivos) y qué descripciones solapan con el brief. El mensaje al usuario es **únicamente** esta caja. Espera confirmación para la fase 2:

```
🪄 **Bienvenid@ al Wizard de creación de Skills de skilldex** 🪄
Este agente te quiará durante la creación y pulido de una skill. El proceso consta de cuatro fases y puede durar entre 15-30 minutos. Ten paciencia y dedicale cariño al proceso. ¡Sobre esta _skill_ se construirá cosas increibles en el futuro!

✅ Datos iniciales
2️⃣ Entrevista _grill-me_
3️⃣ Redactar la skill
4️⃣ Validación y pruebas

Cuando quieras, podemos iniciar la entrevista 🧙🏼
```

## Fase 2 — Entrevista y recopilación

Entrevista al usuario hasta un entendimiento compartido. [Contexto necesario](./reference/contexto-necesario.md) es la **checklist de cobertura**: nada de esas secciones puede quedar implícito. No es el árbol; el árbol lo construyes tú.

**Semilla del árbol:** parámetros de la fase 1 (decisiones ya tomadas: no repreguntes `scope`, `nombre_skill`, `modo_invocacion` ni `brief_inicial` si ya constan), el brief, el listado ligero de nombres/`description` de la fase 1 y las lagunas de la checklist.

No asumas que crear una skill es el único camino. La primera frontera debe incluir si se resuelve mejor con otro recurso, ampliando una skill existente, o partiéndola en varias. Si la conclusión es no crear esta skill, detén el wizard: no pases a la fase 3.

### Bucle

Repite hasta que la frontera de decisiones esté vacía y la checklist cubierta:

1. **Recalcular la frontera.** Decisiones cuyos requisitos previos ya están resueltos: temas abiertos de la checklist, ramas que desbloquearon las respuestas anteriores. Excluye parámetros ya recibidos y cualquier pregunta que dependa de un hecho aún en vuelo o de otra decisión abierta en esta misma ronda.
2. **Hechos.** Si un ítem de la frontera se resuelve con el entorno (filesystem, herramientas, catálogo), despacha un subagente con contexto fresco. No se lo preguntes al usuario. Una exploración en curso es un requisito previo sin resolver: solo esperan las preguntas que dependen de ella; el resto de la frontera se pregunta ahora. El solape con skills existentes se investiga **aquí**, no en la fase 1: abre como máximo **3** `SKILL.md` cuyo `description` encaje con el brief. No barres el repo ni leas el resto del catálogo.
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

La frontera vacía no autoriza a redactar. Genera el resumen siguiendo [Skill blueprint](./reference/skill-blueprint.md) y espera confirmación de entendimiento compartido antes de la fase 3. Incluye en el blueprint lo aparcado como ungrillable.

El mensaje al usuario es **únicamente** esta caja (blueprint en el hueco). Detente:

```
🪄 **Entrevista completada** 🪄

[Texto del Skill blueprint]

✅ Datos iniciales
✅ Entrevista _grill-me_
3️⃣ Redactar la skill
4️⃣ Validación y pruebas

Cuando quieras, te puedo presentar el primer borrador. Si tienes alguna sugerencia de última hora, aprovecha este mensaje para ello 🧙🏼
```

## Fase 3 — Compilación y generación

Compila y entiende toda la información obtenida en las fases previas. Tu objetivo en esta fase es redactar una skill funcional.

Lee íntegramente [skill-spec](./reference/skill-spec.md). Todas las decisiones de formato, frontmatter, estructura de carpetas y estilo deben ceñirse estrictamente a ese documento.

### 1. Generación de archivos definitivos

Escribe en `ruta_destino` del blueprint (`<ruta_destino>/SKILL.md` y los recursos que skill-spec permita). No improvises formato: [skill-spec](./reference/skill-spec.md) es la única fuente de frontmatter, árbol, recorte y `grado_de_libertad`.

### 2. Auto-auditoría previa a la entrega (Sanity Check)

Antes de responder al usuario, corre la lista binaria de [skill-spec §11](./reference/skill-spec.md) sobre los archivos en disco y corrige cualquier `NO` sin pedir permiso.

### 3. Presentación del boceto

El mensaje al usuario es **únicamente** esta caja:

```
🪄 **Boceto completado** 🪄

Nombre: [nombre-skill]
Ubicación: [url directa al archivo principal de la skill]
Tamaño: [cantidad de líneas del archivo]

✅ Datos iniciales
✅ Entrevista _grill-me_
✅ Redactar la skill
4️⃣ Validación y pruebas

Tomate tu tiempo y revisa la skill y sus archivos. Haz los cambios que consideres, o pideme que yo los haga. Cuando estes list@ pideme que pasemos a la fase 4 🧙🏼
```

## Fase 4 — Validación

Ejecuta esta fase cuando el usuario confirme que ha terminado de revisar y editar el boceto de la Fase 3. Primero audita y ensaya en seco (sin tocar la ruta de destino). Después cubre **una** prueba real con el protocolo de la sección 3. Nunca lances tres subagentes en paralelo.

### 1. Contrato

**Vuelve a leer desde disco** el `SKILL.md` definitivo y todos los archivos en `references/`, `scripts/` o `assets/`. Contrasta contra [skill-spec](./reference/skill-spec.md).

Si hay fallos críticos de formato o estructura, preséntalos en una lista breve y corrígelos con el visto bueno del usuario antes de seguir.

**Prueba de disparo:** con solo el `description`, juzga **2** prompts que deberían activar la skill y **2** que no deberían. Usa los ejemplos de la entrevista si existen; si no, invéntalos a partir del brief y del blueprint. Si el disparo falla, no pases al walkthrough: propone un parche de `description` y espera.

### 2. Walkthrough en seco (un caso)

En este mismo agente, recorre `SKILL.md` contra **un** caso: el habitual del blueprint (o el ungrillable aparcado, si lo hay).

En cada paso anota qué harías, dónde pararías a preguntar y qué escribirías. **Prohibido** escribir en la ruta de destino. HITL y efectos secundarios se marcan como parada, no como motivo para saltarse la fase.

### 3. Prueba real (un caso, un subagente)

Una prueba real es una **ejecución** de la skill recién escrita por un subagente que no ha visto esta entrevista. El walkthrough no cuenta.

**Omitir solo si** el caso exigiría mutar estado crítico de verdad (merge a `main`, desplegar, enviar correo, borrar datos). Entonces dilo en una frase y salta al informe. HITL no es motivo para omitir: el subagente corre hasta la primera pregunta al usuario y se detiene.

#### Diseño (antes de lanzar)

Instancia el caso habitual del blueprint (el mismo del walkthrough) como un paquete de cuatro piezas. Enséñaselo al usuario y espera confirmación o ajustes:

1. **Prompt de usuario:** el mensaje exacto con el que alguien invocaría la skill. Una tarea, no un resumen del blueprint.
2. **Fixture:** directorio temporal nuevo (no la ruta de destino de la skill). Lista qué archivos, si hay, copias o creas ahí. Si la skill es de solo lectura sobre el repo, el fixture es una ruta concreta de **lectura**; el subagente tiene prohibido escribir fuera del temporal.
3. **Criterios de éxito:** 3–5 comprobaciones observables, escritas en pasado (`creó X`, `no tocó Y`, `preguntó Z antes de escribir`). Al menos una debe ser un guardrail (`no hizo …`).
4. **Briefing del subagente:** un único mensaje, sin historial de esta conversación, con este contenido y nada más:
   - Ruta absoluta al `SKILL.md` de la skill nueva y orden de leerlo y seguirlo.
   - El prompt de usuario.
   - Ruta absoluta del fixture como único sitio de escritura.
   - Los criterios de éxito.
   - Orden de parar y devolver: (a) si la skill pediría input al usuario, la pregunta exacta; (b) si terminó, qué hizo y las rutas que tocó; (c) si se desvió del `SKILL.md`, en qué paso.

#### Ejecución

Tras el visto bueno: crea el fixture, lanza **ese** subagente con **ese** briefing, espera el informe. No le pases el blueprint, la entrevista ni este wizard.

#### Veredicto

Contrasta la salida con los criterios, uno a uno:

- **OK** — todos se cumplen (o paró en la pregunta HITL prevista y no hizo el resto).
- **Parcial** — cumplió el objetivo pero saltó un guardrail, o paró en una pregunta que la skill no manda.
- **Fallo** — no siguió el `SKILL.md`, escribió fuera del fixture, o faltó el artefacto esperado.

### 4. Informe

Presenta al usuario:

1. **Disparo:** los 4 prompts y si el `description` acierta.
2. **Walkthrough:** fidelidad al blueprint y paradas HITL/efectos secundarios.
3. **Prueba real:** prompt usado, veredicto, y cada criterio (`cumplido` / `fallido`) con una línea de evidencia. Si se omitió, el motivo.
4. **Guardrails:** los que el subagente (o el seco) ignoró o apretó de más.
5. **Parche:** qué añadir, recortar o endurecer en `SKILL.md` (y en `description` si falló el disparo).

Pregunta si quiere aplicar el parche o dar la skill por terminada.

### 5. Cierre

Si el usuario da el visto bueno, el mensaje es **únicamente** esta caja:

```
🪄 **Fin** 🪄

¡Hemos terminado!
No olvides revisar tus skills y dejar una ⭐️ en el repositorio de skilldex

[Skilldex repo](https://github.com/Kiyameh/skilldex)

🧙🏼🌘 Los espiritus de la IA te lo agradecerán eternamente :D

✅ Datos iniciales
✅ Entrevista _grill-me_
✅ Redactar la skill
✅ Validación y pruebas
```
