# Listado final de requisitos y cobertura

**Tercera entrega · TAR-028 ([issue #125](https://github.com/hermensdiaz/Redise-o-de-Ven-al-Centro-y-Gana/issues/125)) · Diciembre de 2026**

El prototipo implementa los **22 requisitos funcionales** (19 completos y 3 solo en su flujo principal) y **12 de los 13 no funcionales**. La prueba de usabilidad con 35 participantes verificó **12 de 22 RF (55 %)** y **8 de 13 RNF (62 %)**.

## Cómo se evaluó

- **Cobertura del prototipo:** revisión del código de [`prototype/`](https://github.com/hermensdiaz/Redise-o-de-Ven-al-Centro-y-Gana/tree/prototipo/prototype) (rama `prototipo`) contra el flujo principal, los flujos alternos y los criterios de aceptación de cada requisito.
  - ✅ **Cubierto:** el flujo principal y los flujos alternos funcionan en el prototipo.
  - 🟡 **Parcial:** funciona el flujo principal; algún flujo alterno o criterio no se puede reproducir en el prototipo.
  - ❌ **No cubierto:** el prototipo no cumple el requisito.
- **Verificación en la prueba:** la encuesta de usabilidad del prototipo (35 respuestas, 30 de noviembre y 1 de diciembre de 2026). Un requisito está ✅ **verificado** cuando una pregunta del formulario lo mide directamente, y ➖ **no evaluado** cuando ninguna lo hace. La columna **Resultado** copia lo que respondieron los participantes.

## Requisitos funcionales (22)

| Requisito | Nombre | Prototipo | Prueba | Resultado en la prueba |
|---|---|---|---|---|
| [RF-001](functional/RF-001.md) | Pantalla de inicio | ✅ | ✅ P1 | 35 de 35 encontraron «Comenzar»; 32 de inmediato |
| [RF-002](functional/RF-002.md) | Lista de comercios participantes | 🟡 Abre una página de ejemplo; no simula el error A1 | ➖ | — |
| [RF-003](functional/RF-003.md) | Bases oficiales | 🟡 Abre una página de ejemplo; no simula el error A1 | ➖ | — |
| [RF-004-A](functional/RF-004-A.md) | Ingreso con número telefónico | ✅ | ✅ P2 | 34 de 35 lo escribieron a la primera; 1 corrigió con el mensaje de error |
| [RF-004-B](functional/RF-004-B.md) | Registro directo como usuario nuevo | ✅ | ➖ | — |
| [RF-005](functional/RF-005.md) | Ventana emergente de número no registrado | ✅ | ➖ | — |
| [RF-006](functional/RF-006.md) | Registro de datos personales | ✅ | ✅ P3 | 33 de 35 llenaron todo a la primera; 2 corrigieron con el mensaje |
| [RF-007](functional/RF-007.md) | Ejemplos en los campos de registro | ✅ | ✅ P3 | Igual que RF-006 |
| [RF-008](functional/RF-008.md) | Aviso de privacidad | 🟡 Abre una página de ejemplo; no simula el error A1 | ➖ | — |
| [RF-009](functional/RF-009.md) | Selección de sucursal | ✅ | ✅ P4 | Promedio 4.26 de 5; 25 de 35 calificaron 4 o 5 |
| [RF-010](functional/RF-010.md) | Monto de la compra | ✅ | ➖ | — |
| [RF-011](functional/RF-011.md) | Foto del ticket | ✅ | ✅ P5 | 32 de 35 la subieron a la primera; 2 la repitieron; 1 no pudo |
| [RF-012](functional/RF-012.md) | Instrucciones de la trivia | ✅ | ➖ | — |
| [RF-013](functional/RF-013.md) | Trivia | ✅ | ✅ P6 | 32 de 35 terminaron la trivia; 3 la abandonaron |
| [RF-014](functional/RF-014.md) | Participación confirmada | ✅ | ✅ P7 y P9 | 34 de 35 concluyeron el registro; 30 de 35 confían en que quedó registrada (4 o 5) |
| [RF-015](functional/RF-015.md) | Resultado con respuestas incorrectas | ✅ | ➖ | — |
| [RF-016](functional/RF-016.md) | Salida del registro con confirmación | ✅ | ➖ | — |
| [RF-017](functional/RF-017.md) | Búsqueda de sucursal | ✅ | ✅ P4 | Igual que RF-009 |
| [RF-018](functional/RF-018.md) | Vista previa y repetición de la foto | ✅ | ✅ P5 | 2 de 35 repitieron la foto |
| [RF-019](functional/RF-019.md) | Navegación entre preguntas | ✅ | ✅ P6 | 2 de 35 tuvieron que buscar el botón para continuar |
| [RF-020](functional/RF-020.md) | Registrar otra compra desde el resultado | ✅ | ➖ | — |
| [RF-021](functional/RF-021.md) | Validación al avanzar y resumen de errores | ✅ | ✅ P2, P3 y P9 | Los 3 que vieron un error lo corrigieron; «Los errores me dijeron cómo corregir»: 4.20 de 5 |

## Requisitos no funcionales (13)

| Requisito | Nombre | Prototipo | Prueba | Resultado en la prueba |
|---|---|---|---|---|
| [RNF-001](non-functional/RNF-001.md) | Portabilidad | 🟡 La columna se centra hasta 480 px; solo se probó a 360 px | ➖ | — |
| [RNF-002](non-functional/RNF-002.md) | Ejemplos dentro de los campos | ✅ | ✅ P3 | 33 de 35 llenaron sus datos a la primera |
| [RNF-003](non-functional/RNF-003.md) | Botones de navegación con menor énfasis | ✅ | ✅ P8 | 1 de 35 tocó un botón por accidente; el criterio pide 0 |
| [RNF-004](non-functional/RNF-004.md) | Carga de sucursales en menos de 2 s | 🟡 La espera es simulada (1.2 s), sin red real | ➖ | — |
| [RNF-005](non-functional/RNF-005.md) | Interfaz estandarizada y de alto contraste | ❌ Los botones usan texto blanco; la v3.0 pide texto oscuro | ➖ | — |
| [RNF-006](non-functional/RNF-006.md) | Redacción y presentación de la trivia | ✅ | ✅ P6 | 32 de 35 terminaron la trivia |
| [RNF-007](non-functional/RNF-007.md) | Indicador de progreso por etapas | ✅ | ✅ P9 | «Siempre supe cuál era el siguiente paso»: 4.34 de 5 |
| [RNF-008](non-functional/RNF-008.md) | Tamaños mínimos de controles y texto | ✅ | ✅ P8 | 1 de 35 tocó un botón por accidente |
| [RNF-009](non-functional/RNF-009.md) | Teclado y formato según el tipo de dato | ✅ | ➖ | — |
| [RNF-010](non-functional/RNF-010.md) | Formato de los mensajes de error | ✅ | ✅ P9 | «Los mensajes de error me dijeron cómo corregir»: 4.20 de 5 |
| [RNF-011](non-functional/RNF-011.md) | Enmascaramiento de datos personales | ✅ | ➖ | — |
| [RNF-012](non-functional/RNF-012.md) | Redacción clara y consistente | ✅ | ✅ P9 | «Fue fácil participar»: 4.29 de 5 |
| [RNF-013](non-functional/RNF-013.md) | Indicador de carga durante las esperas | ✅ | ✅ P8 | 1 de 35 marcó que la página tardó en cargar y no supo si funcionaba |

## Cobertura total

| | Total | Prototipo: cubiertos | Prototipo: parciales | Prototipo: no cubiertos | **Cobertura del prototipo** | Verificados en la prueba | **Cobertura de la prueba** |
|---|---|---|---|---|---|---|---|
| RF | 22 | 19 | 3 | 0 | **100 %** (86 % completos) | 12 | **55 %** |
| RNF | 13 | 10 | 2 | 1 | **92 %** (77 % completos) | 8 | **62 %** |

La cobertura del prototipo cuenta los requisitos cubiertos y parciales; entre paréntesis, solo los cubiertos por completo.

## Pendientes que deja la tabla

- **RNF-005:** cambiar el texto de los botones naranjas y amarillos a #111827 en el prototipo, como pide la versión 3.0.
- **RNF-001 y RNF-004:** probar en anchos de tableta (hasta 1024 px) y medir la carga de sucursales con red real.
- **RF-002, RF-003 y RF-008:** simular en el prototipo los errores de los enlaces externos (flujos A1).
- **Requisitos no evaluados:** RF-002, RF-003, RF-004-B, RF-005, RF-008, RF-010, RF-012, RF-015, RF-016, RF-020, RNF-001, RNF-004, RNF-005, RNF-009 y RNF-011 necesitan una pregunta o una observación en la siguiente prueba.

## Fuentes

- Requisitos: [`functional/`](functional/) y [`non-functional/`](non-functional/).
- Diseño: [Comparación entre requisitos y diseño](comparacion-requisitos-diseno.md).
- Prototipo: rama [`prototipo`](https://github.com/hermensdiaz/Redise-o-de-Ven-al-Centro-y-Gana/tree/prototipo/prototype).
- Prueba: formulario «Métricas de usabilidad · Ven al Centro y Gana» ([preguntas](../metrics/usability-metrics.md) y [resultados](../metrics/resultados-usabilidad.md)); P1 a P9 son sus preguntas. Se usan las 35 respuestas del grupo principal.
