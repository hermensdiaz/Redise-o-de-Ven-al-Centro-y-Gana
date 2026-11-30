# Prototipo funcional · Ven al Centro y Gana

Prototipo navegable del rediseño del registro, para la prueba de usabilidad de la tercera entrega. Sigue el estilo v3 del diseño en Figma (header naranja de 44 px, campos con validación, estados de error y de carga).

> **Es un prototipo académico.** No se conecta a ningún servidor: no guarda, no envía y no registra datos. Todo vive en la memoria del navegador y se borra al cerrar o recargar la página.

## Archivos

| Archivo | Contenido |
|---|---|
| `index.html` | Página única con el aviso de prototipo |
| `styles.css` | Estilos (colores, tipografía y componentes del diseño v3) |
| `app.js` | Pantallas, validaciones y simulaciones |
| `fonts/` | Poppins y Noto Sans locales, para que funcione con mala señal (licencia SIL OFL) |

## Flujo y requisitos

| Pantalla | Requisitos |
|---|---|
| Inicio con 3 pasos, "Comenzar", bases y comercios | RF-001, RF-002, RF-003 |
| Número de celular: vacío, muy corto, muy largo, no numérico, ✓ a los 10 dígitos | RF-004-A, RF-021, RNF-009, RNF-010 |
| "Verificando…" mientras se consulta el número | RNF-013 |
| Diálogo de número no registrado / "¡Hola de nuevo!" con número enmascarado | RF-005, RNF-011 |
| Registro de datos con ejemplos, resumen de errores y aviso de privacidad | RF-006, RF-007, RF-008, RF-021, RNF-002 |
| Compra: panel de sucursales con carga y búsqueda, monto mínimo de $200, foto con vista previa y repetición | RF-009, RF-010, RF-011, RF-017, RF-018, RNF-004, RNF-013 |
| Instrucciones y 3 preguntas con "Pregunta anterior" y botón deshabilitado sin respuesta | RF-012, RF-013, RF-019 |
| Resultado correcto o incorrecto, folio de ejemplo y "Registrar otra compra" | RF-014, RF-015, RF-020 |
| Diálogo "¿Quieres salir del registro?" al tocar inicio a mitad del flujo | RF-016, RNF-003 |
| Indicador "Paso X de 4" en todo el flujo | RNF-007 |

## Simulaciones (para los observadores)

| Situación | Cómo provocarla |
|---|---|
| Usuario **ya registrado** | Un número de 10 dígitos que **termine en 0** (por ejemplo, 999 955 9200) |
| Usuario **nuevo** | Cualquier otro número de 10 dígitos |
| Errores del número | Dejarlo vacío, escribir menos o más de 10 dígitos, o una letra |
| Foto demasiado pesada | Una foto de más de 5 MB |
| Trivia correcta | Elefante · Reloj · El monumento a los Niños Héroes |
| Trivia incorrecta | Cualquier otra respuesta |

- La consulta del número y la carga de sucursales tardan **1.2 s** a propósito, para mostrar los estados de carga.
- Las sucursales son de ejemplo y los enlaces de bases, comercios y aviso de privacidad abren una página de ejemplo.
- La pantalla de resultado muestra el **tiempo del registro**, medido desde "Comenzar", para la pregunta de tiempo del formulario.

## Probarlo en local

Abre `prototype/index.html` en el navegador. La cámara solo funciona por HTTPS (en Netlify) o en `localhost`.

## Desplegar en Netlify

1. En Netlify: **Add new site → Import an existing project → GitHub**, y elige este repositorio.
2. Rama: `prototipo`. Netlify lee `netlify.toml` de la raíz: publica la carpeta `prototype/` y no necesita comando de compilación.
3. En **Site configuration → Site details → Change site name**, usa un nombre que no se confunda con el sitio oficial, por ejemplo `prototipo-vacg-uady`.
4. Cada push a `prototipo` que cambie `prototype/` vuelve a publicar el sitio; los cambios solo de documentación no generan despliegue.
