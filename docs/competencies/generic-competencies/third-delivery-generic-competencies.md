# Generic Competencies — Third Delivery

**Competencias genéricas desarrolladas en la tercera entrega**

Las siguientes competencias transversales se fortalecieron durante la tercera entrega del proyecto **«Ven al Centro y Gana»**, cuyo objetivo es el proceso de desarrollo del producto: requisitos, diseño y pruebas. Para cada una se argumenta **cómo se promovió** mediante actividades específicas del proyecto y **dónde está la evidencia** en el repositorio.

> Las competencias de las entregas anteriores se conservan en [competencias genéricas.md](<competencias genéricas.md>) (primera entrega) y [second-delivery-generic-competencies.md](second-delivery-generic-competencies.md) (segunda entrega).

---

## 1. Pensamiento crítico aplicado a la planeación

**Descripción:** Capacidad de evaluar un plan de trabajo, reconocer cuándo no conduce al objetivo y replantearlo con argumentos.

**Cómo se promovió:**
- **Análisis de la lista de cotejo:** el equipo revisó cada indicador de la tercera entrega y lo comparó con lo que ya existía en el repositorio, para separar lo que solo había que actualizar de lo que nunca se había hecho.
- **Primer plan y su revisión:** a partir de ese análisis se generaron 46 tareas como issues (#63 a #108). Al revisarlas, el equipo concluyó que eran demasiado pequeñas y no tenían una dirección común, por lo que las cerró como *no planeadas*.
- **Replanteamiento:** el trabajo se reorganizó alrededor de una sola ruta: **diseño del prototipo → verificación contra los requisitos → prueba con usuarios → ajustes**. Así cada actividad responde al objetivo de la entrega.

**Evidencia:** issues [#63 a #108](https://github.com/hermensdiaz/Redise-o-de-Ven-al-Centro-y-Gana/issues?q=is%3Aissue+milestone%3A%22Tercera+entrega%22) del milestone *Tercera entrega* (cerrados como no planeados) · [Registro de prompts](../../prompts/README.md).

---

## 2. Capacidad de análisis y síntesis

**Descripción:** Capacidad de revisar un volumen grande de información y resumirla en conclusiones claras y verificables.

**Cómo se promovió:**
- **Comparación entre requisitos y diseño:** se revisaron uno por uno los flujos principales y alternos de 22 requisitos funcionales y los criterios de 12 no funcionales contra 18 pantallas. El resultado se resumió en una tabla con cuatro estados (diseñado, no diseñado, diseñado sin cumplir, no aplica) y una lista final de lo que no se diseñó.
- **Hallazgos concretos:** la revisión encontró 9 flujos alternos sin pantalla en 7 RF, 2 RNF sin diseñar (RNF-001 y RNF-004), 1 RNF que no se cumple (RNF-005, contraste) y 5 inconsistencias entre el diseño y la documentación.

**Evidencia:** [Comparación entre requisitos y diseño](../../requirements/comparacion-requisitos-diseno.md).

---

## 3. Uso responsable de la inteligencia artificial

**Descripción:** Capacidad de usar la inteligencia artificial como herramienta de trabajo, reconociendo sus límites y conservando el criterio del equipo.

**Cómo se promovió:**
- **Construcción del diseño con IA:** mediante la conexión con Figma, la IA construyó las 9 pantallas de la versión 3 y los componentes reutilizables, con las variables de color y los estilos de texto que el equipo ya tenía definidos.
- **Corrección del criterio de la IA:** en la primera comparación, la IA marcó 7 requisitos como "parciales". El equipo argumentó que esos flujos solo dependían de una interacción y que podían mostrarse como pantallas estáticas. Ese criterio se adoptó y quedó escrito en el método de la comparación (paso 4).
- **Límites identificados:** permisos de edición entre cuentas de Figma, el límite de llamadas del plan gratuito y la imposibilidad de descargar imágenes desde el entorno de la IA. Por eso algunas tareas, como exportar las capturas, quedaron en manos del equipo.
- **Trazabilidad del uso de IA:** cada instrucción dada a la IA se registra junto con su resultado y su commit.

**Evidencia:** [Registro de prompts](../../prompts/README.md) · [Comparación, sección Método](../../requirements/comparacion-requisitos-diseno.md#método) · commits de la rama `tercera-entrega` firmados como coautoría con la IA.

---

## 4. Trabajo en equipo con control de versiones

**Descripción:** Capacidad de coordinar el trabajo de varias personas sobre una base común sin perder información.

**Cómo se promovió:**
- **Rama de la entrega:** se creó `tercera-entrega` partiendo del estado final de la segunda entrega. El reemplazo se hizo con un commit nuevo, sin reescribir el historial, para que ningún integrante tuviera conflictos al actualizar su copia.
- **Cambios pequeños y descritos:** cada corrección se subió en un commit propio con la convención Conventional Commits (`docs(requirements): …`, `chore: …`).
- **Verificación antes de subir:** antes de cada cambio se sincronizó la rama, para no sobrescribir el trabajo de otros integrantes.

**Evidencia:** historial de commits de [`tercera-entrega`](https://github.com/hermensdiaz/Redise-o-de-Ven-al-Centro-y-Gana/commits/tercera-entrega) · [README, sección Flujo de trabajo](../../../README.md#flujo-de-trabajo).

---

## 5. Gestión de la información y coherencia documental

**Descripción:** Capacidad de mantener la documentación de un proyecto coherente consigo misma y con el producto.

**Cómo se promovió:**
- **Corrección de afirmaciones falsas:** `screens.md` decía que la pantalla de la pregunta 2 no se había diseñado y que el diseño cubría todos los requisitos; ambas afirmaciones se corrigieron con base en la comparación.
- **Documentación de lo que ya existía:** la marca ✓ del campo de celular estaba en el diseño sin estar en ningún requisito. Se documentó en RF-004-A y en HU-004-A, con su fila en el historial de cambios.
- **Estado de cada hallazgo:** las inconsistencias se registraron con su estado (corregida o sin corregir), de modo que cualquiera puede saber qué falta.

**Evidencia:** [Pantallas y matriz de correspondencia](../../design/screens.md) · [RF-004-A](../../requirements/functional/RF-004-A.md) · [HU-004-A](../../user-stories/HU-004-A.md) · [Comparación, sección 4](../../requirements/comparacion-requisitos-diseno.md#4-inconsistencias-encontradas).
