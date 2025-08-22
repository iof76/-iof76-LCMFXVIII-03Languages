// # Array Operations

// ## Apartado A

// Implementa una función `head` (inmutable), tal que, dado un array como entrada extraiga y devuelva su primer elemento. Utiliza destructuring.

// ```javascript

let myArray = [0,1,2,3,4,5];


const head = (arr) => {
    let [first, ...rest] = [...arr];
    return first
}; // Implementation here.

console.log(head(myArray));
console.log(myArray);

// ```

// ## Apartado B

// Implementa una función `tail` (inmutable), tal que, dado un array como entrada devuelta todos menos el primer elemento. Utiliza rest operator.

// ```javascript

const tail = (arr) => {
    let [first, ...rest] = [...arr];
    return rest;
}; // Implementation here.

console.log(tail(myArray));
console.log(myArray);

// ```

// ## Apartado C

// Implementa una función `init` (inmutable), tal que, dado un array como entrada devuelva todos los elementos menos el último. Utiliza los métodos que ofrece `Array.prototype`.

// ```javascript

const init = (arr) => {
    let auxArray = [...arr];
    return auxArray.slice(0, -1);

}; // Implementation here.

console.log(init(myArray));
console.log(myArray);

// ```

// ## Apartado D

// Implementa una función `last` (inmutable), tal que, dado un array como entrada devuelva el último elemento.

// ```javascript

const last = (arr) => {
    let auxArray = [...arr];
    return auxArray.pop();
}; // Implementation here.

console.log(last(myArray));
console.log(myArray);

// ```

// # About Basefactor + Lemoncode

// We are an innovating team of Javascript experts, passionate about turning your ideas into robust products.

// [Basefactor, consultancy by Lemoncode](http://www.basefactor.com) provides consultancy and coaching services.

// [Lemoncode](http://lemoncode.net/services/en/#en-home) provides training services.

// For the LATAM/Spanish audience we are running an Online Front End Master degree, more info: http://lemoncode.net/master-frontend
