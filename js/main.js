/*=====================================
        ECOAGROMATIC SAS
            main.js
======================================*/

/*=============================
        HEADER SCROLL
=============================*/

const header = document.getElementById("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 60) {

        header.classList.add("header-scroll");

    } else {

        header.classList.remove("header-scroll");

    }

});


/*=============================
        SCROLL REVEAL
=============================*/

const reveals = document.querySelectorAll(".reveal");

function revealSections() {

    const windowHeight = window.innerHeight;

    reveals.forEach(section => {

        const revealTop = section.getBoundingClientRect().top;

        if (revealTop < windowHeight - 120) {

            section.classList.add("active");

        }

    });

}

window.addEventListener("scroll", revealSections);

revealSections();


/*=============================
        SMOOTH SCROLL
=============================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const destino = document.querySelector(this.getAttribute("href"));

        if (destino) {

            destino.scrollIntoView({

                behavior: "smooth",
                block: "start"

            });

        }

    });

});


/*=============================
        GALERÍA (LIGHT HOVER)
=============================*/

const images = document.querySelectorAll(".gallery img");

images.forEach(image => {

    image.addEventListener("mouseenter", () => {

        image.style.transform = "scale(1.05)";

    });

    image.addEventListener("mouseleave", () => {

        image.style.transform = "scale(1)";

    });

});


/*=============================
        BOTÓN WHATSAPP
=============================*/

const whatsapp = document.querySelector(".whatsapp");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        whatsapp.style.opacity = "1";
        whatsapp.style.pointerEvents = "all";

    } else {

        whatsapp.style.opacity = "1";
        whatsapp.style.pointerEvents = "all";

    }

});


/*=============================
        EFECTO HERO
=============================*/

const heroImage = document.querySelector("#hero img");

window.addEventListener("mousemove", (e) => {

    if (!heroImage) return;

    const moveX = (e.clientX / window.innerWidth - 0.5) * 8;
    const moveY = (e.clientY / window.innerHeight - 0.5) * 8;

    heroImage.style.transform =
        `translate(${moveX}px, ${moveY}px) scale(1.02)`;

});


/*=============================
        ANIMACIÓN BOTONES
=============================*/

const buttons = document.querySelectorAll(".btn");

buttons.forEach(btn => {

    btn.addEventListener("mousedown", () => {

        btn.style.transform = "scale(.96)";

    });

    btn.addEventListener("mouseup", () => {

        btn.style.transform = "";

    });

});


/*=============================
        PRELOAD IMÁGENES
=============================*/

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});


/*=============================
        AÑO AUTOMÁTICO FOOTER
=============================*/

const footer = document.querySelector("footer p:last-child");

if (footer) {

    footer.innerHTML =
        `© ${new Date().getFullYear()} Todos los derechos reservados.`;

}