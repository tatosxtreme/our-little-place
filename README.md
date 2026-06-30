# OurLittlePlace 💌

Página romántica interactiva para pedirle el número a tu novia.

## Estructura del proyecto

```
OurLittlePlace/
├── index.html       ← La página principal
├── style.css        ← Estilos y animaciones
├── script.js        ← Lógica e interacciones
├── assets/
│   └── music.mp3    ← Tu canción (la agregas tú)
└── README.md
```

## Pasos para ponerla en línea

### 1. Configura Google Forms (para recibir el número)
Lee las instrucciones al final de `script.js` — todo está explicado ahí.

### 2. Agrega la música
- Descarga una instrumental en MP3 de pixabay.com/music
- Renómbrala `music.mp3`
- Ponla en la carpeta `assets/`

### 3. Edita script.js
Busca estas dos líneas y reemplaza con tus valores:
```js
const GOOGLE_FORM_ACTION = "https://docs.google.com/forms/d/e/TU_FORM_ID/formResponse";
const ENTRY_ID = "entry.TU_ENTRY_ID";
```

### 4. Sube a GitHub Pages (gratis)

1. Crea cuenta en github.com
2. Nuevo repositorio → nombre: `our-little-place`  
   Visibilidad: Public
3. Sube los archivos (arrastra y suelta en GitHub)
4. Ve a Settings → Pages → Branch: main → Save
5. Tu enlace será:  
   `https://TU_USUARIO.github.io/our-little-place/`

### 5. Envíale el enlace por Instagram 💌

---

## Alternativa más rápida: Netlify

1. Ve a netlify.com → inicia sesión
2. Arrastra la carpeta `OurLittlePlace` a la página
3. ¡Listo! Te da un enlace en segundos
