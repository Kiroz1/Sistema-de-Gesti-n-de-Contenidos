const API_URL = "http://localhost:8080/publicaciones";

// Elementos HTML
const listaPublicaciones = document.getElementById("listaPublicaciones");
const tituloFormulario = document.getElementById("tituloFormulario");
const mensaje = document.getElementById("mensaje");
const buscador = document.getElementById("buscador"); // NUEVO

const formPublicacion = document.getElementById("formPublicacion");
const titulo = document.getElementById("titulo");
const descripcion = document.getElementById("descripcion");
const imagenUrl = document.getElementById("imagenUrl");

// Estado
let publicaciones = [];
let publicacionEditandoId = null;


// ==========================
// CARGAR PUBLICACIONES
// ==========================
async function cargarPublicaciones() {
    const respuesta = await fetch(API_URL);
    publicaciones = await respuesta.json();

    // CAMBIO: ya no renderizamos aquí directamente
    renderizarPublicaciones(publicaciones);
}


// ==========================
// RENDERIZAR PUBLICACIONES
// ==========================
// NUEVO: esta función solo dibuja las tarjetas
function renderizarPublicaciones(lista) {
    listaPublicaciones.innerHTML = "";

    lista.forEach(publicacion => {
        listaPublicaciones.innerHTML += `
            <article class="bg-white rounded-2xl shadow overflow-hidden">

                <img 
                    src="${publicacion.imagenUrl}" 
                    alt="${publicacion.titulo}"
                    class="w-full h-40 object-cover">

                <div class="p-5">
                    <h3 class="text-lg font-bold text-gray-800">
                        ${publicacion.titulo}
                    </h3>

                    <p class="text-gray-600 mt-2">
                        ${publicacion.descripcion}
                    </p>

                    <div class="flex gap-2 mt-4">
                        <button
                            class="btn-editar flex-1 bg-yellow-400 text-yellow-900 font-semibold py-2 rounded-lg hover:bg-yellow-500 transition"
                            data-id="${publicacion.id}">
                            Editar
                        </button>

                        <button
                            class="btn-eliminar flex-1 bg-red-500 text-white font-semibold py-2 rounded-lg hover:bg-red-600 transition"
                            data-id="${publicacion.id}">
                            Eliminar
                        </button>
                    </div>
                </div>

            </article>
        `;
    });

    // CAMBIO: después de crear las tarjetas activamos los botones
    activarBotones();
}


// ==========================
// ACTIVAR BOTONES
// ==========================
// NUEVO: aquí van los eventos de Editar y Eliminar
function activarBotones() {
    const botonesEditar = document.querySelectorAll(".btn-editar");

    botonesEditar.forEach(boton => {
        boton.addEventListener("click", function () {
            const id = Number(boton.dataset.id);

            const publicacion = publicaciones.find(publicacion =>
                publicacion.id === id
            );

            publicacionEditandoId = publicacion.id;

            titulo.value = publicacion.titulo;
            descripcion.value = publicacion.descripcion;
            imagenUrl.value = publicacion.imagenUrl;

            formPublicacion.querySelector("button").textContent =
                "Actualizar publicación";

            tituloFormulario.textContent = "Editando publicación";
        });
    });

    const botonesEliminar = document.querySelectorAll(".btn-eliminar");

    botonesEliminar.forEach(boton => {
        boton.addEventListener("click", async function () {
            const id = Number(boton.dataset.id);
            await eliminarPublicacion(id);
        });
    });
}


// ==========================
// GUARDAR / ACTUALIZAR
// ==========================
formPublicacion.addEventListener("submit", async function (event) {
    event.preventDefault();

    const publicacion = {
        titulo: titulo.value,
        descripcion: descripcion.value,
        imagenUrl: imagenUrl.value
    };

    if (publicacionEditandoId === null) {
        await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(publicacion)
        });

        mostrarMensaje("Publicación guardada correctamente");

    } else {
        await fetch(`${API_URL}/${publicacionEditandoId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(publicacion)
        });

        publicacionEditandoId = null;

        formPublicacion.querySelector("button").textContent =
            "Guardar publicación";

        tituloFormulario.textContent =
            "Nueva publicación";

        mostrarMensaje("Publicación actualizada correctamente");
    }

    formPublicacion.reset();
    cargarPublicaciones();
});


// ==========================
// ELIMINAR
// ==========================
async function eliminarPublicacion(id) {
    const confirmar = confirm("¿Seguro que deseas eliminar esta publicación?");

    if (!confirmar) {
        return;
    }

    await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    mostrarMensaje("Publicación eliminada correctamente");

    cargarPublicaciones();
}


// ==========================
// BUSCADOR
// ==========================
// NUEVO
function filtrarPublicaciones() {
    const texto = buscador.value.toLowerCase();

    const publicacionesFiltradas = publicaciones.filter(publicacion =>
        publicacion.titulo.toLowerCase().includes(texto) ||
        publicacion.descripcion.toLowerCase().includes(texto)
    );

    renderizarPublicaciones(publicacionesFiltradas);
}

// NUEVO
buscador.addEventListener("input", filtrarPublicaciones);


// ==========================
// MENSAJE TOAST
// ==========================
function mostrarMensaje(texto) {
    mensaje.textContent = texto;

    mensaje.classList.remove("hidden");

    setTimeout(function () {
        mensaje.classList.add("hidden");
    }, 2500);
}


// ==========================
// INICIAR
// ==========================
cargarPublicaciones();