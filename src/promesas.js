const miPromesa = new Promise((resolve, reject) => {
    const exito = true;

    setTimeout(() => {
        if (exito) {
            resolve("La promesa se cumplió con éxito!");
        } else {
            reject("Error al cumplir la promesa.");
        }
    }, 2000)
});

// miPromesa.then(respuesta => {
//     console.log(respuesta);
// }).catch(error => {
//     console.error(error);
// }).finally(() => {
//     console.log("La promesa ha finalizado.");
// });

function dividir(a, b) {
    return new Promise((resolve, reject) => {
        if (b === 0) {
            reject("Error: División por cero.");
        } else {
            resolve(a / b);
        }
    });
}

dividir(10, 2)
    .then(resultado => {
        console.log(`Resultado: ${resultado}`);
    })
    .catch(error => {
        console.error(error);
    });

