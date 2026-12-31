
/* =========================================
   CONFIGURACIÓN GENERAL
========================================= */

const NUMERO_WHATSAPP = "51996347326";
const anioEstrenos = "2026";

const API_CATALOGO =
    "https://catalogo-api.TUUSUARIO.workers.dev/api/pelicula";

// Precios por calidad.
const PRECIOS = {
    "1080p": 3.00,
    "CAM": 3.00,
    "4K": 5.00
};

const NOMBRES_CALIDAD = {
    "1080p": "Full HD 1080p",
    "CAM": "CAM · Calidad cine",
    "4K": "Ultra HD 4K"
};

/* =========================================
   CONFIGURACIÓN DE PAGINACIÓN
========================================= */

const PELICULAS_POR_CARGA = 6;

let cantidadVisible = PELICULAS_POR_CARGA;
let resultadosActuales = [];
let botonVerMas = null;

/* =========================================
   CATEGORÍAS
========================================= */

const CATEGORIAS_PRINCIPALES = [
    { id: "accion", nombre: "Acción" },
    { id: "aventura", nombre: "Aventura" },
    { id: "animacion", nombre: "Animación" },
    { id: "cienciaficcion", nombre: "Ciencia ficción" },
    { id: "comedia", nombre: "Comedia" },
    { id: "drama", nombre: "Drama" },
    { id: "romance", nombre: "Romance" },
    { id: "terror", nombre: "Terror" }
];

const CATEGORIAS_ADICIONALES = [
    { id: "crimen", nombre: "Crimen" },
    { id: "documental", nombre: "Documental" },
    { id: "familia", nombre: "Familia" },
    { id: "fantasia", nombre: "Fantasía" },
    { id: "historia", nombre: "Historia" },
    { id: "misterio", nombre: "Misterio" },
    { id: "suspenso", nombre: "Suspenso" },
    { id: "belica", nombre: "Bélica" },
    { id: "musical", nombre: "Musical" }
];

/* =========================================
   PELÍCULAS
========================================= */

const peliculas = [

    {
        titulo: "Los juegos del hambre: Amanecer en la cosecha",
        consultaOmdb: "The Hunger Games: Sunrise on the Reaping",
        anio: "2026",
        calificacion: 7.3,
        enlaceCalificacion: "https://www.imdb.com/title/tt32558705/",
        posterAutomatico: "",
        calidades: ["1080p", "4K"],

        categoria: "Ciencia ficción",
        generos: ["Acción", "Aventura", "Drama", "Suspenso"],

        etiquetas: [
            "Los juegos del hambre",
            "Haymitch Abernathy",
            "Panem"
        ],

        imagen: "img/Los juegos del hambre: Amanecer en la cosecha.jpg",
        muestra: "",

        descripcion: "Veinticuatro años antes de la historia de Katniss Everdeen, un joven Haymitch Abernathy es seleccionado para participar en los 50.º Juegos del Hambre, conocidos como el Segundo Vasallaje de los Veinticinco. En una edición especialmente cruel, donde cada distrito debe enviar el doble de tributos, Haymitch tendrá que utilizar su inteligencia y astucia para sobrevivir. Mientras forma alianzas inesperadas y descubre la brutalidad del Capitolio, comenzará a desafiar un sistema diseñado para convertir la muerte en espectáculo."
    },

    {
        titulo: "El Corazón de la Bestia",
        consultaOmdb: "Heart of the Beast",
        anio: "2026",
        calificacion: 7.2,
        enlaceCalificacion: "https://www.imdb.com/title/tt7526136/",
        posterAutomatico: "",
        calidades: ["1080p", "4K"],

        categoria: "Acción",
        generos: ["Aventura"],
        etiquetas: ["Supervivencia"],

        imagen: "img/El Corazon de la Bestia.webp",
        muestra: "",

        descripcion: "Tras sobrevivir a un brutal accidente aéreo, un exsoldado de las Fuerzas Especiales y su perro de combate quedan atrapados en la implacable naturaleza salvaje de Alaska. Juntos deberán enfrentarse a condiciones extremas y luchar por sobrevivir mientras buscan el camino de regreso a casa."
    },

    {
        titulo: "Spider Man Brand New Day",
        anio: "2026",
        calificacion: 8.0,
        enlaceCalificacion: "https://www.imdb.com/title/tt22084616/",
        posterAutomatico: "",
        calidades: ["1080p"],

        categoria: "Acción",
        generos: ["Aventura", "Ciencia ficción"],
        etiquetas: ["Marvel", "Superhéroes"],

        imagen: "img/Spider Man Brand New Day.webp",
        muestra: "https://drive.google.com/file/d/1_A3SmAgW9kfXyInOHKLUrjkRf14_tHtx/view?usp=drive_link",

        descripcion: "El mundo ha olvidado quién es Peter Parker, pero él sigue protegiendo Nueva York. Cuando una nueva amenaza aparece y sus poderes comienzan a cambiar, deberá descubrir qué está ocurriendo antes de perder el control."
    },

    {
        titulo: "Noche del demonio - Están entre nosotros",
        consultaOmdb: "Insidious: Out of the Further",
        anio: "2026",
        calificacion: 6.2,
        enlaceCalificacion: "https://www.imdb.com/title/tt32393988/",
        posterAutomatico: "",
        calidades: ["1080p"],

        categoria: "Terror",
        generos: ["Suspenso"],
        etiquetas: ["Insidious", "Paranormal"],

        imagen: "img/Noche del demonio - Están entre nosotros.webp",
        muestra: "",

        descripcion: "Gemma descubre que puede entrar en el más allá y traer de vuelta a sus habitantes. Pero cuando fuerzas oscuras descubren su poder, algo aterrador comienza a cruzar al mundo de los vivos."
    },

    {
        titulo: "Las cartas de la vida (2026)",
        consultaOmdb: "Doing Life",
        anio: "2026",
        calificacion: 6.4,
        enlaceCalificacion: "https://www.imdb.com/find/?q=Doing%20Life",
        posterAutomatico: "",
        calidades: ["1080p"],

        categoria: "Drama",
        generos: ["Romance"],
        etiquetas: [],

        imagen: "img/Las cartas de la vida (2026).webp",
        muestra: "",

        descripcion: "Una madre soltera comienza a intercambiar cartas con un preso que busca una segunda oportunidad. Lo que nace entre palabras y secretos cambiará sus vidas de una forma que ninguno imaginaba."
    },

    {
        titulo: "Coyote vs. Acme",
        anio: "2026",
        calificacion: 7.4,
        enlaceCalificacion: "https://www.imdb.com/title/tt1756855/",
        posterAutomatico: "",
        calidades: ["1080p"],

        categoria: "Comedia",
        generos: ["Animación", "Familia"],
        etiquetas: ["Looney Tunes"],

        imagen: "img/Coyote vs. Acme.webp",
        muestra: "",

        descripcion: "Tras años de trampas fallidas y productos defectuosos, el Coyote decide llevar a ACME a los tribunales. Con un abogado a su lado, descubrirá que detrás de sus desastres se esconde algo mucho más grande."
    },

    {
        titulo: "Proyecto Fin Del Mundo",
        anio: "2026",
        calificacion: 8.2,
        enlaceCalificacion: "https://www.imdb.com/es/title/tt12042730/",
        posterAutomatico: "",
        calidades: ["1080p"],

        categoria: "Ciencia ficción",
        generos: ["Aventura"],
        etiquetas: ["Espacio"],

        imagen: "img/Proyecto Fin Del Mundo.webp",
        muestra: "",

        descripcion: "Un astronauta despierta solo en el espacio y descubre que el Sol está muriendo. Con la humanidad al borde de la extinción, una misión imposible y un encuentro inesperado podrían ser su última esperanza."
    },

    {
        titulo: "Super Mario Galaxy",
        anio: "2026",
        calificacion: 6.2,
        enlaceCalificacion: "https://www.imdb.com/title/tt28650488/",
        posterAutomatico: "",
        calidades: ["1080p"],

        categoria: "Animación",
        generos: ["Aventura", "Familia"],
        etiquetas: ["Nintendo", "Mario"],

        imagen: "img/Super Mario Galaxy.webp",
        muestra: "",

        descripcion: "Una aventura inesperada lleva a Mario y Luigi más allá de las estrellas, donde nuevos aliados y peligros los esperan. Para salvar la galaxia, deberán enfrentarse a una amenaza que podría cambiarlo todo."
    },

    {
        titulo: "Spider-Man No Way Home",
        anio: "2021",
        calificacion: 8.2,
        enlaceCalificacion: "https://www.imdb.com/title/tt10872600/",
        posterAutomatico: "",
        calidades: ["1080p"],

        categoria: "Acción",
        generos: ["Aventura", "Ciencia ficción"],
        etiquetas: ["Marvel", "Superhéroes", "Multiverso"],

        imagen: "img/Spider-Man No Way Home.webp",
        muestra: "",

        descripcion: "La identidad de Peter Parker ha sido revelada y su vida cambia para siempre. Al pedir ayuda al Doctor Strange, un hechizo sale mal y abre las puertas a otros universos, trayendo enemigos inesperados. Ahora Spider-Man deberá enfrentarse a una amenaza que pondrá a prueba todo lo que significa ser un héroe."
    },

    {
        titulo: "Ferrari",
        anio: "2023",
        calificacion: 6.4,
        enlaceCalificacion: "https://www.imdb.com/title/tt3758542/",
        posterAutomatico: "",
        calidades: ["1080p"],

        categoria: "Drama",
        generos: ["Historia"],
        etiquetas: ["Biografía", "Automovilismo"],

        imagen: "img/Ferrari.webp",
        muestra: "",

        descripcion: "Enzo Ferrari atraviesa una crisis que amenaza con destruir su empresa y su vida personal. Con su matrimonio al borde del colapso y el futuro de su escudería en juego, deberá arriesgarlo todo en la legendaria Mille Miglia, una carrera donde la velocidad, la ambición y el peligro pueden cambiarlo todo."
    }

];

/* =========================================
   ELEMENTOS HTML
========================================= */

const moviesGrid = document.getElementById("moviesGrid");
const searchInput = document.getElementById("searchInput");
const movieCount = document.getElementById("movieCount");
const noResults = document.getElementById("noResults");

const generalWhatsapp = document.getElementById("generalWhatsapp");
const genreTabs = document.getElementById("genreTabs");

const sectionHeading = document.getElementById("sectionHeading");
const sectionLabel = document.getElementById("sectionLabel");

/* =========================================
   ESTADO DEL CATÁLOGO
========================================= */

let categoriaActiva = "todos";
let mostrarCategoriasAdicionales = false;

/* =========================================
   UTILIDADES
========================================= */

function escaparHTML(valor) {

    return String(valor ?? "").replace(/[&<>"']/g, caracter => {

        const caracteres = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return caracteres[caracter];

    });

}

function normalizarTexto(texto) {

    return String(texto ?? "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "");

}

function obtenerGeneros(pelicula) {

    return [
        pelicula.categoria,
        ...(Array.isArray(pelicula.generos) ? pelicula.generos : [])
    ].filter(Boolean);

}

function obtenerEtiquetas(pelicula) {

    return Array.isArray(pelicula.etiquetas)
        ? pelicula.etiquetas
        : [];

}

function obtenerCalidades(pelicula) {

    if (Array.isArray(pelicula.calidades)) {

        return [...new Set(pelicula.calidades)].filter(calidad =>
            Object.prototype.hasOwnProperty.call(PRECIOS, calidad)
        );

    }

    if (pelicula.calidad === "Full HD") return ["1080p"];
    if (pelicula.calidad === "CAM") return ["CAM"];
    if (pelicula.calidad === "4K") return ["4K"];

    return [];

}

/* =========================================
   WHATSAPP
========================================= */

function crearMensajeWhatsApp(pelicula, calidad = "") {

    let mensaje =
        `Hola 👋, quisiera consultar por "${pelicula.titulo} (${pelicula.anio})".`;

    if (calidad) {
        mensaje += ` Me interesa la versión ${NOMBRES_CALIDAD[calidad] || calidad}.`;
    }

    mensaje += " ¿Podrían brindarme información para realizar el pedido? 🎬";

    return mensaje;

}

function crearEnlaceWhatsApp(pelicula, calidad = "") {

    const mensaje = crearMensajeWhatsApp(pelicula, calidad);

    return `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensaje)}`;

}

function configurarWhatsAppGeneral() {

    if (!generalWhatsapp) return;

    const mensaje =
        "Hola 👋, quisiera consultar por una película 🎬";

    generalWhatsapp.href =
        `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensaje)}`;

}

/* =========================================
   ENLACES DE MUESTRAS
========================================= */

function obtenerEnlaceMuestra(enlace) {

    try {

        const url = new URL(String(enlace ?? "").trim());

        if (
            url.protocol !== "https:" ||
            url.hostname !== "drive.google.com"
        ) {
            return "";
        }

        return url.href;

    } catch (error) {

        return "";

    }

}

/* =========================================
   CALIFICACIONES
========================================= */

function crearCalificacion(pelicula) {

    const contenedor = document.createElement("div");

    contenedor.className = "movie-rating";

    const notaValor = Number(pelicula.calificacion);

    if (
        pelicula.calificacion === null ||
        pelicula.calificacion === undefined ||
        pelicula.calificacion === "" ||
        !Number.isFinite(notaValor)
    ) {

        contenedor.classList.add("rating-unavailable");
        contenedor.textContent = "Sin calificación";

        return contenedor;

    }

    const estrellasLlenas = Math.max(
        0,
        Math.min(5, Math.round(notaValor / 2))
    );

    const estrellas = document.createElement("span");

    estrellas.className = "rating-stars";

    estrellas.textContent =
        "★".repeat(estrellasLlenas) +
        "☆".repeat(5 - estrellasLlenas);

    const nota = document.createElement("span");

    nota.className = "rating-score";
    nota.textContent = `${notaValor.toFixed(1)}/10`;

    contenedor.append(estrellas, nota);

    return contenedor;

}

/* =========================================
   ETIQUETAS
========================================= */

function crearEtiquetas(pelicula) {

    const etiquetas = obtenerEtiquetas(pelicula);

    if (etiquetas.length === 0) {
        return null;
    }

    const contenedor = document.createElement("div");

    contenedor.className = "movie-tags";

    etiquetas.forEach(etiqueta => {

        const elemento = document.createElement("span");

        elemento.className = "movie-tag";
        elemento.textContent = etiqueta;

        contenedor.appendChild(elemento);

    });

    return contenedor;

}

function crearEtiquetasCalidad(pelicula) {

    const contenedor = document.createElement("div");

    contenedor.className = "movie-quality-list";

    obtenerCalidades(pelicula).forEach(calidad => {

        const etiqueta = document.createElement("span");

        etiqueta.className =
            `movie-quality-option quality-${calidad.toLowerCase()}`;

        etiqueta.textContent =
            calidad === "1080p" ? "Full HD" : calidad;

        contenedor.appendChild(etiqueta);

    });

    return contenedor;

}

/* =========================================
   MODAL
========================================= */

function crearModal() {

    if (document.getElementById("movieModal")) return;

    const modal = document.createElement("div");

    modal.id = "movieModal";
    modal.className = "movie-modal";

    modal.setAttribute("aria-hidden", "true");

    modal.innerHTML = `
        <div class="movie-modal-content"
             role="dialog"
             aria-modal="true"
             aria-labelledby="movieModalTitle">

            <button class="movie-modal-close"
                    type="button"
                    aria-label="Cerrar ventana">
                ×
            </button>

            <div id="movieModalBody"></div>

        </div>
    `;

    document.body.appendChild(modal);

    modal.addEventListener("click", evento => {

        if (evento.target === modal) {
            cerrarModal();
        }

    });

    modal.querySelector(".movie-modal-close")
        .addEventListener("click", cerrarModal);

    document.addEventListener("keydown", evento => {

        if (evento.key === "Escape") {
            cerrarModal();
        }

    });

}

function abrirModal(pelicula) {

    const modal = document.getElementById("movieModal");
    const cuerpo = document.getElementById("movieModalBody");

    if (!modal || !cuerpo) return;

    const calidades = obtenerCalidades(pelicula);

    const preciosHTML = calidades.map(calidad => {

        const precio = PRECIOS[calidad];

        if (precio === undefined) return "";

        const enlace = crearEnlaceWhatsApp(pelicula, calidad);
        const nombre = NOMBRES_CALIDAD[calidad] || calidad;

        return `
            <div class="movie-modal-price">

                <span>${escaparHTML(nombre)}</span>

                <strong>S/ ${precio.toFixed(2)}</strong>

                <a href="${enlace}"
                   target="_blank"
                   rel="noopener noreferrer">
                    💬 Consultar ${escaparHTML(calidad)}
                </a>

            </div>
        `;

    }).join("");

    const imagen = pelicula.posterAutomatico || pelicula.imagen;

    const enlaceMuestra = obtenerEnlaceMuestra(pelicula.muestra);

    const muestraHTML = enlaceMuestra ? `
        <div class="movie-modal-sample">
            <a href="${escaparHTML(enlaceMuestra)}"
               target="_blank"
               rel="noopener noreferrer">
                ▶ Ver muestra
            </a>
        </div>
    ` : "";

    cuerpo.innerHTML = `

        <div class="movie-modal-main">

            <img class="movie-modal-poster"
                 src="${escaparHTML(imagen)}"
                 alt="Póster de ${escaparHTML(pelicula.titulo)}">

            <div>

                <h2 class="movie-modal-title" id="movieModalTitle">
                    ${escaparHTML(pelicula.titulo)}
                </h2>

                <span class="movie-modal-year">
                    ${escaparHTML(pelicula.anio)}
                </span>

                <div id="modalRating"></div>

                <p class="movie-modal-genres">
                    ${escaparHTML(obtenerGeneros(pelicula).join(" · "))}
                </p>

                ${pelicula.enlaceCalificacion ? `
                    <a class="movie-modal-imdb"
                       href="${escaparHTML(pelicula.enlaceCalificacion)}"
                       target="_blank"
                       rel="noopener noreferrer">
                        Ver en IMDb ↗
                    </a>
                ` : ""}

            </div>

        </div>

        <p class="movie-modal-description">
            ${escaparHTML(pelicula.descripcion || "No hay descripción disponible.")}
        </p>

        ${muestraHTML}

        <div class="movie-modal-section">

            <h4>Selecciona tu calidad</h4>

            <div class="movie-modal-prices">
                ${preciosHTML || "<p>No hay calidades disponibles.</p>"}
            </div>

            <p class="movie-modal-price-note">
                El precio es por película. Las versiones disponibles dependen
                de cada título.
            </p>

        </div>

    `;

    const rating = cuerpo.querySelector("#modalRating");

    if (rating) {
        rating.appendChild(crearCalificacion(pelicula));
    }

    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

}

function cerrarModal() {

    const modal = document.getElementById("movieModal");

    if (!modal) return;

    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

}

/* =========================================
   CREAR TARJETA
========================================= */

function crearTarjeta(pelicula) {

    const tarjeta = document.createElement("article");

    tarjeta.className = "movie-card";
    tarjeta.tabIndex = 0;
    tarjeta.setAttribute("role", "button");

    tarjeta.setAttribute(
        "aria-label",
        `Ver detalles de ${pelicula.titulo}`
    );

    const posterWrapper = document.createElement("div");

    posterWrapper.className = "movie-poster-wrapper";

    const imagen = document.createElement("img");

    imagen.className = "movie-poster";
    imagen.alt = `Póster de ${pelicula.titulo}`;
    imagen.loading = "lazy";
    imagen.src = pelicula.posterAutomatico || pelicula.imagen;

    imagen.addEventListener("error", () => {

        if (
            pelicula.posterAutomatico &&
            imagen.src !== new URL(pelicula.imagen, document.baseURI).href
        ) {

            imagen.src = pelicula.imagen;
            return;

        }

        imagen.style.display = "none";

    }, { once: true });

    posterWrapper.appendChild(imagen);

    const info = document.createElement("div");

    info.className = "movie-info";

    const titulo = document.createElement("h3");

    titulo.className = "movie-title";
    titulo.textContent = pelicula.titulo;

    const calificacion = crearCalificacion(pelicula);

    const genero = document.createElement("p");

    genero.className = "movie-genre";
    genero.textContent = obtenerGeneros(pelicula).join(" · ");

    const etiquetas = crearEtiquetas(pelicula);
    const calidades = crearEtiquetasCalidad(pelicula);

    info.append(
        titulo,
        calificacion,
        genero
    );

    if (etiquetas) {
        info.appendChild(etiquetas);
    }

    if (obtenerCalidades(pelicula).length > 0) {
        info.appendChild(calidades);
    }

    tarjeta.append(
        posterWrapper,
        info
    );

    tarjeta.addEventListener("click", () => {
        abrirModal(pelicula);
    });

    tarjeta.addEventListener("keydown", evento => {

        if (evento.key === "Enter" || evento.key === " ") {

            evento.preventDefault();
            abrirModal(pelicula);

        }

    });

    return tarjeta;

}

/* =========================================
   CATEGORÍAS DISPONIBLES
========================================= */

function obtenerCategoriasDisponibles() {

    const todas = [
        ...CATEGORIAS_PRINCIPALES,
        ...CATEGORIAS_ADICIONALES
    ];

    return todas.filter(categoria => {

        return peliculas.some(pelicula => {

            return obtenerGeneros(pelicula).some(genero => {

                return normalizarTexto(genero) === categoria.id;

            });

        });

    });

}

/* =========================================
   PESTAÑAS DE CATEGORÍAS
========================================= */

function crearPestanas() {

    if (!genreTabs) return;

    genreTabs.innerHTML = "";

    const disponibles = obtenerCategoriasDisponibles();

    const principales = disponibles.filter(categoria =>
        CATEGORIAS_PRINCIPALES.some(item => item.id === categoria.id)
    );

    const adicionales = disponibles.filter(categoria =>
        CATEGORIAS_ADICIONALES.some(item => item.id === categoria.id)
    );

    const fijas = [
        { id: "todos", nombre: "Todos" },
        {
            id: "estrenos",
            nombre: `Estrenos ${anioEstrenos}`
        }
    ];

    fijas.forEach(pestana => {
        crearBotonCategoria(pestana, false);
    });

    principales.forEach(categoria => {

        crearBotonCategoria({
            id: `categoria:${categoria.id}`,
            nombre: categoria.nombre
        }, false);

    });

    adicionales.forEach(categoria => {

        crearBotonCategoria({
            id: `categoria:${categoria.id}`,
            nombre: categoria.nombre
        }, true);

    });

    if (adicionales.length > 0) {

        const botonMas = document.createElement("button");

        botonMas.type = "button";
        botonMas.className = "genre-tab more-button";

        botonMas.textContent = mostrarCategoriasAdicionales
            ? "Ver menos −"
            : "Ver más +";

        botonMas.setAttribute(
            "aria-expanded",
            String(mostrarCategoriasAdicionales)
        );

        botonMas.addEventListener("click", () => {

            mostrarCategoriasAdicionales = !mostrarCategoriasAdicionales;

            genreTabs.classList.toggle(
                "show-more",
                mostrarCategoriasAdicionales
            );

            botonMas.textContent = mostrarCategoriasAdicionales
                ? "Ver menos −"
                : "Ver más +";

            botonMas.setAttribute(
                "aria-expanded",
                String(mostrarCategoriasAdicionales)
            );

        });

        genreTabs.appendChild(botonMas);

    }

    genreTabs.classList.toggle(
        "show-more",
        mostrarCategoriasAdicionales
    );

}

function crearBotonCategoria(pestana, esAdicional) {

    const boton = document.createElement("button");

    boton.type = "button";
    boton.className = "genre-tab";

    if (esAdicional) {
        boton.classList.add("extra-category");
    }

    boton.textContent = pestana.nombre;

    const activa = categoriaActiva === pestana.id;

    boton.classList.toggle("active", activa);

    boton.setAttribute(
        "aria-pressed",
        String(activa)
    );

    boton.addEventListener("click", () => {

        categoriaActiva = pestana.id;

        if (esAdicional) {
            mostrarCategoriasAdicionales = true;
        }

        crearPestanas();
        actualizarCatalogo();

    });

    genreTabs.appendChild(boton);

}

/* =========================================
   FILTRAR POR CATEGORÍA
========================================= */

function perteneceACategoria(pelicula) {

    if (categoriaActiva === "todos") {
        return true;
    }

    if (categoriaActiva === "estrenos") {

        return String(pelicula.anio).trim() === String(anioEstrenos);

    }

    if (categoriaActiva.startsWith("categoria:")) {

        const seleccionada = categoriaActiva.replace(
            "categoria:",
            ""
        );

        return obtenerGeneros(pelicula).some(genero => {

            return normalizarTexto(genero) === seleccionada;

        });

    }

    return true;

}

/* =========================================
   BUSCADOR
========================================= */

function coincideConBusqueda(pelicula, texto) {

    const busqueda = normalizarTexto(texto);

    if (!busqueda) return true;

    const contenido = normalizarTexto([

        pelicula.titulo,
        pelicula.anio,
        ...obtenerCalidades(pelicula),
        pelicula.categoria,

        ...obtenerGeneros(pelicula),
        ...obtenerEtiquetas(pelicula),

        pelicula.descripcion,
        pelicula.consultaOmdb

    ].join(" "));

    return contenido.includes(busqueda);

}

/* =========================================
   TÍTULOS DE SECCIÓN
========================================= */

function actualizarTitulo() {

    if (!sectionHeading || !sectionLabel) return;

    if (categoriaActiva === "estrenos") {

        sectionHeading.textContent = `🔥 Estrenos ${anioEstrenos}`;
        sectionLabel.textContent = "PELÍCULAS DEL AÑO";

        return;

    }

    if (categoriaActiva === "todos") {

        sectionHeading.textContent = "🎬 Todas las películas";
        sectionLabel.textContent = "CATÁLOGO COMPLETO";

        return;

    }

    const categoria = obtenerCategoriasDisponibles().find(
        item => item.id === categoriaActiva.replace("categoria:", "")
    );

    if (categoria) {

        sectionHeading.textContent = `🎬 ${categoria.nombre}`;
        sectionLabel.textContent = "PELÍCULAS POR CATEGORÍA";

    }

}

/* =========================================
   BOTÓN VER MÁS
========================================= */

function crearBotonVerMas() {

    if (!moviesGrid || botonVerMas) return;

    botonVerMas = document.createElement("button");

    botonVerMas.type = "button";
    botonVerMas.id = "loadMoreMovies";
    botonVerMas.className = "load-more-button";
    botonVerMas.textContent = "Ver más películas ↓";

    botonVerMas.addEventListener("click", () => {

        cantidadVisible += PELICULAS_POR_CARGA;

        mostrarPeliculas(resultadosActuales);

    });

    // Insertar el botón debajo del catálogo.
    moviesGrid.insertAdjacentElement("afterend", botonVerMas);

}

/* =========================================
   MOSTRAR PELÍCULAS CON PAGINACIÓN
========================================= */

function mostrarPeliculas(lista) {

    if (!moviesGrid || !movieCount || !noResults) return;

    // Crear el botón automáticamente.
    crearBotonVerMas();

    // Limpiar tarjetas anteriores.
    moviesGrid.innerHTML = "";

    // Obtener únicamente las películas visibles.
    const peliculasMostrar = lista.slice(0, cantidadVisible);

    // Actualizar contador.
    if (lista.length === 0) {

        movieCount.textContent = "0 películas";

    } else {

        movieCount.textContent =
            `Mostrando ${peliculasMostrar.length} de ${lista.length} películas`;

    }

    // Mostrar mensaje cuando no hay resultados.
    noResults.classList.toggle(
        "hidden",
        lista.length !== 0
    );

    // Crear tarjetas.
    peliculasMostrar.forEach(pelicula => {

        const tarjeta = crearTarjeta(pelicula);

        moviesGrid.appendChild(tarjeta);

    });

    // Controlar visibilidad del botón.
    if (botonVerMas) {

        const quedanPeliculas =
            peliculasMostrar.length < lista.length;

        botonVerMas.style.display =
            quedanPeliculas ? "block" : "none";

        if (quedanPeliculas) {

            const restantes = lista.length - peliculasMostrar.length;

            botonVerMas.textContent =
                `Ver más películas (${restantes}) ↓`;

        }

    }

}

/* =========================================
   ACTUALIZAR CATÁLOGO
========================================= */

function actualizarCatalogo(reiniciarPaginacion = true) {

    actualizarTitulo();

    // Reiniciar a las primeras seis al cambiar búsqueda
    // o categoría.
    if (reiniciarPaginacion) {

        cantidadVisible = PELICULAS_POR_CARGA;

    }

    const texto = searchInput ? searchInput.value : "";

    // Filtrar todo el catálogo, no solamente las visibles.
    resultadosActuales = peliculas.filter(pelicula => {

        return (
            perteneceACategoria(pelicula) &&
            coincideConBusqueda(pelicula, texto)
        );

    });

    mostrarPeliculas(resultadosActuales);

}

/* =========================================
   CONSULTA OPCIONAL DE OMDb
========================================= */

const consultasRealizadas = new Map();

async function obtenerDatosAutomaticos(pelicula) {

    if (
        !API_CATALOGO ||
        API_CATALOGO.includes("TUUSUARIO")
    ) {
        return null;
    }

    const titulo = pelicula.consultaOmdb || pelicula.titulo;
    const clave = `${titulo}-${pelicula.anio}`;

    if (consultasRealizadas.has(clave)) {
        return consultasRealizadas.get(clave);
    }

    const promesa = (async () => {

        try {

            const parametros = new URLSearchParams({
                titulo,
                anio: String(pelicula.anio)
            });

            const respuesta = await fetch(
                `${API_CATALOGO}?${parametros}`
            );

            if (!respuesta.ok) {
                return null;
            }

            const datos = await respuesta.json();

            if (datos.error) {
                return null;
            }

            return datos;

        } catch (error) {

            console.warn(
                "No se pudieron cargar datos externos:",
                error
            );

            return null;

        }

    })();

    consultasRealizadas.set(clave, promesa);

    return promesa;

}

async function cargarDatosAutomaticos() {

    if (
        !API_CATALOGO ||
        API_CATALOGO.includes("TUUSUARIO")
    ) {
        return;
    }

    await Promise.all(

        peliculas.map(async pelicula => {

            const datos = await obtenerDatosAutomaticos(pelicula);

            if (!datos) return;

            const nota = Number(datos.puntuacion);

            if (
                datos.puntuacion !== null &&
                datos.puntuacion !== "" &&
                Number.isFinite(nota) &&
                nota >= 0 &&
                nota <= 10
            ) {

                pelicula.calificacion = nota;

            }

            if (datos.enlace) {
                pelicula.enlaceCalificacion = datos.enlace;
            }

            if (datos.poster) {
                pelicula.posterAutomatico = datos.poster;
            }

        })

    );

    // Actualizar tarjetas sin reiniciar la paginación.
    actualizarCatalogo(false);

}

/* =========================================
   INICIALIZACIÓN
========================================= */

// Crear modal.
crearModal();

// Buscador.
if (searchInput) {

    searchInput.addEventListener("input", () => {

        actualizarCatalogo();

    });

}

// WhatsApp.
configurarWhatsAppGeneral();

// Categorías.
crearPestanas();

// Catálogo inicial.
actualizarCatalogo();

// Consultar datos externos si la API está configurada.
cargarDatosAutomaticos();
