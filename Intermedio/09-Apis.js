// Manejo de APIs

// -ApPIs REST (HTTP + URLs + JSON)

// Métodos HTTP

// -GET
// -POST
// -PUT
// -DELETE


// Código de respustas HTTP:
// -200 ok
// -201
// -400
// -404
// -500

// Consumir una API

// LINKS para consumir APIs : https://jsonplaceholder.typicode.com

// METODO GET

// GET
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



// Uso de Async/Await

/*
console.log("==USO DE ASYNC/AWAIT==")

async function getPosts() {
    try{
        const response = await fetch("https://jsonplaceholder.typicode.com/posts")
        const data = await response.json()
        console.log(data)
    } catch(error){
        console.log("Error", error)
    }
    
}
getPosts() */

// Solicitud POST
console.log("SOLICITUD POST")
async function  createPost() {
    try {
        const newPost = {
            userId : 1,
            title : "HOLAAAAA",
            body: "I am Cristopher !!"
        }
    
    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(newPost)
    })
    const data = await response.json()
    console.log(data)
    
} catch(error){
    console.log("Error", error)
}
}
createPost()

// Herramientas para realizar peticiones HTTP
// - https://postman.com
// - https://apidog.com
// - https://thunderclient.com

// Manejo de errores

fetch("https://jsonplaceholder.typicode.com/cristopher67")
    .then(response => {
        if(!response.ok){
            throw Error(`Status HTTP ${response.status}`)
        }
        return response.json()
    })
    .catch(error =>{
        console.log("Error", error)
    })


// Métodos HTTP adicionales
// - PATCH
// - OPTIONS

async function  partialPostUpdate() {
    try{
        const response = await fetch("https://jsonplaceholder.typicode.com/posts/10",{
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({body: "Este es el nuevo titulo de un post ",
                title: "Cambio Perron"
            })
        })
        const data = await response.json()
        console.log(data)
    } catch(error){
        console.log("Error", error)
    }
    
}
partialPostUpdate()

// Autenticación mediante API key
async function  getWeather(city) {
const apiKey = "271f286125dd639cc8a36b3f231405c1"
const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`

try {
    const response = await fetch(url)
    const data = await response.json()
    console.log(data)
} catch(error){
    console.log("Error", error)
}
}

getWeather("Madrid")


// Otros métodos de Autenticación y Autorización
// - Bearer Tokens
// - JWT

// Versionado de APIs
// - https://api.example.com/v1/resources
// - https://api.example.com/v2/resources

// Otras APIs


async function getPokemon(pokemon) {

        // https://pokeapi.com
        const url =`https://pokeapi.co/api/v2/pokemon/${pokemon}`

        try{
            const response = await fetch(url)
            const data = await response.json()
            console.log(`Habilidades de ${data.name}`)
            data.abilities.forEach(ability =>{
                console.log(ability.ability.name)
            })
        } catch (error){
            console.log("Error", error)
        }
    
}
getPokemon("pikachu")