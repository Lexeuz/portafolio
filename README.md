# Portafolio · Alexander Adarme

Portafolio personal: administración de sistemas y Microsoft 365, camino hacia la gestión de identidades (IAM).
Web estática en HTML, CSS y JavaScript sin frameworks ni proceso de compilación.

## Qué tiene

- **Tres idiomas**: español por defecto, inglés y alemán (`?lang=en`, `?lang=de`).
- **Tarjeta de acceso** colgada de una cinta: se arrastra, se balancea y se gira (anverso con foto, reverso con permisos).
- **Escritorio ilustrado**: cada objeto abre un proyecto; debajo, la lista completa con filtros.
- **Camino actual**: roadmap de 15 semanas que marca sola la semana en curso.
- **Modo oscuro** con un botón en la esquina; el cambio se revela con una onda que nace del botón.
- Responsive de 320 px a pantallas grandes, navegable con teclado y respetando «reducir movimiento».

## Estructura

```
index.html        Página única. El texto en español vive aquí.
css/style.css     Estilos, ordenados como se lee la página (tokens → secciones → breakpoints).
js/util.js        Utilidades compartidas (selectores, almacenamiento seguro, iconos).
js/i18n.js        Textos en inglés y alemán, y textos que genera JavaScript en los tres idiomas.
js/data.js        Contenido: proyectos, formación y semanas del roadmap.
js/app.js         Idioma, navegación, fichas de proyecto, escritorio, lista y roadmap.
js/badge.js       Física de la tarjeta (caída, balanceo, arrastre, giro).
js/fx.js          Intro del logo y llegada de los objetos del escritorio.
js/theme.js       Modo claro/oscuro y la onda de transición.
assets/           Fuentes (Manrope), imágenes, CV y logo.
```

## Editar contenido

- **Proyectos o semanas del roadmap**: `js/data.js` (cada texto lleva sus tres idiomas).
- **Textos fijos de la página**: el español en `index.html` (atributos `data-i18n`), inglés y alemán en `js/i18n.js`.

## Ver en local

```
python -m http.server 5173
```

y abrir <http://127.0.0.1:5173/>.

## Publicar

GitHub Pages publica la rama `main` tal cual. Tras cambiar CSS o JS, sube el número de `?v=` en `index.html`
para que los navegadores no usen la versión guardada:

```
sed -i 's/?v=11/?v=12/g' index.html
```

## Formato

El código se formatea con Prettier (`.prettierrc.json`):

```
npx prettier@3.3.3 --write "css/style.css" "js/*.js" "index.html"
```
