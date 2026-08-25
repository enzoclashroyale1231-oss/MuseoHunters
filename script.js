let boton = document.querySelector(".boton-menu");
let menu = document.querySelector(".menu");

let servidores = document.querySelector("#servidores")
let zonaservidores = document.querySelector(".servidores")

let Informacion = document.querySelector("#Informacion")
let zonalore = document.querySelector(".informacion")

boton.addEventListener("click", function() {

    if (menu.style.display === "block") {
        menu.style.display = "none";
    } else {
        menu.style.display = "block";
    }

});

servidores.addEventListener("click", function() {

    zonaservidores.scrollIntoView({
        behavior: "smooth"
    })
});

Informacion.addEventListener("click", function() {

    zonalore.scrollIntoView({
        behavior: "smooth"
    })
});