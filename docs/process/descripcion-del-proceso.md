# Descripción del proceso

## Metodología

El equipo trabajó con **Scrum híbrido**: sprints como en Scrum, pero con documentación formal de requisitos como en la ingeniería de software tradicional (RF, RNF, historias de usuario y control de cambios). Las herramientas están en [Metodología de trabajo y herramientas](-Evidencias.md).

| Elemento de Scrum | Cómo se aplicó |
|---|---|
| Sprint | Un sprint por entrega, de aproximadamente un mes |
| Backlog | Issues de GitHub con la plantilla de tarea (TAR-###), agrupados en un milestone por entrega |
| Reunión del equipo | Una vez por semana en Discord, dirigida por Hermen |
| Revisión del sprint | La entrega de cada sprint al profesor |
| Retrospectiva | El [contraste entre entregas](contraste-primera-segunda-entrega.md) y la [evolución del producto](../evolucion-del-producto.md) |

## Sprints

| Sprint | Periodo | Objetivo |
|---|---|---|
| 1 | Septiembre de 2026 | Prueba de campo en el sitio actual, propuesta y requisitos v1.0 |
| 2 | Octubre de 2026 | Corregir los requisitos con el feedback, historias de usuario, priorización y diseño en Figma (v1 y v2) |
| 3 | Noviembre de 2026 | Comparar requisitos y diseño, diseño v3, revisión de la redacción y prueba de usabilidad |

## Roles

| Integrante | Rol | Responsabilidades principales |
|---|---|---|
| Hermen Steven Diaz Euan | Líder del proyecto | Dirige las reuniones, asigna las tareas y prepara el prototipo |
| Erick Eduardo Bolaños Gonzáles | AI Manager | README, evolución del producto, métrica de contribución y revisión de requisitos |
| Eduardo Alberto Peniche Moreno | Chief of Agents | Bitácoras, acuerdos y tareas; presentación del antes y después |
| Andrew Abimael Gonzalez Kantun | Integrante | Requisitos, competencias, referencias y video |
| Jacqueline Alessandra Ac Yam | Integrante | Requisitos y correcciones de diseño en Figma |
| Manuel Emiliano Canche Pacheco | Integrante | Requisitos y su revisión |

## Flujo de trabajo

1. En la reunión semanal se acuerdan las tareas y se registran como issues `[TAR-###]` con responsable, revisor, fecha límite y criterios de aceptación.
2. Cada integrante trabaja en una rama `feature/<issue>_<tema>_<nombre>` creada desde la rama de la entrega (`segunda-entrega`, `tercera-entrega`).
3. Los commits siguen Conventional Commits (`docs:`, `fix:`, `chore:`).
4. El cambio se sube con un pull request hacia la rama de la entrega, donde se revisa antes de fusionarse.
5. Al fusionarse, el issue se cierra y cuenta para la [métrica de contribución](metricas.md).

```mermaid
flowchart LR
    A["Reunión semanal<br>en Discord"] --> B["Issue TAR-###<br>con responsable"]
    B --> C["Rama feature/"]
    C --> D["Pull request"]
    D --> E["Revisión"]
    E -->|Aprobado| F["Fusión en la rama<br>de la entrega"]
    E -->|Cambios| C
    F --> G["Issue cerrado"]
```

## Criterio de terminado

Una tarea se considera terminada cuando:

- El producto está en la ruta indicada en el issue, dentro de la rama de la entrega.
- Cumple los criterios de aceptación del issue.
- El pull request fue revisado y fusionado.
- El issue está cerrado.

## Seguimiento

- **Issues y milestones:** muestran qué tareas están abiertas, quién las tiene y cuándo vencen.
- **Bitácoras y acuerdos:** en `process/`, con las plantillas de `templates/`.
- **Asesoría externa:** las observaciones de César Rodríguez se usaron como herramienta de apoyo para revisar la redacción de los requisitos y de la encuesta; las decisiones las tomó el equipo ([comentarios y feedback](../comentarios-y-feedback/feedback-cesar-rodriguez.md)).
- **Métrica de contribución:** reparte el 100 % de cada entrega según las tareas asignadas y terminadas.

## Ajustes al proceso

Durante el proyecto el equipo ajustó su forma de trabajar para mantener el repositorio ordenado:

| Situación | Ajuste |
|---|---|
| Los issues de la tercera entrega tenían tareas repetidas o sin responsable claro | Se reorganizaron desde TAR-013, cada uno con responsable, revisor, fecha y criterios de aceptación (27/11/2026) |
| Algunos cambios llegaron a `main` antes de tiempo | Se revirtieron (#56, #57 y #136) y se acordó trabajar siempre en la rama de cada entrega |
