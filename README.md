# Ven al Centro y Gana — Rediseño del registro de participantes

Rediseño de la experiencia de usuario del registro de participantes de la aplicación web [Ven al Centro y Gana](https://venalcentroygana.com/), una dinámica de **CANACO SERVYTUR Mérida** para impulsar las compras en el centro de la ciudad.

Proyecto integrador de la materia **Fundamentos de Ingeniería de Software**.

## Contenido

- [Contexto](#contexto)
- [Problema](#problema)
- [Solución propuesta](#solución-propuesta)
- [Alcance](#alcance)
- [Estado del proyecto](#estado-del-proyecto)
- [Documentación](#documentación)
- [Estructura del repositorio](#estructura-del-repositorio)
- [Flujo de trabajo](#flujo-de-trabajo)
- [Equipo](#equipo)
- [Licencia](#licencia)

## Contexto

*Ven al Centro y Gana* es una dinámica en la que los clientes registran sus compras de $200 o más en comercios participantes del centro de Mérida y responden una trivia para entrar al sorteo de premios. El registro se hace desde una aplicación web, a la que se accede por URL o código QR.

## Problema

En la prueba de campo, los concursantes tuvieron dificultades para usar la aplicación actual:

- Personas de 60 a 70 años no encontraban el botón para comenzar el registro.
- El formulario de datos personales no era intuitivo, sobre todo para personas mayores de 50 años.
- Hubo demoras al seleccionar la sucursal de compra y fallas al capturar la foto del ticket.
- En celulares pequeños, los toques accidentales obligaban a reiniciar el registro.

Estas barreras hacen que algunos clientes desistan de participar antes de terminar.

## Solución propuesta

Rediseñar el flujo de registro de participantes con una interfaz mejor estructurada, instrucciones más claras y validaciones que orienten al concursante paso a paso, sin modificar la base de datos ni el backend del sistema actual.

## Alcance

El rediseño cubre el **Módulo de registro de participantes**, en 4 etapas:

| Etapa | Pantallas |
|---|---|
| 1. Registro | Inicio, ingreso con número telefónico, aviso de número no registrado, bienvenida de usuario registrado, registro de datos personales |
| 2. Datos de la compra | Selección de sucursal con buscador, monto de la compra, foto del ticket con vista previa |
| 3. Trivia | Instrucciones y 3 preguntas de opción múltiple |
| 4. Resultado | Participación confirmada o respuestas incorrectas |

**Fuera del alcance:** el panel de administración, el backend y la base de datos.

## Estado del proyecto

**Tercera entrega:** comparación entre requisitos y diseño, diseño v3, evolución del producto y evaluación de usabilidad.

| Entregable | Estado |
|---|---|
| Requisitos funcionales (RF-001 a RF-021, 22 en total) | Versión 2.0, redacción revisada |
| Requisitos no funcionales (RNF-001 a RNF-013) | Versión 2.0, redacción revisada |
| Historias de usuario (HU-001 a HU-021) | Versión 2.0 |
| Diagrama de casos de uso | Versión 2.0 |
| Prototipo de interfaces en Figma | Versión 3 (estados de flujos alternos) |
| Validación del diseño v2 con el cliente | Aprobada por César |
| Comparación entre requisitos y diseño | Terminada |
| Evolución del producto (1ra a 3ra entrega) | Terminada |
| Competencias de la tercera entrega | Terminadas |
| Métricas y prueba de usabilidad (subir un ticket) | [Terminadas](docs/metrics/resultados-usabilidad.md) |
| Presentación del antes y después | [Terminada](https://canva.link/vqw8n6txpe6bvb3) |
| Video de la tercera entrega | En proceso |

## Documentación

| Documento | Descripción |
|---|---|
| [Usuarios](docs/users/usuarios.md) | Usuarios primarios, secundarios y potenciales, personas y escenarios |
| [Propuesta de valor](docs/value-proposition/propuesta-de-valor.md) | Necesidad, comparación con el sistema actual y por qué el rediseño funciona mejor |
| [Requisitos funcionales](docs/requirements/functional) | RF-001 a RF-021 |
| [Requisitos no funcionales](docs/requirements/non-functional) | RNF-001 a RNF-013 |
| [Priorización de requisitos](docs/requirements/priorizacion-requisitos.md) | Priorización MoSCoW y orden de implementación |
| [Control de cambios de requisitos](docs/requirements/cambios-segunda-entrega.md) | Requisitos nuevos y modificados en la segunda entrega |
| [Comparación entre requisitos y diseño](docs/requirements/comparacion-requisitos-diseno.md) | Qué requisitos se diseñaron y cuáles no |
| [Listado final de requisitos](docs/requirements/listado-final-requisitos.md) | RF y RNF con su cobertura en el prototipo y en la prueba |
| [Evolución del producto](docs/evolucion-del-producto.md) | Cómo cambiaron los requisitos y el diseño de la primera a la tercera entrega, y por qué |
| [Historias de usuario](docs/user-stories) | HU-001 a HU-021, con criterios de aceptación |
| [Diagrama de casos de uso](docs/UML) | Versión 2.0 (PlantUML) y versión 1.0 (PDF) |
| [Diseño de interfaces](docs/design) | Prototipo en Figma (v2 y v3), pantallas y guía de diseño |
| [Descripción del proceso](docs/process/descripcion-del-proceso.md) | Metodología, sprints, roles, flujo de trabajo y criterio de terminado |
| [Resultados de la prueba de usabilidad](docs/metrics/resultados-usabilidad.md) | Resultados, hallazgos y conclusiones de la prueba con 35 participantes, más 2 de 60 años o más |
| [Proceso](docs/process) | Evidencias, métrica de contribución individual, [contraste entre entregas](docs/process/contraste-primera-segunda-entrega.md) y [to do de la segunda entrega](docs/process/to-do-segunda-entrega.md) |
| [Competencias](docs/competencies) | Competencias genéricas y específicas de cada entrega |
| [Comentarios y feedback](docs/comentarios-y-feedback/feedback-cesar-rodriguez.md) | Observaciones de la asesoría externa y correcciones aplicadas |
| [Registro de prompts](docs/prompts) | Prompts dados al agente de IA, separados por entrega |
| [Referencias](docs/bibliography/Referencias.md) | Bibliografía consultada |
| [Video](docs/video) | Enlace al video de la entrega |

## Estructura del repositorio

```
.
├── .github/
│   ├── ISSUE_TEMPLATE/               # Plantilla de issues para tareas
│   ├── workflows/                    # Revisión automática de marcadores de conflicto
│   └── pull_request_template.md
├── docs/
│   ├── UML/                          # Diagrama de casos de uso v2 (PlantUML, PNG, SVG) y v1 (PDF)
│   ├── bibliography/                 # Referencias
│   ├── comentarios-y-feedback/       # Feedback del revisor y correcciones aplicadas
│   ├── competencies/
│   │   ├── generic-competencies/     # Competencias genéricas
│   │   └── specific-competencies/    # Competencias específicas
│   ├── design/
│   │   ├── screens/                  # Capturas de las pantallas del prototipo
│   │   ├── design-guide.md           # Guía de diseño (colores, tipografía, componentes)
│   │   └── screens.md                # Flujo y matriz de pantallas
│   ├── metrics/                      # Métricas y resultados de la prueba de usabilidad
│   ├── process/                      # Descripción del proceso, evidencias, métrica de contribución y contraste entre entregas
│   ├── prompts/                      # Registro de prompts dados al agente de IA
│   │   ├── second-delivery/          # Prompts de la segunda entrega
│   │   └── third-delivery/           # Prompts de la tercera entrega
│   ├── requirements/
│   │   ├── functional/               # RF-001 a RF-021
│   │   ├── non-functional/           # RNF-001 a RNF-013
│   │   ├── cambios-segunda-entrega.md   # Control de cambios de requisitos
│   │   ├── priorizacion-requisitos.md   # Priorización MoSCoW
│   │   ├── comparacion-requisitos-diseno.md  # Qué se diseñó y qué no
│   │   └── listado-final-requisitos.md  # Cobertura final de RF y RNF
│   ├── user-stories/                 # HU-001 a HU-021
│   ├── users/                        # Usuarios, personas y escenarios
│   ├── value-proposition/            # Propuesta de valor
│   ├── video/                        # Enlace al video
│   └── evolucion-del-producto.md     # De la 1ra a la 3ra entrega
├── process/
│   ├── agreements/                   # Acuerdos del equipo (ACU-###)
│   ├── logs/                         # Bitácoras de reuniones
│   └── tasks/
│       ├── active/                   # Tareas en curso (TAR-###)
│       └── completed/                # Tareas terminadas
├── prototype/                        # Enlace al prototipo, encuesta, resultados y presentación final
├── templates/                        # Plantillas de acuerdo, bitácora y tarea
└── README.md
```

## Flujo de trabajo

El equipo trabaja con **Scrum híbrido**: un sprint de aproximadamente un mes por entrega, una reunión semanal en Discord dirigida por Hermen y las tareas registradas como issues `TAR-###`. El detalle está en la [descripción del proceso](docs/process/descripcion-del-proceso.md).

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

### Ramas

| Rama | Uso |
|---|---|
| `main` | Versión estable entregada |
| `segunda-entrega` | Trabajo de la segunda entrega |
| `tercera-entrega` | Trabajo de la tercera entrega |
| `feature/<issue>_<tema>_<nombre>` | Una tarea, creada desde la rama de la entrega |

Los cambios se integran a la rama de la entrega mediante pull request, con revisión antes de fusionarse. El workflow de GitHub Actions revisa que no queden marcadores de conflicto sin resolver.

### Convención de commits

Se usa [Conventional Commits](https://www.conventionalcommits.org/es/v1.0.0/):

```
<tipo>(<alcance opcional>): <descripción en minúsculas>
```

| Tipo | Uso |
|---|---|
| `feat` | Nueva funcionalidad o nuevo artefacto |
| `fix` | Corrección de un error |
| `docs` | Cambios en la documentación |
| `refactor` | Reorganización sin cambio de contenido |
| `chore` | Mantenimiento (configuración, plantillas, limpieza) |

Ejemplo: `docs(requirements): agregar priorización de requisitos con MoSCoW`

### Tareas y reuniones

- El equipo se reúne una vez por semana en Discord para revisar avances y acordar tareas.
- Cada tarea se registra como issue con la [plantilla de tarea](.github/ISSUE_TEMPLATE/tarea.md), con responsable, fecha límite y criterios de aceptación, dentro del milestone de la entrega.
- Los acuerdos y las bitácoras de reunión se documentan en `process/`, con las plantillas de `templates/`.

## Equipo

| Integrante | Rol |
|---|---|
| Hermen Steven Diaz Euan | Líder del proyecto · Orquestador de agentes de IA |
| Jacqueline Alessandra Ac Yam | Integrante |
| Adriana Esmeralda Arguelles Pool | Integrante |
| Erick Eduardo Bolaños Gonzáles | Integrante · AI Manager |
| Manuel Emiliano Canche Pacheco | Integrante |
| Andrew Abimael Gonzalez Kantun | Integrante |
| Eduardo Alberto Peniche Moreno | Integrante · Chief of Agents |

**Cliente:** CANACO SERVYTUR Mérida.

### Participación individual (tercera entrega y acumulado)

Tareas TAR-013 a TAR-030 del milestone [Tercera entrega](https://github.com/hermensdiaz/Redise-o-de-Ven-al-Centro-y-Gana/milestone/1). El método y el detalle están en la [métrica de contribución individual](docs/process/metricas.md).

| Integrante | 3ra entrega | Acumulado (3 entregas) |
| :--- | :---: | :---: |
| Hermen Steven Diaz Euan | 16.67 % | 16.67 % |
| Erick Eduardo Bolaños Gonzáles | 16.67 % | 16.67 % |
| Andrew Abimael Gonzalez Kantun | 16.67 % | 16.67 % |
| Manuel Emiliano Canche Pacheco | 16.67 % | 16.67 % |
| Eduardo Alberto Peniche Moreno | 16.67 % | 16.67 % |
| Jacqueline Alessandra Ac Yam | 16.67 % | 16.67 % |
| **Total** | **100 %** | **100 %** |

### Participación individual (segunda entrega)

Tareas asignadas desde el issue [#38](https://github.com/hermensdiaz/Redise-o-de-Ven-al-Centro-y-Gana/issues/38) "Arreglar requisitos" (19 de octubre de 2026) a la fecha. El detalle está en la [métrica de contribución individual](docs/process/metricas.md).

| Integrante | % de participación |
| :--- | :---: |
| Hermen Steven Diaz Euan | 16.67 % |
| Erick Eduardo Bolaños Gonzáles | 16.67 % |
| Andrew Abimael Gonzalez Kantun | 16.67 % |
| Manuel Emiliano Canche Pacheco | 16.67 % |
| Eduardo Alberto Peniche Moreno | 16.67 % |
| Jacqueline Alessandra Ac Yam | 16.67 % |
| Adriana Esmeralda Arguelles Pool | 0 % |
| **Total** | **100 %** |

## Licencia

Proyecto académico sin licencia de uso definida. La marca y los materiales de la campaña *Ven al Centro y Gana* pertenecen a sus titulares.
