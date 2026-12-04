# Proposal

## Why

SkillDex lista y lanza skills y rules, pero no ofrece un camino para crearlas. Quien quiere una skill o una regla nueva tiene que recordar la convención de carpetas, el frontmatter y el tono del repo. Un formulario breve que abra un chat de agente con instrucciones rellenadas evita que SkillDex escriba plantillas a ciegas y deja el diseño del fichero en el agente, con un briefing que más adelante será configurable.

## What Changes

- En el encabezado, a la izquierda del botón de configuración, aparece un desplegable **Añadir** con dos opciones: `Skill` y `Archivo de reglas`.
- Elegir una opción abre un panel a toda la altura del área principal: oculta el catálogo (Skills/Rules), Live y el campo de búsqueda. El encabezado (origen, Añadir, configuración) permanece.
- El panel de skill pregunta nombre (kebab-case), si se ejecuta por agentes o solo al invocarla, y una descripción larga. El de rule pide archivo (los `.mdc`/`.md` del origen actual más `Nuevo archivo de reglas`), nombre de la regla y descripción. El copy de origen distingue repositorio vs global según el origen del encabezado.
- Una **X** cierra el formulario y restaura catálogo y búsqueda. **Enviar** (solo si el form es válido) pide al Host abrir un chat **nuevo** con el texto de la plantilla ya sustituido y, si Cursor lo permite, **lanza** al agente. Tras enviar, el formulario se cierra.
- SkillDex **no** crea el `SKILL.md` ni el `.mdc`. El live sync recogerá el fichero cuando el agente lo escriba.
- El Host compone el texto desde **dos plantillas en código** (skill y rule), con un comentario que lista los `[params]` disponibles. Editar esas plantillas es un cambio de código. Un setting para que la persona las cambie queda **fuera de este change**.

## Capabilities

### New Capabilities

- `create-catalog-item`: briefing de creación (formulario → plantilla → chat nuevo de agente) para una skill o una rule en el origen seleccionado, sin escribir ficheros desde el Host.

### Modified Capabilities

- `dashboard-ui`: control Añadir, overlay de creación, ocultar búsqueda, validación kebab-case, cierre con X y al enviar.
- `host-webview-contract`: mensajes para pedir la creación y devolver el resultado.

## Impact

- **Webview**: encabezado, estado de modo creación, dos formularios, validación, mensajes al Host.
- **Contrato**: tipos y guards para la petición (kind skill/rule + campos) y el resultado.
- **Host**: composición pura de plantillas, comando de chat nuevo con `query` (abrir y lanzar), errores al Webview.
- **Fuera de alcance**: setting de plantillas, crear ficheros desde SkillDex, categoría/subcarpeta extra en el form, enviar al chat ya abierto (eso sigue siendo `launch-skill`).
