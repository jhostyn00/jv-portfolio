# JV — LP.2026 · Portfolio de Jhostyn Villaty

Landing de una sola página construida con **Vite + React**, con vinilo **3D** (Three.js / react-three-fiber), scroll suave (Lenis) y transiciones con Framer Motion.

Concepto: el portfolio como un **LP**. El hero es la portada del disco, los proyectos son el **Lado A** (tracklist), el stack es un **rack de amplificación** con faders, la trayectoria son las **liner notes** y el contacto es el **booking** con medidor VU.

## Cómo correrlo

```bash
npm install
npm run dev      # desarrollo → http://localhost:5173
npm run build    # producción → carpeta dist/
npm run preview  # previsualizar el build
```

## Dónde editar tu contenido

**Todo el contenido vive en `src/data.js`**: nombre, proyectos, stack (con niveles de los faders 0–100), trayectoria, contacto y la cinta marquee. Cambia ahí y todo el sitio se actualiza.

## Sistema de diseño

Tokens en `src/index.css` (`:root`):

| Token | Valor | Uso |
|---|---|---|
| `--paper` | `#d6d1c4` | fondo de página |
| `--bone` | `#e9e4d8` | paneles claros |
| `--ink` | `#211c18` | paneles oscuros |
| `--signal` | `#ff4101` | el único acento (hover, REC, faders calientes) |

Tipografías (Google Fonts, en `index.html`): **Archivo** (variable, expandida al 125% para los display) y **Space Mono** para etiquetas técnicas.

## El vinilo 3D

`src/three/Vinyl.jsx` — el disco se genera proceduralmente (surcos + etiqueta con tu nombre y nº de catálogo dibujados en un canvas). Gira a "33⅓" constante y **acelera con la velocidad del scroll** (vía `src/scrollState.js`, alimentado por Lenis). También se inclina sutilmente con el mouse.

## Estructura

```
src/
├── data.js              ← TODO tu contenido
├── scrollState.js       ← puente scroll → 3D
├── three/Vinyl.jsx      ← vinilo 3D
└── components/
    ├── Loader.jsx       ← intro "colocando la aguja…"
    ├── Nav.jsx          ← barra con EQ y estado REC
    ├── Hero.jsx         ← 001 · portada
    ├── Marquee.jsx      ← cinta naranja
    ├── Tracklist.jsx    ← 002 · proyectos (Lado A)
    ├── About.jsx        ← 003 · sobre mí (Lado B)
    ├── Rack.jsx         ← stack con faders
    ├── LinerNotes.jsx   ← trayectoria
    ├── Contact.jsx      ← 004 · booking + VU + form (mailto)
    └── Footer.jsx       ← código de barras y créditos
```

## Notas

- El formulario envía un `mailto:` preformateado con asunto *"Nuevo proyecto web — {nombre}"*.
- Respeta `prefers-reduced-motion` (apaga marquee, EQ, VU y transiciones largas).
- Accesible: foco visible, etiquetas aria en elementos decorativos, navegación por anclas.
