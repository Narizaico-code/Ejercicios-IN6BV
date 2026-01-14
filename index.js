import express from 'express';
import { config } /*desestructuracion*/ from "dotenv";
//import './src/variables.js';
// import './src/templates.js';
// import './src/funciones.js';
// import './src/desesctructuracion.js';
// import './src/promesas.js';
import './src/asyncAwait.js'

config ();

const app = express(); /** Ya se creó el servidor almacenado en la constante */
const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`Servidor corriendo en el puerto ${port}`);
});

