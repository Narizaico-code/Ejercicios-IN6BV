// Funciones en JavaScript -> Metodos en Java

function saludar() {
    return console.log("hola");
}

function sumar(a, b){
    return console.log(a + b);
}

const saludar2 = function() {
    return console.log("hola");
}

saludar2();

// Funciones de flecha(recomendado en la actualidad)

const sumar2 = (a, b) => {
    return console.log(a + b);
}

const sumar3 = (a, b) => console.log(a + b); 

sumar3(1,2);

//callback

function ejemplo(callback){
    callback();
}

ejemplo(() => {
    console.log('Ejecutando callback');
});

// EJEMPLO
const sumar4 = (a, b, callback) => {
    const resultado = callback(a, b);
    console.log("El resultado es: " + resultado);
};

sumar4(10, 20, (x, y) => x + y);

