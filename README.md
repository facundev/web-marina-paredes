# Marina Paredes

Sitio de una sola página para Marina Paredes, abogada en Rosario. Presenta sus servicios, las modalidades de atención presencial y online y los canales de contacto por WhatsApp e Instagram.

## Tecnologías

- React 19 con JavaScript y JSX para los componentes.
- Vite 8 para el servidor de desarrollo y la compilación.
- CSS adaptable a celulares y escritorio. Lora y DM Sans se sirven localmente con Fontsource.
- Oxlint para el análisis del código.

## Ejecución local

Usá Node.js 24 con npm, la versión de Node probada en este proyecto. Desde la raíz del repositorio, instalá las dependencias de `package-lock.json` e iniciá el servidor.

```sh
npm ci
npm run dev
```

Abrí la dirección que muestra Vite en la terminal. Para detener el servidor, presioná `Ctrl+C`. Si PowerShell bloquea el script de npm, reemplazá `npm` por `npm.cmd`.

El sitio funciona sin variables de entorno ni servicios de servidor propios. Vite genera el HTML con React y carga los estilos directamente desde `index.html`. El contenido, los enlaces y el menú desplegable se pueden usar aunque no se ejecute JavaScript.

## Verificación y compilación

```sh
npm run lint
npm run build
npm run preview
```

El primer comando revisa el código. El segundo genera el sitio estático en `dist/`. El tercero sirve esa compilación localmente. Si cambiás el código, volvé a compilar antes de revisar la versión de producción.

Para una futura publicación en Cloudflare Pages, el comando de compilación es `npm run build` y el directorio de salida es `dist`. Estos comandos locales no publican el sitio.

### Avisos de licencia

Vite genera `dist/licencias.md` con los avisos de las dependencias JavaScript incluidas en la compilación. También copia `public/licencias-fuentes.txt` a `dist/`. Este archivo reúne los créditos de Lora y DM Sans y el texto de la SIL Open Font License 1.1. Al actualizar las fuentes, revisá los archivos `LICENSE` de ambos paquetes de Fontsource.

## Estructura del proyecto

- `scripts/paginaEstatica.js` y `src/render.jsx` generan el HTML inicial en desarrollo y al compilar. `src/main.jsx` usa `hydrateRoot` para conectar React con ese HTML en el navegador.
- `src/App.jsx` organiza las secciones, define los enlaces de WhatsApp e Instagram y centraliza la matrícula que se muestra en Sobre Marina y en el pie de página.
- `src/Encabezado.jsx` contiene la navegación y el menú móvil. Escape lo cierra y devuelve el foco al control.
- `src/Servicios.jsx` agrupa los datos en `familia` y `otrasAreas`. Para sumar un servicio, agregá un objeto con `id`, `titulo`, `descripcion` y, si corresponde, `Icono`. Usá un identificador único y estable.
- `src/Icons.jsx` contiene los íconos de contacto, servicios y navegación del carrusel.
- `src/index.css` define la paleta, carga las fuentes locales e importa `App.css`, `Servicios.css`, `Consultas.css` y `PreguntasFrecuentes.css`.
- `src/useApariciones.js` controla el ingreso de elementos al desplazarse. Sin JavaScript o con movimiento reducido, el contenido sigue visible.
- `index.html` contiene los metadatos, el JSON-LD, la precarga de fuentes y el indicador inicial de carga. El indicador espera los recursos críticos durante un máximo de 2,5 segundos.
- `public/` contiene los archivos de indexación, la página de error, el monograma, la tarjeta social y los avisos de fuentes.

## Imágenes y procedencia

La portada es una recreación ilustrativa generada con IA y aprobada para el sitio. El original local es `src/assets/test3.png` (1983 × 793). El retrato real de la sección Sobre Marina proviene de `Foto_Marina.png`, aportado por el proyecto. Sus copias WebP tienen 540, 864 y 1080 px de ancho. Los dos PNG están excluidos de Git. El sitio se compila solo con los WebP.

El monograma de `public/favicon.svg` y los íconos de `src/Icons.jsx` forman parte del diseño del sitio. La tarjeta de enlace `public/marina-paredes.jpg` (1200 × 630) usa el monograma y las tipografías locales. Conservá por separado los originales y las autorizaciones de uso.

### Reemplazo de la portada

1. Conservá el original fuera de Git. Exportá copias WebP sin metadatos personales, con la proporción original y anchos de 960, 1440, 1600 y 1983 px. Se usó calidad 86. Evitá ampliar archivos pequeños.
2. Reemplazá los archivos `src/assets/asesoramiento-juridico-ANCHO.webp`. Si cambian los nombres, las dimensiones o la proporción, actualizá los imports y `heroImage` en `src/App.jsx`. Revisá `sizes` para el recorte de `object-fit: cover`. React genera la precarga correspondiente al prerenderizar.
3. Actualizá la procedencia de la imagen en este README. Conservá la clase `.foto-portada` que usa el preloader. El encuadre y el velo se controlan en `.portada` de `src/App.css`.
4. Comprobá la legibilidad en móvil y escritorio, la carga de un único WebP de portada y el HTML de producción. La tarjeta social es independiente.

## Publicación en Cloudflare Pages

La raíz del proyecto es la del repositorio. Se usa Node 24.15.0 (`.node-version`), `npm run build` como comando y `dist` como salida. Verificá en Pages que la rama de producción sea `main` y que no haya una variable `NODE_VERSION` que reemplace la versión fijada. Antes de enviar cambios a la rama conectada, revisá `git status`, `git diff`, los archivos nuevos, `npm audit` y la vista previa local. Un push puede iniciar el despliegue automático.

El dominio canónico es `https://abogadamarinaparedes.com.ar/`. Si cambia, actualizá `index.html`, `public/robots.txt` y `public/sitemap.xml`. Las secciones con anclas pertenecen a la misma página.

- Con autorización del titular, aplicar una [redirección 301 de www al dominio principal](https://developers.cloudflare.com/pages/how-to/www-redirect/) conservando ruta y parámetros. Confirmar que el dominio principal no redirija de vuelta.
- Comprobar en HTTPS la raíz, el JPG social, el favicon, el mapa XML y las reglas de rastreo. Una ruta inexistente debe devolver estado 404. [Pages usa el archivo 404.html de la raíz](https://developers.cloudflare.com/pages/configuration/serving-pages/). Vite en modo multipágina devuelve el estado 404 localmente y permite ver el diseño en `/404.html`.
- Revisar las [cabeceras de respuesta](https://developers.cloudflare.com/pages/configuration/headers/) en producción. Mantener `X-Content-Type-Options: nosniff` y `Referrer-Policy: strict-origin-when-cross-origin`. Antes de restringir scripts mediante CSP, probar la política en modo de informe y contemplar el script inicial en línea.
- Comprobar que el HTML público conserve el canónico, el contenido prerenderizado y la ausencia de `noindex`. Validar el enlace compartido y el estado de indexación después de publicar.

## Consultas y preguntas frecuentes

El carrusel de `src/Consultas.jsx` muestra los ejemplos de `src/datosConsultas.js` en el orden del array. Cada ejemplo lleva un `id` único y estable, `area`, `pregunta` y `descripcion`. Los ejemplos forman parte del HTML prerenderizado.

Para editar las preguntas frecuentes, actualizá `src/datosPreguntas.js`. Cada entrada tiene `id`, `pregunta` y `respuesta`.

## Archivos locales

El repositorio conserva `package-lock.json` para reproducir las instalaciones. Git ignora las dependencias instaladas, las compilaciones, los archivos de entorno privados y el material de trabajo de Impeccable. Esa herramienta es opcional para desarrollar o compilar el sitio.
