

/* =========================================

   CONFIGURACIÓN GENERAL

========================================= */



const XP_POR_SOL = 5;

const XP_POR_NIVEL = 25;



// ACCESO DEMOSTRATIVO.

// No es seguro para publicar: las credenciales

// quedan visibles en el código del navegador.

const USUARIO_ADMIN = "admin";

const CLAVE_ADMIN = "streia123";



const CLAVE_MIEMBROS = "streia_miembros";

const CLAVE_AGRADECIMIENTOS = "streia_agradecimientos";





/* =========================================

   DATOS INICIALES

========================================= */



const MIEMBROS_INICIALES = [

    {

        id: "diego",

        nombre: "Diego D' Streia ⭐️ 💙",

        puntos: 20,

        foto: "img/fondo negro.png",

        mensaje: "Gracias por formar parte.",

        seccion: "amigos"

    },

    {

        id: "steita",

        nombre: "Steita",

        puntos: 100,

        foto: "",

        mensaje: "Una persona especial de la comunidad.",

        seccion: "comunidad"

    },

    {

        id: "superfan",

        nombre: "Super Fan",

        puntos: 125,

        foto: "",

        mensaje: "Gracias por tu apoyo.",

        seccion: "seguidores"

    }

];



const AGRADECIMIENTOS_INICIALES = [

    {

        id: "comunidad",

        nombre: "Nuestra comunidad",

        mensaje: "Gracias por cada momento compartido."

    },

    {

        id: "seguidores",

        nombre: "Nuestros seguidores",

        mensaje: "Gracias por estar presentes."

    },

    {

        id: "amigos",

        nombre: "Nuestros amigos",

        mensaje: "Gracias por hacer especial este espacio."

    }

];





/* =========================================

   CARGAR Y GUARDAR INFORMACIÓN

========================================= */



function cargarDatos(clave, datosIniciales) {

    try {

        const guardado = localStorage.getItem(clave);



        if (guardado) {

            const datos = JSON.parse(guardado);



            if (Array.isArray(datos)) {

                return datos;

            }

        }

    } catch (error) {

        console.error("No se pudieron cargar los datos:", error);

    }



    return datosIniciales.map(item => ({ ...item }));

}



let MIEMBROS = cargarDatos(CLAVE_MIEMBROS, MIEMBROS_INICIALES);

let AGRADECIMIENTOS = cargarDatos(

    CLAVE_AGRADECIMIENTOS,

    AGRADECIMIENTOS_INICIALES

);



function guardarMiembros() {

    localStorage.setItem(CLAVE_MIEMBROS, JSON.stringify(MIEMBROS));

}



function guardarAgradecimientos() {

    localStorage.setItem(

        CLAVE_AGRADECIMIENTOS,

        JSON.stringify(AGRADECIMIENTOS)

    );

}





/* =========================================

   FUNCIONES DE XP Y NIVELES

========================================= */



function getLevel(puntos) {

    return Math.floor(puntos / XP_POR_NIVEL);

}



function getProgress(puntos) {

    return (puntos % XP_POR_NIVEL) / XP_POR_NIVEL * 100;

}



function getXPRestante(puntos) {

    const restante = XP_POR_NIVEL - (puntos % XP_POR_NIVEL);



    return restante;

}



function getBadge(nivel) {

    if (nivel >= 30) return "🏆 Legendario";

    if (nivel >= 20) return "💎 pa eso :V";

    if (nivel >= 10) return "👑 puchainon";

    if (nivel >= 5) return "💜 Super Fan";

    if (nivel >= 4) return "✨ Destacado";

    if (nivel >= 3) return "💗 Especial";

    if (nivel >= 2) return "🌷 Steita";

    if (nivel >= 1) return "🌱 miserable";



    return "♡ Aspirante";

}





/* =========================================

   FUNCIONES DE SEGURIDAD VISUAL

========================================= */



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



function obtenerFoto(miembro) {

    if (miembro.foto) {

        return `

            <img

                src="${escaparHTML(miembro.foto)}"

                alt="Foto de ${escaparHTML(miembro.nombre)}"

            >

        `;

    }



    return `<span>${escaparHTML(miembro.nombre.charAt(0).toUpperCase())}</span>`;

}





/* =========================================

   ORDENAR MIEMBROS

========================================= */



function ordenarMiembros() {

    return [...MIEMBROS].sort((a, b) => b.puntos - a.puntos);

}





/* =========================================

   MOSTRAR PODIO

========================================= */



function mostrarPodio() {

    const contenedor = document.getElementById("podium");

    const miembros = ordenarMiembros().slice(0, 3);



    const posiciones = [

        { clase: "second", medalla: "🥈" },

        { clase: "first", medalla: "🥇" },

        { clase: "third", medalla: "🥉" }

    ];



    const ordenPodio = [

        miembros[1],

        miembros[0],

        miembros[2]

    ];



    contenedor.innerHTML = "";



    ordenPodio.forEach((miembro, indice) => {

        if (!miembro) return;



        const posicion = posiciones[indice];

        const nivel = getLevel(miembro.puntos);



        contenedor.innerHTML += `

            <div class="podium-card ${posicion.clase}">

                <div class="podium-medal">${posicion.medalla}</div>



                <h3>${escaparHTML(miembro.nombre)}</h3>



                <p>${getBadge(nivel)}</p>

                <p>Nivel ${nivel}</p>

                <p>${miembro.puntos} XP</p>

            </div>

        `;

    });

}





/* =========================================

   MOSTRAR RANKING

========================================= */



function mostrarRanking() {

    const contenedor = document.getElementById("ranking");

    const miembros = ordenarMiembros();



    contenedor.innerHTML = "";



    miembros.forEach((miembro, indice) => {

        const nivel = getLevel(miembro.puntos);

        const progreso = getProgress(miembro.puntos);

        const restante = getXPRestante(miembro.puntos);



        contenedor.innerHTML += `

            <div class="donor-card">

                <div class="donor-position">

                    #${indice + 1}

                </div>



                <div class="donor-photo">

                    ${obtenerFoto(miembro)}

                </div>



                <div class="donor-info">

                    <h4>${escaparHTML(miembro.nombre)}</h4>



                    <div class="donor-level">

                        ${getBadge(nivel)} · Nivel ${nivel}

                    </div>



                    <div class="donor-points">

                        ${miembro.puntos} XP

                    </div>



                    <div class="progress-container">

                        <div

                            class="progress-bar"

                            style="width: ${progreso}%"

                        ></div>

                    </div>



                    <div class="progress-info">

                        <span>${progreso}% de progreso</span>

                        <span>Faltan ${restante} XP</span>

                    </div>

                </div>



                <div class="donor-total">

                    ${miembro.puntos} XP

                </div>

            </div>

        `;

    });

}





/* =========================================

   MOSTRAR AGRADECIMIENTOS

========================================= */



function mostrarAgradecimientos() {
    const contenedor = document.getElementById("agradecidos");
    contenedor.innerHTML = "";

    AGRADECIMIENTOS.forEach(persona => {
        const paginas = {
            comunidad: "comunidad.html",
            seguidores: "seguidores.html",
            amigos: "amigos.html"
        };

        const destino = paginas[persona.id];
        if (!destino) return;

        contenedor.innerHTML += `
            <a class="member-card member-card-link" href="${destino}">
                <div class="member-heart">♡</div>
                <h3>${escaparHTML(persona.nombre)}</h3>
                <p>${escaparHTML(persona.mensaje)}</p>
                <span class="member-card-action">Ver agradecimientos →</span>
            </a>
        `;
    });
}





/* =========================================

   ACTUALIZAR TODA LA PÁGINA

========================================= */



function actualizarPagina() {

    mostrarPodio();

    mostrarRanking();

    mostrarAgradecimientos();

    actualizarSelectores();

}





/* =========================================

   LOGIN

========================================= */



const modalLogin = document.getElementById("modalLogin");

const panelAdmin = document.getElementById("panelAdmin");



document.getElementById("abrirLogin").addEventListener("click", () => {

    modalLogin.classList.add("visible");

});



document.getElementById("cerrarLogin").addEventListener("click", () => {

    modalLogin.classList.remove("visible");

});



modalLogin.addEventListener("click", evento => {

    if (evento.target === modalLogin) {

        modalLogin.classList.remove("visible");

    }

});



document.getElementById("formLogin").addEventListener("submit", evento => {

    evento.preventDefault();



    const usuario = document.getElementById("usuarioLogin").value.trim();

    const clave = document.getElementById("claveLogin").value;

    const error = document.getElementById("errorLogin");



    if (usuario === USUARIO_ADMIN && clave === CLAVE_ADMIN) {

        error.textContent = "";

        document.getElementById("formLogin").reset();



        modalLogin.classList.remove("visible");

        panelAdmin.classList.add("visible");



        actualizarSelectores();

        limpiarFormularioMiembro();

    } else {

        error.textContent = "Usuario o contraseña incorrectos.";

    }

});





/* =========================================

   CERRAR PANEL Y SESIÓN

========================================= */



function cerrarPanel() {

    panelAdmin.classList.remove("visible");

    modalLogin.classList.remove("visible");

}



document.getElementById("cerrarAdmin").addEventListener("click", cerrarPanel);

document.getElementById("cerrarSesion").addEventListener("click", cerrarPanel);





/* =========================================

   CAMBIAR PESTAÑAS DEL PANEL

========================================= */



document.querySelectorAll(".admin-tab").forEach(boton => {

    boton.addEventListener("click", () => {

        const pestaña = boton.dataset.tab;



        document.querySelectorAll(".admin-tab").forEach(item => {

            item.classList.remove("active");

        });



        document.querySelectorAll(".admin-content").forEach(item => {

            item.classList.remove("active");

        });



        boton.classList.add("active");

        document.getElementById(`tab-${pestaña}`).classList.add("active");

    });

});





/* =========================================

   SELECTORES DEL PANEL

========================================= */



function actualizarSelectores() {

    const selectorEditar = document.getElementById("seleccionarMiembro");

    const selectorApoyo = document.getElementById("miembroApoyo");



    const valorAnterior = selectorEditar.value;

    const valorApoyoAnterior = selectorApoyo.value;



    selectorEditar.innerHTML = `

        <option value="">Crear un nuevo miembro</option>

    `;



    selectorApoyo.innerHTML = `

        <option value="">Selecciona un miembro</option>

    `;



    MIEMBROS.forEach(miembro => {

        const opcionEditar = document.createElement("option");

        opcionEditar.value = miembro.id;

        opcionEditar.textContent = miembro.nombre;

        selectorEditar.appendChild(opcionEditar);



        const opcionApoyo = document.createElement("option");

        opcionApoyo.value = miembro.id;

        opcionApoyo.textContent = miembro.nombre;

        selectorApoyo.appendChild(opcionApoyo);

    });



    if (MIEMBROS.some(m => m.id === valorAnterior)) {

        selectorEditar.value = valorAnterior;

    }



    if (MIEMBROS.some(m => m.id === valorApoyoAnterior)) {

        selectorApoyo.value = valorApoyoAnterior;

    }

}





/* =========================================

   FORMULARIO DE MIEMBROS

========================================= */



const formMiembro = document.getElementById("formMiembro");



function limpiarFormularioMiembro() {

    formMiembro.reset();

    document.getElementById("seleccionarMiembro").value = "";

    document.getElementById("guardarMiembro").textContent = "Guardar miembro";

}



document.getElementById("nuevoMiembro").addEventListener("click", limpiarFormularioMiembro);





/* Cargar miembro para editar */

document.getElementById("seleccionarMiembro").addEventListener("change", evento => {

    const id = evento.target.value;



    if (!id) {

        limpiarFormularioMiembro();

        return;

    }



    const miembro = MIEMBROS.find(item => item.id === id);



    if (!miembro) return;



    document.getElementById("nombreMiembro").value = miembro.nombre;
    document.getElementById("tiktokMiembro").value = miembro.tiktok || "";

    document.getElementById("seccionMiembro").value = miembro.seccion || "comunidad";

    document.getElementById("mensajeMiembro").value = miembro.mensaje || "";

    document.getElementById("fotoMiembro").value = "";

    document.getElementById("guardarMiembro").textContent = "Guardar cambios";

});





/* Leer una fotografía */

function leerFoto(archivo) {

    return new Promise((resolve, reject) => {

        if (!archivo) {

            resolve("");

            return;

        }



        if (!archivo.type.startsWith("image/")) {

            reject(new Error("El archivo seleccionado no es una imagen."));

            return;

        }



        if (archivo.size > 2 * 1024 * 1024) {

            reject(new Error("La imagen debe pesar menos de 2 MB."));

            return;

        }



        const lector = new FileReader();



        lector.onload = () => resolve(lector.result);

        lector.onerror = () => reject(new Error("No se pudo leer la imagen."));



        lector.readAsDataURL(archivo);

    });

}





/* Guardar o agregar miembro */

formMiembro.addEventListener("submit", async evento => {

    evento.preventDefault();



    const idSeleccionado = document.getElementById("seleccionarMiembro").value;

    const nombre = document.getElementById("nombreMiembro").value.trim();
    const tiktok = document.getElementById("tiktokMiembro").value.trim();

    const seccion = document.getElementById("seccionMiembro").value;

    const mensaje = document.getElementById("mensajeMiembro").value.trim();

    const archivo = document.getElementById("fotoMiembro").files[0];



    if (!nombre) {

        alert("Escribe el nombre del miembro.");

        return;

    }



    try {

        const fotoNueva = await leerFoto(archivo);



        if (idSeleccionado) {

            const miembro = MIEMBROS.find(item => item.id === idSeleccionado);



            if (!miembro) return;



            miembro.nombre = nombre;
            miembro.tiktok = tiktok;

            miembro.seccion = seccion;

            miembro.mensaje = mensaje;



            if (fotoNueva) {

                miembro.foto = fotoNueva;

            }



            alert("Miembro actualizado correctamente.");

        } else {

            const nuevo = {

                id: "miembro_" + Date.now(),

                nombre,

                tiktok,
                puntos: 0,

                foto: fotoNueva,

                mensaje,

                seccion

            };



            MIEMBROS.push(nuevo);



            alert("Nuevo miembro agregado correctamente.");

        }



        guardarMiembros();

        actualizarPagina();

        limpiarFormularioMiembro();



    } catch (error) {

        alert(error.message);

    }

});





/* =========================================

   ELIMINAR MIEMBRO

========================================= */



document.getElementById("eliminarMiembro").addEventListener("click", () => {

    const id = document.getElementById("seleccionarMiembro").value;



    if (!id) {

        alert("Primero selecciona un miembro.");

        return;

    }



    const confirmar = confirm("¿Seguro que deseas eliminar este miembro?");



    if (!confirmar) return;



    MIEMBROS = MIEMBROS.filter(miembro => miembro.id !== id);



    guardarMiembros();

    actualizarPagina();

    limpiarFormularioMiembro();



    alert("Miembro eliminado.");

});





/* =========================================

   CONVERSIÓN DE SOLES A XP

========================================= */



const montoApoyo = document.getElementById("montoApoyo");

const vistaConversion = document.getElementById("vistaConversion");



montoApoyo.addEventListener("input", () => {

    const soles = Number(montoApoyo.value) || 0;

    const xp = Math.round(soles * XP_POR_SOL);



    vistaConversion.textContent = `${xp} XP adicionales`;

});





/* =========================================

   REGISTRAR APOYO

========================================= */



document.getElementById("formApoyo").addEventListener("submit", evento => {

    evento.preventDefault();



    const id = document.getElementById("miembroApoyo").value;

    const soles = Number(montoApoyo.value);



    if (!id || !Number.isFinite(soles) || soles <= 0) {

        alert("Selecciona un miembro e ingresa un monto válido.");

        return;

    }



    const miembro = MIEMBROS.find(item => item.id === id);



    if (!miembro) {

        alert("No se encontró el miembro.");

        return;

    }



    const xpGanados = Math.round(soles * XP_POR_SOL);



    miembro.puntos += xpGanados;



    guardarMiembros();

    actualizarPagina();



    alert(

        `Apoyo registrado correctamente.\n\n` +

        `Miembro: ${miembro.nombre}\n` +

        `Apoyo: S/ ${soles.toFixed(2)}\n` +

        `XP ganados: ${xpGanados}\n` +

        `Nuevo total: ${miembro.puntos} XP`

    );



    evento.target.reset();

    vistaConversion.textContent = "0 XP adicionales";

});





/* =========================================

   EDITAR AGRADECIMIENTOS

========================================= */



const categoriaAgradecimiento = document.getElementById("categoriaAgradecimiento");

const mensajeAgradecimiento = document.getElementById("mensajeAgradecimiento");



function cargarAgradecimiento() {

    const id = categoriaAgradecimiento.value;



    const persona = AGRADECIMIENTOS.find(item => item.id === id);



    if (persona) {

        mensajeAgradecimiento.value = persona.mensaje;

    }

}



categoriaAgradecimiento.addEventListener("change", cargarAgradecimiento);



document.getElementById("formAgradecimiento").addEventListener("submit", evento => {

    evento.preventDefault();



    const id = categoriaAgradecimiento.value;

    const mensaje = mensajeAgradecimiento.value.trim();



    const persona = AGRADECIMIENTOS.find(item => item.id === id);



    if (!persona || !mensaje) return;



    persona.mensaje = mensaje;



    guardarAgradecimientos();

    mostrarAgradecimientos();



    alert("Mensaje de agradecimiento actualizado.");

});





/* =========================================

   INICIAR PÁGINA

========================================= */



actualizarPagina();

cargarAgradecimiento();
