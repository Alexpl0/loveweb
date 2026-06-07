# Para Viky 💛

Una landing page privada y romantica, hecha con [Astro](https://astro.build) + islas de React.

---

## Requisitos

- **Node 22 o superior** (Astro 6 lo exige). Para verificar: `node -v`.

## Como correrlo

```bash
npm install      # instala dependencias (la primera vez)
npm run dev      # arranca el servidor local en http://localhost:4321
```

Otros comandos:

```bash
npm run build    # genera el sitio final en /dist
npm run preview  # previsualiza el build de produccion
```

---

## Arquitectura del proyecto

El proyecto se organiza en tres capas:

1. **Estructura** — archivos `.astro` (HTML sin JavaScript en el navegador).
2. **Interactividad** — islas de React `.jsx` (solo cargan su JS cuando entran a pantalla).
3. **Contenido** — archivos en `src/data/` que separan el texto del codigo.

```text
para-viky/
├── astro.config.mjs          Config de Astro + integracion de React
├── tsconfig.json             Config de TypeScript (modo strict de Astro)
├── package.json              Dependencias y scripts (dev / build / preview)
├── .gitignore                Lo que git ignora (node_modules, dist, .env...)
├── README.md                 Este archivo
│
├── public/                   Archivos servidos tal cual, sin procesar
│   ├── favicon.svg           Icono de la pestana (un corazon)
│   └── images/               👉 AQUI van tus fotos (hero.jpg, historia-1.jpg...)
│
└── src/
    ├── pages/
    │   └── index.astro       Punto de entrada: arma las 11 secciones en orden
    │
    ├── layouts/
    │   └── Layout.astro      <head>, fuentes, meta noindex y el script de
    │                         reveal global (para las secciones .astro)
    │
    ├── styles/
    │   └── global.css        Design system: variables de la paleta, tipografia,
    │                         botones y animaciones (.reveal y .island)
    │
    ├── hooks/
    │   └── useReveal.js      Hook de React: animacion de entrada por scroll,
    │                         controlada por React (no por el script global)
    │
    ├── data/                 👉 TODO el contenido editable (sin tocar componentes)
    │   ├── site.ts           Nombres, fecha de inicio, textos de portada, countdown
    │   ├── timeline.ts       Hitos de "Nuestra historia"
    │   ├── gallery.ts        Fotos + captions de la galeria
    │   ├── reasons.ts        Razones (flip cards)
    │   ├── letter.ts         Texto de la carta
    │   ├── games.ts          Preguntas + pares de "esto o esto"
    │   ├── plans.ts          Planes / suenos a futuro
    │   └── playlist.ts       Link de Spotify + notas de canciones
    │
    └── components/           Las secciones de la pagina (en orden de aparicion)
        ├── Hero.astro        1.  Portada                      [estatico]
        ├── Timeline.astro    2.  Nuestra historia             [estatico, lee data]
        ├── Gallery.jsx       3.  Galeria con lightbox          [isla React]
        ├── Gallery.css           estilos de la galeria
        ├── Reasons.jsx       4.  Razones / flip cards          [isla React]
        ├── Reasons.css           estilos de las tarjetas
        ├── Letter.jsx        5.  Carta en sobre                [isla React]
        ├── Letter.css            estilos del sobre y el papel
        ├── Games.jsx         6.  Preguntas y juegos            [isla React]
        ├── Games.css             estilos de los juegos
        ├── Counter.jsx       7.  Contador en vivo              [isla React]
        ├── Counter.css           estilos del contador
        ├── Playlist.astro    8.  Soundtrack (embed Spotify)    [estatico]
        ├── Plans.astro       9.  Planes a futuro               [estatico, lee data]
        ├── EasterEggs.jsx    10. Botones juguetones            [isla React]
        ├── EasterEggs.css        estilos de los easter eggs
        └── Footer.astro      11. Mensaje final                 [estatico]
```

### Como decidir entre `.astro` y `.jsx`

- **`.astro`** para todo lo que es contenido fijo (texto, fotos, layout). Manda
  **cero JavaScript** al navegador, asi que carga rapidisimo.
- **`.jsx` (isla React)** solo cuando hace falta estado o interaccion: el lightbox,
  el flip de las tarjetas, abrir la carta, elegir en los juegos, el contador en vivo.

En `index.astro`, cada isla se monta con la directiva `client:visible`, que difiere
la carga de su JavaScript hasta que esa seccion entra en pantalla. Por eso cada isla
genera su propio bundle y la pagina inicial sigue siendo ligera.

### Animaciones de entrada (dos sistemas)

- Las secciones `.astro` usan la clase `.reveal`, que activa el script global del
  `Layout.astro` (un `IntersectionObserver`).
- Las islas `.jsx` usan el hook `useReveal` con la clase `.island`. Esto es a
  proposito: si una isla dependiera del script global, React borraria la clase al
  re-renderizar (por ejemplo, el contador, que se actualiza cada segundo). El hook
  deja que React controle su propia animacion y todo queda consistente.

---

## Como editar el contenido (sin pelear con el codigo)

Todo el texto editable vive en `src/data/`. Abres el archivo, cambias el texto, guardas, y el sitio se actualiza solo:

| Archivo | Que controla |
| --- | --- |
| `src/data/site.ts` | Nombres, fecha de inicio (contador), titulo/subtitulo de portada, y cuenta regresiva opcional. |
| `src/data/timeline.ts` | Los hitos de "Nuestra historia". |
| `src/data/gallery.ts` | Fotos + captions de la galeria. |
| `src/data/reasons.ts` | Las razones (tarjetas que se voltean). |
| `src/data/letter.ts` | El texto de la carta. |
| `src/data/games.ts` | Preguntas y los pares de "esto o esto". |
| `src/data/plans.ts` | Los planes / suenos a futuro. |
| `src/data/playlist.ts` | Link de la playlist de Spotify + notas de canciones. |

## Como poner las fotos

1. Crea o usa la carpeta `public/images/`.
2. Mete ahi tus fotos (p. ej. `hero.jpg`, `historia-1.jpg`).
3. Referencias asi: la foto `public/images/hero.jpg` se usa como `/images/hero.jpg`.

En `src/components/Hero.astro` ya hay un `<img>` comentado: descomentalo cuando tengas la foto.

**Tip de performance:** redimensiona las fotos antes de subirlas (1600px de ancho maximo suele bastar) para que cargue rapido en datos moviles.

---

## Privacidad

- El sitio ya pide a los buscadores **no indexarlo** (`<meta name="robots" content="noindex, nofollow">` en `Layout.astro`).
- Para que solo ella lo vea, comparte el link directo y no lo publiques en redes.
- Mas adelante podemos agregar un "candado" sencillo con contrasena si quieres ese toque extra.

---

## Subirlo gratis a internet

Cualquiera de estas opciones es gratis y soporta Node 22:

| Servicio | Build command | Output |
| --- | --- | --- |
| **Cloudflare Pages** (recomendado) | `npm run build` | `dist` |
| Netlify | `npm run build` | `dist` |
| Vercel | `npm run build` | `dist` |

Flujo tipico: subes el proyecto a un repo de GitHub, conectas el repo en el panel del servicio, pones el build command y el output de arriba, y listo. Te dan una URL del tipo `algo.pages.dev`.

> Cuando tengas tu URL final, actualizala en `astro.config.mjs` (campo `site`).

---

## Paleta de colores

Definida en `src/styles/global.css` como variables CSS. Credito de la paleta original: **@olyacooper**.

| Nombre | HEX | Rol en el sitio |
| --- | --- | --- |
| Vanilla Cream | `#FFF7E6` | Fondo |
| Blush Petal | `#F7C8D3` | Acentos suaves |
| Rosewood | `#B46A72` | Color primario / botones |
| Sage Leaf | `#A8B58A` | Acento secundario |
| Misty Sky | `#A9B7C6` | Acento frio |
| Midnight Lagoon | `#2D3A47` | Texto / secciones oscuras |

---

## Secciones

- [x] Portada (Hero)
- [x] Nuestra historia (Timeline)
- [x] Momentos favoritos (galeria con lightbox) — isla React
- [x] Razones por las que te amo (flip cards) — isla React
- [x] Carta digital (sobre que se abre) — isla React
- [x] Preguntas y juegos (This or That) — isla React
- [x] Contadores y fechas — isla React
- [x] Nuestro soundtrack (Spotify embed)
- [x] Planes a futuro
- [x] Easter eggs — isla React
- [x] Mensaje final + footer

### Ideas opcionales para despues

- Candado con contrasena en la entrada.
- Migrar las fuentes a la Fonts API de Astro 6 (mejor performance/privacidad).
- Boton para exportar la pagina a PDF como recuerdo imprimible.

Hecho con mucho amor y un poquito de cafe.