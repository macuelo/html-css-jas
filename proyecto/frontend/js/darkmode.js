const boton = document.getElementById("modoOscuro");


// Cargar preferencia guardada al iniciar la página
if (localStorage.getItem("modo") === "oscuro") {
    document.body.classList.add("dark-mode");

    if (boton) {
        boton.textContent = "☀️ Modo claro";
    }
}


// Cambiar modo
if (boton) {

    boton.addEventListener("click", () => {

        document.body.classList.toggle("dark-mode");


        if (document.body.classList.contains("dark-mode")) {

            localStorage.setItem("modo", "oscuro");
            boton.textContent = "☀️ Modo claro";

        } else {

            localStorage.setItem("modo", "claro");
            boton.textContent = "🌙 Modo oscuro";

        }

    });

}