document.addEventListener("DOMContentLoaded", function() {
  const form = document.getElementById("loginForm");
  const audio = document.getElementById("bgMusic");

  form.addEventListener("submit", function(e) {
    e.preventDefault();

    // Valores
    const nombre = form.nombre.value.trim().toLowerCase();
    const fechaInput = form.fecha.value;
    const clave = form.clave.value.trim().toLowerCase();

    if (!fechaInput) {
      alert("Por favor, ingresa una fecha válida.");
      return;
    }

    // Convertir fecha
    const partes = fechaInput.split("-");
    const año = partes[0].slice(2);
    const mes = partes[1];
    const dia = partes[2];
    const fechaFormateada = dia + mes + año;

    // Validación
    if (nombre === "elena" && fechaFormateada === "190220" && clave === "mongi") {

      // Música
      audio.volume = 1.0;
      const playPromise = audio.play();

      if (playPromise !== undefined) {
        playPromise.catch(err => console.warn("No se pudo reproducir audio:", err));
      }

      // Ocultar login y footer
      const loginContainer = document.querySelector(".login-container");
      const footer = document.querySelector(".footer");

      loginContainer.classList.add("fade-out");
      footer.classList.add("fade-out");

      setTimeout(() => {
        loginContainer.style.display = "none";
        footer.style.display = "none";
      }, 800);

      // MOSTRAR ORBITAS
      const orbit = document.getElementById("orbitContainer");
      orbit.style.display = "block";
      orbit.classList.add("show");

      // ⭐ ACTIVAR ESTRELLAS ⭐
startStars();

      // 🔥 AQUI CREAMOS LAS 8 FOTOS 🔥
      orbit.innerHTML = ""; // limpiar si acaso

      const total = 8;
      for (let i = 1; i <= total; i++) {
        const img = document.createElement("img");
        img.src = `foto${i}.jpg`;
        img.classList.add("orbit-img");

        // Posición en círculo
        const angle = (360 / total) * i;
        img.style.transform = `rotate(${angle}deg) translate(150px) rotate(-${angle}deg)`;

        orbit.appendChild(img);
      }

      alert("Bienvenida, mi amocito hermoso 💖");

    } else {
      alert("Datos incorrectos, mi amor 💔");
    }
  });
});

// ⭐ ANIMACIÓN DE ESTRELLAS CAYENDO ⭐
const canvas = document.getElementById("starsCanvas");
const ctx = canvas.getContext("2d");

let stars = [];
let animationStarted = false;

function startStars() {
    if (animationStarted) return; // evitar duplicados
    animationStarted = true;

    canvas.classList.add("show");  // APARECE DESPUÉS DEL LOGIN

    resizeStars();
    createStars();
    animateStars();
}

function resizeStars() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

function createStars() {
    stars = [];
    const totalStars = 200;

    for (let i = 0; i < totalStars; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 2 + 1,
            speed: Math.random() * 2 + 0.5
        });
    }
}

function animateStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let s of stars) {
        ctx.fillStyle = "white";
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();

        s.y += s.speed;

        if (s.y > canvas.height) {
            s.y = -10;
            s.x = Math.random() * canvas.width;
        }
    }

    requestAnimationFrame(animateStars);
}

window.addEventListener("resize", resizeStars);


