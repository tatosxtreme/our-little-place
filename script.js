/* ===================================================
   OurLittlePlace — script.js
   
   ⚠️  ANTES DE SUBIR: busca "TU_FORM_ID" y "TU_ENTRY_ID"
       y reemplázalos con los valores de tu Google Form.
       Instrucciones al final de este archivo.
=================================================== */

// ─────────────────────────────────────────
// 1. CONFIGURACIÓN — YA ESTÁ CONFIGURADO ✅
// ─────────────────────────────────────────
// El FORM_ID se extrae de tu URL: .../forms/d/e/ESTE_ID/viewform
const FORM_ID = "1FAIpQLSfDHyzRpvEFOvWxPgmq6jmWg1-7wkKOyPUozbeH0LwnbP_5XQ";
const GOOGLE_FORM_ACTION = `https://docs.google.com/forms/d/e/${FORM_ID}/formResponse`;
const ENTRY_ID = "entry.1171212950";


// ─────────────────────────────────────────
// 2. ESTRELLAS — Canvas
// ─────────────────────────────────────────
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");
let stars = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function initStars() {
  stars = [];
  for (let i = 0; i < 180; i++) {
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.2 + 0.2,
      alpha: Math.random(),
      speed: Math.random() * 0.004 + 0.001,
      phase: Math.random() * Math.PI * 2,
    });
  }
}

function drawStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const now = Date.now() / 1000;
  stars.forEach(s => {
    const a = 0.3 + 0.5 * Math.sin(now * s.speed * 20 + s.phase);
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(240, 220, 255, ${a})`;
    ctx.fill();
  });
  requestAnimationFrame(drawStars);
}

resizeCanvas();
initStars();
drawStars();
window.addEventListener("resize", () => { resizeCanvas(); initStars(); });


// ─────────────────────────────────────────
// 3. CORAZONES FLOTANTES
// ─────────────────────────────────────────
const heartsContainer = document.getElementById("hearts-container");
const heartSymbols = ["❤️", "💕", "💗", "✨", "💖"];

function spawnHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
  heart.style.left = Math.random() * 100 + "vw";
  const duration = 8 + Math.random() * 6;
  const delay = Math.random() * 2;
  heart.style.animation = `floatHeart ${duration}s ${delay}s linear forwards`;
  heart.style.fontSize = (0.8 + Math.random() * 0.8) + "rem";
  heartsContainer.appendChild(heart);
  setTimeout(() => heart.remove(), (duration + delay) * 1000);
}

setInterval(spawnHeart, 2200);


// ─────────────────────────────────────────
// 4. NAVEGACIÓN ENTRE PANTALLAS
// ─────────────────────────────────────────
let currentScreen = 1;

function goTo(n) {
  const prev = document.getElementById("screen-" + currentScreen);
  const next = document.getElementById("screen-" + n);
  if (!next) return;

  prev.classList.remove("active");
  setTimeout(() => {
    next.classList.add("active");
    currentScreen = n;
    if (n === 2) startLetterScreen2();
    if (n === 3) startPhoneScreen();
    if (n === 5) focusInput();
    if (n === 6) launchConfetti();
  }, 500);
}


// ─────────────────────────────────────────
// 5. EFECTO TYPEWRITER — Pantalla 1
// ─────────────────────────────────────────
function typeWrite(el, text, speed = 80, delay = 600) {
  setTimeout(() => {
    let i = 0;
    el.textContent = "";
    const interval = setInterval(() => {
      el.textContent += text[i];
      i++;
      if (i >= text.length) clearInterval(interval);
    }, speed);
  }, delay);
}

const greeting = document.getElementById("greeting");
typeWrite(greeting, "Hola ❤️", 90, 500);


// ─────────────────────────────────────────
// 6. CARTA PANTALLA 2 — Revelación lenta
// ─────────────────────────────────────────
function startLetterScreen2() {
  // Las animaciones ya están definidas en CSS con --delay
  // Solo forzamos re-flow para que los elementos recién mostrados animen
  const lines = document.querySelectorAll("#screen-2 .letter-line, #screen-2 .btn-main");
  lines.forEach(el => {
    el.style.animationPlayState = "running";
  });
}


// ─────────────────────────────────────────
// 7. PANTALLA 3 — Phone typewriter
// ─────────────────────────────────────────
function startPhoneScreen() {
  const el = document.getElementById("phone-typewriter");
  setTimeout(() => {
    typeWrite(el, "¿Tu nombre aquí? ❤️", 80, 300);
  }, 400);
}


// ─────────────────────────────────────────
// 8. BOTÓN "NO" QUE ESCAPA
// ─────────────────────────────────────────
const btnNo = document.getElementById("btn-no");

function escapeBtnNo(e) {
  const rect = btnNo.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const dx = (e.clientX || cx) - cx;
  const dy = (e.clientY || cy) - cy;

  const maxX = window.innerWidth - rect.width - 20;
  const maxY = window.innerHeight - rect.height - 20;

  let newX = cx - rect.width / 2 - dx * 1.6;
  let newY = cy - rect.height / 2 - dy * 1.6;

  newX = Math.max(10, Math.min(newX, maxX));
  newY = Math.max(10, Math.min(newY, maxY));

  btnNo.style.position = "fixed";
  btnNo.style.left = newX + "px";
  btnNo.style.top  = newY + "px";
  btnNo.style.margin = "0";
}

btnNo.addEventListener("mousemove", escapeBtnNo);
btnNo.addEventListener("touchstart", escapeBtnNo, { passive: true });


// ─────────────────────────────────────────
// 9. INPUT FOCUS
// ─────────────────────────────────────────
function focusInput() {
  setTimeout(() => {
    const input = document.getElementById("phone-input");
    if (input) input.focus();
  }, 700);
}


// ─────────────────────────────────────────
// 10. ENVIAR A GOOGLE FORMS
// ─────────────────────────────────────────
function enviarNumero() {
  const numero = document.getElementById("phone-input").value.trim();

  if (!numero || numero.length < 7) {
    const input = document.getElementById("phone-input");
    input.style.borderColor = "#c9637a";
    input.placeholder = "Escribe tu número primero 🥺";
    setTimeout(() => {
      input.style.borderColor = "";
      input.placeholder = "Ej: 4771234567";
    }, 2000);
    return;
  }

  // Envío a Google Forms con POST (método correcto)
  const formData = new FormData();
  formData.append(ENTRY_ID, numero);

  fetch(GOOGLE_FORM_ACTION, {
    method: "POST",
    mode: "no-cors",
    body: formData,
  }).catch(() => {});

  // Avanzar a la pantalla de gracias independientemente
  goTo(6);
}

// Permitir enviar con Enter
document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && currentScreen === 5) {
    enviarNumero();
  }
});


// ─────────────────────────────────────────
// 11. CONFETI
// ─────────────────────────────────────────
function launchConfetti() {
  const container = document.getElementById("confetti-container");
  const colors = ["#c9637a", "#e8a0b0", "#f5d0da", "#9b8fa8", "#ffffff", "#f9c5d0"];

  for (let i = 0; i < 100; i++) {
    setTimeout(() => {
      const piece = document.createElement("div");
      piece.classList.add("confetti-piece");
      piece.style.left = Math.random() * 100 + "vw";
      piece.style.background = colors[Math.floor(Math.random() * colors.length)];
      piece.style.width = (6 + Math.random() * 6) + "px";
      piece.style.height = (6 + Math.random() * 6) + "px";
      piece.style.borderRadius = Math.random() > 0.5 ? "50%" : "2px";
      const dur = 2.5 + Math.random() * 2;
      piece.style.animation = `confettiFall ${dur}s linear forwards`;
      container.appendChild(piece);
      setTimeout(() => piece.remove(), dur * 1000);
    }, i * 25);
  }
}


// ─────────────────────────────────────────
// 12. MÚSICA (se activa al primer clic)
// ─────────────────────────────────────────
const music = document.getElementById("bg-music");
let musicStarted = false;

function tryStartMusic() {
  if (!musicStarted) {
    music.volume = 0.25;
    music.play().catch(() => {});
    musicStarted = true;
  }
}

document.addEventListener("click", tryStartMusic, { once: true });
document.addEventListener("touchstart", tryStartMusic, { once: true });


/*
=======================================================
 🔧 CÓMO OBTENER TU FORM_ID Y ENTRY_ID
=======================================================

PASO 1 — Crea el formulario
  1. Ve a https://forms.google.com
  2. Crea un formulario nuevo
  3. Título: "Número de mi persona favorita"
  4. Agrega una pregunta: "¿Cuál es tu número?"
     Tipo: Respuesta corta — Obligatoria: SÍ
  5. Guarda el formulario

PASO 2 — Obtén el FORM_ID
  1. Abre el formulario en edición
  2. Mira la URL, se ve así:
     https://docs.google.com/forms/d/e/AQUÍ_ESTÁ_TU_ID/edit
  3. Copia ese ID largo (entre /e/ y /edit)
  4. Pégalo en la variable GOOGLE_FORM_ACTION arriba

PASO 3 — Obtén el ENTRY_ID
  1. Abre la vista previa del formulario (ícono del ojo)
  2. Presiona F12 → pestaña "Elements" (Chrome)
  3. Busca (Ctrl+F) dentro del HTML: data-params
     O busca: "entry."
  4. Verás algo como: entry.1234567890
  5. Copia ese número completo: entry.1234567890
  6. Pégalo en la variable ENTRY_ID arriba

PASO 4 — Conecta Google Sheets
  1. En el formulario, ve a la pestaña "Respuestas"
  2. Click en el ícono de Google Sheets (verde)
  3. "Crear hoja de cálculo nueva"
  4. Ahí verás cada número que ella envíe ✅

PASO 5 — Agrega la música
  1. Descarga una instrumental en MP3 (piano, lo-fi, lo que quieras)
     Sitios gratuitos: pixabay.com/music  o  freemusicarchive.org
  2. Renómbrala: music.mp3
  3. Ponla en la carpeta assets/
=======================================================
*/