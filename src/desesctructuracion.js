const persona = {
    nombre: "Angel",
    apellido: "Reyes",
    edad: 30
};

const { nombre, apellido, edad } = persona;

console.log(nombre); // Angel

console.log(persona.nombre); // Angel

const colores = ["Rojo", "Verde", "Azul"];
const [primero, segundo] = colores;

console.log("Primero: ", primero); // Rojo
console.log("Segundo: ", segundo); // Verde

/** Operadores */

const a = [1, 2];
const b = [...a, 3];

console.log("Arreglo original: ", a); // [1, 2]
console.log("Arreglo nuevo: ", b); // [1, 2, 3]

const usuario = {};

console.log("Email: ", usuario?.perfil?.email); // undefined, por si no se conocen los atributos

//Nullish¿?
const nombre2 = null ?? "Invitado";
const nombreVacio = "" ?? "Invitado";

console.log("Nombre null: ", nombre2); // Invitado
console.log("Nombre vacio: ", nombreVacio); // ""
