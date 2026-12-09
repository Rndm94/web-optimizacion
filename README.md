# Web Optimización

Página de captación para un servicio de corrección y optimización técnica de webs: auditoría gratis y paquete de $250 USD.
HTML, CSS y JavaScript, sin dependencias ni compilación.

## Verla en tu ordenador

```
python -m http.server 8766
```

Abre http://localhost:8766.

## Antes de publicar

Estos datos son provisionales. Búscalos y cámbialos:

| Busca | Cámbialo por | Dónde está |
|---|---|---|
| `https://www.example.com` | Tu dominio | `index.html`, `robots.txt`, `sitemap.xml` |
| `hola@example.com` | Tu correo | `index.html`, `privacidad.html`, `js/main.js` |
| `TU_ID` en `formspree.io/f/TU_ID` | El código de tu formulario | `index.html` (no lo cambies en `js/main.js`) |
| `Web Optimización` | El nombre de tu negocio | `index.html`, `privacidad.html`, `404.html`, `img/compartir.png` |
| Opiniones con la etiqueta "Ejemplo" | Opiniones reales y con permiso, o borra la lista | `index.html` |
| Textos entre `[corchetes]` | Tus datos legales | `privacidad.html` |

Comprueba también que puedes cumplir lo que la página promete: plazo de 5 a 10 días laborables, copia de seguridad previa
e informe de antes y después.

## Archivos

- `index.html`: la página completa, con los metadatos y los datos estructurados.
- `css/estilos.css`: estilos. Los colores y las letras están al principio.
- `js/main.js`: menú móvil, web de ejemplo, cálculo de la inversión y formulario.
- `privacidad.html`: borrador de la política de privacidad.
- `404.html`: página de error.
- `img/`: icono, ilustración e imagen para redes sociales.

## Despliegue

### 1. Formulario

1. Crea una cuenta en [Formspree](https://formspree.io) y un formulario nuevo.
2. Copia su código y ponlo en lugar de `TU_ID` en `index.html`.
3. Con la web publicada, envía una solicitud de prueba y comprueba que llega a tu correo.

Mientras no cambies `TU_ID`, el formulario avisa de que no está conectado y no envía nada.
Sirve cualquier otro servicio que acepte un `POST` de formulario y responda con un código 2xx.

### 2. Hosting

1. En [Netlify](https://www.netlify.com), importa este repositorio desde GitHub.
2. Deja vacío el comando de compilación y pon `.` como carpeta de publicación.
3. Publica. Cada cambio en `main` se publicará solo.

La página debe estar en la raíz del dominio: el enlace de `404.html` apunta a `/`.

### 3. Dominio

1. Compra el dominio y añádelo en la configuración de dominios del hosting.
2. Crea en tu registrador los registros DNS que te indique.
3. Activa HTTPS y elige una sola versión, con o sin `www`. Debe ser la misma que pusiste en `index.html`.

### 4. Google Search Console

1. En [Search Console](https://search.google.com/search-console), añade una propiedad de tipo "Dominio" y verifícala con el registro TXT que te da.
2. En "Sitemaps", envía `sitemap.xml`.
3. En "Inspección de URLs", escribe la dirección de tu página y pide la indexación.
4. Revisa los datos estructurados en el [validador de Schema.org](https://validator.schema.org).

### 5. Analítica

1. Crea una propiedad en [Google Analytics](https://analytics.google.com) y pega su etiqueta antes de `</head>` en `index.html`.
2. Cada solicitud enviada se registra como `generate_lead`. Márcalo como evento clave.
3. Google Analytics usa cookies. Según el país de tus visitantes, necesitarás pedir consentimiento antes de cargarlo. Actualiza también `privacidad.html`.

Al terminar, mide la página en [PageSpeed Insights](https://pagespeed.web.dev). Vendes velocidad: tu web es la primera prueba.

## Decisiones

### Diseño

- **La portada enseña el servicio.** El visitante pulsa "Reparar esta web" y ve corregirse cuatro fallos habituales en una web inventada.
- **El paquete parece una orden de trabajo**, con cada tarea en su línea y un total. Así se ve qué se paga.
- **Cada color tiene una función:** verde para la marca, amarillo para las acciones y lo resuelto, rojo solo para los fallos.
- **Poco movimiento:** la reparación, la línea del proceso y la comparación de carga. Se desactiva si el visitante prefiere menos animación.

### Textos y conversión

- Primero va lo gratis y después el precio, que está visible desde la portada.
- Los botones del paquete y de los servicios dejan marcada esa opción en el formulario.
- El cálculo de la inversión usa la cifra del propio visitante, sin prometer resultados.
- Las preguntas frecuentes responden a las dudas incómodas: si sube el precio, si hace falta más trabajo y si se garantiza el primer puesto.
- No hay cifras de clientes, valoraciones ni urgencias inventadas.

### SEO técnico

- Un solo `H1`, encabezados en orden, título y descripción pensados para el clic, URL canónica, Open Graph y Twitter Cards.
- Datos estructurados `ProfessionalService` con dos `Offer` (0 y 250 USD). No incluyen valoraciones, porque aún no hay opiniones reales.
- `sitemap.xml`, `robots.txt` y página 404 propia.

### Rendimiento y accesibilidad

- Sin librerías ni fuentes externas: usa letras que ya trae cada sistema, así que los títulos cambian un poco entre dispositivos.
- Imágenes SVG, con medidas fijas y `loading="lazy"` fuera de la portada.
- Enlace para saltar al contenido, foco visible, etiquetas en todos los campos y errores asociados a cada uno.
- Sin JavaScript se puede leer todo, navegar y enviar el formulario.
