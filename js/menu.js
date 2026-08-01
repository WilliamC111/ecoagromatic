/*=====================================
        ECOAGROMATIC SAS
            menu.js
======================================*/

const menuBtn = document.getElementById("menu-btn");
const navbar = document.getElementById("navbar");
const menuLinks = document.querySelectorAll("#navbar a");

menuBtn.addEventListener("click", () => {

    navbar.classList.toggle("active");

    if (navbar.classList.contains("active")) {
        menuBtn.innerHTML = "✕";
    } else {
        menuBtn.innerHTML = "☰";
    }

});

menuLinks.forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("active");

        menuBtn.innerHTML = "☰";

    });

});

window.addEventListener("resize", () => {

    if (window.innerWidth > 768) {

        navbar.classList.remove("active");

        menuBtn.innerHTML = "☰";

    }

});