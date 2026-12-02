console.log("Buscador cargado");

document.addEventListener("DOMContentLoaded", function () {

    const buscador = document.getElementById("buscador");

    if (!buscador) {
        console.log("No se encontró el buscador");
        return;
    }

    const productos = document.querySelectorAll(".producto-item");

    console.log("Productos encontrados:", productos.length);

    buscador.addEventListener("keyup", function () {

        const texto = buscador.value.toLowerCase();

        productos.forEach(function (producto) {

            const nombre =
                producto.getAttribute("data-nombre").toLowerCase();

            if (nombre.includes(texto)) {
                producto.style.display = "";
            } else {
                producto.style.display = "none";
            }

        });

    });

});