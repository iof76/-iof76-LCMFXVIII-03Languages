// # Concat

// ## Apartado A

// Implementa una función `concat`, tal que, dados 2 arrays como entrada, devuelva la concatenación de ambos. Utiliza rest / spread.

// **TIP**: Se hace en 1 línea. No utilices el método `Array.prototype.concat()`.

const arrA = [0,1,2];
const arrB = [3,4,5];
const arrC = [6,7,8];
const arrD = [9,10,11];

const multArray = [arrA, arrB, arrC, arrD];

// ```javascript

const concat = (a, b) => { return [...a, ...b]}; // Implementation here.

// ```

console.log(concat(arrA, arrB));

// ## Apartado B

// Repite el ejercicio anterior suponiendo cualesquiera arrays de entrada (no te limites solamente a 2).

// ```javascript

const concatMulti = (arr) => {
    let rsArray = [];

    //OLD SCHOOL
    // for(let i = 0; i < arr.length; i++){
    //     rsArray = concat(rsArray, arr[i]);
    // }

    //'NEW' KID ON THE BLOCK 
    rsArray = arr.reduce((finalArray, subArr) => [...finalArray, ...subArr], [])

    return rsArray;
}; // Implementation here.

console.log(concatMulti(multArray));

// ```

// # About Basefactor + Lemoncode

// We are an innovating team of Javascript experts, passionate about turning your ideas into robust products.

// [Basefactor, consultancy by Lemoncode](http://www.basefactor.com) provides consultancy and coaching services.

// [Lemoncode](http://lemoncode.net/services/en/#en-home) provides training services.

// For the LATAM/Spanish audience we are running an Online Front End Master degree, more info: http://lemoncode.net/master-frontend
