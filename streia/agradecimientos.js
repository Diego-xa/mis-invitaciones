const CLAVE_MIEMBROS = "streia_miembros";
const CLAVE_AGRADECIMIENTOS = "streia_agradecimientos";

const TITULOS = {
    comunidad: "Nuestra comunidad",
    seguidores: "Nuestros seguidores",
    amigos: "Nuestros amigos"
};

function leerLista(clave, respaldo = []) {
    try {
        const datos = JSON.parse(localStorage.getItem(clave));
        return Array.isArray(datos) ? datos : respaldo;
    } catch (error) {
        console.error("No se pudieron leer los datos:", error);
        return respaldo;
    }
}

function escaparHTML(valor) {
    return String(valor ?? "").replace(/[&<>"']/g, caracter => {
        const equivalencias = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };
        return equivalencias[caracter];
    });
}

const seccionActual = document.body.dataset.seccion;
const miembros = leerLista(CLAVE_MIEMBROS);
const agradecimientos = leerLista(CLAVE_AGRADECIMIENTOS);
const categoria = agradecimientos.find(item => item.id === seccionActual);

const titulo = TITULOS[seccionActual] || "Agradecimientos";
document.getElementById("tituloSeccion").textContent = `${categoria?.nombre || titulo} ♡`;
document.getElementById("descripcionSeccion").textContent =
    categoria?.mensaje || "Gracias por formar parte de este espacio tan especial.";

function crearTarjeta(miembro) {
    const foto = miembro.foto
        ? `<img src="${escaparHTML(miembro.foto)}" alt="Foto de ${escaparHTML(miembro.nombre)}">`
        : escaparHTML((miembro.nombre || "?").charAt(0).toUpperCase());

    const usuario = String(miembro.tiktok || "").trim().replace(/^@/, "");
    const enlaceTikTok = usuario
        ? `<a class="thanks-tiktok" href="https://www.tiktok.com/@${encodeURIComponent(usuario)}" target="_blank" rel="noopener noreferrer">@${escaparHTML(usuario)} en TikTok ↗</a>`
        : "";

    return `
        <article class="thanks-person-card">
            <div class="thanks-person-photo">${foto}</div>
            <h2>${escaparHTML(miembro.nombre)}</h2>
            <p>${escaparHTML(miembro.mensaje || "Gracias por formar parte de esta comunidad.")}</p>
            ${enlaceTikTok}
        </article>
    `;
}

function mostrarMiembros(termino = "") {
    const contenedor = document.getElementById("listaAgradecidos");
    const busqueda = termino.trim().toLowerCase();

    const filtrados = miembros.filter(miembro => {
        const pertenece = (miembro.seccion || "comunidad") === seccionActual;
        const nombre = String(miembro.nombre || "").toLowerCase();
        const tiktok = String(miembro.tiktok || "").toLowerCase();
        return pertenece && (!busqueda || nombre.includes(busqueda) || tiktok.includes(busqueda));
    });

    if (filtrados.length === 0) {
        contenedor.innerHTML = `
            <p class="thanks-empty">
                ${busqueda
                    ? "No encontramos a ninguna persona con esa búsqueda."
                    : "Todavía no hay personas registradas en esta sección. Pronto aparecerán aquí ♡"}
            </p>
        `;
        return;
    }

    contenedor.innerHTML = filtrados.map(crearTarjeta).join("");
}

document.getElementById("buscarAgradecido").addEventListener("input", evento => {
    mostrarMiembros(evento.target.value);
});

mostrarMiembros();
