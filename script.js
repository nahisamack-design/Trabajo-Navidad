
/* =====================================
   CHRISTMAS STUDIO - JAVASCRIPT
===================================== */


/* =====================================
   PANTALLA DE CARGA
===================================== */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.classList.add("hide");
    }, 1000);

});


/* =====================================
   AÑO AUTOMÁTICO
===================================== */

document.getElementById("year").textContent =
    new Date().getFullYear();


/* =====================================
   MENÚ PARA CELULARES
===================================== */

const menuButton = document.getElementById("menuButton");
const navbar = document.getElementById("navbar");

menuButton.addEventListener("click", () => {

    navbar.classList.toggle("active");

    const icon = menuButton.querySelector("i");

    if (navbar.classList.contains("active")) {

        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");

    } else {

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    }

});


/* CERRAR MENÚ AL SELECCIONAR UNA SECCIÓN */

document.querySelectorAll(".navbar a").forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("active");

        const icon = menuButton.querySelector("i");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    });

});


/* =====================================
   HEADER AL DESPLAZARSE
===================================== */

const header = document.getElementById("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

});


/* =====================================
   ANIMACIONES AL HACER SCROLL
===================================== */

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});


document.querySelectorAll(".reveal").forEach(element => {

    observer.observe(element);

});


/* =====================================
   PREGUNTAS FRECUENTES
===================================== */

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const question = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");

    question.addEventListener("click", () => {

        const isOpen = item.classList.contains("active");

        // Cerrar todas las preguntas

        faqItems.forEach(otherItem => {

            otherItem.classList.remove("active");

            otherItem.querySelector(".faq-answer").style.maxHeight = null;

        });

        // Abrir la seleccionada

        if (!isOpen) {

            item.classList.add("active");

            answer.style.maxHeight = answer.scrollHeight + "px";

        }

    });

});


/* =====================================
   NIEVE NAVIDEÑA
===================================== */

const snowContainer = document.getElementById("snow");

function createSnowflake() {

    const snowflake = document.createElement("span");

    snowflake.classList.add("snowflake");

    const symbols = ["❄", "❅", "❆", "•"];

    snowflake.textContent =
        symbols[Math.floor(Math.random() * symbols.length)];

    // Posición horizontal

    snowflake.style.left = Math.random() * 100 + "vw";

    // Tamaño aleatorio

    snowflake.style.fontSize =
        (Math.random() * 12 + 7) + "px";

    // Velocidad de caída

    const duration = Math.random() * 8 + 8;

    snowflake.style.animationDuration = duration + "s";

    // Retraso aleatorio

    snowflake.style.animationDelay =
        Math.random() * 2 + "s";

    snowContainer.appendChild(snowflake);

    // Eliminar después de caer

    setTimeout(() => {

        snowflake.remove();

    }, (duration + 2) * 1000);

}


// Generar nieve periódicamente

setInterval(createSnowflake, 250);


/* =====================================
   EFECTO DE TARJETAS
===================================== */

const cards = document.querySelectorAll(".service-card");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.zIndex = "2";

    });

    card.addEventListener("mouseleave", () => {

        card.style.zIndex = "1";

    });

});


/* =====================================
   FIN DEL PROYECTO
   CHRISTMAS STUDIO
===================================== */
