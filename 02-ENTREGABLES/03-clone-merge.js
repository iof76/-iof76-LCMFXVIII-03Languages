// # Clone Merge

// ## Apartado A

// Implementa una función `clone` que devuelva un objeto clonado a partir de otro:

// ```javascript
function clone(source) {
  // Implementation here.

  let obj = {};

  for(let key in source){
    obj[key] = source[key];
  }

  return obj;


  //return {...source};
}
// ```

// ## Apartado B

// Dados dos objetos cualesquiera, implementa una función `merge` que mezcle uno sobre otro. El objeto resultante debe ser la mezcla de las propiedades del objeto `source` sobre las del objeto `target`.

// **TIP**: Usa la función `clone` del apartado A.

// ```javascript
function merge(source, target) {
  // Implementation here.
  //return {...clone(target), ...clone(source)};
  let obj = clone(target);

  for(let key in source){
    obj[key] = source[key];
  }

  return obj;
}

// Por ejemplo, dados estos 2 objetos:
var a = { name: "Maria", surname: "Ibañez", country: "SPA" };
var b = { name: "Luisa", age: 31, married: true };

// El resultado de mezclar a sobre b sería:
console.log(merge(a, b)); // {name: "Maria", age: 31, married: true, surname: "Ibañez", country: "SPA"}
// ```

// # About Basefactor + Lemoncode

// We are an innovating team of Javascript experts, passionate about turning your ideas into robust products.

// [Basefactor, consultancy by Lemoncode](http://www.basefactor.com) provides consultancy and coaching services.

// [Lemoncode](http://lemoncode.net/services/en/#en-home) provides training services.

// For the LATAM/Spanish audience we are running an Online Front End Master degree, more info: http://lemoncode.net/master-frontend
