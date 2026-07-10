const formulario = document.getElementById("loginForm");

const usuario = document.getElementById("usuario");
const password = document.getElementById("password");

const errorUsuario = document.getElementById("errorUsuario");
const errorPassword = document.getElementById("errorPassword");

formulario.addEventListener("submit", function (e) {

    e.preventDefault();

    let valido = true;

    errorUsuario.textContent = "";
    errorPassword.textContent = "";

    usuario.classList.remove("input-error", "input-correcto");
    password.classList.remove("input-error", "input-correcto");

    if (usuario.value.trim() == "") {

        errorUsuario.textContent = "Ingrese su usuario";

        usuario.classList.add("input-error");

        valido = false;

    } else {

        usuario.classList.add("input-correcto");

    }

    if (password.value.trim() == "") {

        errorPassword.textContent = "Ingrese su contraseña";

        password.classList.add("input-error");

        valido = false;

    } else if (password.value.length < 6) {

        errorPassword.textContent = "La contraseña debe tener mínimo 6 caracteres";

        password.classList.add("input-error");

        valido = false;

    } else {

        password.classList.add("input-correcto");

    }

    if (valido) {

        fetch("http://localhost:3000/login", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                correo: usuario.value,
                password: password.value
            })

        })
            .then(r => r.json())
            .then(data => {

                if (data.ok) {
                    location.href = "menu.html";
                } else {
                    errorPassword.textContent = "Usuario o contraseña incorrectos";
                }

            });

    }

});