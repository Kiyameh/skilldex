# Skill resumen

Cierre de la entrevista (fase 2). Lo que ve el usuario **no** es el contrato de generación: las decisiones viven en el hilo. Este archivo solo define **qué pegar** en «Entrevista completada».

No copies las instrucciones ni los ejemplos al usuario.

---

## A. Instrucciones para el wizard

La checklist de cobertura y el árbol de diseño **siguen siendo internos**. No los pegues. No regeneres un expediente (identidad, brief, ruta, tablas de alternativas, prompts de disparo, cobertura).

### Qué emitir

1. Rellena **solo** la plantilla de **B** con compromisos ya tomados. No inventes.
2. Pega **únicamente** ese texto donde el wizard indica `[Texto del Skill resumen]`.
3. Si la checklist no está cubierta, la entrevista no está cerrada: no emitas **B**.
4. Compilar la skill (fase 3) se hace desde **el hilo**, no desde este resumen.

### Principios

- **Delta, no expediente.** Nombre, scope, modo de invocación, ruta y brief ya dados en fase 1 **no se repiten**.
- **Conceptos, no prosa operativa.** Nada de procedimientos, prompts literales, tablas de cobertura ni `estado_wizard`.
- **El flujo sí, las instrucciones no.** Si el grado es `rigido` o `mixto`, lista fases o pasos en **una línea** cada uno (qué se decide o produce en ese paso). Si es `descubrimiento`, omite el bloque de pasos: no inventes un pipeline.
- **Solo lo no obvio.** HITL, prohibiciones que sorprendan, recursos extra, aborto, ungrillables. Un bloque vacío se omite.
- **Se ocultan entradas, no compromisos.** Lo que el usuario eligió entre opciones (libertad, preguntar o no, partir en `references/`) **sí** entra, en una línea.
- **Tope:** 15–25 líneas. Si necesitas más, estás volcando.

### Aborto

Si no se crea esta skill, **B** es solo el bloque de aborto (más corto todavía). El wizard no pasa a fase 3.

---

## B. Plantilla de salida

Omite cualquier sección que no aplique. Encabezados opcionales: no rellenes huecos vacíos.

### Si se crea

```
**Lo que sale**
- [Propósito en una frase, solo si añade algo al brief. Si el brief ya lo dice, omite este bloque.]
- Cuando aplica: [solo si no es «cuando lo pidas»]

**Cómo funciona**
1. [paso o fase]
2. [paso o fase]
3. [paso o fase]

**Compromisos**
- Pregunta cuando [HITL]
- No hace [guardrail no obvio]
- Apoyo extra: [references / scripts / assets, o omite]

**Pendiente en el borrador**
- [ungrillable: qué se verá al redactar o al validar]
```

### Si se aborta

```
No vamos a crear esta skill.

**Motivo:** [1–2 frases]
**En su lugar:** [extender X / rule / script / partir / nada]
**Siguiente paso:** [una frase]
```

---

## Ejemplo (sí)

Ficticio. Esto es lo que se pega.

```
**Lo que sale**
- Cuando aplica: al pedir descripción o body de un PR de la rama actual

**Cómo funciona**
1. Obtener el diff contra la base
2. Agrupar cambios por área
3. Redactar título + Qué / Por qué / Cómo probar en el chat

**Compromisos**
- Pregunta si no hay diff o hay más de una base plausible
- No abre el PR ni hace push
```

## Anti-ejemplo (no)

No hagas esto: volver a listar `nombre_skill`, `scope`, `ruta_destino`, `brief_inicial`, alternativas descartadas, prompts sí/no, caso habitual, tabla de cobertura o ungrillable vacío. Eso era el blueprint; el usuario no lo valida.
