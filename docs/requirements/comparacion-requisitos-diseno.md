# Comparación entre los requisitos y el diseño

Este documento compara cada requisito funcional (RF) y no funcional (RNF) con las pantallas del prototipo para saber qué se diseñó y qué no.

- **Diseño revisado:** versión 2.0 en Figma, con las 18 capturas de [`docs/design/screens/`](../design/screens/).
- **Requisitos revisados:** RF-001 a RF-021 (22 RF, contando RF-004-A y RF-004-B) y RNF-001 a RNF-012, versión 2.0.
- **Fecha de la revisión:** 27/11/2026.

## Método

1. Para cada RF se revisaron el **flujo principal** y todos los **flujos alternos**, y se buscó la pantalla o el estado que los representa: texto, botones, mensajes y navegación.
2. Para cada RNF se revisó si su **criterio de aceptación** se puede observar en el diseño y si se cumple.
3. Cuando un flujo alterno usa el mismo componente que otro que sí está diseñado (por ejemplo, "Campo obligatorio" en cualquier campo), se considera **cubierto por el patrón** y no hace falta una pantalla aparte.
4. Cada requisito se clasificó así:

| Estado | Significado |
|---|---|
| ✅ Diseñado | El flujo principal y todos los flujos alternos tienen pantalla, estado o patrón. |
| 🟠 Diseño parcial | El flujo principal está diseñado, pero falta al menos un flujo alterno o un estado. |
| ❌ No diseñado | El requisito no tiene pantalla ni estado en el prototipo. |
| ⚠️ Diseñado, no cumple | El requisito está en el diseño, pero no cumple su criterio de aceptación. |
| ➖ No aplica al diseño | El requisito no se puede representar en un prototipo estático y se verifica en la implementación o en pruebas. |

---

## Resumen

| | ✅ Diseñado | 🟠 Parcial | ❌ No diseñado | ⚠️ No cumple | ➖ No aplica | Total |
|---|---|---|---|---|---|---|
| **RF** | 15 | 7 | 0 | 0 | 0 | 22 |
| **RNF** | 7 | 0 | 2 | 1 | 2 | 12 |

- **Todos los RF tienen al menos su flujo principal diseñado.** Lo que falta son **8 estados o mensajes** (9 flujos alternos) repartidos en 7 RF, la mayoría mensajes de error poco frecuentes.
- **Dos RNF no se diseñaron:** RNF-001 (solo hay pantallas de 360 px, ninguna de tableta) y RNF-004 (no hay estados de carga).
- **Un RNF no se cumple:** RNF-005, por el contraste del texto blanco sobre los botones naranjas y amarillos.

---

## 1. Requisitos funcionales

| RF | Requisito | Pantallas | Estado | Lo que no se diseñó |
|---|---|---|---|---|
| RF-001 | Pantalla de inicio | 01 | ✅ | — |
| RF-002 | Lista de comercios participantes | 01, 05b (enlaces) | 🟠 | A1: mensaje "Error 404" cuando el enlace externo no responde |
| RF-003 | Bases oficiales | 01 (enlace) | 🟠 | A1: aviso para habilitar las ventanas emergentes o intentar de nuevo |
| RF-004-A | Ingreso con número telefónico | 02, 02b | 🟠 | A1: "Campo obligatorio"; A3: "El número es muy largo"; A4: "Solo se permiten caracteres numéricos". Solo está diseñado A2 ("muy corto") |
| RF-004-B | Registro directo como usuario nuevo | 02, 04 | ✅ | — |
| RF-005 | Ventana emergente de número no registrado | 03, 03b, 02b | ✅ | — |
| RF-006 | Registro de datos personales | 04, 04b | ✅ | — (A1, A2 y A6 usan el patrón "Campo obligatorio" de 04b) |
| RF-007 | Ejemplos en los campos de registro | 04 | ✅ | — |
| RF-008 | Aviso de privacidad | 04, 04b | 🟠 | A1: mensaje "No se pudo abrir el documento. Por favor, inténtalo de nuevo" |
| RF-009 | Selección de sucursal | 05, 05b, 05c | ✅ | — |
| RF-010 | Monto de la compra | 05, 05c | ✅ | — (A2 usa el patrón "Campo obligatorio") |
| RF-011 | Foto del ticket | 05, 05c, 05d | 🟠 | A2: aviso de foto demasiado pesada o error al subirla |
| RF-012 | Instrucciones de la trivia | 06 | ✅ | — |
| RF-013 | Trivia | 07, 08, 09 | 🟠 | A3: estado del botón cuando no se ha elegido respuesta. Ver también la inconsistencia de la pantalla 08 (sección 3) |
| RF-014 | Participación confirmada | 10 | ✅ | — |
| RF-015 | Resultado con respuestas incorrectas | 10b | ✅ | — (ver la errata de la sección 3) |
| RF-016 | Salida del registro con confirmación | Diálogo · Salir del registro | ✅ | — |
| RF-017 | Búsqueda de sucursal | 05b | ✅ | — |
| RF-018 | Vista previa y repetición de la foto | 05d | ✅ | — |
| RF-019 | Navegación entre preguntas | 07, 08, 09 | 🟠 | A2: estado del botón cuando no se ha elegido respuesta (el mismo hueco que RF-013 A3) |
| RF-020 | Registrar otra compra desde el resultado | 10, 10b | ✅ | — |
| RF-021 | Validación al avanzar y resumen de errores | 02b, 04b, 05c | ✅ | — |

### Flujos alternos que no se diseñaron

| # | RF | Flujo | Qué falta diseñar |
|---|---|---|---|
| 1 | RF-002 | A1 | Ventana emergente "Error 404" cuando la lista de comercios no carga |
| 2 | RF-003 | A1 | Aviso cuando el navegador bloquea la pestaña de las bases |
| 3 | RF-004-A | A1 | Pantalla 02 con el campo vacío y "Campo obligatorio" |
| 4 | RF-004-A | A3 | Mensaje "El número es muy largo" |
| 5 | RF-004-A | A4 | Mensaje "Solo se permiten caracteres numéricos" |
| 6 | RF-008 | A1 | Mensaje "No se pudo abrir el documento. Por favor, inténtalo de nuevo" |
| 7 | RF-011 | A2 | Aviso de foto demasiado pesada o error de subida, conservando los datos |
| 8 | RF-013 / RF-019 | A3 / A2 | Botón "Siguiente pregunta" deshabilitado mientras no se elige una opción |

Los puntos 3 a 5 se pueden resolver con el patrón de error de la pantalla 02b, cambiando solo el texto, pero el requisito define mensajes distintos y conviene mostrarlos.

---

## 2. Requisitos no funcionales

| RNF | Requisito | Estado | Observación |
|---|---|---|---|
| RNF-001 | Diseño responsivo (360 a 1024 px) | ❌ | Solo hay pantallas de 360 px (móvil). No hay ninguna en ancho de tableta ni de escritorio |
| RNF-002 | Ejemplos dentro de los campos | ✅ | Pantalla 04, con los ejemplos que define el requisito |
| RNF-003 | Navegación con menor énfasis | ✅ | "Regresar" es un enlace de texto arriba, separado del botón principal |
| RNF-004 | Carga del catálogo en menos de 2 s | ❌ | No hay estados de carga, ni en el panel de sucursales ni al consultar el teléfono. El tiempo se mide en la implementación, pero el estado de espera sí se diseña |
| RNF-005 | Interfaz estandarizada y de alto contraste | ⚠️ | El blanco sobre naranja mide 2.87:1 y el blanco sobre amarillo ("Comenzar", "Entendido") mide 1.70:1; el requisito pide 4.5:1 ([guía de diseño](../design/design-guide.md), sección 2.3) |
| RNF-006 | Trivia clara y con línea visual | ✅ | Tarjetas con borde, contador y opción elegida en naranja |
| RNF-007 | Indicador de progreso por etapas | ✅ | "Paso X de 4" con 4 segmentos, nombres y ✓ en todas las pantallas del flujo |
| RNF-008 | Tamaños mínimos de controles | ✅ | Botones y campos con la altura mínima; opciones de la trivia como tarjetas completas |
| RNF-009 | Teclado y formato según el dato | ➖ | El prefijo "+52", el contador y "$ … MXN" sí están diseñados. El tipo de teclado y el autocompletado no se pueden ver en un prototipo estático |
| RNF-010 | Formato de los mensajes de error | ✅ | Borde rojo, ícono y mensaje específico en 02b, 04b y 05c |
| RNF-011 | Enmascaramiento de datos personales | ✅ | "999 ••• 9207" en 03b, 10 y 10b |
| RNF-012 | Redacción clara y consistente | ➖ | Se cumple el trato de "tú" y los botones con verbo. La ortografía se revisa en el texto final; hoy la pantalla 10b tiene una errata (sección 3) |

---

## 3. Inconsistencias encontradas

| # | Dónde | Qué se encontró | Requisito afectado |
|---|---|---|---|
| 1 | Pantalla 08 · Pregunta 2 | Muestra el botón **"Terminar trivia"**, pero en la pregunta 2 debe decir **"Siguiente pregunta"** | RF-013 (paso 4), RF-019 (paso 3) |
| 2 | Pantalla 08 · Pregunta 2 | Tiene el mismo texto que la pregunta 3 ("¿Qué usamos para cortar papel?") | RF-013 (3 preguntas distintas) |
| 3 | `docs/design/screens.md` | Dice que "la pantalla de la pregunta 2 no se diseñó por separado", pero sí existe (`08-trivia-question-2.jpeg`). Además, no está en la matriz de correspondencia | — |
| 4 | Pantalla 10b | Dice "intenta de nuevo regist**rado** otro ticket"; debe decir "regist**rando**" | RF-015, RNF-012 |
| 5 | Pantalla 02 | El campo muestra una marca ✓ de número válido que ningún requisito describe | RF-004-A |
| 6 | `docs/design/screens.md` | Afirma que "las 17 pantallas cubren los 22 requisitos funcionales"; según esta comparación, 7 RF tienen flujos alternos sin diseñar | — |

---

## 4. Requisitos que no se diseñaron (lista final)

**Requisitos funcionales con flujos sin diseñar (7):** RF-002, RF-003, RF-004-A, RF-008, RF-011, RF-013 y RF-019.

**Requisitos no funcionales sin diseñar (2):** RNF-001 (versiones de tableta y escritorio) y RNF-004 (estados de carga).

**Requisito diseñado que no cumple (1):** RNF-005 (contraste).

**Requisitos que se verifican fuera del diseño (2):** RNF-009 (tipo de teclado y autocompletado) y RNF-012 (ortografía del texto final).
