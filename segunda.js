
/* CONTADOR DESDE EL 14 DE MAYO DE 2024 */

const startDate = new Date(2024, 4, 14, 0, 0, 0);

function updateCounter() {
    const now = new Date();
    const difference = now - startDate;

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;
}

setInterval(updateCounter, 1000);
updateCounter();


/* EFECTO DE ESCRITURA */

const message = `Para el amor de mi vida:

Quiero que sepas lo muchísimo que significás para mí. Sos una de las personas más importantes de mi vida y no hay palabras suficientes para explicar todo lo que siento por vos.

Cada momento a tu lado se convirtió en un recuerdo que voy a guardar siempre en mi corazón. Gracias por cada sonrisa, cada abrazo, cada conversación y por hacer que mis días sean mucho más especiales.

No importa lo que pase ni la distancia que pueda existir entre nosotros, siempre vas a tener un lugar muy especial en mi corazón.

Te amo muchísimo. ♡`;

const typedText = document.getElementById("typedText");

let index = 0;

function typeWriter() {
    if (index < message.length) {
        typedText.textContent += message.charAt(index);
        index++;
        setTimeout(typeWriter, 45);
    }
}

typeWriter();
