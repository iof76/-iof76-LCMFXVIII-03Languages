// # Hoisting

// **NOTA**: Realiza estos ejercicios en vanilla JS. Si estás utilizando un playground de TypeScript obtendrás errores.

// ## Apartado A

// ¿Cual crees que será el resultado de la consola y porqué?

// **TIP**: escribe el código equivalente.

// ```javascript


/*
function f() {
  console.log(a); // undefined
  console.log(g()); //undefined

  var a = "good job!";
  function g() {
    return a;
  }
  console.log(a); // "goodjob"
}

f();
*/

// ```

// ## Apartado B

// ¿Y ahora?

// ```javascript


/*

var a = 1;

(function() {
  console.log(a); // undefined
  var a = 2;
  b = 4;
  var c = 3;
})();

console.log(a); // 1
console.log(b); // 4
console.log(c); // error

*/

// ```

// ## Apartado C

// ¿Y con esta ligera variación?

// ```javascript



/*

f(); // 1
var a = 1;

function f() {
  console.log(a); 
  b = 4;
  var c = 3;
}

console.log(a); // 1
console.log(b); // 4
console.log(c); // error

*/


// ```

// # About Basefactor + Lemoncode

// We are an innovating team of Javascript experts, passionate about turning your ideas into robust products.

// [Basefactor, consultancy by Lemoncode](http://www.basefactor.com) provides consultancy and coaching services.

// [Lemoncode](http://lemoncode.net/services/en/#en-home) provides training services.

// For the LATAM/Spanish audience we are running an Online Front End Master degree, more info: http://lemoncode.net/master-frontend
