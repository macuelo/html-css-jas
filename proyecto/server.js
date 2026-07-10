require("dotenv").config();

const express = require("express");
const cors = require("cors");
const pool = require("./db"); // Ajusta la ruta si tu archivo se llama diferente

const multer = require("multer");

const path = require("path");

const bcrypt = require("bcrypt");

const app = express();

app.use(cors());
app.use(express.json());

// Crear la tabla al iniciar el servidor
async function inicializarBD() {
    try {
        await pool.query(`
      CREATE TABLE IF NOT EXISTS usuarios (
        id SERIAL PRIMARY KEY,
        nombre VARCHAR(100),
        correo VARCHAR(120) UNIQUE,
        password VARCHAR(255)
      );
    `);

        console.log("✅ Tabla usuarios lista.");
    } catch (error) {
        console.error("❌ Error al crear la tabla:", error);
    }
}

app.use(express.static(path.join(__dirname, "frontend")));

const PORT = process.env.PORT || 3000;

app.listen(PORT, async () => {
    console.log(`Servidor ejecutándose en el puerto ${PORT}`);

    // Crear la tabla cuando el servidor arranca
    await inicializarBD();
});


const storage = multer.diskStorage({

    destination: function (req, file, cb) {

        cb(null, "frontend/img/platos");

    },

    filename: function (req, file, cb) {

        const nombre = Date.now() + path.extname(file.originalname);

        cb(null, nombre);

    }

});

const upload = multer({

    storage

});

app.use(express.static("frontend"));


app.post("/registro", async (req, res) => {
    try {
        const {
            nombre,
            correo,
            password
        } = req.body;

        // Encriptar la contraseña
        const passwordHash = await bcrypt.hash(password, 10);

        await pool.query(
            `INSERT INTO usuarios(nombre, correo, password)
             VALUES($1, $2, $3)`,
            [nombre, correo, passwordHash]
        );

        res.json({
            ok: true,
            mensaje: "Usuario registrado"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            ok: false,
            error: error.message
        });
    }
});

app.post("/login", async (req, res) => {
    try {
        const {
            correo,
            password
        } = req.body;

        // Buscar usuario por correo
        const resultado = await pool.query(
            `SELECT * FROM usuarios WHERE correo=$1`,
            [correo]
        );

        if (resultado.rows.length === 0) {
            return res.json({
                ok: false,
                mensaje: "Usuario no encontrado"
            });
        }

        const usuario = resultado.rows[0];

        // Comparar contraseña escrita con la encriptada
        const passwordCorrecta = await bcrypt.compare(
            password,
            usuario.password
        );

        if (passwordCorrecta) {
            res.json({
                ok: true
            });
        } else {
            res.json({
                ok: false
            });
        }

    } catch (error) {
        console.error(error);

        res.status(500).json({
            ok: false,
            error: error.message
        });
    }
});


app.get("/platos", async (req, res) => {

    try {

        const platos = await pool.query(

            "SELECT * FROM platos ORDER BY id"

        );

        res.json(platos.rows);

    } catch (error) {

        res.status(500).json(error);

    }

});


app.post(

    "/platos",

    upload.single("imagen"),

    async (req, res) => {

        const {

            nombre,

            descripcion,

            precio_original,

            precio_descuento

        } = req.body;

        const imagen = "img/platos/" + req.file.filename;

        await pool.query(

            `

INSERT INTO platos

(nombre,descripcion,precio_original,precio_descuento,imagen)

VALUES($1,$2,$3,$4,$5)

`,

            [

                nombre,

                descripcion,

                precio_original,

                precio_descuento,

                imagen

            ]

        );

        res.json({

            ok: true

        });

    });

