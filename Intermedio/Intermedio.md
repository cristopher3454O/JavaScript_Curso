# Curso Intermedio de JavaScript

Bienvenido a este repositorio de práctica y documentación del **Curso Intermedio de JavaScript**. Aquí encontrarás los ejercicios desarrollados a lo largo del curso, acompañados de explicaciones claras, conceptos clave y los fragmentos de código más esenciales para dominar las características avanzadas del lenguaje.

<details open>
<summary><b>Índice General (Tabla de Contenido)</b></summary>

<!--Funciones Avanzadas-->

- [01 - Advanced Functions (Funciones Avanzadas) en JavaScript](#01---advanced-functions-funciones-avanzadas-en-javascript)
  - [1. Ciudadanos de Primera Clase (*First-Class Citizens*)](#1-ciudadanos-de-primera-clase-first-class-citizens)
  - [2. Arrow Functions Avanzadas (Retorno Implícito y `this` Léxico)](#2-arrow-functions-avanzadas-retorno-implícito-y-this-léxico)
  - [3. IIFE (Expresión de Función Invocada Inmediatamente)](#3-iife-expresión-de-función-invocada-inmediatamente)
  - [4. Parámetros Rest y Operador Spread (`...`)](#4-parámetros-rest-y-operador-spread-)
  - [5. Closures (Clausuras)](#5-closures-clausuras)
  - [6. Recursividad](#6-recursividad)
  - [7. Funciones Parciales y Currying](#7-funciones-parciales-y-currying)
  - [8. Callbacks](#8-callbacks)

<!--Estructuras Avanzadas-->
- [02 - Advanced Structures (Estructuras Avanzadas) en JavaScript](#02---advanced-structures-estructuras-avanzadas-en-javascript)
  - [1. Arrays Avanzados: Métodos Funcionales (`forEach`, `map` y `filter`)](#1-arrays-avanzados-métodos-funcionales-foreach-map-y-filter)
  - [2. Arrays Avanzados: Manipulación (`flat` y `flatMap`)](#2-arrays-avanzados-manipulación-flat-y-flatmap)
  - [3. Arrays Avanzados: Ordenación (`sort` y `reverse`)](#3-arrays-avanzados-ordenación-sort-y-reverse)
  - [4. Arrays Avanzados: Búsqueda (`includes`, `find` y `findIndex`)](#4-arrays-avanzados-búsqueda-includes-find-y-findindex)
  - [5. Sets Avanzados: Operaciones de Conjuntos y Conversión](#5-sets-avanzados-operaciones-de-conjuntos-y-conversión)
  - [6. Maps Avanzados: Iteración y Conversión](#6-maps-avanzados-iteración-y-conversión)

<!--Objectos Avanzado-->
- [03 - Advanced Objects and Classes (Objetos Avanzados y Prototipos) en JavaScript](#03---advanced-objects-and-classes-objetos-avanzados-y-prototipos-en-javascript)
  - [1. Prototipos (`Object.getPrototypeOf`)](#1-prototipos-objectgetprototypeof)
  - [2. Herencia Prototípica (`Object.create`)](#2-herencia-prototípica-objectcreate)
  - [3. Funciones Constructoras y Métodos en el Prototipo](#3-funciones-constructoras-y-métodos-en-el-prototipo)
  - [4. Métodos Avanzados de Objetos (`assign`, `keys`, `values` y `entries`)](#4-métodos-avanzados-de-objetos-assign-keys-values-y-entries)


<!--Clases Avanzadas -->
- [04 - Advanced Classes (Clases Avanzadas) en JavaScript](#04---advanced-classes-clases-avanzadas-en-javascript)
  - [1. Abstracción y Polimorfismo (`new.target` y `extends`)](#1-abstracción-y-polimorfismo-newtarget-y-extends)
  - [2. Mixins (`Object.assign`)](#2-mixins-objectassign)
  - [3. Patrón Singleton](#3-patrón-singleton)
  - [4. Propiedades Privadas con `Symbol`](#4-propiedades-privadas-con-symbol)
  - [5. Verificación e Instanciación (`instanceof` y `Object.create`)](#5-verificación-e-instanciación-instanceof-y-objectcreate)
  - [6. Proxies (`Proxy`)](#6-proxies-proxy)


<!--Asincronia-->
- [05 - Asynchronous Programming (Programación Asíncrona) en JavaScript](#05---asynchronous-programming-programación-asíncrona-en-javascript)
  - [1. Código Síncrono vs. Event Loop (Bucle de Eventos)](#1-código-síncrono-vs-event-loop-bucle-de-eventos)
  - [2. Callbacks y el Problema del Callback Hell](#2-callbacks-y-el-problema-del-callback-hell)
  - [3. Promesas (`Promise`, `.then()` y `.catch()`)](#3-promesas-promise-then-y-catch)
  - [4. Encadenamiento de Promesas](#4-encadenamiento-de-promesas)
  - [5. `async` y `await`](#5-async-y-await)

<!--APIs-->
- [06 - APIs & HTTP Requests (Consumo de APIs y Peticiones HTTP) en JavaScript](#06---apis--http-requests-consumo-de-apis-y-peticiones-http-en-javascript)
  - [1. Fundamentos REST, Métodos HTTP y Códigos de Respuesta](#1-fundamentos-rest-métodos-http-y-códigos-de-respuesta)
  - [2. Peticiones `GET` con `fetch` (Promesas y `async/await`)](#2-peticiones-get-con-fetch-promesas-y-asyncawait)
  - [3. Envío y Actualización de Datos (`POST` y `PATCH`)](#3-envío-y-actualización-de-datos-post-y-patch)
  - [4. Manejo de Errores HTTP (`response.ok`)](#4-manejo-de-errores-http-responseok)
  - [5. Autenticación y Versionado de APIs](#5-autenticación-y-versionado-de-apis)



</details>


## 01 - Advanced Functions (Funciones Avanzadas) en JavaScript

En JavaScript, las funciones son **ciudadanos de primera clase** (*first-class citizens*), lo que significa que pueden tratarse como cualquier otro valor: asignarse a variables, pasarse como argumentos o devolverse desde otras funciones. Dominar sus patrones avanzados permite escribir código más modular y reutilizable.

### 1. Ciudadanos de Primera Clase (*First-Class Citizens*)

Una función puede almacenarse en una constante, enviarse como parámetro a otra función o ser el valor de retorno de esta.

```javascript
const greet = function(name){
    console.log(`hola ${name}`)
}

// Pasar una función como argumento
function processGreeting(greetFunction, name){
    greetFunction(name)
}

// Retornar una función
function returnGreeting(){
    return greet
}

processGreeting(greet, "Alexander")
const greet2 = returnGreeting()
greet2("Fernanda")
```

### 2. Arrow Functions Avanzadas (Retorno Implícito y `this` Léxico)

* **Retorno implícito**: Si el cuerpo tiene una sola expresión, se omiten las llaves `{}` y el `return`.
* **`this` léxico**: Las *arrow functions* no crean su propio contexto `this`, sino que heredan el del ámbito exterior donde fueron definidas.

```javascript
// Retorno implícito
const multiply = (a, b) => a * b
console.log(multiply(4, 5)) // 20

// Comportamiento de 'this'
const handler = {
    name: "Cristopher",
    greeting: function(){
        console.log(`Hola, ${this.name}`) // "Hola, Cristopher"
    },
    arrowGreeting: () => {
        console.log(`Hola, ${this.name}`) // "Hola, undefined"
    }
}
```

### 3. IIFE (Expresión de Función Invocada Inmediatamente)

Es una función que se define y se ejecuta al instante, útil para aislar variables y evitar contaminar el ámbito global.

```javascript
// IIFE clásico
(function(){
    console.log("IIFE clásico")
})();

// IIFE con arrow function
(() => {
    console.log("IIFE con arrow function")
})();
```

### 4. Parámetros Rest y Operador Spread (`...`)

* **Parámetros Rest (`...args`)**: Agrupa un número indefinido de argumentos en un único **array**.
* **Operador Spread (`...array`)**: Expande los elementos de un array en argumentos individuales.

```javascript
// Rest: agrupa argumentos en un array
function sum(...numbers){
    return numbers.reduce((acc, num) => acc + num, 0)
}
console.log(sum(1, 2, 3, 4, 5)) // 15

// Spread: desempaqueta un array en argumentos
const numbers =
function sumWithSpread(a, b, c){
    return a + b + c
}
console.log(sumWithSpread(...numbers)) // 6
```

### 5. Closures (Clausuras)

Ocurre cuando una función interna recuerda y mantiene el acceso a las variables de su función exterior, incluso después de que esta haya terminado de ejecutarse.

```javascript
function createCounter(){
    let counter = 0 // Estado privado persistente
    return function(){
        counter++
        console.log(`Contador: ${counter}`)
    }
}

const counter = createCounter()
counter() // Contador: 1
counter() // Contador: 2
```

### 6. Recursividad

Técnica en la que una función se llama a sí misma hasta cumplir un **caso base** (condición de parada) para evitar bucles infinitos.

```javascript
function factorial(n){
    if (n <= 1) return 1 // Caso base
    return n * factorial(n - 1) // Llamada recursiva
}

console.log(factorial(5)) // 120
```

### 7. Funciones Parciales y Currying

* **Aplicación Parcial**: Fija uno o varios argumentos y devuelve una función que espera los restantes.
* **Currying**: Transforma una función de múltiples argumentos en una secuencia anidada de funciones de **un solo argumento**.

```javascript
// Función Parcial
function partialSum(a){
    return function(b, c){
        return sum(a, b, c)
    }
}
const sumWith = partialSum(4)
console.log(sumWith(2, 3)) // 9

// Currying
function currySum(a){
    return (b) => (c) => sum(a, b, c)
}
console.log(currySum(1)(2)(3)) // 6
```

### 8. Callbacks

Es una función que se pasa como argumento a otra para ejecutarse una vez que se complete una tarea.

```javascript
function processData(data, callback){
    const result = sum(...data)
    callback(result)
}

// Usando una función nombrada
function showResult(result){
    console.log(`Resultado: ${result}`)
}
processData(, showResult)

// Usando una arrow function en línea
processData(, (result) => console.log(`En línea: ${result}`))
```

### CODIGO

- [Advanced Functions JavaScript](04-Objectos-Avanzados.js)
- [Ejercicios Funciones Avanzadas](01-Ejercicios-Funciones-Avanzadas.js)


## 02 - Advanced Structures (Estructuras Avanzadas) en JavaScript

JavaScript ofrece métodos avanzados para transformar, filtrar y consultar **Arrays**, así como operaciones de conjuntos y conversiones entre **Sets**, **Maps** y **Objetos** para manipular colecciones de datos de forma declarativa y eficiente.

### 1. Arrays Avanzados: Métodos Funcionales (`forEach`, `map` y `filter`)

Permiten iterar y transformar colecciones sin modificar el arreglo original:

* **`forEach()`**: Ejecuta una función por cada elemento del array (no retorna un nuevo array).
* **`map()`**: Transforma cada elemento y devuelve un nuevo array con los resultados.
* **`filter()`**: Filtra y devuelve un nuevo array únicamente con los elementos que cumplen una condición.

```javascript
let numbers = [1, 2, 3, 4, 5, 6]

numbers.forEach(el => console.log(el))            // Imprime cada número
let doubled = numbers.map(el => el * 2)           // [2, 4, 6, 8, 10, 12]
let evens = numbers.filter(el => el % 2 === 0)    // [2, 4, 6]
```

### 2. Arrays Avanzados: Manipulación (`flat` y `flatMap`)

* **`flat(profundidad)`**: Aplana sub-arrays anidados hasta el nivel de profundidad indicado.
* **`flatMap()`**: Aplica una función de mapeo a cada elemento y aplana el resultado un nivel automáticamente.

```javascript
// flat: aplana niveles de anidación
let nestedArray = [1, [2, [3, [4]]]]
console.log(nestedArray.flat(3)) // [1, 2, 3, 4]

// flatMap: mapea y aplana en un solo paso
let phrases = ["Hola mundo", "Adiós JS"]
let words = phrases.flatMap(phrase => phrase.split(" "))
console.log(words) // ["Hola", "mundo", "Adiós", "JS"]
```

### 3. Arrays Avanzados: Ordenación (`sort` y `reverse`)

* **`sort()`**: Ordena los elementos alfabéticamente por defecto. Para números, requiere una función comparadora `(a, b) => a - b`.
* **`reverse()`**: Invierte el orden actual de los elementos del array.

```javascript
// Ordenación numérica ascendente
let unsorted = [3, 4, 1, 6, 10]
let sorted = unsorted.sort((a, b) => a - b) // [1, 3, 4, 6, 10]

// Invertir el orden
sorted.reverse() // [10, 6, 4, 3, 1]
```

### 4. Arrays Avanzados: Búsqueda (`includes`, `find` y `findIndex`)

* **`includes()`**: Comprueba si un valor existe en el array (`true` o `false`).
* **`find()`**: Devuelve el **primer elemento** que cumple con la condición dada.
* **`findIndex()`**: Devuelve el **índice** del primer elemento que cumple con la condición.

```javascript
const nums = [10, 6, 4, 3, 1]

console.log(nums.includes(4))                       // true
console.log(nums.find(el => el % 2 === 0))          // 10 (primer par)
console.log(nums.findIndex(el => el % 2 === 1))     // 3 (índice del primer impar)
```

### 5. Sets Avanzados: Operaciones de Conjuntos y Conversión

Combinando `Set` con el operador *Spread* (`...`) y `filter()`, se pueden eliminar duplicados y realizar operaciones matemáticas de conjuntos:

```javascript
// Eliminar duplicados de un array
let cleanArray = [...new Set([1, 2, 2, 3, 3])] // [1, 2, 3]

const setA = new Set([1, 2, 3])
const setB = new Set([2, 3, 4, 5])

// Operaciones de conjuntos
const union = new Set([...setA, ...setB])                                     // Set {1, 2, 3, 4, 5}
const intersection = new Set([...setA].filter(el => setB.has(el)))            // Set {2, 3}
const difference = new Set([...setA].filter(el => !setB.has(el)))             // Set {1}

// Conversión e iteración
const arrayFromSet = [...setA] // [1, 2, 3]
setA.forEach(el => console.log(el))
```

### 6. Maps Avanzados: Iteración y Conversión

Los objetos `Map` pueden recorrerse directamente con `forEach` y convertirse fácilmente en **Arrays** u **Objetos literales** (y viceversa):

```javascript
let myMap = new Map([
    ["name", "Cristopher"],
    ["age", 19]
])

// Iteración (recibe primero el valor y luego la clave)
myMap.forEach((value, key) => console.log(`${key}: ${value}`))

// Conversiones
const arrayFromMap = Array.from(myMap)               // [["name", "Cristopher"], ["age", 19]]
const objectFromMap = Object.fromEntries(myMap)      // { name: "Cristopher", age: 19 }
const mapFromObject = new Map(Object.entries(objectFromMap)) // Map { "name" => "Cristopher", ... }
```

### CODIGO

- [Advanced Structures JavaScript](02-Estructuras-Avanzadas.js)
- [Ejercicios Estructuras Avanzadas](03-Ejericicios-Estructuras-Avanzadas.js)


## 03 - Advanced Objects and Classes (Objetos Avanzados y Prototipos) en JavaScript

A diferencia de otros lenguajes basados en clases tradicionales, JavaScript utiliza un modelo de **herencia prototípica**. Cada objeto posee un enlace interno hacia otro objeto llamado **prototipo**, del cual hereda propiedades y métodos, además de contar con métodos estáticos en `Object` para fusionar e inspeccionar sus datos.

### 1. Prototipos (`Object.getPrototypeOf`)

Todo objeto en JavaScript tiene un prototipo base al que se puede acceder mediante `Object.getPrototypeOf()`. Además, los objetos son dinámicos y permiten agregar nuevos métodos o propiedades en tiempo de ejecución.

```javascript
let person = {
    name: "Cristopher",
    age: 19,
    greet(){
        console.log(`Hola, soy ${this.name}`)
    }
}

// Obtener el prototipo del objeto
console.log(Object.getPrototypeOf(person))

// Agregar un método dinámicamente al objeto
person.sayAge = function(){
    console.log(`Tengo ${this.age} años`)
}
person.sayAge() // "Tengo 19 años"
```

### 2. Herencia Prototípica (`Object.create`)

El método **`Object.create(prototipo)`** crea un nuevo objeto utilizando un objeto existente como su prototipo. El nuevo objeto hereda todas las propiedades y métodos del padre, pero sus propias modificaciones no afectan al objeto original.

```javascript
// 'programmer' hereda las propiedades y métodos de 'person'
let programmer = Object.create(person)
programmer.language = "JavaScript"

console.log(programmer.age)      // 19 (heredado de person)
console.log(programmer.language) // "JavaScript" (propio de programmer)
console.log(person.language)     // undefined (no afecta al padre)
programmer.greet()               // "Hola, soy Cristopher"
```

### 3. Funciones Constructoras y Métodos en el Prototipo

Antes de las clases de ES6, se utilizaban funciones constructoras junto con `new` para crear instancias. Al definir métodos directamente sobre `Constructor.prototype`, todas las instancias comparten una única copia del método en memoria.

```javascript
function Person(name, age){
    this.name = name
    this.age = age
}

// Método compartido por todas las instancias en el prototipo
Person.prototype.greet = function(){
    console.log(`Hola soy ${this.name}`)
}

let newPerson = new Person("Cristopher", 19)
newPerson.greet() // "Hola soy Cristopher"
```

### 4. Métodos Avanzados de Objetos (`assign`, `keys`, `values` y `entries`)

El objeto global `Object` proporciona utilidades estáticas para combinar objetos e inspeccionar su estructura en forma de arreglos:

* **`Object.assign(destino, fuente)`**: Copia las propiedades de uno o más objetos fuente dentro de un objeto destino.
* **`Object.keys()`**: Devuelve un array con todas las **claves** (nombres de propiedades) del objeto.
* **`Object.values()`**: Devuelve un array con todos los **valores** del objeto.
* **`Object.entries()`**: Devuelve un array de pares `[clave, valor]`.

```javascript
let personCore = { name: "Brais" }
let personDetails = { age: 19, alias: "Cristopher" }

// Fusionar objetos en uno solo
let fullPerson = Object.assign(personCore, personDetails)

console.log(Object.keys(fullPerson))    // ["name", "age", "alias"]
console.log(Object.values(fullPerson))  // ["Brais", 19, "Cristopher"]
console.log(Object.entries(fullPerson)) // [["name", "Brais"], ["age", 19], ["alias", "Cristopher"]]
```

### CODIGO

- [Advanced Objects and Prototypes JavaScript](/Intermedio/04-Objectos-Avanzados.js)


## 04 - Advanced Classes (Clases Avanzadas) en JavaScript

Las clases en JavaScript ofrecen azúcar sintáctico sobre la herencia prototípica, permitiendo implementar patrones avanzados de programación orientada a objetos como **abstracción**, **polimorfismo**, **mixins**, **Singleton**, propiedades semi-privadas con `Symbol` e interceptores mediante `Proxy`.

### 1. Abstracción y Polimorfismo (`new.target` y `extends`)

* **Abstracción**: JavaScript no tiene clases abstractas nativas, pero se simulan verificando `new.target` en el constructor para impedir que una clase base sea instanciada directamente.
* **Polimorfismo**: Permite que distintas subclases (`extends`) sobrescriban un mismo método (`makeSound`) para comportarse de manera diferente.

```javascript
// Clase abstracta simulada
class Animal {
    constructor(name){
        if (new.target === Animal) {
            throw new Error("No se puede instanciar una clase abstracta")
        }
        this.name = name
    }
    makeSound(){
        throw new Error("Este método debe ser implementado por las subclases")
    }
}

// Polimorfismo en subclases
class Cat extends Animal {
    makeSound(){ console.log("Miau!") }
}
class Dog extends Animal {
    makeSound(){ console.log("Guau!") }
}

const cat = new Cat("CrisGato")
cat.makeSound() // "Miau!"
```

### 2. Mixins (`Object.assign`)

Un **Mixin** es un objeto con métodos reutilizables que se inyectan en el prototipo de múltiples clases mediante `Object.assign()`, evitando las limitaciones de la herencia simple.

```javascript
const FlyMixin = {
    fly(){
        console.log(`${this.name} está volando`)
    }
}

class Bird extends Animal {}
class Dragon extends Animal {}

// Inyectar la funcionalidad de vuelo en ambas clases
Object.assign(Bird.prototype, FlyMixin)
Object.assign(Dragon.prototype, FlyMixin)

const dragon = new Dragon("CrisDragon")
dragon.fly() // "CrisDragon está volando"
```

### 3. Patrón Singleton

El patrón **Singleton** garantiza que una clase tenga **una única instancia** global durante toda la ejecución del programa, devolviendo siempre la referencia ya creada.

```javascript
class Session {
    constructor(name){
        if (Session.instance) {
            return Session.instance // Retorna la instancia existente
        }
        this.name = name
        Session.instance = this
    }
}

const session1 = new Session("Cristopher")
const session2 = new Session("Alexander") // Ignora el nuevo nombre y devuelve session1

console.log(session2.name)          // "Cristopher"
console.log(session1 === session2)  // true
```

### 4. Propiedades Privadas con `Symbol`

Un **`Symbol`** genera un identificador único e irrepetible. Usarlo como clave de propiedad dentro de una clase evita colisiones de nombres y oculta la propiedad del acceso directo convencional.

```javascript
const ID = Symbol("id")

class User {
    constructor(name){
        this.name = name
        this[ID] = Math.random() // Propiedad identificada por Symbol
    }
    getId(){
        return this[ID]
    }
}

const user = new User("Fernanda")
console.log(user.ID)      // undefined (no accesible directamente)
console.log(user.getId()) // Muestra el ID generado
```

### 5. Verificación e Instanciación (`instanceof` y `Object.create`)

* **`instanceof`**: Verifica si un objeto pertenece a la cadena de prototipos de una clase.
* **`Object.create(Class.prototype)`**: Crea una instancia vinculada al prototipo de la clase sin ejecutar su constructor.

```javascript
class Car {}

const car = new Car()
const anotherCar = Object.create(Car.prototype)

console.log(car instanceof Car)        // true
console.log(anotherCar instanceof Car) // true
```

### 6. Proxies (`Proxy`)

Un **`Proxy`** envuelve un objeto (como una instancia de clase) para interceptar y personalizar operaciones fundamentales como la lectura (`get`) y escritura (`set`) de sus propiedades, ideal para validaciones o registros.

```javascript
const handler = {
    get(target, property){
        console.log(`Accediendo a: ${property}`)
        return target[property]
    },
    set(target, property, value){
        if (property === "balance" && value < 0) {
            throw new Error("El saldo no puede ser negativo")
        }
        target[property] = value
        return true
    }
}

class BankAccount {
    constructor(balance){
        this.balance = balance
    }
}

const account = new Proxy(new BankAccount(100), handler)
account.balance = 50         // Válido
console.log(account.balance) // "Accediendo a: balance" -> 50
```

### CODIGO

- [Advanced Classes JavaScript](05-Clases-Avanzadas.js)
- [Ejercicios Objetos y Clases Avanzados](06-Ejercicios-Clases-Avanzadas.js)


## 05 - Asynchronous Programming (Programación Asíncrona) en JavaScript

JavaScript es un lenguaje de un solo hilo (*single-threaded*), pero gracias a su modelo de concurrencia basado en el **Event Loop**, puede delegar tareas lentas (como temporizadores o peticiones de red) sin bloquear la ejecución del hilo principal.

### 1. Código Síncrono vs. Event Loop (Bucle de Eventos)

* **Código Síncrono**: Se ejecuta línea por línea en orden estricto (LIFO); una tarea pesada bloquea el hilo principal hasta terminar.
* **Event Loop**: Coordina la ejecución asíncrona mediante cuatro componentes clave:
  1. **Call Stack (Pila de ejecución)**: Ejecuta las funciones síncronas. Mientras tenga tareas, JavaScript no procesa nada más.
  2. **Web APIs / APIs de Node.js**: Entorno externo al motor donde corren en segundo plano operaciones como `setTimeout` o peticiones `fetch`.
  3. **Microtask Queue (Prioridad Alta)**: Cola donde esperan las tareas de **Promesas** (`.then()`, `.catch()`, `await`). Se vacía por completo antes que cualquier macrotarea.
  4. **Task Queue (Prioridad Normal)**: Cola donde esperan los *callbacks* de temporizadores (`setTimeout`, `setInterval`) y eventos.

**Flujo de ejecución**: Cuando el *Call Stack* queda vacío, el *Event Loop* revisa primero toda la **Microtask Queue** y luego toma una tarea de la **Task Queue** para subirla al *Call Stack* y ejecutarla.

```javascript
console.log("1. Síncrono: Inicio")

// Va a la Task Queue (Prioridad Normal)
setTimeout(() => {
    console.log("4. Task Queue: setTimeout (0ms)")
}, 0)

// Va a la Microtask Queue (Prioridad Alta)
Promise.resolve().then(() => {
    console.log("3. Microtask Queue: Promesa resuelta")
})

console.log("2. Síncrono: Fin")
```

### 2. Callbacks y el Problema del Callback Hell

Un **Callback** es una función que se entrega como argumento a otra para ejecutarse al finalizar una tarea (pueden ser **síncronos**, como en `array.map()`, o **asíncronos**, pasando por las colas del *Event Loop*). Cuando múltiples tareas asíncronas dependen unas de otras, generan un anidamiento difícil de mantener llamado **Callback Hell**.

```javascript
function step1(callback){
    setTimeout(() => {
        console.log("Paso 1 completado")
        callback()
    }, 1000)
}

function step2(callback){
    setTimeout(() => {
        console.log("Paso 2 completado")
        callback()
    }, 1000)
}

// Anidamiento de callbacks (Callback Hell)
step1(() => {
    step2(() => {
        console.log("Todos los pasos completados")
    })
})
```

### 3. Promesas (`Promise`, `.then()` y `.catch()`)

Una **Promesa** representa el resultado futuro de una operación asíncrona. Puede resolverse con éxito (`resolve`) o fallar (`reject`), manejando ambos escenarios mediante `.then()` y `.catch()`.

```javascript
const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
        const ok = true
        if (ok) {
            resolve("Operación exitosa")
        } else {
            reject("Se ha producido un error")
        }
    }, 2000)
})

promise
    .then(result => console.log(result))  // Si se cumple (resolve)
    .catch(error => console.error(error)) // Si falla (reject)
```

### 4. Encadenamiento de Promesas

Cuando una función retorna una promesa, podemos encadenar múltiples llamadas usando `.then()` de forma plana y secuencial, resolviendo el problema del *Callback Hell*.

```javascript
function stepPromise(step){
    return new Promise(resolve => {
        setTimeout(() => {
            console.log(`Paso ${step} completado`)
            resolve()
        }, 1000)
    })
}

stepPromise(1)
    .then(() => stepPromise(2))
    .then(() => stepPromise(3))
    .then(() => console.log("Todos los pasos completados"))
```

### 5. `async` y `await`

Son azúcar sintáctico sobre las promesas que permiten escribir código asíncrono con apariencia síncrona:

* **`async`**: Declara una función asíncrona que siempre devuelve una promesa.
* **`await`**: Pausa la ejecución dentro de la función `async` hasta que la promesa se resuelva.

```javascript
function wait(ms){
    return new Promise(resolve => setTimeout(resolve, ms))
}

async function process(){
    console.log("Inicio del proceso")

    await wait(2000)
    console.log("Proceso después de 2 segundos")

    await wait(1000)
    console.log("Proceso después de 1 segundo")

    console.log("Fin del proceso")
}

process()
```

### CODIGO

- [Asincronia en JavaScript](07-Async.js)

## 06 - APIs & HTTP Requests (Consumo de APIs y Peticiones HTTP) en JavaScript

Una **API REST** permite comunicar aplicaciones cliente con servidores mediante el protocolo **HTTP**, identificando recursos a través de **URLs** e intercambiando datos habitualmente en formato **JSON**. En JavaScript utilizamos la función nativa **`fetch()`** para realizar estas peticiones de forma asíncrona.

### 1. Fundamentos REST, Métodos HTTP y Códigos de Respuesta

#### Métodos HTTP (Verbos):
* **`GET`**: Solicita y obtiene datos de un recurso sin modificarlo.
* **`POST`**: Envía datos al servidor para crear un nuevo recurso.
* **`PUT`**: Reemplaza por completo un recurso existente con los nuevos datos enviados.
* **`PATCH`**: Actualiza parcialmente solo los campos especificados de un recurso.
* **`DELETE`**: Elimina un recurso específico del servidor.
* **`OPTIONS`**: Consulta qué métodos HTTP y opciones de comunicación admite el servidor para una URL.

#### Códigos de Respuesta HTTP más comunes:
* **`200 OK`**: La petición se procesó correctamente.
* **`201 Created`**: El recurso se creó con éxito (habitual tras un `POST`).
* **`400 Bad Request`**: La petición tiene sintaxis inválida o datos incorrectos.
* **`404 Not Found`**: El recurso o ruta solicitada no existe en el servidor.
* **`500 Internal Server Error`**: Ocurrió un fallo interno en el servidor.

> **Herramientas de prueba**: Para probar *endpoints* antes de llevarlos a código se utilizan clientes como [Postman](https://postman.com "Postman"), [Thunder Client](https://thunderclient.com "Thunder Client") o Apidog.

### 2. Peticiones `GET` con `fetch` (Promesas y `async/await`)

Por defecto, `fetch(url)` realiza una petición `GET` y devuelve una promesa. La respuesta debe convertirse a objeto JavaScript mediante `.json()`.

```javascript
// Con Promesas (.then / .catch)
fetch("https://jsonplaceholder.typicode.com/posts")
    .then(response => response.json())
    .then(data => console.log(data))
    .catch(error => console.error("Error:", error))

// Con async/await (Sintaxis recomendada)
async function getPosts() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts")
        const data = await response.json()
        console.log(data)
    } catch (error) {
        console.error("Error:", error)
    }
}
```

### 3. Envío y Actualización de Datos (`POST` y `PATCH`)

Para enviar datos al servidor, se pasa un objeto de configuración como segundo argumento a `fetch()`, indicando el `method`, las cabeceras (`headers`) para avisar que enviamos JSON, y el cuerpo (`body`) convertido a texto con `JSON.stringify()`.

```javascript
// POST: Crear un nuevo recurso
async function createPost() {
    const newPost = { userId: 1, title: "Nuevo Post", body: "Contenido del post" }

    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newPost)
    })
    const data = await response.json()
    console.log(data) // Devuelve el objeto creado con id: 101
}

// PATCH: Actualizar parcialmente un recurso existente
async function partialPostUpdate() {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts/10", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: "Título actualizado" })
    })
    const data = await response.json()
    console.log(data)
}
```

### 4. Manejo de Errores HTTP (`response.ok`)

`fetch()` solo rechaza la promesa si ocurre un fallo de red (como perder conexión a internet), **no** cuando el servidor responde con códigos `404` o `500`. Por ello, es obligatorio validar `response.ok` manualmente.

```javascript
fetch("https://typicode.com")
    .then(response => {
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`) // Captura el 404
        }
        return response.json()
    })
    .catch(error => console.error(error.message))
```

### 5. Autenticación y Versionado de APIs

* **API Key**: Clave única enviada como parámetro en la URL (`?appid=TU_API_KEY`) o en las cabeceras para identificar al cliente.
* **Bearer Tokens / JWT (*JSON Web Tokens*)**: Tokens enviados en la cabecera `Authorization: Bearer <token>` para autorizar sesiones de usuario de forma segura.
* **Versionado**: Se incluye la versión en la ruta (`/v1/`, `/v2/`) para evolucionar la API sin romper aplicaciones antiguas.

```javascript
// Ejemplo de consumo con API Key en parámetros de consulta (Query Params)
async function getWeather(city) {
    const apiKey = "TU_API_KEY"
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`

    try {
        const response = await fetch(url)
        const data = await response.json()
        console.log(data)
    } catch (error) {
        console.error("Error:", error)
    }
}
```

### CODIGO

- [APIs and HTTP Requests JavaScript](09-Apis.js)
- [Ejercicios APIs](10-Ejercicios-APIs.js)
