// # Dices

// Empleando el concepto de _closure_, emula el comportamiento de 2 dados.

// Utiliza un _closure_ para almacenar el resultado de tirar 2 dados, y encapsula junto a estos datos, métodos que implementen la siguiente funcionalidad:

// - Hacer reset, poner a `undefined` o `null` ambos resultados.
// - Tirar los dados. **TIP**: Usa `Math.random()` para tiradas aleatorias.
// - Imprimir el resultado por consola. Ten en cuenta lo siguiente:
// - Informa al usuario que debe tirar primero cuando corresponda.
// - Si saca doble 6, ¡dale un premio!

function diceGame(){
    let dices = [null,null];

    let getRandom = () => Math.floor(Math.random() * 6  + 1);

    function restart(){
        dices[0] = null;
        dices[1] = null;
    }

    function diceGame(){
        dices[0] = getRandom();
        dices[1] = getRandom();
        console.log(dices);
    }

    function getDices(){
       return  dices[0] && dices[1] ?
        dices[0] + dices[1] === 12 ?
          "Double six! Yeahh!" :
          `Dice 1: ${dices[0]}, Dice 2: ${dices[1]}` :
            "Throw first!";
    }


    return {start: diceGame, restart, getDices};
    
}

let dGame = diceGame();

dGame.start();
console.log(dGame.getDices());
dGame.restart()
console.log(dGame.getDices());
dGame.start();
console.log(dGame.getDices());


// # About Basefactor + Lemoncode

// We are an innovating team of Javascript experts, passionate about turning your ideas into robust products.

// [Basefactor, consultancy by Lemoncode](http://www.basefactor.com) provides consultancy and coaching services.

// [Lemoncode](http://lemoncode.net/services/en/#en-home) provides training services.

// For the LATAM/Spanish audience we are running an Online Front End Master degree, more info: http://lemoncode.net/master-frontend
