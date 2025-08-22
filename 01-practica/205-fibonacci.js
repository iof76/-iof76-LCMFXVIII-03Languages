// # Fibonacci

// Implementa una función para calcular el n-enésimo termino de la sucesión de Fibonacci. Esta sucesión tiene sus dos primeros términos prefijados:

// ```

// fib(0) = 0
// fib(1) = 1

// ```

// Y a partir de aqui, el siguiente término se calcula a partir de los dos anteriores:

// ```

// fib(2) = fib(1) + fib(0)

// fib(n + 1) = fib(n) + fib(n - 1)

// ```

// **TIP**: Es el clásico problema donde el término siguiente depende del actual y el anterior.

// **TIP**: También se puede abordar con recursividad, pero buscamos una solución iterativa para hacer uso de destructuring con múltiples asignaciones.

// ```javascript


// METODO CON ARRAY
// const fib = n => {
//   /* Implementation here*/
//   let fibArr = [];

//   for(let i = 0; i <=n; i++){
//       if(i == 0 || i == 1){
//           fibArr.push(i);
//       }else{
//           let current = fibArr[i - 1] + fibArr[i -2];
//           fibArr.push(current);
//       }
//   }

//   console.log(fibArr);
//   return fibArr[n];
// };

//METODO SIN ARRAY
const fib = n => {
  /* Implementation here*/
  let previus = 0;
  let current = 1;

  if(n < 0){return 0};
  if(n <= 1){return n};

  for(let i = 1; i <=n; i++){
    [current, previus] = [current + previus, current];
  }

  return current;
};

console.log(fib(0));
console.log(fib(1));
console.log(fib(2));
console.log(fib(3));
console.log(fib(4));
console.log(fib(5));
console.log(fib(6));
console.log(fib(7));
console.log(fib(8));
console.log(fib(9));
console.log(fib(10));
console.log(fib(100));

// ```

// # About Basefactor + Lemoncode

// We are an innovating team of Javascript experts, passionate about turning your ideas into robust products.

// [Basefactor, consultancy by Lemoncode](http://www.basefactor.com) provides consultancy and coaching services.

// [Lemoncode](http://lemoncode.net/services/en/#en-home) provides training services.

// For the LATAM/Spanish audience we are running an Online Front End Master degree, more info: http://lemoncode.net/master-frontend
