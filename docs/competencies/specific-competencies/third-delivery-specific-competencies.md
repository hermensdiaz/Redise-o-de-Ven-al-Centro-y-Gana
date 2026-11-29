# Specific Competencies — Third Delivery

**Competencias específicas desarrolladas en la tercera entrega**

Las siguientes competencias técnicas y metodológicas de la ingeniería de software se fortalecieron durante la tercera entrega del proyecto **«Ven al Centro y Gana»**, cuyo objetivo es el proceso de desarrollo del producto: requisitos, diseño y pruebas. Para cada una se argumenta **cómo se promovió** mediante actividades específicas del proyecto y **dónde está la evidencia**.

> Las competencias de las entregas anteriores se conservan en [competencias especificas.md](<competencias especificas.md>) (primera entrega) y [second-delivery-specific-competencies.md](second-delivery-specific-competencies.md) (segunda entrega).

---

## 1. Verificación de la correspondencia entre requisitos y diseño

**Descripción:** Capacidad de comprobar, con un método explícito, que el diseño implementa lo que dicen los requisitos y que los requisitos alcanzan para diseñar las interfaces.

**Cómo se promovió:**
- **Método documentado:** para cada RF se revisaron el flujo principal y todos los flujos alternos y se buscó la pantalla o el estado que los representa; para cada RNF se revisó si su criterio de aceptación se observa y se cumple en el diseño.
- **Técnica estática de verificación:** la comparación es una inspección del diseño contra la especificación, sin ejecutar el software. Responde a la pregunta de la verificación: *¿estamos construyendo el producto correctamente?*
- **Clasificación objetiva:** cada requisito quedó en uno de cuatro estados (diseñado, no diseñado, diseñado sin cumplir, no aplica al diseño), con la pantalla que lo respalda.
- **Resultados medibles:** en la versión 2, 15 de 22 RF estaban completos; en la versión 3 lo están los 22. En los RNF, 7 de 12 se cumplen en el diseño, 2 no se diseñaron, 1 no se cumple y 2 se verifican fuera del diseño.

**Evidencia:** [Comparación entre requisitos y diseño](../../requirements/comparacion-requisitos-diseno.md).

---

## 2. Diseño de interfaces para flujos alternos y estados de error

**Descripción:** Capacidad de diseñar no solo el camino ideal, sino también lo que ve la persona usuaria cuando algo falla.

**Cómo se promovió:**
- **9 pantallas nuevas (versión 3):** errores de enlaces externos (RF-002, RF-003), las tres validaciones del teléfono que faltaban (RF-004-A: vacío, muy largo y caracteres no numéricos), el aviso de privacidad que no abre (RF-008), el error al subir la foto (RF-011) y la pregunta sin respuesta elegida (RF-013, RF-019).
- **Mensajes según los requisitos:** cada pantalla usa el texto exacto del flujo alterno, con borde rojo, ícono y mensaje específico, como pide RNF-010.
- **Pantallas estáticas para estados interactivos:** los estados que dependen de una interacción se representaron como la pantalla resultante, sin necesidad de un prototipo interactivo.
- **Corrección de un error de diseño:** la pantalla de la pregunta 2 mostraba "Terminar trivia" y repetía la pregunta 3; se rediseñó con su propio texto y el botón "Siguiente pregunta".

**Evidencia:** Figma, sección *Diseño v3 · Estados de flujos alternos* · [Pantallas de la versión 3](../../design/screens.md#pantallas-de-la-versión-3-flujos-alternos) · [Comparación, sección 2](../../requirements/comparacion-requisitos-diseno.md#2-pantallas-nuevas-de-la-versión-3-flujos-alternos).

---

## 3. Diseño modular con componentes reutilizables

**Descripción:** Capacidad de aplicar los principios de modularidad y de alta cohesión al diseño de interfaces.

**Cómo se promovió:**
- **Componentes v3:** se crearon seis componentes con una sola responsabilidad cada uno: indicador de paso (con 4 variantes), enlace "Regresar", mensaje de error, campo de celular (normal y con error), diálogo de aviso y opción de trivia (normal y seleccionada).
- **Propiedades en lugar de copias:** los textos que cambian (mensaje, valor, contador, título) son propiedades del componente, así que las 9 pantallas reutilizan los mismos componentes sin duplicarlos.
- **Uso de las variables de diseño:** los colores se tomaron de las variables del archivo (*Colores*). Se agregó la variable `estado/error-fuerte` (#DC3545) para cumplir el color de error de RNF-010.

**Evidencia:** Figma, sección *Componentes v3 · Estados de flujos alternos* · [Guía de diseño](../../design/design-guide.md).

---

## 4. Administración de requisitos y control de cambios

**Descripción:** Capacidad de mantener los requisitos y el diseño alineados cuando uno de los dos cambia, dejando registro del motivo.

**Cómo se promovió:**
- **Requisito actualizado a partir del diseño:** la marca ✓ del campo de celular se justificó como ayuda para la persona usuaria y se agregó a RF-004-A (versión 2.1) y a HU-004-A (nuevo criterio de aceptación CA9).
- **Historial de cambios:** cada modificación tiene su fila con versión, fecha, cambio y origen.
- **Trazabilidad actualizada:** la matriz de pantallas ahora incluye la pregunta 2 y las 9 pantallas de la versión 3, cada una con sus RF, HU y RNF; el diagrama de flujo de navegación también incluye la pregunta 2.

**Evidencia:** [RF-004-A](../../requirements/functional/RF-004-A.md) · [HU-004-A](../../user-stories/HU-004-A.md) · [Matriz de pantallas](../../design/screens.md).

---

## 5. Gestión de la configuración del software

**Descripción:** Capacidad de controlar las versiones de los artefactos del proyecto y sus cambios a lo largo de las entregas.

**Cómo se promovió:**
- **Una rama por entrega:** `tercera-entrega` parte del estado final de `segunda-entrega`, y `main` se conserva estable.
- **Historial sin reescribir:** el contenido de la rama se reemplazó con un commit nuevo, sin forzar el historial, para que el cambio sea visible y reversible.
- **Versiones del diseño:** las pantallas de la versión 3 se agregaron en una sección separada de Figma, sin modificar las anteriores, para conservar la evolución v1 → v2 → v3.

**Evidencia:** historial de commits de [`tercera-entrega`](https://github.com/hermensdiaz/Redise-o-de-Ven-al-Centro-y-Gana/commits/tercera-entrega) · [Pantallas](../../design/screens.md).
