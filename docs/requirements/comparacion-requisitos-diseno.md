# Comparación entre los requisitos y el diseño

Este documento compara cada requisito funcional (RF) y no funcional (RNF) con las pantallas del prototipo, para saber qué se diseñó y qué no.

- **Diseño revisado:** las 18 capturas de la versión 2.0 en [`docs/design/screens/`](../design/screens/), más las 9 pantallas de la versión 3 en [Figma](https://www.figma.com/design/sVxsBw6xtnTPWCtjMJrPL7/Ven-al-Centro-y-Gana-%E2%80%93-Flujo-de-registro?node-id=0-1), sección **"Diseño v3 · Estados de flujos alternos"**, y las pantallas de carga 02f y 05f, diseñadas en el canvas [Estados de carga](https://claude.ai/artifact/DQyiuDb2mWUArKAa29if2k) de Claude Design.
- **Requisitos revisados:** RF-001 a RF-021 (22 RF, contando RF-004-A y RF-004-B) y RNF-001 a RNF-013 (RNF-013 se agregó en la tercera entrega).
- **Fecha de la revisión:** 27/11/2026.

## Método

1. Para cada RF se revisaron el **flujo principal** y todos los **flujos alternos**, y se buscó la pantalla o el estado que los representa: texto, botones, mensajes y navegación.
2. Para cada RNF se revisó si su **criterio de aceptación** se puede observar en el diseño y si se cumple.
3. Cuando un flujo alterno usa el mismo componente que otro que sí está diseñado (por ejemplo, "Campo obligatorio" en cualquier campo), se considera **cubierto por el patrón** y no hace falta una pantalla aparte.
4. Los flujos alternos que dependen de una interacción (un error del navegador, un archivo que no se sube, un botón deshabilitado) se diseñaron como **pantallas estáticas** que muestran el estado resultante. El prototipo no necesita ser interactivo para mostrarlos.
5. Cada requisito se clasificó así:

| Estado | Significado |
|---|---|
| ✅ Diseñado | El flujo principal y todos los flujos alternos tienen pantalla, estado o patrón. |
| ❌ No diseñado | El requisito no tiene pantalla ni estado en el prototipo. |
| ⚠️ Diseñado, no cumple | El requisito está en el diseño, pero no cumple su criterio de aceptación. |
| ➖ No aplica al diseño | El requisito no se puede representar en un prototipo estático y se verifica en la implementación o en pruebas. |

---

## Resumen

| | ✅ Diseñado | ❌ No diseñado | ⚠️ No cumple | ➖ No aplica | Total |
|---|---|---|---|---|---|
| **RF** | 22 | 0 | 0 | 0 | 22 |
| **RNF** | 9 | 1 | 1 | 2 | 13 |

- **Los 22 RF están diseñados**, incluidos todos sus flujos alternos. En la versión 2.0 faltaban 9 flujos alternos en 7 RF; en la versión 3 se diseñaron con 9 pantallas nuevas (sección 2).
- **Un RNF no se diseñó:** RNF-001 (solo hay pantallas de 360 px, ninguna de tableta). RNF-004 y el nuevo RNF-013 quedaron cubiertos con las pantallas de carga 02f y 05f.
- **Un RNF no se cumple:** RNF-005, por el contraste del texto blanco sobre los botones naranjas y amarillos.

---

## 1. Requisitos funcionales

| RF | Requisito | Pantallas | Estado |
|---|---|---|---|
| RF-001 | Pantalla de inicio | 01 | ✅ |
| RF-002 | Lista de comercios participantes | 01, 05b (enlaces); **01b** (A1) | ✅ |
| RF-003 | Bases oficiales | 01 (enlace); **01c** (A1) | ✅ |
| RF-004-A | Ingreso con número telefónico | 02, 02b (A2); **02c** (A1), **02d** (A3), **02e** (A4) | ✅ |
| RF-004-B | Registro directo como usuario nuevo | 02, 04 | ✅ |
| RF-005 | Ventana emergente de número no registrado | 03, 03b, 02b | ✅ |
| RF-006 | Registro de datos personales | 04, 04b | ✅ (A1, A2 y A6 usan el patrón "Campo obligatorio" de 04b) |
| RF-007 | Ejemplos en los campos de registro | 04 | ✅ |
| RF-008 | Aviso de privacidad | 04, 04b (A2); **04c** (A1) | ✅ |
| RF-009 | Selección de sucursal | 05, 05b, 05c | ✅ |
| RF-010 | Monto de la compra | 05, 05c | ✅ (A2 usa el patrón "Campo obligatorio") |
| RF-011 | Foto del ticket | 05, 05c (A1), 05d (A3); **05e** (A2) | ✅ |
| RF-012 | Instrucciones de la trivia | 06 | ✅ |
| RF-013 | Trivia | 07, **08**, 09; **07b** (A3) | ✅ |
| RF-014 | Participación confirmada | 10 | ✅ |
| RF-015 | Resultado con respuestas incorrectas | 10b | ✅ (ver la errata de la sección 4) |
| RF-016 | Salida del registro con confirmación | Diálogo · Salir del registro | ✅ |
| RF-017 | Búsqueda de sucursal | 05b | ✅ |
| RF-018 | Vista previa y repetición de la foto | 05d | ✅ |
| RF-019 | Navegación entre preguntas | 07, **08**, 09; **07b** (A2) | ✅ |
| RF-020 | Registrar otra compra desde el resultado | 10, 10b | ✅ |
| RF-021 | Validación al avanzar y resumen de errores | 02b, 04b, 05c | ✅ |

En **negritas** están las pantallas nuevas de la versión 3.

---

## 2. Pantallas nuevas de la versión 3 (flujos alternos)

Están en Figma, en la sección **"Diseño v3 · Estados de flujos alternos"**. Usan los componentes de la sección **"Componentes v3"**: indicador de paso, enlace "Regresar", mensaje de error, campo de celular, diálogo de aviso y opción de trivia.

| Pantalla | RF y flujo | Qué muestra |
|---|---|---|
| 01b · Inicio – Lista de comercios no disponible | RF-002, A1 | Diálogo "No pudimos abrir la lista de comercios" con el mensaje "Error 404…" y el botón "Volver al inicio" |
| 01c · Inicio – Bases bloqueadas por el navegador | RF-003, A1 | Diálogo "No se pudieron abrir las bases", que pide habilitar las ventanas emergentes, con "Intentar de nuevo" y "Cerrar" |
| 02c · Teléfono vacío | RF-004-A, A1 | Campo vacío con borde rojo y "Campo obligatorio" |
| 02d · Número muy largo | RF-004-A, A3 | Número de 11 dígitos, contador "11/10" y "El número es muy largo" |
| 02e · Caracteres no numéricos | RF-004-A, A4 | Número con una letra y "Solo se permiten caracteres numéricos" |
| 04c · Registro – No se pudo abrir el aviso de privacidad | RF-008, A1 | Diálogo con "No se pudo abrir el documento. Por favor, inténtalo de nuevo.", con "Intentar de nuevo" y "Cerrar" |
| 05e · Compra – Error al subir la foto | RF-011, A2 | Tarjeta de la foto con borde rojo, el mensaje de error y el botón "Volver a tomar foto"; la sucursal y el monto se conservan |
| 07b · Pregunta 1 – Sin respuesta elegida | RF-013, A3; RF-019, A2 | Ninguna opción elegida, botón "Siguiente pregunta" deshabilitado y la ayuda "Elige una respuesta para continuar." |
| 08 · Pregunta 2 (corregida) | RF-013, RF-019 | Pregunta distinta a la 3, opción elegida, enlace "Pregunta anterior" y botón "Siguiente pregunta" |

---

## 3. Requisitos no funcionales

| RNF | Requisito | Estado | Observación |
|---|---|---|---|
| RNF-001 | Diseño responsivo (360 a 1024 px) | ❌ | Solo hay pantallas de 360 px (móvil). No hay ninguna en ancho de tableta ni de escritorio |
| RNF-002 | Ejemplos dentro de los campos | ✅ | Pantalla 04, con los ejemplos que define el requisito |
| RNF-003 | Navegación con menor énfasis | ✅ | "Regresar" es un enlace de texto arriba, separado del botón principal |
| RNF-004 | Carga del catálogo en menos de 2 s | ✅ | Estado de carga del panel de sucursales (05f). El tiempo de 2 s se mide en la implementación |
| RNF-005 | Interfaz estandarizada y de alto contraste | ⚠️ | El blanco sobre naranja mide 2.87:1 y el blanco sobre amarillo ("Comenzar", "Entendido") mide 1.70:1; el requisito pide 4.5:1 ([guía de diseño](../design/design-guide.md), sección 2.3) |
| RNF-006 | Trivia clara y con línea visual | ✅ | Tarjetas con borde, contador y opción elegida en naranja |
| RNF-007 | Indicador de progreso por etapas | ✅ | "Paso X de 4" con 4 segmentos, nombres y ✓ en todas las pantallas del flujo |
| RNF-008 | Tamaños mínimos de controles | ✅ | Botones y campos con la altura mínima; opciones de la trivia como tarjetas completas |
| RNF-009 | Teclado y formato según el dato | ➖ | El prefijo "+52", el contador y "$ … MXN" sí están diseñados. El tipo de teclado y el autocompletado no se pueden ver en un prototipo estático |
| RNF-010 | Formato de los mensajes de error | ✅ | Borde rojo, ícono y mensaje específico en 02b–02e, 04b, 05c y 05e |
| RNF-011 | Enmascaramiento de datos personales | ✅ | "999 ••• 9207" en 03b, 10 y 10b |
| RNF-013 | Indicador de carga durante las esperas | ✅ | Botón "Verificando…" al consultar el número (02f) y "Cargando sucursales…" con filas de esqueleto en el panel (05f) |
| RNF-012 | Redacción clara y consistente | ➖ | Se cumple el trato de "tú" y los botones con verbo. La ortografía se revisa en el texto final; hoy la pantalla 10b tiene una errata (sección 4) |

---

## 4. Inconsistencias encontradas

| # | Dónde | Qué se encontró | Estado |
|---|---|---|---|
| 1 | Pantalla 08 · Pregunta 2 (v2) | Mostraba "Terminar trivia" en lugar de "Siguiente pregunta" (RF-013, RF-019) | Corregida en la versión 3 |
| 2 | Pantalla 08 · Pregunta 2 (v2) | Repetía la pregunta 3 ("¿Qué usamos para cortar papel?") | Corregida en la versión 3 |
| 3 | `docs/design/screens.md` | Dice que "la pantalla de la pregunta 2 no se diseñó por separado", y la pantalla no está en la matriz de correspondencia | Corregida: `screens.md` incluye la pregunta 2 y las pantallas v3 |
| 4 | Pantalla 10b | Dice "intenta de nuevo regist**rado** otro ticket"; debe decir "regist**rando**" (RF-015, RNF-012) | Sin corregir |
| 5 | Pantalla 02 | El campo muestra una marca ✓ de número válido que ningún requisito describía (RF-004-A) | Corregida: se documentó en RF-004-A (v2.1) y en HU-004-A (CA9) |

---

## 5. Requisitos que no se diseñaron (lista final)

**Requisitos funcionales sin diseñar:** ninguno.

**Requisitos no funcionales sin diseñar (1):** RNF-001 (versiones de tableta y escritorio).

**Requisito diseñado que no cumple (1):** RNF-005 (contraste).

**Requisitos que se verifican fuera del diseño (2):** RNF-009 (tipo de teclado y autocompletado) y RNF-012 (ortografía del texto final).
