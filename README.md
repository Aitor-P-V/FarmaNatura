# FarmaNatura — Plataforma Web de Promoción y Venta de Parafarmacia

Aplicación web interactiva desarrollada con tecnologías estándar nativas (**HTML5 semántico**, **CSS3 Mobile-First** y **JavaScript Vanilla**) orientada a la promoción, consulta y venta online de productos de farmacia y parafarmacia (dermocosmética, higiene personal, cuidado infantil y bienestar cotidiano).

> **Aviso importante:** La información mostrada en esta web y las recomendaciones generadas por el asistente inteligente tienen carácter exclusivamente orientativo e informativo sobre cuidado personal y parafarmacia; en ningún caso sustituyen el consejo de un farmacéutico o profesional sanitario.

---

## 1. Tabla Técnica de Planificación

| Requisito | Descripción del Requisito | Respuesta del Alumno |
| :--- | :--- | :--- |
| **Temática** | Define de manera clara la temática sobre la que desarrollarás tu web. | Comercio electrónico y escaparate promocional de productos de farmacia y parafarmacia (dermocosmética, higiene, cuidado infantil y bienestar). |
| **Objetivo** | Establece los objetivos funcionales que esperas alcanzar con tu aplicación interactiva. | Presentar un catálogo comercial filtrable y buscable en tiempo real, comparar promociones en tabla, gestionar un resumen/carrito interactivo, validar consultas o pedidos mediante formulario accesible y ofrecer orientación de rutinas mediante Gemini API. |
| **Target** | Público objetivo (edad, sector profesional, intereses, etc.). | Adultos y familias (25–65 años) interesados en el cuidado dermatológico, la higiene diaria, el bienestar y la compra cómoda de ofertas de parafarmacia. |
| **Alcance** | Determina el alcance conceptual del proyecto (local, nacional o mundial). | Nacional (España, con catálogo adaptado a envíos y promociones en territorio nacional). |
| **Nombre del sitio** | Define un título comercial y atractivo para tu aplicación. | **FarmaNatura** |
| **Logo del sitio** | Elige o diseña un logotipo que represente la identidad visual de tu web. | `./assets/logo.svg` (emblema hexagonal geométrico en verde salvia con cruz farmacéutica blanca y núcleo ámbar). |
| **Paleta de colores** | Define tu paleta de colores (Material Palette). | Primario: Verde salvia (`#1B7A6E`), Primario oscuro (`#135A51`), Secundario: Azul clínico (`#2B6CB0`), Acento/Oferta: Ámbar cálido (`#D97706`), Fondo claro (`#F8FAFC`), Texto principal (`#0F172A`). |
| **Nombre y URL API externa** | Endpoint o servicio API público que consumirá la aplicación. | **Gemini API** — `https://generativelanguage.googleapis.com/v1beta` (método `generateContent` para recomendaciones orientativas de rutinas y cuidado). |
| **Tipografía principal** | Elegir la tipografía para los títulos y encabezados (fuente y tamaños sugeridos). | `Montserrat` — H1: `2rem` (32px), H2: `1.5rem` (24px), H3: `1.125rem` (18px). |
| **Tipografía secundaria** | Elegir la tipografía para los textos de párrafo y cuerpo de contenido. | `Open Sans` — Tamaño base de párrafo: `1rem` (16px). |
| **Repositorio GitHub** | Enlace URL del repositorio público en GitHub. | https://github.com/Aitor-P-V/FarmaNatura.git |
| **Despliegue Vercel** | Enlace URL público de la aplicación operativa en Vercel. | `https://farmanatura.vercel.app` *(actualizar tras desplegar en Tarea #5)* |

---

## 2. Arquitectura y Estructura de Archivos

El proyecto sigue una organización modular limpia separando marcado, estilos, lógica JavaScript y recursos gráficos:

```text
farmanatura/
├── index.html                  # Estructura semántica HTML5, tabla de ofertas y formulario
├── README.md                   # Documentación técnica del proyecto
├── css/
│   └── styles.css              # Variables CSS (:root), diseño Mobile-First, Grid y Flexbox
├── js/
│   ├── main.js                 # Inicialización, controles de vista/accesibilidad y colapso
│   ├── catalog.js              # Filtrado/búsqueda en tiempo real y gestión del carrito
│   └── gemini.js               # Consumo asíncrono de Gemini API (fetch, async/await, try/catch)
└── assets/
    ├── logo.svg                # Logotipo vectorial e icono de pestaña (favicon)
    ├── boceto-mobile.png       # Boceto de arquitectura visual Mobile-First
    └── boceto-desktop.png      # Boceto de arquitectura visual Escritorio