# Spec Delta

## ADDED Requirements

### Requirement: Skill messages setting
La extensión SHALL contribuir `skilldex.skillMessages` como setting de tipo objeto cuyos valores son textos, con valor por defecto `{}`, ámbito `application` y descripción `Mensaje por defecto de cada skill al lanzarla desde SkillDex. La clave es el nombre de la skill; [skill] se sustituye por /<nombre-skill>.`. Debe aparecer después de `skilldex.ai-tool-directory`.

#### Scenario: Default is an empty object
- **WHEN** `skilldex.skillMessages` no tiene valor de usuario
- **THEN** el valor efectivo MUST ser `{}`

#### Scenario: Workspace values are ignored
- **WHEN** el settings del workspace define `skilldex.skillMessages`
- **THEN** el valor efectivo MUST seguir siendo el de usuario

#### Scenario: Values must be text
- **WHEN** el esquema del setting se inspecciona
- **THEN** el tipo MUST ser `object` y `additionalProperties` MUST aceptar solo `string`
