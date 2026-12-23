/*
Clase 60 - APIs
Vídeo: https://youtu.be/iJvLAZ8MJ2E?t=18710
*/

// 1. Realiza una petición GET con fetch() a JSONPlaceholder y muestra en la consola la lista de publicaciones

fetch("https://jsonplaceholder.typicode.com/posts1")
.then (response =>{
    return response.json()
})
.then (data =>{
    console.log(data)
})
.catch(error =>{
    console.log("Error al extraer los datos", error)
})

// 2. Modifica el ejercicio anterior para que verifique si la respuesta es correcta usando response.ok. Si no lo es, lanza y muestra un error

fetch("https://jsonplaceholder.typicode.com/posts1")
  .then((response) => {
    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }
    console.log("TODO BIEN 200 OK");
    return response.json();
  })
  .then((data) => {
    console.log(data);
  })
  .catch((error) => {
    console.error("Error:", error);
  });


  /*
fetch("https://jsonplaceholder.typicode.com/posts")
    .then(response => {
        // Transformar respuesta a JSON
        return response.json()
    })
    .then(data => {
        // Procesar los datos
        console.log(data)
    })
    .catch(error => {
        // Capturar errores
        console.log("Error", error)
    })
*/


// 3. Reescribe el ejercicio 1 usando la sintaxis async/await en lugar de promesas
async function ReescribeMetodo() {
    try{
        const response = await fetch("https://jsonplaceholder.typicode.com/posts/1")
        const data = await response.json()
        console.log(data)
        console.log("Reescrito")
    } catch (error){
        console.log("Error", error)
    }
}
ReescribeMetodo()
// 4. Realiza una petición POST a JSONPlaceholder para crear una nueva publicación. Envía un objeto con propiedades como title o body
console.log("ENVIO DE SOLICITUD POST")

async function enviarPost() {
    try {
        const nuevoCambio = {
            userId: 1,
            title: "Esto es un cambio",
            body: "I am papoi asesino"
        }

        const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(nuevoCambio)
        })

        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`)
        }

        const data = await response.json()
        console.log(data)

    } catch (error) {
        console.log("Error:", error)
    }
}

enviarPost()

// 5. Utiliza el método PUT para actualizar completamente un recurso (por ejemplo, modificar una publicación) en JSONPlaceholder
console.log("CAMBIO CON PUT")
async function cambioConPut() {
    try {
    const cambio = {
        userId: 1,
        id : 1,
        title: "CAMBIO DE TITULO",
        body: "POLLITO FRITO"
    }
    const response = await fetch("https://jsonplaceholder.typicode.com/posts/1",{
        method: "PUT",
        headers:{
            "Content-Type": "application/json"
        },
        body: JSON.stringify(cambio)
    })
    if (!response.ok){
        throw new Error(`Èrror https: ${response.status}`)
    }
    const data = await response.json()
    console.log(data)
    }catch (error){
        console.log("ERROR", error)
    }    
}
cambioConPut()

// 6. Realiza una petición PATCH para modificar únicamente uno o dos campos de un recurso existente
async function soloUnCambio() {
    try{
        const response = await fetch("https://jsonplaceholder.typicode.com/posts/1",{
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({title: "CAMBIO SOLO TITULO"})
        })
        const data = await response.json()
        console.log(data)
    } catch (error){
        console.log("Error", error)
    }
    
}
soloUnCambio()
// 7. Envía una solicitud DELETE a la API para borrar un recurso (por ejemplo, una publicación) y verifica la respuesta
async function borrarConDelete() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts/1",{
            method: "DELETE"
        })
        if (!response.ok){
            throw new Error(`Error al tratar de eliminar ${response.status}`)
        }
        const data = await response.json()
        console.log("Post eliminado", data)
        console.log("STATUS: ", response.status)
    } catch (error){
        console.log("ERRRROOOR", error)
    }
    
}
borrarConDelete()
// 8. Crea una función que realice una solicitud GET (la que quieras) a OpenWeatherMap
async function getOpen(city) {
    const apiKey = "271f286125dd639cc8a36b3f231405c1"
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`
    try {
        const response = await fetch(url)
        const data = await response.json()

        if(!response.ok){
            console.log("Error https")
            console.log(response.status)
        }
        console.log(data)
        console.log(response.status)
        
    }catch (error){
        console.log("Error", error)
    }

    
}
getOpen("Madrid")
