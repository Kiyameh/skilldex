# Spec Delta

## ADDED Requirements

### Requirement: Origin option labels
Cada opción de origen de workspace SHALL mostrarse como `repo: ` seguido del nombre de esa carpeta. La opción de usuario SHALL mostrarse como `Globales (usuario)`. El título cerrado MUST usar la misma etiqueta que la opción elegida. El nombre accesible del control MUST incluir esa etiqueta.

#### Scenario: Workspace option uses the repo prefix
- **WHEN** el snapshot incluye una carpeta de workspace llamada `skilldex`
- **THEN** esa opción MUST mostrarse como `repo: skilldex`

#### Scenario: User option uses the Globales label
- **WHEN** el snapshot incluye el origen de usuario
- **THEN** esa opción MUST mostrarse como `Globales (usuario)`

#### Scenario: Closed title matches the selected option
- **WHEN** el origen elegido es una carpeta de workspace llamada `skilldex`
- **THEN** el título cerrado MUST ser `repo: skilldex`

#### Scenario: Closed title for Globales
- **WHEN** el origen elegido es el de usuario
- **THEN** el título cerrado MUST ser `Globales (usuario)`

### Requirement: Empty catalog for every origin
Cuando hay un catálogo disponible, cada sección visible SHALL mostrar su vacío si esa lista no tiene ítems, también con Globales y con una carpeta de workspace sin `.cursor`. El dashboard MUST NOT sustituir ese vacío por un estado de espera permanente ni ocultar las pestañas solo porque el origen no tenga ficheros.

#### Scenario: Empty skills on a workspace origin
- **WHEN** el origen elegido es una carpeta de workspace sin skills y la sección Skills está visible
- **THEN** la sección Skills MUST mostrar su vacío de catálogo

#### Scenario: Empty skills on Globales
- **WHEN** el origen elegido es Globales, el catálogo no tiene skills y la sección Skills está visible
- **THEN** la sección Skills MUST mostrar su vacío de catálogo

#### Scenario: Empty rules on Globales
- **WHEN** el origen elegido es Globales, el catálogo no tiene rules y la sección Rules está visible
- **THEN** la sección Rules MUST mostrar su vacío de catálogo
- **AND** la pestaña Rules MUST seguir disponible si la preferencia de Rules está activa

## MODIFIED Requirements

### Requirement: Header title shows the selected workspace folder
Cuando hay al menos un origen en el snapshot, el título del encabezado SHALL ser la etiqueta del origen elegido. El logo de SkillDex MUST permanecer visible. La ruta completa de ese origen MUST estar disponible como descripción del título. El campo de búsqueda MUST seguir debajo del título. Sin orígenes en el snapshot, el título MUST ser `SkillDex`.

#### Scenario: One open folder replaces the SkillDex title
- **WHEN** el workspace tiene una sola carpeta raíz
- **THEN** el título del encabezado MUST mostrar la etiqueta `repo: ` de esa carpeta
- **AND** el título MUST NOT ser el texto `SkillDex`
- **AND** el encabezado MUST ofrecer un control para elegir origen porque Globales es un segundo origen
- **AND** el logo de SkillDex MUST seguir visible

#### Scenario: No open folder keeps the SkillDex title
- **WHEN** el workspace no tiene ninguna carpeta raíz
- **THEN** el título del encabezado MUST ser `Globales (usuario)`
- **AND** el encabezado MUST NOT ofrecer un control para elegir origen
- **AND** el título MUST NOT ser el texto `SkillDex`

#### Scenario: Title describes the folder path
- **WHEN** hay un origen elegido
- **THEN** el título MUST exponer la ruta completa de ese origen como descripción

### Requirement: Folder choice lists every open workspace root
Con dos o más orígenes en el snapshot, el título del encabezado SHALL ser el control para elegir el origen del análisis. Su nombre accesible MUST incluir la etiqueta del origen elegido. La lista MUST incluir cada carpeta raíz abierta, en el orden del workspace, también las que no tienen `.cursor`, y MUST incluir Globales como última entrada. Elegir una entrada MUST pedir al Host que ese origen pase a ser el del análisis.

#### Scenario: Several roots open a choice
- **WHEN** el workspace tiene dos o más carpetas raíz
- **THEN** el título MUST ser un control cuyo nombre accesible incluye la etiqueta del origen elegido
- **AND** activarlo MUST listar todas las carpetas raíz abiertas, en el orden del workspace
- **AND** MUST listar Globales después de esas carpetas

#### Scenario: A root without .cursor stays in the list
- **WHEN** una carpeta raíz abierta no tiene árbol `.cursor`
- **THEN** esa carpeta MUST aparecer en la lista

#### Scenario: Choosing a folder requests that root
- **WHEN** el usuario elige una carpeta de la lista
- **THEN** el Webview MUST pedir al Host que esa carpeta sea la del análisis

#### Scenario: One workspace folder still offers a choice
- **WHEN** el workspace tiene una sola carpeta raíz
- **THEN** el título MUST ser un control para elegir origen
- **AND** la lista MUST incluir esa carpeta y Globales

#### Scenario: Choosing Globales requests that origin
- **WHEN** el usuario elige Globales
- **THEN** el Webview MUST pedir al Host que Globales sea el origen del análisis

### Requirement: Duplicate folder names show the parent directory
Si dos o más carpetas de workspace de la lista comparten nombre, cada una de esas entradas SHALL mostrar `repo: ` y el nombre, y también el nombre de su directorio padre. Una entrada de workspace cuyo nombre no se repite MUST mostrar solo `repo: ` y el nombre. Globales MUST NOT usar el padre para desambiguar.

#### Scenario: Shared names are disambiguated
- **WHEN** dos carpetas raíz abiertas se llaman igual
- **THEN** cada una de esas entradas MUST mostrar el nombre de su directorio padre además de `repo: ` y el nombre de la carpeta

#### Scenario: A unique name stays plain
- **WHEN** el nombre de una carpeta raíz no coincide con el de ninguna otra carpeta abierta
- **THEN** su entrada MUST mostrar `repo: ` y el nombre de la carpeta, sin el directorio padre

### Requirement: Folder switch clears the search and the previous catalog
Al pasar a otro origen, el dashboard SHALL vaciar el campo de búsqueda y MUST NOT seguir mostrando skills ni rules del origen anterior mientras llega el catálogo nuevo. Un toggle que estuviera pendiente MUST NOT mostrarse como pendiente en el catálogo nuevo.

#### Scenario: Search is cleared on switch
- **WHEN** el campo de búsqueda tiene texto y el usuario elige otro origen
- **THEN** el campo MUST quedar vacío al mostrar el catálogo del origen nuevo

#### Scenario: Previous catalog does not linger
- **WHEN** el usuario elige otro origen y el catálogo nuevo todavía no ha llegado
- **THEN** el dashboard MUST NOT mostrar las skills ni las rules del origen anterior

#### Scenario: A pending toggle does not carry over
- **WHEN** el usuario elige otro origen mientras un toggle sigue pendiente
- **THEN** el catálogo del origen nuevo MUST NOT mostrar ese toggle como pendiente
