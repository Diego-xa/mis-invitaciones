/* =========================================
   CONFIGURACIÓN GENERAL
========================================= */

const NUMERO_WHATSAPP = "51996347326";
const anioEstrenos = "2026";

const API_CATALOGO =
    "https://catalogo-api.TUUSUARIO.workers.dev/api/pelicula";

/* =========================================
   CATEGORÍAS
========================================= */

// Categorías principales: siempre se muestran si tienen películas.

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

// Categorías adicionales: aparecen dentro de «Ver más»
// solamente cuando hay películas clasificadas en ellas.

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
        titulo: "El Corazón de la Bestia",
        consultaOmdb: "Heart of the Beast",
        anio: "2026",
        calificacion: 7.2,
        enlaceCalificacion: "https://www.imdb.com/title/tt7526136/",
        posterAutomatico: "",
        calidad: "Full HD",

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
        calidad: "Full HD",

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
        calidad: "Full HD",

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
        calidad: "Full HD",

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
        calidad: "Full HD",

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
        calidad: "Full HD",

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
        calidad: "Full HD",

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
        calidad: "Full HD",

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
        calidad: "Full HD",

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

const sampleModal = document.getElementById("sampleModal");
const sampleFrame = document.getElementById("sampleFrame");
const sampleTitle = document.getElementById("sampleTitle");
const closeSample = document.getElementById("closeSample");

/* =========================================
   ESTADO DEL CATÁLOGO
========================================= */

let categoriaActiva = "todos";
let mostrarCategoriasAdicionales = false;

let elementoAnteriorModal = null;

/* =========================================
   UTILIDADES
========================================= */

function normalizarTexto(texto) {
    return String(texto ?? "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "");
}

// Obtiene todos los géneros de una película.
// La categoría principal también cuenta como género.

function obtenerGeneros(pelicula) {
    return [
        pelicula.categoria,
        ...(Array.isArray(pelicula.generos) ? pelicula.generos : [])
    ].filter(Boolean);
}

// Obtiene las etiquetas especiales.

function obtenerEtiquetas(pelicula) {
    return Array.isArray(pelicula.etiquetas)
        ? pelicula.etiquetas
        : [];
}

// Construye un enlace de WhatsApp.

function crearEnlaceWhatsApp(titulo, anio) {
    const mensaje =
        `Hola 👋, quisiera consultar por la película "${titulo} (${anio})" 🎬`;

    return `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
}

/* =========================================
   CATEGORÍAS DISPONIBLES
========================================= */

// Una categoría aparece solamente si al menos una película
// tiene esa categoría principal o ese género secundario.

function obtenerCategoriasDisponibles() {

    const categoriasDisponibles = [
        ...CATEGORIAS_PRINCIPALES,
        ...CATEGORIAS_ADICIONALES
    ];

    return categoriasDisponibles.filter(categoria => {

        return peliculas.some(pelicula => {

            return obtenerGeneros(pelicula).some(genero => {
                return normalizarTexto(genero) === categoria.id;
            });

        });

    });
}

/* =========================================
   REPRODUCTOR DE MUESTRAS
========================================= */

// Convierte un enlace de Google Drive en un enlace de reproducción.

function obtenerEnlaceReproduccion(enlace) {

    const url = String(enlace ?? "").trim();

    // Formato: /file/d/ID/view

    const coincidencia = url.match(/\/file\/d\/([^/?]+)/);

    if (coincidencia) {
        return `https://drive.google.com/file/d/${coincidencia[1]}/preview`;
    }

    // Formato: ?id=ID

    const idCoincide = url.match(/[?&]id=([^&]+)/);

    if (idCoincide && url.includes("drive.google.com")) {
        return `https://drive.google.com/file/d/${idCoincide[1]}/preview`;
    }

    return "";
}

// Abre el reproductor.

function abrirMuestra(pelicula) {

    if (!sampleModal || !sampleFrame || !sampleTitle) {
        console.error("No se encontró el reproductor en index.html.");
        return;
    }

    const enlace = obtenerEnlaceReproduccion(pelicula.muestra);

    if (!enlace) {
        alert("El enlace de la muestra no es válido.");
        return;
    }

    elementoAnteriorModal = document.activeElement;

    sampleTitle.textContent = `Ver muestra: ${pelicula.titulo}`;

    sampleModal.classList.remove("hidden");
    sampleModal.setAttribute("aria-hidden", "false");

    document.body.classList.add("sample-modal-open");

    // Asignamos la dirección después de mostrar el modal.
    sampleFrame.src = enlace;

    if (closeSample) {
        closeSample.focus();
    }
}

// Cierra el reproductor y detiene la reproducción.

function cerrarMuestra() {

    if (!sampleModal || !sampleFrame) return;

    sampleFrame.src = "about:blank";

    sampleModal.classList.add("hidden");
    sampleModal.setAttribute("aria-hidden", "true");

    document.body.classList.remove("sample-modal-open");

    if (
        elementoAnteriorModal &&
        typeof elementoAnteriorModal.focus === "function"
    ) {
        elementoAnteriorModal.focus();
    }

    elementoAnteriorModal = null;
}

// Botón de cierre.

if (closeSample) {
    closeSample.addEventListener("click", cerrarMuestra);
}

// Cerrar al pulsar fuera del reproductor.

if (sampleModal) {

    const fondo = sampleModal.querySelector(".sample-modal-backdrop");

    if (fondo) {
        fondo.addEventListener("click", cerrarMuestra);
    }

}

// Cerrar con Escape.

document.addEventListener("keydown", evento => {

    if (
        evento.key === "Escape" &&
        sampleModal &&
        !sampleModal.classList.contains("hidden")
    ) {
        cerrarMuestra();
    }

});

/* =========================================
   PESTAÑAS DE CATEGORÍAS
========================================= */

function crearPestanas() {

    if (!genreTabs) return;

    genreTabs.innerHTML = "";

    // Clases principales y adicionales que realmente tienen películas.
    const categoriasDisponibles = obtenerCategoriasDisponibles();

    const categoriasPrincipales = categoriasDisponibles.filter(categoria =>
        CATEGORIAS_PRINCIPALES.some(principal => principal.id === categoria.id)
    );

    const categoriasAdicionales = categoriasDisponibles.filter(categoria =>
        CATEGORIAS_ADICIONALES.some(adicional => adicional.id === categoria.id)
    );

    const pestanasFijas = [
        { id: "todos", nombre: "Todos" },
        {
            id: "estrenos",
            nombre: `Estrenos ${anioEstrenos}`
        }
    ];

    // Crear pestañas fijas.

    pestanasFijas.forEach(pestana => {

        crearBotonCategoria(
            pestana,
            false
        );

    });

    // Crear categorías principales.

    categoriasPrincipales.forEach(categoria => {

        crearBotonCategoria(
            {
                id: `categoria:${categoria.id}`,
                nombre: categoria.nombre
            },
            false
        );

    });

    // Crear categorías adicionales.

    categoriasAdicionales.forEach(categoria => {

        crearBotonCategoria(
            {
                id: `categoria:${categoria.id}`,
                nombre: categoria.nombre
            },
            true
        );

    });

    // Botón Ver más, solamente si hay categorías adicionales.

    if (categoriasAdicionales.length > 0) {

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

    // Mantener desplegadas las categorías adicionales
    // si el usuario ya había abierto Ver más.

    genreTabs.classList.toggle(
        "show-more",
        mostrarCategoriasAdicionales
    );

}

// Crea un botón individual.

function crearBotonCategoria(pestana, esAdicional) {

    const boton = document.createElement("button");

    boton.type = "button";
    boton.className = "genre-tab";

    if (esAdicional) {
        boton.classList.add("extra-category");
    }

    boton.textContent = pestana.nombre;

    const estaActiva = categoriaActiva === pestana.id;

    boton.classList.toggle("active", estaActiva);

    boton.setAttribute(
        "aria-pressed",
        String(estaActiva)
    );

    boton.addEventListener("click", () => {

        categoriaActiva = pestana.id;

        // Si selecciona una categoría adicional,
        // mantiene abierto el apartado Ver más.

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

    // Todas las películas.

    if (categoriaActiva === "todos") {
        return true;
    }

    // Estrenos del año configurado.

    if (categoriaActiva === "estrenos") {

        return String(pelicula.anio).trim() === String(anioEstrenos);

    }

    // Categorías y géneros.

    if (categoriaActiva.startsWith("categoria:")) {

        const categoriaSeleccionada = categoriaActiva.replace(
            "categoria:",
            ""
        );

        return obtenerGeneros(pelicula).some(genero => {

            return normalizarTexto(genero) === categoriaSeleccionada;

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
        pelicula.calidad,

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

    const categoriaSeleccionada = obtenerCategoriasDisponibles().find(
        categoria => categoria.id === categoriaActiva.replace("categoria:", "")
    );

    if (categoriaSeleccionada) {

        sectionHeading.textContent = `🎬 ${categoriaSeleccionada.nombre}`;
        sectionLabel.textContent = "PELÍCULAS POR CATEGORÍA";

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

    if (pelicula.enlaceCalificacion) {

        const fuente = document.createElement("a");

        fuente.className = "rating-source";
        fuente.href = pelicula.enlaceCalificacion;
        fuente.target = "_blank";
        fuente.rel = "noopener noreferrer";
        fuente.textContent = "IMDb";

        contenedor.appendChild(fuente);

    }

    return contenedor;

}

/* =========================================
   CREAR ETIQUETAS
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

/* =========================================
   CREAR TARJETA
========================================= */

function crearTarjeta(pelicula) {

    /* TARJETA */

    const tarjeta = document.createElement("article");

    tarjeta.className = "movie-card";

    /* IMAGEN */

    const posterWrapper = document.createElement("div");

    posterWrapper.className = "movie-poster-wrapper";

    const imagen = document.createElement("img");

    imagen.className = "movie-poster";
    imagen.alt = `Póster de ${pelicula.titulo}`;
    imagen.loading = "lazy";
    imagen.src = pelicula.posterAutomatico || pelicula.imagen;

    imagen.addEventListener("error", () => {

        // Si falla el póster automático, intentar la imagen local.

        if (
            pelicula.posterAutomatico &&
            imagen.src !== new URL(pelicula.imagen, document.baseURI).href
        ) {

            imagen.src = pelicula.imagen;
            return;

        }

        // Si también falla la imagen local, ocultarla.

        imagen.style.display = "none";

    }, { once: true });

    /* AÑO Y CALIDAD */

    const meta = document.createElement("div");

    meta.className = "movie-meta";

    const anio = document.createElement("span");

    anio.className = "movie-year";
    anio.textContent = pelicula.anio;

    const calidad = document.createElement("span");

    calidad.className = "movie-quality";
    calidad.textContent = pelicula.calidad;

    meta.append(anio, calidad);

    posterWrapper.append(imagen, meta);

    /* INFORMACIÓN */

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

    const descripcion = document.createElement("p");

    descripcion.className = "movie-description";
    descripcion.textContent = pelicula.descripcion;

    /* BOTONES */

    const acciones = document.createElement("div");

    acciones.className = "movie-actions";

    // Botón para muestras autorizadas.

    if (pelicula.muestra && pelicula.muestra.trim()) {

        const botonMuestra = document.createElement("button");

        botonMuestra.type = "button";
        botonMuestra.className = "movie-button sample-button";
        botonMuestra.textContent = "▶ Ver muestra";

        botonMuestra.addEventListener("click", () => {
            abrirMuestra(pelicula);
        });

        acciones.appendChild(botonMuestra);

    }

    // Botón de WhatsApp.

    const botonWhatsApp = document.createElement("a");

    botonWhatsApp.className = "movie-button";

    botonWhatsApp.href = crearEnlaceWhatsApp(
        pelicula.titulo,
        pelicula.anio
    );

    botonWhatsApp.target = "_blank";
    botonWhatsApp.rel = "noopener noreferrer";
    botonWhatsApp.textContent = "💬 Consultar";

    acciones.appendChild(botonWhatsApp);

    /* UNIR ELEMENTOS */

    info.append(
        titulo,
        calificacion,
        genero
    );

    if (etiquetas) {
        info.appendChild(etiquetas);
    }

    info.append(
        descripcion,
        acciones
    );

    tarjeta.append(
        posterWrapper,
        info
    );

    return tarjeta;

}

/* =========================================
   MOSTRAR PELÍCULAS
========================================= */

function mostrarPeliculas(lista) {

    if (!moviesGrid || !movieCount || !noResults) return;

    moviesGrid.innerHTML = "";

    movieCount.textContent =
        `${lista.length} ${lista.length === 1 ? "película" : "películas"}`;

    noResults.classList.toggle(
        "hidden",
        lista.length !== 0
    );

    lista.forEach(pelicula => {

        const tarjeta = crearTarjeta(pelicula);

        moviesGrid.appendChild(tarjeta);

    });

}

/* =========================================
   ACTUALIZAR CATÁLOGO
========================================= */

function actualizarCatalogo() {

    actualizarTitulo();

    const texto = searchInput ? searchInput.value : "";

    const resultados = peliculas.filter(pelicula => {

        return (
            perteneceACategoria(pelicula) &&
            coincideConBusqueda(pelicula, texto)
        );

    });

    mostrarPeliculas(resultados);

}

/* =========================================
   CONFIGURAR WHATSAPP GENERAL
========================================= */

function configurarWhatsAppGeneral() {

    if (!generalWhatsapp) return;

    const mensaje =
        "Hola 👋, quisiera consultar por una película 🎬";

    generalWhatsapp.href =
        `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensaje)}`;

}

/* =========================================
   CONSULTA OPCIONAL DE OMDb
========================================= */

const consultasRealizadas = new Map();

async function obtenerDatosAutomaticos(pelicula) {

    // No hacer consultas si la API todavía es un marcador de posición.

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

// Actualiza calificaciones y pósteres cuando OMDb está configurado.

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

    actualizarCatalogo();

}

/* =========================================
   INICIALIZACIÓN
========================================= */

// Buscador.

if (searchInput) {

    searchInput.addEventListener("input", actualizarCatalogo);

}

// WhatsApp.

configurarWhatsAppGeneral();

// Categorías.

crearPestanas();

// Mostrar catálogo inicial.

actualizarCatalogo();

// Consultar datos externos si la API está configurada.

cargarDatosAutomaticos();