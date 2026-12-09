# Web Optimización

Página de captación para un servicio de corrección y optimización técnica de webs: auditoría gratis y paquete de $250 USD.
En español (`/`) y en inglés (`/en/`). HTML, CSS y JavaScript, sin dependencias ni compilación.

## Verla en tu ordenador

```
python -m http.server 8766
```

Abre http://localhost:8766.

## Antes de publicar

Estos datos son provisionales. Búscalos y cámbialos **en los dos idiomas**:

| Busca | Cámbialo por | Dónde está |
|---|---|---|
| `https://web-optimizacion.vercel.app` | Tu dominio, cuando lo tengas | `index.html`, `en/index.html`, `robots.txt`, `sitemap.xml` |
| `hola@example.com` | Tu correo | `index.html`, `en/index.html`, `privacidad.html`, `en/privacy.html`, `js/main.js` |
| `TU_ID` en `formspree.io/f/TU_ID` | El código de tu formulario | `index.html`, `en/index.html` (no lo cambies en `js/main.js`) |
| `Web Optimización` | El nombre de tu negocio | Todos los `.html`, `img/compartir-*.png` y `marca/logo-*.svg` |
| Textos entre `[corchetes]` | Tus datos legales | `privacidad.html`, `en/privacy.html` |

Comprueba también que puedes cumplir lo que la página promete: plazo de 5 a 10 días laborables, copia de seguridad previa
e informe de antes y después.

## Archivos

- `index.html` y `en/index.html`: la página en español y en inglés, con sus metadatos y datos estructurados.
- `css/estilos.css`: estilos. Los colores y las letras están al principio.
- `js/main.js`: menú móvil, animaciones, comparador, simulación de carga, cálculo de la inversión y formulario. Los mensajes de cada idioma están al principio.
- `privacidad.html` y `en/privacy.html`: borrador de la política de privacidad.
- `404.html`: página de error, con los dos idiomas.
- `vercel.json`: añade la barra final a las direcciones (`/en` pasa a `/en/`).
- `img/`: iconos e imágenes para redes sociales.
- `marca/`: logo en color y en blanco, y símbolo para perfiles (`simbolo-512.png`).
- `fuentes/`: letra Gabarito y su licencia libre (OFL).

### Idiomas

Cada idioma es una página propia, para que Google pueda mostrar las dos. Si cambias un texto, cámbialo en ambas.
La solicitud incluye el campo `idioma` (`es` o `en`), así sabes en qué idioma responder.

## Marca

- **Símbolo:** una W cuya segunda mitad es un ✓. De roto a arreglado, en una sola letra. El ✓ siempre va en naranja.
- **Lema:** "Tu web, arreglada." / "Your website, fixed."
- **Colores:** azul `#2733f0`, tinta `#0d1050`, naranja `#ff8347` y hielo `#e9edff`. El rosa y las flores son de la floristería de ejemplo, no de la marca.
- **Letra:** Gabarito, en peso 800 para titulares.
- **Tono:** frases cortas y palabras normales. Si un término técnico no ayuda al cliente, no va.
- **Uso del logo:** `logo-color.svg` sobre fondo claro y `logo-blanco.svg` sobre azul o tinta. No cambies sus colores ni lo inclines.

## Despliegue

### 1. Formulario

1. Crea una cuenta en [Formspree](https://formspree.io) y un formulario nuevo.
2. Copia su código y ponlo en lugar de `TU_ID` en `index.html` y `en/index.html`.
3. Con la web publicada, envía una solicitud de prueba y comprueba que llega a tu correo.

Mientras no cambies `TU_ID`, el formulario avisa de que no está conectado y no envía nada.
Sirve cualquier otro servicio que acepte un `POST` de formulario y responda con un código 2xx.

### 2. Hosting

La web está publicada en Vercel: https://web-optimizacion.vercel.app. Para que cada cambio en `main` se publique solo:

1. En https://github.com/apps/vercel, da acceso a este repositorio.
2. En el proyecto de Vercel, conecta el repositorio en "Settings", "Git". No necesita comando de compilación.

La página debe estar en la raíz del dominio: el enlace de `404.html` apunta a `/`.

### 3. Dominio

1. Compra el dominio y añádelo en la configuración de dominios del hosting.
2. Crea en tu registrador los registros DNS que te indique.
3. Activa HTTPS y elige una sola versión, con o sin `www`. Debe ser la misma que pusiste en los archivos.

### 4. Google Search Console

1. En [Search Console](https://search.google.com/search-console), añade una propiedad de tipo "Dominio" y verifícala con el registro TXT que te da.
2. En "Sitemaps", envía `sitemap.xml`.
3. En "Inspección de URLs", escribe la dirección de cada idioma (`/` y `/en/`) y pide la indexación.
4. Revisa los datos estructurados en el [validador de Schema.org](https://validator.schema.org).

### 5. Analítica

1. Crea una propiedad en [Google Analytics](https://analytics.google.com) y pega su etiqueta antes de `</head>` en `index.html` y `en/index.html`.
2. Cada solicitud enviada se registra como `generate_lead`. Márcalo como evento clave.
3. Google Analytics usa cookies. Según el país de tus visitantes, necesitarás pedir consentimiento antes de cargarlo. Actualiza también la política de privacidad en los dos idiomas.

Al terminar, mide la página en [PageSpeed Insights](https://pagespeed.web.dev). Vendes velocidad: tu web es la primera prueba.

## Decisiones

### Diseño

- **La portada enseña el servicio.** El visitante arrastra el comparador y ve la misma web, inventada, antes y después.
- **El precio es lo más grande de la oferta**, junto a la lista de lo que incluye.
- **Cada color tiene una función:** azul para la marca y naranja para el ✓ y las acciones.
- **Cada problema tiene su dibujo**, que pasa de roto a arreglado. El visitante puede volver a verlo con un interruptor.
- **La simulación de carga dura lo que dice:** 8,2 y 1,9 segundos reales. Es un ejemplo y así se indica.
- **El movimiento cuenta una sola idea, de roto a arreglado.** Cada animación empieza cuando el visitante llega a ella y se desactiva si prefiere menos movimiento.

### Textos y conversión

- Primero va lo gratis y después el precio, que está visible desde la portada.
- Los botones del paquete y de los servicios dejan marcada esa opción en el formulario.
- El cálculo de la inversión usa la cifra del propio visitante, sin prometer resultados.
- Las preguntas frecuentes responden a las dudas incómodas: si sube el precio, si hace falta más trabajo y si se garantiza el primer puesto.
- No hay opiniones, cifras de clientes ni urgencias inventadas. Cuando tengas opiniones reales y con permiso, añádelas después de la simulación de carga.

### SEO técnico

- Un solo `H1`, encabezados en orden, título y descripción pensados para el clic, URL canónica, Open Graph y Twitter Cards.
- Datos estructurados `ProfessionalService` con dos `Offer` (0 y 250 USD). No incluyen valoraciones, porque aún no hay opiniones reales.
- Las dos versiones se enlazan con `hreflang`, y cada una tiene su URL canónica.
- `sitemap.xml`, `robots.txt` y página 404 propia.

### Rendimiento y accesibilidad

- Sin librerías ni servicios externos. La letra (34 KB) se sirve desde la propia web.
- Ilustraciones SVG, con medidas fijas y `loading="lazy"` fuera de la portada.
- El comparador también se maneja con las flechas del teclado.
- Enlace para saltar al contenido, foco visible, etiquetas en todos los campos y errores asociados a cada uno.
- Sin JavaScript se puede leer todo, navegar y enviar el formulario.
