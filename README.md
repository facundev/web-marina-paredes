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

El sitio funciona sin variables de entorno ni servicios de servidor propios.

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

- `src/main.jsx` monta la aplicación en el elemento raíz de `index.html`.
- `src/App.jsx` contiene los enlaces de WhatsApp e Instagram y los componentes `Encabezado`, `Portada`, `SobreMarina` y `Contacto`. También le pasa el enlace de WhatsApp a `Servicios`.
- `src/Servicios.jsx` agrupa los datos en `familia` y `otrasAreas`. Para sumar un servicio, agregá un objeto con `id`, `titulo` y `descripcion` en el grupo que corresponda. Usá un identificador único y estable.
- `src/Servicios.css` organiza cada grupo en dos columnas que pasan a una en pantallas chicas.
- `src/Icons.jsx` contiene los íconos de contacto.
- `src/index.css` define la paleta y carga las fuentes locales.
- `src/App.css` organiza la composición y adapta el diseño al ancho disponible.
- `src/assets/rosario.webp` es una ilustración generada para esta propuesta.

## Archivos locales

El repositorio conserva `package-lock.json` para reproducir las instalaciones. Git ignora las dependencias instaladas, las compilaciones, los archivos de entorno privados y el material de trabajo de Impeccable. Esa herramienta es opcional para desarrollar o compilar el sitio.
