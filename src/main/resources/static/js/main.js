const API_URL = "http://localhost:8080/publicaciones";

const contenedorPublicaciones = document.getElementById("contenedorPublicaciones");

const cpuValue = document.getElementById("cpuValue");
const memoryValue = document.getElementById("memoryValue");
const latencyValue = document.getElementById("latencyValue");

const cursorGlow = document.getElementById("cursorGlow");

async function cargarPublicaciones() {
    const respuesta = await fetch(API_URL);
    const publicaciones = await respuesta.json();

    contenedorPublicaciones.innerHTML = "";

    publicaciones.forEach(publicacion => {
        contenedorPublicaciones.innerHTML += `
            <article class="article-card data-node">
                <div class="relative overflow-hidden">
                    <img src="${publicacion.imagenUrl}" alt="${publicacion.titulo}" class="article-image">
                    <div class="article-overlay"></div>
                </div>

                <div class="article-content">
                    <div class="flex items-center justify-between">
                        <span class="article-label">DATA NODE</span>
                        <span class="node-status">ACTIVE</span>
                    </div>

                    <h3 class="article-title">${publicacion.titulo}</h3>
                    <p class="article-description">${publicacion.descripcion}</p>

                    <div class="article-link">ACCESS →</div>
                </div>
            </article>
        `;
    });

    activarCursorInteractivo();
}

function actualizarStatusBar() {
    const cpu = Math.floor(Math.random() * 40) + 50;
    const memory = Math.floor(Math.random() * 50) + 30;
    const latency = Math.floor(Math.random() * 30) + 8;

    cpuValue.textContent = `${cpu}%`;
    memoryValue.textContent = `${memory}%`;
    latencyValue.textContent = `${latency}ms`;
}

document.addEventListener("mousemove", function (event) {
    cursorGlow.style.left = `${event.clientX}px`;
    cursorGlow.style.top = `${event.clientY}px`;
});

function activarCursorInteractivo() {
    const elementosInteractivos = document.querySelectorAll(
        "a, button, .article-card, .trend-card, .cyber-panel, .hud-panel"
    );

    elementosInteractivos.forEach(elemento => {
        elemento.addEventListener("mouseenter", function () {
            cursorGlow.classList.add("cursor-active");
        });

        elemento.addEventListener("mouseleave", function () {
            cursorGlow.classList.remove("cursor-active");
        });
    });
}

setInterval(actualizarStatusBar, 2000);
actualizarStatusBar();
activarCursorInteractivo();
cargarPublicaciones();