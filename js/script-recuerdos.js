const music = document.getElementById("bg-music");
const canvas = document.getElementById("hearts-bg");
const ctx = canvas.getContext("2d");

// --- LÓGICA DE APARICIÓN (SCROLL) ---
const observarElementos = () => {
    const elements = document.querySelectorAll('.fade');
    elements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 50) {
            el.classList.add('show');
        }
    });
};

window.addEventListener('scroll', observarElementos);
window.addEventListener('load', observarElementos); // Para los que ya están arriba

// --- FUNCIONES DE INTERACCIÓN ---
function mostrarSecreto() {
    const sec = document.getElementById("secreto");
    sec.classList.toggle("oculto");
    sec.scrollIntoView({ behavior: 'smooth' });
}

function modoFinal() {
    const fin = document.getElementById("final");
    fin.classList.toggle("oculto");
    fin.scrollIntoView({ behavior: 'smooth' });
}

// --- NAVEGACIÓN ---
document.querySelectorAll(".navbar a").forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();
        const href = this.getAttribute("href");
        document.getElementById("transition").classList.add("active");
        setTimeout(() => { window.location.href = href; }, 600);
    });
});

// --- AUDIO ---
if (localStorage.getItem("musicPlaying") === "true") {
    music.volume = 0.4;
    music.play().catch(() => {});
}

// --- CANVAS CORAZONES ---
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
let hearts = [];

class Heart {
    constructor() {
        this.reset();
    }
    reset() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + 10;
        this.size = Math.random() * 4 + 2;
        this.speed = Math.random() * 1 + 0.5;
    }
    update() {
        this.y -= this.speed;
        if (this.y < -10) this.reset();
    }
    draw() {
        ctx.fillStyle = "rgba(255, 192, 203, 0.6)";
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

for (let i = 0; i < 30; i++) hearts.push(new Heart());

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    hearts.forEach(h => {
        h.update();
        h.draw();
    });
    requestAnimationFrame(animate);
}
animate();