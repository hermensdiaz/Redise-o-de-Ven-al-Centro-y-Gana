# Propuesta de valor

## La necesidad

CANACO ya tiene una página de *Ven al Centro y Gana*. El equipo fue a campo a probarla con clientes reales y encontró que muchas personas abandonaban el registro antes de terminar: no encontraban el botón para empezar, el formulario no decía qué formato llevaba cada dato, tardaban en encontrar su sucursal, la foto del ticket fallaba y los toques accidentales reiniciaban el registro. Cada registro abandonado es una compra en el centro que no se cuenta para la campaña.

## Qué propone el rediseño

Un registro que se entiende a la primera, sobre todo para quien casi no usa el celular, sin cambiar la base de datos ni el backend que CANACO ya tiene.

## Comparación con el sistema actual

| Problema en el sitio actual | Qué hace el rediseño | Requisito |
|---|---|---|
| El botón "Comenzar" era difícil de encontrar | Pantalla de inicio con un solo botón principal, grande y con contraste alto | RF-001, RNF-005 |
| No se sabía qué formato llevaba cada dato | Cada campo muestra un ejemplo de qué escribir, y el error aparece junto al campo diciendo cómo corregirlo | RF-006, RF-007, RNF-010 |
| Demoras al elegir la sucursal | Selector de sucursal con búsqueda, carga en menos de 2 segundos e indicador de carga | RF-009, RNF-004, RNF-013 |
| Fallas al tomar la foto del ticket | Indicaciones para tomar la foto y aviso si no se puede subir | RF-011 |
| No se sabía en qué paso se estaba | Indicador de los 3 pasos en cada pantalla | RNF-007 |
| Toques accidentales que reiniciaban el registro | Los botones de regresar tienen menos énfasis que la acción principal, para no tocarlos por accidente | RNF-003 |
| No quedaba claro si la participación se registró | Pantalla final que confirma la participación y avisa por SMS y correo | RF-014, RF-020 |

## Por qué funciona mejor

- **Parte de evidencia, no de suposiciones:** cada cambio sale de un problema observado en la prueba de campo con el sitio real.
- **Se probó con usuarios:** en la [prueba de usabilidad](../metrics/resultados-usabilidad.md) con el prototipo, 97 % de 35 participantes terminó el registro, 66 % en menos de 3 minutos, y 97 % escribió su teléfono bien a la primera.
- **Es barato de adoptar:** solo cambia la interfaz, así que CANACO no tiene que rehacer su sistema.
- **Ayuda al objetivo de CANACO:** si más personas terminan el registro, más compras en el centro cuentan para la campaña.

**En una frase:** el mismo concurso de siempre, pero con un registro que cualquier persona puede terminar sola desde su celular.
