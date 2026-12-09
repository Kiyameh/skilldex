# Rule resumen

Cierre de la entrevista (fase 2). Lo que ve el usuario **no** es el contrato de generación: las decisiones viven en el hilo. Este archivo solo define **qué pegar** en «Entrevista completada».

No copies las instrucciones ni los ejemplos al usuario.

---

## A. Instrucciones para el wizard

La checklist de cobertura y el árbol de diseño **siguen siendo internos**. No los pegues. No regeneres un expediente (identidad, brief, ruta, tablas de alternativas, prompts de disparo, cobertura).

### Qué emitir

1. Rellena **solo** la plantilla de **B** con compromisos ya tomados. No inventes.
2. Pega **únicamente** ese texto donde el wizard indica `[Texto del Rule resumen]`.
3. Si la checklist no está cubierta, la entrevista no está cerrada: no emitas **B**.
4. Compilar la rule (fase 3) se hace desde **el hilo**, no desde este resumen.

### Principios

- **Delta, no expediente.** Nombre, scope, archivo, ruta y brief ya dados en fase 1 **no se repiten**.
- **Conceptos, no prosa operativa.** Nada de procedimientos, prompts literales, tablas de cobertura ni `estado_wizard`.
- **Principios, no pasos.** Una rule no es un pipeline. El bloque central son 3–6 viñetas vinculantes. No inventes fases.
- **Solo lo no obvio.** Modo de aplicación si no es el default esperado, globs, HITL, prohibiciones que sorprendan, aborto, ungrillables. Un bloque vacío se omite.
- **Se ocultan entradas, no compromisos.** Lo que el usuario eligió entre opciones **sí** entra, en una línea.
- **Tope:** 15–25 líneas. Si necesitas más, estás volcando.

### Aborto

Si no se crea o edita esta rule, **B** es solo el bloque de aborto. El wizard no pasa a fase 3.

---

## B. Plantilla de salida

Omite cualquier sección que no aplique. Encabezados opcionales: no rellenes huecos vacíos.

### Si se crea o edita

```
**Lo que sale**
- [Propósito en una frase, solo si añade algo al brief. Si el brief ya lo dice, omite este bloque.]
- Cuando aplica: [always / globs X / al pedirlo — solo lo que no sea obvio]

**Principios**
- [qué obliga]
- [qué obliga]
- [qué no hace]

**Compromisos**
- No cubre [fuera de contrato, si lo hay]
- [guardrail no obvio]

**Pendiente en el borrador**
- [ungrillable: qué se verá al redactar o al validar]
```

### Si se aborta

```
No vamos a crear esta rule.

**Motivo:** [1–2 frases]
**En su lugar:** [extender X / skill / script / partir / nada]
**Siguiente paso:** [una frase]
```

---

## Ejemplo (sí)

Ficticio. Esto es lo que se pega.

```
**Lo que sale**
- Cuando aplica: al crear o editar `*.test.ts`

**Principios**
- El archivo se llama como el sujeto, con `.test.`
- Cubrir happy path; proponer edge cases al usuario
- No tests sin aserción

**Compromisos**
- No elige el runner ni reescribe producción
- Archivo de test existente con otro nombre → no renombrar sin preguntar
```

## Anti-ejemplo (no)

No hagas esto: volver a listar `nombre_rule`, `scope`, `ruta_destino`, `brief_inicial`, alternativas descartadas, prompts sí/no, caso habitual, tabla de cobertura o ungrillable vacío. Eso era el blueprint; el usuario no lo valida. Tampoco listes un flujo numerado de pasos: eso es de skills, no de rules.
