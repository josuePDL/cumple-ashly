const music = document.getElementById("bg-music");
const canvas = document.getElementById("canvas-bg");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

// Función para entrar y activar música
function enterPage() {
    document.getElementById("intro").style.display = "none";
    document.getElementById("inicio").style.display = "flex";
    
    music.volume = 0.4;
    music.play().catch(error => console.log("Error al reproducir audio:", error));
    
    // Guardar estado de música
    localStorage.setItem("musicPlaying", "true");
}

// Clase para las partículas (estrellas/corazones)
class Particle {
    constructor() {
        this.reset();
    }
    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.speed = Math.random() * 0.5 + 0.2;
        this.opacity = Math.random();
    }
    update() {
        this.y -= this.speed;
        if (this.y < 0) this.y = canvas.height;
    }
    draw() {
        ctx.fillStyle = `rgba(255, 182, 193, ${this.opacity})`; // Color rosado tenue
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function initParticles() {
    for (let i = 0; i < 100; i++) {
        particles.push(new Particle());
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animate);
}

// Navegación con transición suave
function navigation(url) {
    document.getElementById("transition").classList.add("active");
    setTimeout(() => {
        window.location.href = url;
    }, 600);
}

// Manejar clics en links de la navbar para que tengan la animación
document.querySelectorAll(".navbar a").forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault();
        navigation(link.getAttribute("href"));
    });
});

// Ajustar canvas al cambiar tamaño de ventana
window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// Iniciar efectos
initParticles();
animate();

// Persistencia de música si ya estaba sonando (opcional)
if (localStorage.getItem("musicPlaying") === "true") {
    // Nota: La mayoría de navegadores bloquean el auto-play sin interacción previa.
    // Por eso el botón de "Entrar" es indispensable.
}