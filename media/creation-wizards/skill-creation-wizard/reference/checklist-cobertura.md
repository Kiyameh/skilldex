# Checklist de cobertura

Checklist de cobertura de la entrevista: cada sección debe quedar resuelta de forma explícita (respuesta del usuario, parámetro de la fase 1, o hecho que tú hayas consultado). No es el árbol de diseño; el árbol lo construye el agente a partir de estas lagunas.

## Encaje y proposito (¿Por qué?)

¿Qué problema resuelve esta skill?
¿Es necesaria una skill o se resuelve con otros recursos (pe. scripts, rules)?
¿Existe otra skill que ya hace algo similar?

## Activacion, frontera y scope (¿Cuándo?)

¿Activación manual o activación automática por el agente? (solo si `modo_invocacion` no vino en los parámetros)
¿Se debe activar solo en algún tipo de archivo o bajo alguna circustancia?

## Contrato de entrada y salida (¿Qué?)

Formato de los datos que deberá recibir
Formato de los datos de salida

### Flujo y Grado de libertad (¿Cómo?)

Fijar `grado_de_libertad`: `rigido` | `mixto` | `descubrimiento` (la semántica de generación está en skill-spec).
¿Debe preguntarse en algún momento al usuario (human in the loop)?

### Recursos y Dependencias (La "Arquitectura")

¿Necesita algún elemento de apoyo (script, ejemplos, documentación, etc.)?

### Guardrails y Casos Borde (El "Qué NO")

Prohibiciones estrictas, errores frecuentes que debe evitar y qué hacer si falta información o falla un paso.

### Casos de Prueba (La "Validación")

¿La skill tiene que validar el resultado final?

### Identidad y Destino (La "Integración")

Nombre definitivo (kebab-case), alcance y ruta. Preguntar solo los campos que no vinieron en los parámetros (`nombre_skill`, `scope`). Con `scope` y `nombre_skill` ya definidos, la ruta es:

- `User config` → `~/.cursor/skills/<nombre_skill>/`
- nombre de carpeta de workspace → `<raíz-de-esa-carpeta>/.cursor/skills/<nombre_skill>/`

Solo preguntar categoría (anidación bajo `skills/`) si aún no se ha decidido; el default es sin categoría.
