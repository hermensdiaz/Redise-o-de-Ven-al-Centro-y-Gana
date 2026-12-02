# Resultados de la prueba de usabilidad: subir un ticket

## Cómo se aplicó

- **Qué se probó:** el [prototipo funcional](../../prototype/prototype.md) publicado en Netlify, basado en el diseño v3, con la tarea de registrarse y subir un ticket de compra.
- **Instrumento:** el cuestionario de [métricas de usabilidad](usability-metrics.md) en [Google Forms](../../prototype/survey/survey.md), contestado por cada participante al terminar.
- **Fechas:** del 30 de noviembre al 1 de diciembre de 2026.
- **Participantes:** 35 personas menores de 50 años. Además, 2 participantes de 60 años o más contestaron el cuestionario; sus resultados se presentan por separado en [Participantes de 60 años o más](#participantes-de-60-años-o-más), porque son el grupo que dio origen al proyecto y sus resultados son muy distintos a los del resto.
- **Gráficas:** los [resultados por pregunta y la comparación con la primera serie de observaciones en campo](../../prototype/survey/) están en `prototype/survey/`.

| Perfil | Participantes |
|---|:-:|
| Menos de 20 años | 23 (66 %) |
| 20 a 29 años | 10 (29 %) |
| 40 a 49 años | 2 (6 %) |
| Usan apps en el celular todos los días | 31 (89 %) |

## Resultados por etapa

| Etapa | Resultado | Oportunidad de mejora |
|---|---|---|
| Inicio: encontrar "Comenzar" | 32 de 35 (91 %) lo encontraron de inmediato y los 35 lo encontraron | 3 tardaron un rato en verlo |
| Número de celular | 34 de 35 (97 %) lo escribieron a la primera | 1 vio un error y lo corrigió |
| Datos personales | 33 de 35 (94 %) llenaron todo a la primera | 2 vieron un error y lo corrigieron |
| Elegir la sucursal (1 a 5) | Promedio 4.26; 71 % de acuerdo (4 o 5) | 3 participantes (9 %) en desacuerdo (1 o 2) y 7 (20 %) neutrales. Es la etapa con menor porcentaje de acuerdo |
| Foto del ticket | 32 de 35 (91 %) la subieron a la primera | 2 tuvieron que repetirla y 1 no pudo subirla |
| Trivia | 30 de 35 (86 %) terminaron sin problema | 3 abandonaron (9 %) y 2 tuvieron que buscar el botón |
| Registro completo | 34 de 35 (97 %) lo terminaron; 23 (66 %) en menos de 3 minutos | 1 no lo terminó |

**Problemas reportados** (pregunta 8, se podía marcar más de uno):

| Problema | Participantes |
|---|:-:|
| Se reinició el registro y perdí mis datos | 7 (20 %) |
| Toqué un botón por accidente | 1 (3 %) |
| La página tardó en cargar y no supe si funcionaba | 1 (3 %) |
| Ninguno | 27 (77 %) |

23 de 35 participantes (66 %) hicieron todo el registro sin ningún tropiezo en ninguna etapa.

**Satisfacción** (1 = nada de acuerdo, 5 = totalmente de acuerdo):

| Frase | Promedio | De acuerdo (4 o 5) | En desacuerdo (1 o 2) |
|---|:-:|:-:|:-:|
| Fue fácil participar | 4.29 | 80 % | 11 % |
| Los mensajes de error me dijeron cómo corregir | 4.20 | 77 % | 14 % |
| Confío en que mi participación quedó registrada | 4.31 | 86 % | 9 % |
| Siempre supe cuál era el siguiente paso | 4.34 | 83 % | 9 % |

**Por edad, "Fue fácil participar":** menos de 20 años, 4.78; de 20 a 29, 3.50; de 40 a 49, 2.50.

## Participantes de 60 años o más

Los 2 participantes de 60 años o más tuvieron una experiencia muy distinta a la del resto:

| Etapa | Participante 1 | Participante 2 |
|---|---|---|
| Uso de apps | Todos los días | Casi nunca |
| Encontrar "Comenzar" | No lo encontró | No lo encontró |
| Número de celular | A la primera | A la primera |
| Datos personales | Vio un error y no supo corregirlo | Vio un error y no supo corregirlo |
| Sucursal (1 a 5) | 1 | 4 |
| Foto del ticket | No pudo subirla | A la primera |
| Trivia | La abandonó | Terminó sin problema |
| Registro completo | No lo terminó | Más de 5 minutos |
| Problemas | Tocó un botón por accidente | Tocó un botón por accidente |
| "Fue fácil participar" (1 a 5) | 2 | 3 |

Con 2 personas no se puede sacar una conclusión firme, pero sus dificultades coinciden con las que se vieron en la prueba de campo del sitio actual: no encontrar el botón para empezar y no entender el formulario.

## Contra las métricas de los requisitos

| Requisito | Meta | Resultado (35 participantes) | ¿Cumple? |
|---|---|---|:-:|
| RNF-010: mensajes de error | 90 % corrige el error al primer intento | Los 3 participantes que vieron un error lo corrigieron (100 %). Los 2 de 60 años o más no supieron corregirlo | Sí, salvo en el grupo de 60 o más |
| RNF-013: indicador de carga | 0 concursantes con dudas durante una espera | 1 no supo si la página estaba funcionando | No |
| RF-011: foto del ticket | 95 % de fotos legibles (lo revisa el administrador) | 91 % la subió a la primera; la legibilidad no se puede medir con el cuestionario | No se midió |
| RNF-005: botón principal en menos de 2 s | 95 % | 91 % encontró "Comenzar" de inmediato; el tiempo no se midió | No se midió |
| RF-012: entender las reglas de la trivia | 90 % explica las 3 reglas | El cuestionario no lo pregunta | No se midió |

## Hallazgos

El objetivo de una prueba de usabilidad es encontrar lo que todavía se puede mejorar. Por eso esta sección presenta primero lo que el rediseño logró frente al sitio actual y después las oportunidades de mejora que salieron de la prueba.

### Lo que mejoró respecto al sitio actual

Los problemas que el equipo vio en el sitio actual durante la prueba de campo mejoraron con el rediseño. La columna del sitio actual resume lo observado en campo y la del rediseño viene de este cuestionario, así que la comparación es orientativa:

| En el sitio actual | Con el rediseño |
|---|---|
| Muchas personas no encontraban el botón para comenzar | 91 % encontró "Comenzar" de inmediato y los 35 lo encontraron |
| El formulario de datos personales no era intuitivo | 94 % llenó todos sus datos a la primera y 97 % escribió su celular bien a la primera |
| Fallaba la captura de la foto del ticket | 91 % la tomó y la subió a la primera |
| Algunos clientes desistían antes de terminar | 97 % terminó el registro, 66 % en menos de 3 minutos |

Además, 86 % confía en que su participación quedó registrada, lo que indica que la pantalla final cumple su función.

### Oportunidades de mejora

**1. Probar el diseño con más personas mayores de 50 años.** El rediseño nació porque el sitio actual no era intuitivo para personas mayores de 50 años, pero 95 % de los participantes tiene menos de 30. Los 2 participantes de 60 años o más no encontraron "Comenzar" y no supieron corregir el error en sus datos. Hace falta una prueba con más personas de ese grupo para confirmar si el diseño les funciona.

**2. Conservar los datos al volver a participar.** 7 participantes (20 %) dicen que el registro se reinició y perdieron lo que habían escrito. Un comentario lo explica: al fallar la trivia hay que volver al inicio y escribir todo otra vez. Otro participante empezó el registro, se cambió a "Registrarme por primera vez" y tuvo que poner sus datos de nuevo. Parte de esto puede ser una limitación del prototipo, que no guarda lo escrito, pero el diseño no deja claro qué pasa con los datos al volver a participar.

**3. Hacer más claros los mensajes de error.** Todos los participantes menores de 50 años que vieron un error lo corrigieron, pero "Los mensajes de error me dijeron cómo corregir" es la frase con más desacuerdo (14 %), y los 2 participantes de 60 años o más no supieron corregir sus datos.

**4. Revisar la selección de sucursal.** 9 % no encontró su sucursal con facilidad y 20 % dio una calificación neutral. El cuestionario no pregunta por qué, así que no sabemos si es la lista, el buscador o el nombre de las sucursales.

**5. Entender por qué se abandona la trivia.** 3 personas (9 %) la abandonaron y 2 tuvieron que buscar el botón para continuar. Como no hay una pregunta abierta en esa etapa, no sabemos si fue por las preguntas, por el botón o por el reinicio del punto 2.

### Limitaciones de la prueba

- Todo es autorreportado: el tiempo se eligió por rangos y nadie observó a los participantes, así que las metas en segundos (RNF-005) y las de legibilidad (RF-011) y comprensión (RF-012) no se pudieron medir.
- El documento de métricas no fija una meta para cada pregunta, por lo que la única forma de calificar los resultados es contra las métricas de los RF y RNF.
- La pregunta 6 dice "Terminar trivia", pero en el diseño v3 la pregunta 2 tiene "Siguiente pregunta"; esto puede confundir al contestar.
- Las preguntas de "especifique" son opcionales y casi nadie las respondió con detalle (25 de 35 vacías en la pregunta 2).

## Conclusiones

1. El diseño v3 funciona para personas jóvenes que usan el celular a diario: 97 % termina el registro, todos encuentran el botón para comenzar y la satisfacción promedio está por encima de 4 de 5.
2. Falta confirmar los resultados con el usuario que dio origen al proyecto (mayores de 50 años): los 2 participantes de 60 años o más tuvieron las mismas dificultades que se vieron en el sitio actual.
3. Las mejoras con más impacto son: conservar los datos al volver a participar o al cambiar a "Registrarme por primera vez", hacer más claros los mensajes de error para personas mayores y revisar la selección de sucursal.
4. Un participante sugirió poder subir la foto del ticket desde la galería y no solo tomarla. Hoy RF-011 solo permite la cámara; vale la pena evaluarlo.
5. Para una siguiente prueba: incluir al menos 5 personas mayores de 50 años, observar a los participantes para medir tiempos y fijar una meta para cada pregunta antes de aplicar el cuestionario.
