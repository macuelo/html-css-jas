const formulario = document.getElementById("registroForm");

const nombre = document.getElementById("nombre");
const correo = document.getElementById("correo");
const password = document.getElementById("password");
const confirmar = document.getElementById("confirmar");

const errorNombre = document.getElementById("errorNombre");
const errorCorreo = document.getElementById("errorCorreo");
const errorPassword = document.getElementById("errorPassword");
const errorConfirmar = document.getElementById("errorConfirmar");

const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

formulario.addEventListener("submit", function (e) {

    e.preventDefault();

    let valido = true;

    errorNombre.textContent = "";
    errorCorreo.textContent = "";
    errorPassword.textContent = "";
    errorConfirmar.textContent = "";

    document.querySelectorAll("input").forEach(input => {

        input.classList.remove("input-error", "input-correcto");

    });

    if (nombre.value.trim() == "") {

        errorNombre.textContent = "Ingrese su nombre";

        nombre.classList.add("input-error");

        valido = false;

    } else {

        nombre.classList.add("input-correcto");

    }

    if (!correoValido.test(correo.value)) {

        errorCorreo.textContent = "Correo electrónico inválido";

        correo.classList.add("input-error");

        valido = false;

    } else {

        correo.classList.add("input-correcto");

    }

    if (password.value.length < 6) {

        errorPassword.textContent = "La contraseña debe tener al menos 6 caracteres";

        password.classList.add("input-error");

        valido = false;

    } else {

        password.classList.add("input-correcto");

    }

    if (confirmar.value != password.value) {

        errorConfirmar.textContent = "Las contraseñas no coinciden";

        confirmar.classList.add("input-error");

        valido = false;

    } else if (confirmar.value != "") {

        confirmar.classList.add("input-correcto");

    }

    if (valido) {

        fetch("http://localhost:3000/registro", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                nombre: nombre.value,
                correo: correo.value,
                password: password.value
            })
        })
            .then(res => res.json())
            .then(data => {

                if (data.ok) {
                    alert(data.mensaje);
                    window.location.href = "login.html";
                } else {
                    alert("No se pudo registrar el usuario.");
                }

            })
            .catch(error => {
                console.error(error);
                alert("Error al conectar con el servidor.");
            });

    }

});

