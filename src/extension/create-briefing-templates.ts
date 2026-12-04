/**
 * Configured steps for creating a skill.
 * Placeholders: [scope], [skillName], [invocationMode], [initialBrief]
 * [scope] is the repo name or "User config".
 * [invocationMode] is auto or manual.
 */
export const SKILL_CREATE_BRIEFING_TEMPLATE = `Crea una skill de Cursor en [scope].
Nombre: [skillName]
Invocación: [invocationMode]
Brief:
[initialBrief]

Sigue las convenciones de SKILL.md y el origen indicado.`;

/**
 * Configured steps for creating a rule.
 * Placeholders: [scope], [nombreArchivo], [ruleName], [initialBrief]
 * [scope] is the repo name or "User config".
 * [nombreArchivo] is an existing rule path or the new file name.
 */
export const RULE_CREATE_BRIEFING_TEMPLATE = `Crea una regla de Cursor en [scope].
Archivo: [nombreArchivo]
Nombre: [ruleName]
Brief:
[initialBrief]

Si el archivo aún no existe, créalo. Si es una ruta existente, trabaja sobre ese archivo.
Decide si [ruleName] es un título, un subtítulo o el nombre del archivo.`;
