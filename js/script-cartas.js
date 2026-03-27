const music = document.getElementById("bg-music");
const canvas = document.getElementById("hearts-bg");
const ctx = canvas.getContext("2d");

// Configuración de canvas
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let hearts = [];

function abrirCarta(elemento) {
    elemento.classList.toggle("abierta");
}

// Sistema de Corazones flotantes
class Heart {
    constructor() {
        this.reset();
    }
    reset() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + 20;
        this.size = Math.random() * 5 + 2;
        this.speed = Math.random() * 1.5 + 0.5;
        this.opacity = Math.random() * 0.5 + 0.2;
    }
    update() {
        this.y -= this.speed;
        if (this.y < -10) this.reset();
    }
    draw() {
        ctx.fillStyle = `rgba(255, 105, 180, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function init() {
    for (let i = 0; i < 40; i++) {
        hearts.push(new Heart());
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    hearts.forEach(h => {
        h.update();
        h.draw();
    });
    requestAnimationFrame(animate);
}

// Navegación
function navigation(url) {
    document.getElementById("transition").classList.add("active");
    setTimeout(() => {
        window.location.href = url;
    }, 600);
}

// Manejo de música
if (localStorage.getItem("musicPlaying") === "true") {
    music.volume = 0.4;
    music.play().catch(() => {});
}

// Ajuste de ventana
window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

init();
animate();