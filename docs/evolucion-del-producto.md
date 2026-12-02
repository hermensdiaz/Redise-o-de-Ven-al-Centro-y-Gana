# Evolución del producto: de la primera a la tercera entrega

Este documento explica cómo cambiaron los **requisitos** y el **diseño** del rediseño del registro de *Ven al Centro y Gana* en las tres entregas, y **por qué** se hizo cada cambio importante.

| | Primera entrega | Segunda entrega | Tercera entrega |
|---|---|---|---|
| **Periodo** | 01/09/2026 al 31/09/2026 | 01/10/2026 al 31/10/2026 | 01/11/2026 al 31/11/2026 |
| **Dónde está** | Commit [23193bd](https://github.com/hermensdiaz/Redise-o-de-Ven-al-Centro-y-Gana/commit/23193bd) en `main` | Rama [`segunda-entrega`](https://github.com/hermensdiaz/Redise-o-de-Ven-al-Centro-y-Gana/tree/segunda-entrega) | Rama [`tercera-entrega`](https://github.com/hermensdiaz/Redise-o-de-Ven-al-Centro-y-Gana/tree/tercera-entrega) |
| **Enfoque** | Entender el problema y escribir la primera versión de los requisitos | Corregir los requisitos con el feedback y diseñar las interfaces | Comparar requisitos y diseño, completar los flujos alternos y probar el diseño |
| **Requisitos** | 15 RF y 6 RNF (v1.0) | 22 RF y 12 RNF (v2.0) | 22 RF y 13 RNF (v2.1 a v3.0, redacción corregida) |
| **Diseño** | No había | Prototipo en Figma, versiones 1 y 2 (18 pantallas) | Versión 3: 9 pantallas nuevas (27 en total) |
| **Origen de los cambios** | Prueba de campo en el sitio actual | Prueba de campo, feedback de César Rodríguez y validación con el cliente | Comparación entre requisitos y diseño, y prueba de usabilidad |

---

## Línea de tiempo

```mermaid
flowchart LR
    A["1ra entrega<br>Prueba de campo<br>15 RF · 6 RNF"] --> B["2da entrega<br>Feedback de César<br>Diseño v1 → v2<br>22 RF · 12 RNF · 22 HU"]
    B --> C["Validación<br>con el cliente"]
    C --> D["3ra entrega<br>Comparación requisitos–diseño<br>Diseño v3 · 27 pantallas"]
    D --> E["Prueba de usabilidad<br>35 participantes"]
```

---

## 1. Primera entrega: el problema y los primeros requisitos

### Punto de partida

El equipo usó el sitio actual de *Ven al Centro y Gana* durante una **prueba de campo** y registró lo que pasaba con fotos y capturas ([evidencias](https://github.com/hermensdiaz/Redise-o-de-Ven-al-Centro-y-Gana/blob/main/docs/proceso/-Evidencias.md)). Los problemas principales fueron:

- El botón **"Comenzar"** era difícil de encontrar.
- Los **formularios** eran confusos: no se sabía qué formato llevaba cada dato.
- El **registro del ticket** y la **trivia** no dejaban claro qué hacer ni en qué paso se estaba.

Con eso se escribieron la propuesta (problema, solución y alcance, hoy en el [README](../README.md)) y la primera versión de los requisitos.

### Requisitos (versión 1.0)

| Artefacto | Estado |
|---|---|
| Requisitos funcionales | 15 (RF-001 a RF-015), en `docs/requisitos/RF/` |
| Requisitos no funcionales | 6 (RNF-001 a RNF-006), en `docs/requisitos/RNF/` |
| Historias de usuario | No había |
| Priorización | No había |
| Diagrama de casos de uso | Versión 1.0 en [PDF](UML/Diagrama%20de%20casos%20de%20uso%20(UML).pdf) |

Los requisitos describían el flujo del sitio actual, pero tenían problemas de forma:

- **Títulos repetidos:** de RF-004 a RF-011 todos se llamaban "Registro de participación" y RF-013 a RF-015 se llamaban "Trivia".
- **Pasos en párrafos sueltos** y flujos alternos generales ("Número inválido").
- **Métricas cualitativas o ausentes** (RF-009, RF-013).
- **Actor** escrito como "Cliente que participa en la dinámica".
- Errores de ortografía ("encale") y de trazabilidad (RF-013 apuntaba a RF-008 y RF-009).

### Diseño

No se diseñaron pantallas en esta entrega. El producto era solo la especificación.

---

## 2. Segunda entrega: requisitos v2.0 y diseño en Figma

### 2.1 Cambios en los requisitos

| Cambio | Antes (v1.0) | Después (v2.0) | Por qué |
|---|---|---|---|
| Actor | "Cliente que participa en la dinámica" | "El Concursante (Usuario que participa en la dinámica)" | Feedback de César Rodríguez (observación 1) |
| Flujos | Párrafos sin numerar | Pasos numerados, uno por línea, y un flujo alterno por caso con su mensaje | Feedback de César (observaciones 2 y 5) |
| Redacción | "Puede", "debe", "lograr" | "El sistema permite…", en afirmativo | Feedback de César (observaciones 4, 9 y 12) |
| Métricas | Cualitativas | Cuantitativas, con porcentaje y condición | Feedback de César (observaciones 3, 7, 8 y 11) |
| Títulos | Repetidos | Uno por función (por ejemplo, RF-010 "Monto de la compra") | Para distinguir y rastrear cada requisito |
| RF-004 | Un solo requisito | RF-004-A (ingreso con teléfono) y RF-004-B (registro directo) | Son dos caminos distintos en el flujo |
| RF nuevos | — | RF-016 a RF-021: salir con confirmación, búsqueda de sucursal, vista previa de la foto, navegación entre preguntas, registrar otra compra y validación al avanzar | Surgieron al diseñar las pantallas |
| RNF nuevos | — | RNF-007 a RNF-012: indicador de progreso, tamaños mínimos, teclado según el dato, mensajes de error, enmascaramiento de datos y redacción | Problemas de usabilidad de la prueba de campo |
| Historial | No había | Tabla **Historial de cambios** en cada RF y RNF | Trazabilidad entre versiones |

**Ejemplo, métrica de RF-013 (trivia):**
- v1.0: "La página debe mostrar las 3 preguntas, registrando cuánto es la tasa de éxito de las personas que registran sus tickets."
- v2.0: "Al menos el 95 % de los concursantes que inician la trivia debe responder las 3 preguntas y presionar 'Terminar trivia' sin abandonar la pantalla."

También se agregaron 22 [historias de usuario](user-stories) con criterios de aceptación, la [priorización MoSCoW](requirements/priorizacion-requisitos.md) y el [diagrama de casos de uso v2.0](UML/README.md).

Detalle: [control de cambios de la segunda entrega](requirements/cambios-segunda-entrega.md) y [feedback de César Rodríguez](comentarios-y-feedback/feedback-cesar-rodriguez.md).

### 2.2 Diseño: versión 1 → versión 2

El diseño se hizo en [Figma](https://www.figma.com/design/sVxsBw6xtnTPWCtjMJrPL7/Ven-al-Centro-y-Gana-%E2%80%93-Flujo-de-registro?node-id=0-1) a partir de los requisitos v1.0. Primero se construyó una biblioteca de componentes ([captura de la versión 1](design/components.png)) y una primera versión de 12 pantallas y 3 estados. Después se ajustó a los requisitos v2.0.

| Aspecto | Versión 1 | Versión 2 | Por qué |
|---|---|---|---|
| Pantallas | 12 pantallas y 3 estados | 18 pantallas, con errores, diálogos y panel de búsqueda | Cubrir los RF nuevos y sus flujos alternos |
| Botón "Regresar" | Botón naranja relleno | Enlace de texto arriba, con menor énfasis | Evitar el clic accidental (RNF-003); César lo señaló como acierto |
| Indicador de paso | Barra única | 4 etapas con nombre y ✓ | En la prueba de campo no se sabía en qué paso se estaba (RNF-007) |
| Ejemplos de los campos | Junto a la etiqueta, en gris claro | Dentro del campo, "Ej.: …" | Formularios confusos en la prueba de campo (RNF-002) |
| Errores | Texto suelto | Borde rojo, ícono, mensaje específico y resumen | Decir cómo corregir (RF-021, RNF-010) |
| Sucursal | Lista desplegable | Panel con buscador | Hay muchas sucursales (RF-017) |
| Foto del ticket | Solo el botón | Instrucción y vista previa | Confirmar que la foto se ve bien (RF-018) |
| Trivia | Opciones tipo radio | Tarjetas con contador y navegación | Línea visual clara (RF-019, RNF-006) |
| Resultado | Folio pendiente y "Volver a participar" | Aviso de envío por SMS y correo, "Finalizar" y "Registrar otra compra" | RF-014 y RF-020 |
| Pantalla de inicio | Pasos sin numerar, sin flecha | 3 pasos numerados, recuadro de compra mínima y "Toca aquí para empezar" | El botón "Comenzar" no se encontraba (RF-001) |

**Validación:** el cliente aprobó el diseño v2 y César Rodríguez no pidió correcciones (observación 16).

**Capturas de la versión 2:**

<img src="design/screens/01-home.png" width="160" alt="01 · Inicio"> <img src="design/screens/02-phone-login.png" width="160" alt="02 · Ingreso con teléfono"> <img src="design/screens/04-new-participant-registration.png" width="160" alt="04 · Registro de datos"> <img src="design/screens/05-purchase-data.png" width="160" alt="05 · Datos de la compra"> <img src="design/screens/07-trivia-question-1.png" width="160" alt="07 · Pregunta 1"> <img src="design/screens/10-result-correct.png" width="160" alt="10 · Participación confirmada">

Todas las capturas y la matriz pantalla ↔ requisito están en [screens.md](design/screens.md).

---

## 3. Tercera entrega: comparación, diseño v3 y prueba

### 3.1 Comparación entre requisitos y diseño

Se revisó cada RF (flujo principal y flujos alternos) y cada RNF contra las pantallas del diseño v2 ([comparación completa](requirements/comparacion-requisitos-diseno.md)). Resultado:

| | Diseño v2 | Diseño v3 |
|---|---|---|
| RF con todos sus flujos diseñados | 15 de 22 (faltaban 9 flujos alternos en 7 RF) | **22 de 22** |
| RNF diseñados | 7 de 12 | 7 de 12 (RNF-001 y RNF-004 sin diseñar; RNF-005 no cumple) |
| Inconsistencias | 5 encontradas | 5 corregidas |

### 3.2 Diseño: versión 2 → versión 3

| Cambio | Por qué |
|---|---|
| 9 pantallas nuevas de flujos alternos: 01b, 01c, 02c, 02d, 02e, 04c, 05e, 07b y 08 | La comparación mostró que esos flujos alternos no tenían pantalla |
| Pregunta 2 corregida: texto propio y botón "Siguiente pregunta" | En la v2 repetía la pregunta 3 y decía "Terminar trivia" (RF-013, RF-019) |
| Sección "Componentes v3" en Figma (indicador, "Regresar", error, celular, diálogo y opción de trivia) | Reutilizar los mismos componentes en las pantallas nuevas |
| `screens.md` actualizado a 27 pantallas | Decía que la pregunta 2 no se había diseñado |

Las pantallas v3 están en [Figma](https://www.figma.com/design/sVxsBw6xtnTPWCtjMJrPL7/Ven-al-Centro-y-Gana-%E2%80%93-Flujo-de-registro?node-id=0-1), sección **"Diseño v3 · Estados de flujos alternos"**.

**Antes y después, pregunta 2:**

<img src="design/screens/08-trivia-question-2.jpeg" width="160" alt="08 · Pregunta 2, versión 2"> → *versión 3 en Figma*

### 3.3 Cambios en los requisitos

| Cambio | Por qué |
|---|---|
| RF-004-A v2.1: se documenta la marca ✓ del campo al completar 10 dígitos | Estaba en el diseño, pero ningún requisito la describía (comparación) |
| HU-004-A: criterio de aceptación CA9 | El mismo caso |
| RF-010 a RF-013 y RNF-005 a RNF-007 v3.0: redacción sin "debe", flujos completos y métricas medibles ([TAR-015](https://github.com/hermensdiaz/Redise-o-de-Ven-al-Centro-y-Gana/issues/111)) | Revisión de redacción con los criterios del feedback de César |
| RNF-005 v3.0: texto oscuro (#111827) sobre botones naranjas y amarillos | El blanco medía 2.87:1 y 1.70:1, y el requisito pide 4.5:1 |
| Resto de los RF y RNF: redacción revisada ([TAR-013](https://github.com/hermensdiaz/Redise-o-de-Ven-al-Centro-y-Gana/issues/109), [TAR-014](https://github.com/hermensdiaz/Redise-o-de-Ven-al-Centro-y-Gana/issues/110), [TAR-016](https://github.com/hermensdiaz/Redise-o-de-Ven-al-Centro-y-Gana/issues/112) y [TAR-017](https://github.com/hermensdiaz/Redise-o-de-Ven-al-Centro-y-Gana/issues/113)) | Revisión de redacción con los criterios del feedback |
| RNF-013 (nuevo): indicador de carga durante las esperas ([TAR-027](https://github.com/hermensdiaz/Redise-o-de-Ven-al-Centro-y-Gana/issues/124)) | Ningún requisito cubría los estados de carga que pide RNF-004 |

### 3.4 Tareas de cierre de la tercera entrega

| Tarea | Requisito | Estado |
|---|---|---|
| Aplicar el contraste en Figma y corregir "registrado" → "registrando" en 10b ([TAR-025](https://github.com/hermensdiaz/Redise-o-de-Ven-al-Centro-y-Gana/issues/122)) | RNF-005, RNF-012 | Terminada |
| Estados de carga ([TAR-027](https://github.com/hermensdiaz/Redise-o-de-Ven-al-Centro-y-Gana/issues/124)) | RNF-004, RNF-013 | Terminada |
| Métricas y prueba de usabilidad: subir un ticket ([TAR-024](https://github.com/hermensdiaz/Redise-o-de-Ven-al-Centro-y-Gana/issues/121)) | RF-011, RF-012, RNF-005, RNF-010, RNF-013 | Terminada |

### 3.5 Resultados de la prueba de usabilidad

35 personas probaron el prototipo entre el 30 de noviembre y el 1 de diciembre de 2026. 97 % terminó el registro, 66 % en menos de 3 minutos, y todos encontraron el botón para comenzar. Las oportunidades de mejora principales son conservar los datos al volver a participar (20 % perdió sus datos), hacer más claros los mensajes de error y revisar la selección de sucursal. Además, 2 participantes de 60 años o más tuvieron las mismas dificultades que se vieron en el sitio actual, así que falta confirmar los resultados con más personas mayores de 50. Detalle en [resultados de la prueba de usabilidad](metrics/resultados-usabilidad.md).

---

## 4. Resumen de la evolución

| Indicador | 1ra | 2da | 3ra |
|---|---|---|---|
| Requisitos funcionales | 15 | 22 | 22 |
| Requisitos no funcionales | 6 | 12 | 13 |
| Historias de usuario | 0 | 22 | 22 |
| Pantallas diseñadas | 0 | 18 | 27 |
| RF con todos sus flujos diseñados | — | 15 | 22 |
| Métricas cuantitativas en los RF | Pocas | Todas | Todas, revisadas |
| Validación externa | Prueba de campo | Feedback de César y aprobación del cliente | Comparación y prueba de usabilidad (35 participantes) |

**Conclusión:** en la primera entrega el producto era una especificación del sitio actual. En la segunda se convirtió en un diseño completo, con requisitos medibles y validado por el cliente. En la tercera se comprobó que diseño y requisitos dicen lo mismo: todos los RF quedaron diseñados con sus flujos alternos y la prueba de usabilidad confirmó que el registro se entiende, con oportunidades de mejora identificadas.

Ver también el [contraste entre la primera y la segunda entrega](process/contraste-primera-segunda-entrega.md), que compara además la organización del repositorio y el proceso de trabajo.
