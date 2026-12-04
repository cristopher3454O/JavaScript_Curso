// Programación Asincrona

console.log("--Programación Asincrona--")
console.log("")
// Código sincrono
console.log("--Código sincrono--")

console.log("Inicio")
for (let i = 0; i < 1000000000; i++){
}
    console.log("Fin")


// Evenet Loop (Bucle de eventos)

// Componentes del Even Loop:
// 1. Call Stack (Pila de ejecución)
// 2. WEb APIs (APIs del navegador) o Node.js:
// 3. Tastk Queue (setTimeout()) y Microtastk Queue (Promesas)

// Flujo del Event Loop:
// 1. Call Stack
// 2. Operaciones asincronas -> Web APIs o Node.js
// 3. Operación termina -> La colca en Task Queue o Microtastk Queue
// 4. Si Call Stack vacio -> Mueve tareas del Microtastk Queue o Tastk Queue al Call Stack
// 5. El proceo se repite


// -Callbacks

console.log("==Callbacks==")
console.log("Inicio")

setTimeout(() =>{
    console.log("Esto se ejecuta después de 2 Segundos")
}, 2000)
console.log("Fin")
console.log("")

// Problema: Callback Hell

console.log("==Problema: Callback Hell==")
console.log("")

function step1 (callback){
    setTimeout(()=>{
        console.log("Paso 1 Completado")
        callback()
    },1000)
}

function step2 (callback){
    setTimeout(() =>{
        console.log("Paso 2 Completado")
        callback()
    }, 1000)
}

function step3(callback){
    setTimeout(()=>{
        console.log("Paso 3 Completado")
        callback()
    }, 1000)
}

step1(()=>{
    step2(()=>{
        step3(()=>{
            console.log("Todos los pasos completados")
        })
    })
})

console.log("")

console.log("==Promesas==")
console.log("")

const promise = new Promise((resolve,reject)=>{
    setTimeout(()=>{
        const ok = false
        if(ok) {
            console.log("Operación exitosa")
        } else {
            reject("Se ha producio un error")
        }
    },4000)
})

promise
.then(result =>{
    console.log(result)
})
.catch(error =>{
    console.log(error)
})

console.log("")

// - Encadenamiento de promesas
console.log("==Encadenamiento de promesas==")


function step1Promise() {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log("Paso 1 con promesa completado")
            resolve()
        }, 1000)
    })
}

function step2Promise() {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log("Paso 2 con promesa completado")
            resolve()
        }, 1000)
    })
}

function step3Promise() {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log("Paso 3 con promesa completado")
            resolve()
        }, 1000)
    })
}

step1Promise()
    .then(step2Promise)
    .then(step3Promise)
    .then(() => {
        console.log("Todos los pasos con promesa completados")
    })


// Async/Await
console.log("==Async/Await==")

function wait(ms){
    return new Promise(resolve => setTimeout(resolve,ms))
}

async function  process() {
    console.log("Inicio del proceso")

    await wait(5000)
    console.log("Proceso después de 5 Segundos")

    await wait(1000)
    console.log("Proceso después de 1 segundo")

    await wait(2000)
    console.log("Proceso después de 2 segundos")

    console.log("Fin del proceso")
    
}
process()