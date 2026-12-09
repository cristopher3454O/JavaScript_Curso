// 1. Crea una función para saludar que reciba un nombre y un callback. 
//    El callback debe ejecutarse después de 2 segundos y mostrar en consola "Hola, [nombre]".

function saludar ( name, callback){
    setTimeout(() =>{
        callback(name)
    }, 2000)
 
}
saludar("Cristopher", (name) =>{
    console.log(`holaa,  ${name}`)
})



// 2. Crea tres funciones task1(callback), task2(callback) y task3(callback). 
//    Cada función debe tardar 1 segundo en ejecutarse y luego llamar al callback.


function Tastk1(callback){
    setTimeout(()=>{
        console.log("Tarea 1")
        callback()
    },1000)
}
function Tastk2(callback){
    setTimeout(()=>{
        console.log("Tarea 2")
        callback()
    },1000)
}
function Tastk3(callback){
    setTimeout(()=>{
        console.log("Tarea 3")
        callback()
    },1000)
}

Tastk1(()=>{
    Tastk2(()=>{
        Tastk3(()=>{
            console.log("Todo se ha completado !!")
        })
    })
})

// 3. Crea una función para verificar un número que retorne una Promesa. 
//    Si el número es par, la promesa se resuelve con el mensaje "Número par". 
//    Si el número es impar, la promesa se rechaza con el mensaje "Número impar".

function firstTask() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Primera tarea completada");
      resolve();
    }, 1000);
  });
}

function secondTask() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Segunda tarea completada");
      resolve();
    }, 2000);
  });
}

function thirdTask() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Tercera tarea completada");
      resolve();
    }, 1500);
  });
}

firstTask()
  .then(secondTask)
  .then(thirdTask)
  .then(() => {
    console.log("Todas las tareas completadas");
  });

// 5. Transforma el ejercicio anterior de Promesas en una función async/await llamada executeTasks().

function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function executeTasks() {
  await wait(1000);
  console.log("Primera Tarea completada");
  
  await wait(2000);
  console.log("Segunda tarea completada");
  
  await wait(1500);
  console.log("Tercera tarea completada");
}

executeTasks();


// 6. Crea una función getUser(id) que devuelva una promesa y simule una llamada a una API (que se demore 2s).
//    Si el id es menor a 5, la promesa se resuelve con { id, nombre: "Usuario " + id }.
//    Si el id es 5 o mayor, la promesa se rechaza con el mensaje "Usuario no encontrado".
//    Usa async/await para llamar a getUser(id) y maneja los errores con try/catch.

function getUser(id){
  return new Promise((resolve,reject)=>{
    setTimeout(()=>{
      console.log("Llamando a API")

      if (id < 5){
        resolve({id, nombre: "Cristopher " + id})
      } else {
        reject("Usuario no encontrado")
      }
    },2000)
  })
}
async function fetchUser(id) {
  try {
    const user = await getUser(id)
    console.log("Exito", user)
  } catch(error){
    console.log("Error", error)
  }
  
}
fetchUser(1)
fetchUser(7)

// 7. Intenta predecir el resultado de este código antes de ejecutarlo en la consola:
    console.log("Inicio")
    setTimeout(() => console.log("setTimeout ejecutado"), 0)
    Promise.resolve().then(() => console.log("Promesa resuelta"))
    console.log("Fin")

// 8. Crea tres funciones que devuelvan promesas con tiempos de espera distintos.
//    A continuación, usa Promise.all() para ejecutarlas todas al mismo tiempo y mostrar "Todas las promesas resueltas" cuando terminen.

function promesaDiferente1(){
  return new Promise(resolve =>{
    setTimeout(()=>{
      console.log("Se quien eres..")
      resolve("jaja")
    },5000)
  })
}
function promesaDiferente2(){
  return new Promise(resolve=>{
    setTimeout(()=>{
      console.log("Hola!!")
      resolve("que tal?")
    },1000)
  })
}
function promesaDiferente3(){
  return new Promise(resolve=>{
    setTimeout(()=>{
      console.log("ten cuidado.")
      resolve("te veo")
    },6000)
  })
}

Promise.all([
  promesaDiferente1(),
  promesaDiferente2(),
  promesaDiferente3()
]).then((resultado)=>{
  console.log("Adios", resultado)
});
  

// 9. Crea una función waitSeconds(segundos) que use setTimeout dentro de una Promesa para
//  esperar la cantidad de segundos indicada.
//    A continuación, usa async/await para que se espere 3 segundos antes de mostrar 
// "Tiempo finalizado" en consola.

function waitSeconds(segundo){
  // conversion
  segundo = segundo * 1000
  return new Promise(resolve => setTimeout(resolve,segundo))
}
async function segundosEspera() {
  await waitSeconds(3)
  console.log("")
  console.log("Tiempo finalizado!!")
  
}
segundosEspera()
// 10. Crea una simulación de un cajero automático usando asincronía.
//     - La función checkBalance() tarda 1s y devuelve un saldo de 500$.
let balance = 500
async function checkBalance() {
  await waitSeconds(1)
  return balance
  
}
//     - La función withdrawMoney(amount) tarda 2s y retira dinero si hay suficiente saldo, o devuelve un error si no hay fondos.
async function withdrawMoney(amount) {
  console.log(`Retirando ${amount}`)
  await waitSeconds(2)
  if(balance >= amount){
    balance -= amount
    return balance
  } else {
    throw new Error("Fondo insuficiente")
  }
}
//     - Usa async/await para hacer que el usuario intente retirar 300$ y luego 300$ más.

async function ATM() {
  try{
    let saldo = await checkBalance()
    console.log(`Saldo disponible ${saldo}`)

    //     Retirando 300$...
    saldo = await withdrawMoney(300)
    console.log(`Saldo retirado ${saldo}`)

    saldo = await withdrawMoney(300)
    console.log(`Saldo retirado ${saldo}`)
  } catch (error){
    console.log(`Error: ${error.message}`)
  }

}
ATM()

//     
//     Posible salida esperada:
//     Saldo disponible: 500$
//     Retirando 300$...
//     Operación exitosa, saldo restante: 200$
//     Retirando 300$...
//     Error: Fondos insuficientes