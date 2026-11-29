# Bitácora de revisión de requisitos

- **Proyecto:** Rediseño de Ven al Centro y Gana  
- **Entrega:** Tercera entrega  
- **Fecha de revisión:** 28 de noviembre de 2026  
- **Responsable de la revisión:** Ander  
- **Archivo:** `docs/requirements/revision.md`  

## Objetivo

Registrar la revisión de los requisitos proporcionados, verificando los puntos establecidos en el issue:

1. Formato del encabezado.
2. Descripción de quién hace qué, sin ambigüedades.
3. Criterios de aceptación verificables y, para los requisitos no funcionales (RNF), una medida concreta.
4. Coincidencia de prioridad e historias de usuario con `priorizacion-requisitos.md`.
5. Ortografía, acentuación y consistencia de términos.

## Criterio de evaluación

- **Sí:** El contenido proporcionado cumple el punto.
- **No:** El contenido proporcionado no cumple el punto.
- **No verificable:** No se proporcionó la información necesaria para confirmar el cumplimiento. Para el resumen binario solicitado, estos casos se contabilizan como **No** hasta contrastarlos con la fuente correspondiente.

> **Alcance de esta revisión:** Se evaluaron los textos incluidos en la solicitud. No se proporcionó el archivo `priorizacion-requisitos.md` ni los archivos `RF-005` a `RF-011`. Además, el material recibido contiene un único `RF-004`, no los archivos separados `RF-004-A` y `RF-004-B` indicados en la asignación. Por ello, la prioridad, las historias de usuario y la separación de esos dos requisitos quedan pendientes de comprobación.

## Resumen

| Requisito | Encabezado | Descripción | Criterios verificables / medida RNF | Prioridad e HU | Ortografía y términos |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **RF-001** | Sí | No | No | No | No |
| **RF-002** | No | Sí | No | No | No |
| **RF-003** | No | Sí | No | No | No |
| **RF-004** *(texto recibido)* | Sí | Sí | No | No | No |
| **RF-004-A** | No verificable | No verificable | No verificable | No verificable | No verificable |
| **RF-004-B** | No verificable | No verificable | No verificable | No verificable | No verificable |
| **RNF-001** | No | Sí | Sí | No | No |
| **RNF-002** | Sí | No | Sí | No | No |

> **Nota:** En la columna *«Prioridad e HU»*, todos los resultados son **«No»** porque no se incluyó `priorizacion-requisitos.md`; esto significa que no se pudo comprobar la coincidencia, no que se haya demostrado una prioridad incorrecta. `RF-004-A` y `RF-004-B` tampoco pueden evaluarse por separado con el texto recibido.

---

## Revisión detallada

### `RF-001` | Pantalla de inicio

| Punto de revisión | ¿Cumple? | Observaciones |
| :--- | :---: | :--- |
| Encabezado con formato `RF-### \| Nombre` | **Sí** | El encabezado usa `RF-001 \| Pantalla de inicio`. |
| Descripción indica quién hace qué y evita ambigüedades | **No** | Identifica al sistema y al concursante, pero expresiones como *«información general»* y *«guíe al usuario»* no precisan el contenido ni el comportamiento esperado. |
| Criterios de aceptación verificables | **No** | No hay una sección de criterios de aceptación. La métrica del 95 % no indica tamaño de muestra, procedimiento ni definición operativa de *«encontrar»* el botón sin ayuda. |
| Prioridad e historia de usuario coinciden con la priorización | **No** | No verificable: no se proporcionó `priorizacion-requisitos.md` ni se indicó prioridad/HU en el texto. |
| Ortografía, acentos y consistencia de términos | **No** | Faltan acentos en «qué», «cómo» y «guíe» (en el contexto corresponde «guíe», pero debe revisarse la construcción); *«scroll down indicador»* mezcla idiomas y no es una denominación consistente. El flujo alterno A1 carece de puntuación y pasos claramente separados. |

### `RF-002` | Pantalla de inicio *(nombre por corregir)*

| Punto de revisión | ¿Cumple? | Observaciones |
| :--- | :---: | :--- |
| Encabezado con formato `RF-### \| Nombre` | **No** | El formato técnico está presente, pero el nombre *«Pantalla de inicio»* no identifica la función del requisito. Se recomienda `RF-002 \| Lista de comercios participantes` o el nombre acordado por el equipo. |
| Descripción indica quién hace qué y evita ambigüedades | **Sí** | La descripción identifica al sistema, al concursante y la acción de redirigir. *«Lista de sucursales participantes»* debe mantenerse como término uniforme en todo el documento. |
| Criterios de aceptación verificables | **No** | No hay criterios de aceptación formales. La métrica solo repite que la página redirige, sin umbral ni condición de éxito medible. El flujo alterno muestra *«Error 404»*, pero no define una respuesta clara para el usuario. |
| Prioridad e historia de usuario coinciden con la priorización | **No** | No verificable: no se proporcionó `priorizacion-requisitos.md` ni se indicó prioridad/HU en el texto. |
| Ortografía, acentos y consistencia de términos | **No** | Hay uso inconsistente de *«sucursales»* y *«comercios participantes»*. *«URL Externa No Disponible»* presenta mayúsculas innecesarias; *«redireccionado»* puede sustituirse por *«redirigido»*. |

### `RF-003` | Pantalla de inicio *(nombre por corregir)*

| Punto de revisión | ¿Cumple? | Observaciones |
| :--- | :---: | :--- |
| Encabezado con formato `RF-### \| Nombre` | **No** | El formato técnico está presente, pero *«Pantalla de inicio»* no identifica la función. Se recomienda `RF-003 \| Bases oficiales` o el nombre acordado por el equipo. |
| Descripción indica quién hace qué y evita ambigüedades | **Sí** | Se identifica que el sistema redirige al concursante a las bases oficiales. *«Pestaña alterna»* podría sustituirse por *«nueva pestaña»* para mayor precisión. |
| Criterios de aceptación verificables | **No** | No hay criterios formales. La métrica no contiene umbral ni procedimiento de medición. El flujo alterno menciona bloqueo o fallo, pero no establece cómo confirmar que el usuario pudo recuperarse. |
| Prioridad e historia de usuario coinciden con la priorización | **No** | No verificable: no se proporcionó `priorizacion-requisitos.md` ni se indicó prioridad/HU en el texto. |
| Ortografía, acentos y consistencia de términos | **No** | Se alternan *«bases»*, *«bases legales»* y *«Términos, Condiciones y Bases Legales»*. Conviene elegir una denominación consistente. Revisar también el uso de *«visor .docx de la URL configurada»*. |

### `RF-004` | Registro de participación *(texto recibido)*

| Punto de revisión | ¿Cumple? | Observaciones |
| :--- | :---: | :--- |
| Encabezado con formato `RF-### \| Nombre` | **Sí** | El encabezado `RF-004 \| Registro de participación` cumple el formato general. Sin embargo, la asignación menciona `RF-004-A` y `RF-004-B` por separado. |
| Descripción indica quién hace qué y evita ambigüedades | **Sí** | Identifica la captura del teléfono y la consulta a la base de datos. Debe precisarse qué significa *«en tiempo real»* si se mantiene como condición. |
| Criterios de aceptación verificables | **No** | No hay sección formal de criterios de aceptación. Los flujos alternos cubren errores de formato, pero falta un flujo alterno para fallos de conexión/consulta. El flujo principal solo desarrolla el caso de usuario nuevo; el caso de usuario existente aparece en postcondiciones, sin pasos equivalentes. La métrica del 98 % no define muestra ni procedimiento. |
| Prioridad e historia de usuario coinciden con la priorización | **No** | No verificable: no se proporcionó `priorizacion-requisitos.md` ni se indicó prioridad/HU en el texto. |
| Ortografía, acentos y consistencia de términos | **No** | *«Número de telefónico»* debe ser *«número telefónico»*. Se alternan *«número de teléfono»* y *«número telefónico»*. La trazabilidad es extensa y debe comprobarse contra los requisitos relacionados. |

### `RF-004-A` | Ingreso con número telefónico

| Punto de revisión | ¿Cumple? | Observaciones |
| :--- | :---: | :--- |
| Encabezado con formato `RF-### \| Nombre` | **No verificable** | No se proporcionó un archivo o encabezado independiente `RF-004-A`. El texto recibido corresponde a un `RF-004` general. |
| Descripción indica quién hace qué y evita ambigüedades | **No verificable** | No se puede confirmar qué contenido pertenece específicamente a `RF-004-A`. |
| Criterios de aceptación verificables | **No verificable** | No se proporcionó el requisito separado. |
| Prioridad e historia de usuario coinciden con la priorización | **No verificable** | No se proporcionó el archivo de priorización ni el requisito separado. |
| Ortografía, acentos y consistencia de términos | **No verificable** | Se necesita el texto independiente para evaluarlo. |

### `RF-004-B` | Registro directo como usuario nuevo

| Punto de revisión | ¿Cumple? | Observaciones |
| :--- | :---: | :--- |
| Encabezado con formato `RF-### \| Nombre` | **No verificable** | No se proporcionó un archivo o encabezado independiente `RF-004-B`. El texto recibido corresponde a un `RF-004` general. |
| Descripción indica quién hace qué y evita ambigüedades | **No verificable** | No se puede confirmar qué contenido pertenece específicamente a `RF-004-B`. |
| Criterios de aceptación verificables | **No verificable** | No se proporcionó el requisito separado. |
| Prioridad e historia de usuario coinciden con la priorización | **No verificable** | No se proporcionó el archivo de priorización ni el requisito separado. |
| Ortografía, acentos y consistencia de términos | **No verificable** | Se necesita el texto independiente para evaluarlo. |

### `RNF-001` | Portabilidad

| Punto de revisión | ¿Cumple? | Observaciones |
| :--- | :---: | :--- |
| Encabezado con formato `RNF-### \| Categoría – Nombre` | **No** | El encabezado usa `RNF – 001` en vez de `RNF-001`. La categoría «Portabilidad» y el nombre deben acomodarse al formato acordado, por ejemplo `RNF-001 \| Portabilidad – Diseño responsivo` si esa es la clasificación del equipo. |
| Descripción indica quién hace qué y evita ambigüedades | **Sí** | La obligación del sistema y el comportamiento responsivo están identificados. *«Evitar la distorsión visual»* podría detallarse mediante los criterios ya incluidos. |
| Criterios verificables y medida concreta | **Sí** | Incluye rangos de 360 px a 1024 px, ausencia de desplazamiento horizontal y comprobaciones de visibilidad. El criterio *«versiones actuales»* de navegadores no es verificable hasta definir versiones concretas. La sección de métrica está vacía, por lo que debe completarse aunque existan criterios medibles. |
| Prioridad e historia de usuario coinciden con la priorización | **No** | No verificable: no se proporcionó `priorizacion-requisitos.md`. Tampoco se indicó una HU relacionada en el texto. |
| Ortografía, acentos y consistencia de términos | **No** | Falta el punto final en el actor. *«Android y iOS»* y la lista de navegadores deben redactarse de forma consistente. La métrica está vacía. |

### `RNF-002` | Usabilidad

| Punto de revisión | ¿Cumple? | Observaciones |
| :--- | :---: | :--- |
| Encabezado con formato `RNF-### \| Categoría – Nombre` | **Sí** | El encabezado sigue el patrón `RNF-002 \| Usabilidad`. Si el equipo exige separar categoría y nombre con guion, debe ajustarse a esa convención. |
| Descripción indica quién hace qué y evita ambigüedades | **No** | La redacción *«se debe especificar con una leyenda los datos a ingresar»* es poco clara. Además, la descripción menciona `RF-007`, mientras el alcance señala `RF-005`. |
| Criterios verificables y medida concreta | **Sí** | Se enumeran campos y ejemplos, y la métrica establece una tasa superior al 90 %. Sin embargo, la métrica no define muestra, procedimiento ni qué cuenta como finalización exitosa. El criterio debe asociar explícitamente un ejemplo a cada campo. |
| Prioridad e historia de usuario coinciden con la priorización | **No** | No verificable: no se proporcionó `priorizacion-requisitos.md`. Tampoco se indicó una HU relacionada en el texto. |
| Ortografía, acentos y consistencia de términos | **No** | Hay inconsistencias entre `RF-005`, `RF-006` y `RF-007`. *«Campos ingresar»* debe corregirse. Revisar acentos en «teléfono», «electrónico» y «domicilio», además de uniformar comillas y formato de ejemplos. |

---

## Pendientes para cerrar la revisión

- [ ] Consultar `priorizacion-requisitos.md` y confirmar prioridad e historias de usuario de cada requisito.
- [ ] Obtener los archivos separados `RF-004-A` y `RF-004-B` para evaluarlos individualmente.
- [ ] Confirmar las referencias `RF-005`, `RF-006` y `RF-007` utilizadas por `RNF-002`.
- [ ] Completar la métrica de `RNF-001`.
- [ ] Registrar las correcciones acordadas en los archivos originales de requisitos.

> **Resultado de la bitácora:** Los textos revisados presentan observaciones de formato, criterios de aceptación, métricas, trazabilidad y redacción. La coincidencia con la priorización oficial queda pendiente de cotejo con el archivo fuente.