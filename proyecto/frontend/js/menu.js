document.addEventListener("DOMContentLoaded", () => {

    const productos = document.querySelectorAll(".card");

    const ofertas = [0, 2, 4]; // productos que tendrán oferta

    ofertas.forEach(indice => {

        if (productos[indice]) {

            const etiqueta = document.createElement("span");

            etiqueta.textContent = "🔥 OFERTA";

            etiqueta.classList.add("etiqueta-oferta");

            productos[indice].appendChild(etiqueta);

        }

    });

});

const grid = document.getElementById("gridComidas");

async function cargarPlatos() {

    const respuesta = await fetch("http://localhost:3000/platos");

    const platos = await respuesta.json();

    grid.innerHTML = "";

    platos.forEach(plato => {

        grid.innerHTML += `

        <div class="card">

            <img

            src="http://localhost:3000/${plato.imagen}"

            class="img-plato">

            <h3>${plato.nombre}</h3>

            <p>${plato.descripcion}</p>

            <p>

            <span class="precio-original">

            S/ ${plato.precio_original}

            </span>

            <span class="precio-descuento">

            S/ ${plato.precio_descuento}

            </span>

            </p>

            <a href="formPedido.html" class="btn">

            Añadir al Pedido

            </a>

        </div>

        `;

    });

}

cargarPlatos();


const modal = document.getElementById("modal");

document.getElementById("btnNuevo").onclick = () => {

    modal.style.display = "flex";

}

document.getElementById("cerrarModal").onclick = () => {

    modal.style.display = "none";

}


document.getElementById("guardarPlato").onclick = async () => {

    const datos = new FormData();

    datos.append("nombre", txtNombre.value);

    datos.append("descripcion", txtDescripcion.value);

    datos.append("precio_original", txtPrecioOriginal.value);

    datos.append("precio_descuento", txtPrecioDescuento.value);

    datos.append("imagen", txtImagen.files[0]);

    await fetch("http://localhost:3000/platos", {

        method: "POST",

        body: datos

    });

    modal.style.display = "none";

    cargarPlatos();


}