# Tasks

## 1. Setting y lógica pura del Host

- [x] 1.1 Contribuir `skilldex.skillMessages` en `package.json` (objeto, `additionalProperties: string`, default `{}`, ámbito `application`, `order: 5`, descripción de la spec) y verificar con un test en `extension.integration.test.ts` que `get("skillMessages")` devuelve `{}` y que el esquema declara valores de tipo texto
- [x] 1.2 Crear `read-skill-messages.ts` con `readSkillMessages(configuration)`, que descarta valores que no son texto y devuelve `{}` si el setting no es un objeto; verificar con `read-skill-messages.test.ts` (objeto válido, valor no texto, no objeto, `undefined`)
- [x] 1.3 Crear `compose-skill-launch-text.ts` con `composeSkillLaunchText` y la constante `SKILL_PLACEHOLDER` (`[skill]`) en `src/shared`; verificar con `compose-skill-launch-text.test.ts` (placeholder, varios placeholders, sin placeholder, sin mensaje, mensaje con solo espacios)
- [x] 1.4 Crear `update-skill-message.ts`, función pura `withSkillMessage(messages, skillName, message)` que añade, reemplaza o elimina la clave (mensaje vacío tras recortar) sin tocar las demás; verificar con `update-skill-message.test.ts`

## 2. Contrato compartido

- [x] 2.1 Añadir en `messages.ts` los tipos y constantes `webview/launchSkill`, `webview/setSkillMessage`, `host/launchResult` (éxito y fallo) y `host/skillMessages`, y incluirlos en las uniones `HostToWebviewMessage` y `WebviewToHostMessage`; verificar con `npm run typecheck`
- [x] 2.2 Añadir sus type guards en `type-guards.ts` (`skillName` y `message` de tipo texto; `messages` con todos los valores de texto; resultado con `ok` discriminado) y enlazarlos en `isHostToWebviewMessage` / `isWebviewToHostMessage`; verificar en `type-guards.test.ts` los casos válidos y los inválidos (campo ausente, tipo erróneo, valor no texto dentro de `messages`)

## 3. Host: lanzar, guardar y publicar mensajes

- [x] 3.1 Añadir a `HostMessageAdapterOptions` las dependencias `readSkillMessages`, `saveSkillMessage` e `insertTextIntoChat`; implementar en `host-message-adapter.ts` el manejo de `launchSkill` (compone el texto, llama a `insertTextIntoChat`, responde `launchResult` éxito o fallo capturando el rechazo) sin depender de que haya workspace; verificar en `host-message-adapter.test.ts` (éxito, texto compuesto con y sin mensaje, comando que rechaza, sin workspace)
- [x] 3.2 Implementar en el adaptador el manejo de `setSkillMessage` (aplica `withSkillMessage` y guarda) y publicar `host/skillMessages` al iniciar la sesión y cuando cambia la configuración de `skilldex`; verificar en `host-message-adapter.test.ts` (instantánea inicial, tras guardar, tras edición manual, mensaje vacío elimina la clave, petición malformada ignorada)
- [x] 3.3 Cablear en `dashboard-view-provider.ts` `readSkillMessages`, `saveSkillMessage` (`configuration.update(..., ConfigurationTarget.Global)`) e `insertTextIntoChat` (`insert-text-into-chat.ts`, que conecta `paste-text-into-current-chat.ts` con `vscode.env.clipboard` y los comandos `composer.focusComposer` y `editor.action.clipboardPasteAction`, definidos en `constants.ts`); verificar con tests unitarios del núcleo (orden, espera entre enfocar y pegar, portapapeles restaurado también al fallar) y con tests de integración (portapapeles con el texto al enfocar y restaurado después, también si enfocar falla) y que guardar un mensaje actualiza el setting

## 4. Webview: estado y puente

- [x] 4.1 Añadir en `host-message-bridge.ts` `requestLaunchSkill(skillName)` y `requestSetSkillMessage(skillName, message)`; verificar con un test del puente que cada una envía el mensaje tipado correcto
- [x] 4.2 Crear `use-skill-messages.ts` que mantiene la última instantánea `host/skillMessages` y la expone como `Record<string, string>`; verificar con un test del hook (estado inicial vacío, actualización por instantánea, instantánea inválida ignorada)
- [x] 4.3 Gestionar el resultado de lanzamiento en `use-catalog.ts` (o un hook dedicado) y mostrar su error en el área de errores con `role="alert"`; verificar en `App.test.tsx` que un `launchResult` fallido muestra el texto y que uno correcto no muestra nada

## 5. Webview: card, botones y popover

- [x] 5.1 Crear `text-scan-icon.tsx` a partir de `media/text-scan-2.svg`, siguiendo el patrón de `pokeball-icon.tsx`; verificar que se renderiza con `aria-hidden` y el tamaño estándar
- [x] 5.2 Crear `launch-button.tsx` (icono `PokeballIcon`, nombre accesible `Launch`, mismas clases de botón que `EditButton`, oculto hasta hover/foco) y verificar con `launch-button.test.tsx` que llama a `onClick` y que es alcanzable por teclado
- [x] 5.3 Crear `skill-message-popover.tsx` (`role="dialog"`, input con `<label>`, texto de ayuda que menciona `[skill]`, Guardar y Cancelar, cierre con Escape y clic fuera, foco al input al abrir); verificar con `skill-message-popover.test.tsx` (valor inicial, vacío sin mensaje, Guardar envía el texto, Cancelar y Escape no envían, foco inicial)
- [x] 5.4 Crear `default-message-button.tsx` (icono `TextScanIcon`, nombre accesible `Default message`, `aria-haspopup="dialog"`, `aria-expanded` y `ref` hacia el botón, para que la card le devuelva el foco al cerrar el popover); verificar con test (atributos ARIA, `onClick`, `ref`)
- [x] 5.5 Integrar en `skill-card.tsx` los tres controles del área desplegable en el orden Launch, Default message, Editar, hacer el `article` `relative`, colocar el popover como hijo del `article` fuera del contenedor `overflow-hidden`, y ajustar la altura máxima del desplegable (D7); verificar en `skill-card.test.tsx` el orden de los controles, que Launch envía el nombre, que Guardar envía `skillName` y texto, y que las cards de Rules no incluyen estos botones
- [x] 5.6 Pasar `skillMessages`, `onLaunchSkill` y `onSaveSkillMessage` desde `App.tsx` por `skills-panel.tsx` y `skills-section.tsx` hasta `SkillCard`; verificar con `skills-section.test.tsx` y `App.test.tsx` que un clic en Launch dispara la petición y que el mensaje guardado llega al popover tras una instantánea

## 6. Verificación final

- [x] 6.1 Ejecutar `npm run lint`, `npm run typecheck`, `npm run test:unit` y `npm run test:integration` y verificar que pasan sin avisos nuevos
- [x] 6.2 Abrir el Extension Development Host (skill `open-extension-dev-host`) y comprobar a mano que Launch escribe el texto en el chat actual sin enviarlo; resultado: la persona responsable lo probó y confirmó que funciona correctamente

## Workflow follow-up

- Archivar el cambio y sincronizar las specs principales.
- Verificar que las specs principales incluyen `launch-skill` tras el archivo.
