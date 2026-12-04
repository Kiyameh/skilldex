# Contexto necesario

Checklist de cobertura de la entrevista: cada sección debe quedar resuelta de forma explícita (respuesta del usuario, parámetro de la fase 1, o hecho que tú hayas consultado). No es el árbol de diseño; el árbol lo construye el agente a partir de estas lagunas.

## Encaje y proposito (¿Por qué?)

¿Qué problema resuelve esta rule?
¿Es necesaria una rule o se resuelve mejor con una skill, un script u otro recurso?

## Activacion, frontera y scope (¿Cuándo?)

¿Modo de aplicación: always, globs, agent-requested o manual? (SkillDex no lo envía; la entrevista lo decide.)
¿Globs, si el modo es globs?
¿Se debe activar solo bajo alguna circunstancia o tipo de archivo?

## Contrato de entrada y salida (¿Qué?)

Qué obliga o prohíbe al agente cuando la rule aplica.
Qué queda fuera (qué no cubre).

### Cuerpo y tono (¿Cómo?)

Idioma del cuerpo.
Principios cortos y vinculantes frente a tutorial.
Idioma del código.

### Guardrails y Casos Borde (El "Qué NO")

Prohibiciones estrictas, solape con otras rules, qué hacer si falta información.

### Casos de Prueba (La "Validación")

¿Hay un caso habitual con el que validar que la rule dispara o no dispara como se espera?

### Identidad y Destino (La "Integración")

Preguntar solo los campos que no vinieron en los parámetros (`scope`, `archivo`, `nombre_rule`). Con `scope` y `archivo` ya definidos, la ruta es:

- `User config` → `~/.cursor/rules/<archivo>` (si `archivo` no trae directorio)
- nombre de carpeta de workspace → `<raíz-de-esa-carpeta>/.cursor/rules/<archivo>` (si `archivo` no trae directorio)
- `archivo` que ya incluye `rules/` → id relativo bajo la raíz de `scope`

Al crear, extensión `.mdc`. Al editar, respetar extensión y ruta. `title` solo si debe distinguirse del stem del archivo.
