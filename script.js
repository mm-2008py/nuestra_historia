
// =================================
// CONFIGURACIÓN DE LA FECHA SECRETA
// =================================

// Formato: AAAA-MM-DD
const fechaEspecial = "2024-05-14";

// Cambia esto cuando creemos la segunda página
const siguientePagina = "segunda.html";

// =================================
// VALIDACIÓN
// =================================

const inputFecha = document.getElementById("specialDate");
const boton = document.getElementById("unlockButton");
const mensaje = document.getElementById("message");

boton.addEventListener("click", comprobarFecha);

function comprobarFecha() {

    const fechaIngresada = inputFecha.value;

    if (!fechaIngresada) {
        mensaje.textContent = "Primero debes ingresar una fecha ♡";
        return;
    }

    if (fechaIngresada === fechaEspecial) {

        mensaje.textContent = "¡Sabía que lo recordarías! ❤️";

        boton.textContent = "Abriendo tu sorpresa...";

        boton.disabled = true;

        document.body.style.transition = "opacity 1s";
        document.body.style.opacity = "0";

        setTimeout(() => {
            window.location.href = siguientePagina;
        }, 1200);

    } else {

        mensaje.textContent = "Ups... inténtalo otra vez, mi amor ♡";

        inputFecha.classList.add("error");

        setTimeout(() => {
            inputFecha.classList.remove("error");
        }, 500);

    }
}

// =================================
// CORAZONES FLOTANTES
// =================================

const contenedor = document.getElementById("hearts");

function crearCorazon() {

    const corazon = document.createElement("span");

    corazon.classList.add("heart");
    corazon.textContent = Math.random() > 0.5 ? "♡" : "♥";

    corazon.style.left = Math.random() * 100 + "%";
    corazon.style.fontSize = (15 + Math.random() * 20) + "px";
    corazon.style.animationDuration = (5 + Math.random() * 6) + "s";

    contenedor.appendChild(corazon);

    setTimeout(() => {
        corazon.remove();
    }, 11000);
}

setInterval(crearCorazon, 600);
