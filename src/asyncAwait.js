function obtenerPost(id){
    return fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
        .then(response => response.json())
        .then(data => data)
        .catch(error => {
            console.error("Error:", error);
        });
}

// obtenerPost(1).then(post => {
//     console.log("post obtenido:", post);
// });

const obtenerDatos = async (id) => {
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
    const data = await response.json();
    return data;
};

// obtenerDatos(2).then(datos => {
//     console.log("Datos obtenidos:", datos);
// });

