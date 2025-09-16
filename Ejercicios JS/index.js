//Ejercicio 1//

let myFavoriteHero = "Hulk";

let x = 50;

let h = 5;
let y = 10;  

let z = h + y;

console.log(z);

//Ejercicio 2//

//cambiar el valor de la propiedad age//

const character = {name: 'Jack Sparrow', age: 10};
character.age = 25;

console.log(character);

//Declarar variables y mostrarlas en un string//

let firstName = 'Jon';
let lastName = 'Snow';
let age = 24;

console.log(`Soy ${firstName} ${lastName}, tengo ${age} años y me gustan los lobos.`);

//Sumar precios de objetos//

const toy1 = {name: 'Buss myYear', price: 19};
const toy2 = {name: 'Rallo mcking', price: 29};

let totalPrice = toy1.price + toy2.price;

console.log("La suma de los precios es: " + totalPrice);

// Multiplica 10 por 5//

console.log(10 * 5);

//Dividir 10 entre 2//

console.log(10 / 5);

//Muestra mediante un console el resto de dividir 15 por 9.//

console.log(15 % 9);

//Usa el correcto operador de asignación que resultará en o = 15//

let p = 10;
let j = 5;
let o = p + j;
console.log(o);

//Usa el correcto operador de asignación que resultará en i = 50//

let c = 10;
let m = 5;
let i = c * m;
console.log(i);

//Consigue el valor de Hulk del array//

//Consigue el valor "HULK" del array de avengers y muéstralo por consola//
const avengers = ["HULK", "SPIDERMAN", "BLACK PANTHER"];
console.log("1.1:", avengers[0]);

//Cambia el primer elemento de avengers a "IRONMAN"//
avengers[0] = "IRONMAN";
console.log("1.2:", avengers);

//Muestra el número de elementos en el array//
console.log("1.3:", avengers.length);

//Añade 2 elementos al array: "Morty" y "Summer//
// Muestra en consola el último personaje del array//
const rickAndMortyCharacters = ["Rick", "Beth", "Jerry"];
rickAndMortyCharacters.push("Morty", "Summer");
console.log("array:", rickAndMortyCharacters);
console.log("último personaje:", rickAndMortyCharacters[rickAndMortyCharacters.length - 1]);

//Elimina el último elemento del array y muestra el primero y el último por consola//
const rickAndMortyCharacters2 = ["Rick", "Beth", "Jerry", "Morty", "Summer", "Lapiz Lopez"];
rickAndMortyCharacters2.pop();
console.log("1.5 primero:", rickAndMortyCharacters2[0]);
console.log("1.5 último:", rickAndMortyCharacters2[rickAndMortyCharacters2.length - 1]);

//Elimina el segundo elemento del array y muestra el array por consola//
const rickAndMortyCharacters3 = ["Rick", "Beth", "Jerry", "Morty", "Summer", "Lapiz Lopez"];
rickAndMortyCharacters3.splice(1, 1); // elimina a "Beth"
console.log("1.6:", rickAndMortyCharacters3);

const number1 = 10;
const number2 = 20;
const number3 = 2;

if(number1 === 10){
    console.log('number1 es estrictamente igual a 10')
}

if (number2 / number1 === 2) {
  console.log("number2 dividido entre number1 es igual a 2");
}

if (number1 !== number2) {
  console.log("number1 es estrictamente distinto a number2");
}

if (number3 !== number1) {
  console.log("number3 es distinto number1");
}

if (number3 * 5 === number1) {
  console.log("number3 por 5 es igual a number1");
}

if (number3 * 5 === number1 && number1 * 2 === number2) {
  console.log("number3 por 5 es igual a number1 Y number1 por 2 es igual a number2");
}

if (number2 / 2 === number1 || number1 / 5 === number3) {
  console.log("number2 entre 2 es igual a number1 O number1 entre 5 es igual a number3");
}

// 1.1 Crea un bucle for que vaya desde 0 a 9 y muestralo por consola.

// 1.2 Crea un bucle for que vaya desde 0 a 9 y muestralo por consola solo 
// cuando el resto del numero dividido entre 2 sea 0.

// 1.3 Crea un bucle para conseguir dormir contando ovejas. 
// Este bucle tiene que dar 10 vueltas, es decir, 10 console.log.
// Muestra por consola un mensaje diciendo 'Intentando dormir 🐑' en cada vuelta del bucle 
// y cambia el mensaje en la décima vuelta a 'Dormido!'.

// 1.1
for (let i = 0; i < 10; i++) {
  console.log(i);
}

// 1.2
for (let i = 0; i < 9; i++) {
  if (i % 2 === 0) {
      console.log(i);
  }
}

// 1.3
for (let i = 0; i < 10; i++) {
  console.log("Intentando dormir 🐑");
  
  // última vuelta!
  if (i === 9) {
      console.log("Dormido!");
  }
}

// Ejercicio 7

// Completa la función que tomando dos números como argumento devuelva el más alto.

function sum(numberOne , numberTwo) {
  return Math.max(numberOne, numberTwo)
}

console.log(sum(4, 2));

// Ejercicio 8

// Buscar la palabra más larga Completa la función que tomando un array de strings como argumento devuelva el más largo, en caso de que dos strings tenga la misma longitud deberá devolver el primero.

// Puedes usar este array para probar tu función:

const supers = ['Hulk', 'Thor', 'IronMan', 'Captain A.', 'Spiderman', 'Captain M.'];

function findLongestWord(param) {
  let longestWord = param[0];

  for (let i = 1; i < param.length; i++) {
    const element = param[i];

    if (element.length > longestWord.length) {
      longestWord = element;
    }
  }

  return longestWord;
};

console.log(findLongestWord(supers));

// Ejercicio 9

// Calcular una suma puede ser tan simple como iterar sobre un array y sumar cada uno de los elementos. Implementa la función denominada sumAll que toma un array de números como argumento y devuelve la suma de todos los números de la matriz. Puedes usar este array para probar tu función:

const numberss = [1, 2, 3, 4, 5]; // ejemplo de array


function sumAll(param) {
  let sum = 0;

  for (let i = 0; i < param.length; i++) {
    const element = param[i];
    sum += element;
  }

  return sum
};

console.log(sumAll(numberss));

// Ejercicio 10

// Calcular un promedio (media) es una tarea extremadamente común. Puedes usar este array para probar tu función:

const numbers = [12, 21, 38, 5, 45, 37, 6];
function average(param) {
  let sum = 0;

  for (let i = 0; i < param.length; i++) {
    const element = param[i];
    sum += element;
  }

  return sum / param.length;
}

console.log(average(numbers));

// Ejercicio 11

// Calcular promedio de strings: Crea una función que reciba por parámetro un array y cuando es un valor number lo sume y de lo contrario cuente la longitud del string y lo sume. Puedes usar este array para probar tu función:

// pista (typeof)

const mixedElements = [6, 1, 'Rayo', 1, 'vallecano', '10', 'upgrade', 8, 'hub'];
function averageWord(param) {
  let sum = 0;

  for (let i = 0; i < param.length; i++) {
    const element = param[i];

    if (typeof element === "string") {
      sum += element.length;
    } else {
      sum += element;
    }
  }

  return sum / param.length
}

console.log(averageWord(mixedElements));

// Ejercicio 12

// Valores únicos: Crea una función que reciba por parámetro un array y compruebe si existen elementos duplicados, en caso que existan los elimina para retornar un array sin los elementos duplicados. Puedes usar este array para probar tu función:

// pista (cuando eliminamos algo de un array, su longitud se verá afectada)

const duplicates = [
  'sushi',
  'pizza',
  'burger',
  'potatoe',
  'pasta',
  'ice-cream',
  'pizza',
  'chicken',
  'onion rings',
  'pasta',
  'soda'
];
function removeDuplicates(param) {
  
  for (let i = 0; i < param.length; i++) {
      const primerPuntero = param[i]
      
      // empezamos en la siguiente a la i para no comprobar la misma con la misma
      for (let j = i + 1; j < param.length; j++) {
          const segundoPuntero = param[j];
          
          // hemos encontrado un duplicado!
          if (primerPuntero === segundoPuntero) {
              // método splice para eliminar uno
              param.splice(j, 1);
              // damos un pasito atrás para no saltarnos ninguna comprobación
              j--;
          }
      }
  }

  console.log(param);

}

console.log(removeDuplicates(duplicates));

// Ejercicio 13

// Buscador de nombres: Crea una función que reciba por parámetro un array y el valor que desea comprobar que existe dentro de dicho array - comprueba si existe el elemento, en caso que existan nos devuelve un true y la posición de dicho elemento y por la contra un false. Puedes usar este array para probar tu función:

const nameFinder = [
  'Peter',
  'Steve',
  'Tony',
  'Natasha',
  'Clint',
  'Logan',
  'Xabier',
  'Bruce',
  'Peggy',
  'Jessica',
  'Marc'
];
function finderName(array, element) {
  if (array.includes(element)) {
      return `${true}, posicion: ${array.indexOf(element)}`
  } else {
      return false;
  }
}

console.log(finderName(nameFinder, "Steve")) // true, posición 1

// Ejercicio 14

// Contador de repeticiones: Crea una función que nos devuelva el número de veces que se repite cada una de las palabras que lo conforma. Puedes usar este array para probar tu función:

const counterWords = [
  'code',
  'repeat',
  'eat',
  'sleep',
  'code',
  'enjoy',
  'sleep',
  'code',
  'enjoy',
  'upgrade',
  'code'
];
function repeatCounter(array) {
  const count = {}
  for (let i = 0; i < array.length; i++) {
      
      if(count[array[i]] >= 1) {
          count[array[i]]++;
      } else {
          count[array[i]] = 1;
      }
      
  }

  console.log(count);
}

console.log(repeatCounter(counterWords)); // { code: 4, repeat: 1, eat: 1, sleep: 2, enjoy: 2, upgrade: 1 }

// Explicación ejercicio 14

// En el código anterior podemos ver cómo estamos utilizando los corchetes para acceder a una propiedad de un objeto mediante una variable, algo que ya hemos hecho con anterioridad.

// Si esa propiedad del objeto es mayor o igual que 1, es decir, existe, entonces le sumaremos 1 más, puesto que significará que ya habíamos encontrado una y ahora otra.

// Si no es mayor o igual que 1, la creamos con el valor inicial 1.


// Ejercicio 15

// Usa includes: Haz un bucle y muestra por consola todos aquellos valores del array que incluyan la palabra "Camiseta". Usa la función .includes de javascript.

const products = ['Camiseta de Pokemon', 'Pantalón coquinero', 'Gorra de gansta', 'Camiseta de Basket', 'Cinrurón de Orión', 'AC/DC Camiseta'];

for (const product of products) {
  if (product.includes("Camiseta")) {
      console.log(product);
  }
};


// Ejercicio 16

// Probando For...of: Usa un bucle forof para recorrer todos los destinos del array. Imprime en un console.log sus valores.

// Puedes usar este array:

const placesToTravel = ['Japon', 'Venecia', 'Murcia', 'Santander', 'Filipinas', 'Madagascar'];

for (const place of placesToTravel) {
  console.log(place);
};


// Ejercicio 17

// Probando For...in: Usa un for...in para imprimir por consola los datos del alienígena.. Puedes usar este objeto:

const alien = {
  name: 'Wormuck',
  race: 'Cucusumusu',
  planet: 'Eden',
  weight: '259kg'
};

for (const key in alien) {
  console.log(alien[key]);
};


// Ejercicio 18

// Probando For: Usa un bucle for para recorrer todos los destinos del array y elimina los elementos que tengan el id 11 y 40. Imprime en un console log el array. Puedes usar este array:

const placesToTraveltoo = [{id: 5, name: 'Japan'}, {id: 11, name: 'Venecia'}, {id: 23, name: 'Murcia'}, {id: 40, name: 'Santander'}, {id: 44, name: 'Filipinas'}, {id: 59, name: 'Madagascar'}];

for (let i = 0; i < placesToTraveltoo.length; i++) {
    
  if (placesToTraveltoo[i].id === 11 || placesToTravel[i].id === 40) {
      placesToTraveltoo.splice(i, 1);
      i--;
  }
  
};
console.log(placesToTraveltoo);


// Ejercicio 19

// Mixed For e includes: Usa un bucle for para recorrer todos los juguetes y elimina los que incluyan la palabra gato. Recuerda que puedes usar la función .includes() para comprobarlo. Puedes usar este array:

const toys = [
  {id: 5, name: 'Buzz MyYear'}, 
  {id: 11, name: 'Action Woman'}, 
  {id: 23, name: 'Barbie Man'}, 
  {id: 40, name: 'El gato con Guantes'},
  {id: 40, name: 'El gato felix'}
  ];

  for (let i = 0; i < toys.length; i++) {
    
    if (toys[i].name.includes("gato")) {
        toys.splice(i, 1),
        i--;
    }
    
};

console.log(toys);

// Ejercicio 20

// For...of avanzado: Usa un bucle for...of para recorrer todos los juguetes y añade los que tengan más de 15 ventas (sellCount) al array popularToys. Imprimelo por consola.. Puedes usar este array:

const popularToys = [];
const toyss = [
	{id: 5, name: 'Buzz MyYear', sellCount: 10}, 
	{id: 11, name: 'Action Woman', sellCount: 24}, 
	{id: 23, name: 'Barbie Man', sellCount: 15}, 
	{id: 40, name: 'El gato con Guantes', sellCount: 8},
	{id: 40, name: 'El gato felix', sellCount: 35}
];

for (const toy of toyss) {
  if (toy.sellCount > 15) {
      popularToys.push(toy);
  }
};

console.log(popularToys);

// Ejercicio 21

// Usa un bucle y dos condiciones para imprimir por consola el nombre de los usuarios que sean menor de edad precedidos del texto

// "Usuarios menores de edad:" y otro que imprima a los usuarios mayores de edad, precedido del texto "Usuarios mayores de edad:".

const users = [
  { name: "Tony", years: 43 },
  { name: "Peter", years: 18 },
  { name: "Natasha", years: 14 },
  { name: "Bruce", years: 32 },
  { name: "Khamala", years: 16 },
];

const mayores = [];
const menores = [];

for (const user of users) {
  if(user.years < 18) {
      menores.push(user);
  }
  if(user.years >= 18) {
      mayores.push(user);
  }
};

console.log("Usuarios menores de edad:", menores);
console.log("Usuarios mayores de edad:", mayores);



// Ejercicio 22

// Usa un for para remplazar todas las comidas que no sean veganas con las frutas del array de frutas. Recuerda no usar frutas duplicadas. Finalmente, imprime el array resultante.

const fruits = ["Strawberry", "Banana", "Orange", "Apple"];
const foodSchedule = [
  { name: "Heura", isVegan: true },
  { name: "Salmon", isVegan: false },
  { name: "Tofu", isVegan: true },
  { name: "Burger", isVegan: false },
  { name: "Rice", isVegan: true },
  { name: "Pasta", isVegan: true },
];

for (let i = 0; i < foodSchedule.length; i++) {
    
  if (foodSchedule[i].isVegan === false) {
      foodSchedule[i].name = fruits.splice(0, 1)[0];
      foodSchedule[i].isVegan = true;
  }
  
};

console.log(foodSchedule);


// Ejercicio 23

// Usa un bucle para crear 3 arrays de peliculas filtrados por categorias. Pelicula pequeña, menos de 100 minutos, pelicula mediana, mas de 100 minutos y menos de 200 y pelicula grande, mas de 200 minutos. Imprime cada array en por consola.

const movies = [
  { name: "Titan A.E.", durationInMinutes: 130 },
  { name: "Nightmare before Christmas", durationInMinutes: 225 },
  { name: "Inception", durationInMinutes: 165 },
  { name: "The Lord of the Rings", durationInMinutes: 967 },
  { name: "Star Wars: A New Hope", durationInMinutes: 214 },
  { name: "Terminator", durationInMinutes: 140 },
];

const shortMovies = [];
const mediumMovies = [];
const longMovies = [];

for (let i = 0; i < movies.length; i++) {
    
    if (movies[i].durationInMinutes < 100) {
        shortMovies.push(movies[i]);
    } else if (movies[i].durationInMinutes > 200) {
        longMovies.push(movies[i]);
    } else {
        mediumMovies.push(movies[i]);
    }
    
}

console.log(shortMovies);
console.log(mediumMovies);
console.log(longMovies);


// Ejercicio 24

// Usa un bucle para sumar el total de las ventas (sellCount) de todos los productos.

const productstoo = [
  { name: "Funko Dr. Strange", sellCount: 10 },
  { name: "Mochila de protones: Ghostbusters", sellCount: 302 },
  { name: "Sable laser FX", sellCount: 23 },
  { name: "Varita de Voldemort", sellCount: 6 },
];

let sumtwo = 0;

for (let i = 0; i < productstoo.length; i++) {
  
  sum += productstoo[i].sellCount;
  
};

console.log(productstoo);


// Ejercicio 25

// Usa un bucle para sumar el total de las ventas (sellCount) de todos los productos y mostrar por consola la media de ventas.

const productstwo = [
  { name: "Funko Dr. Strange", sellCount: 10 },
  { name: "Mochila de protones: Ghostbusters", sellCount: 302 },
  { name: "Sable laser FX", sellCount: 23 },
  { name: "Varita de Voldemort", sellCount: 6 },
];

let sumtoo = 0;

for (const product of productstwo) {
  sumtoo += product.sellCount;
}

console.log(sumtoo / productstwo.length);



// Ejercicio 26

// Usa un bucle para recorrer el array de productos (products) y añade al array goodProducts los que tengan más de 20 ventas (sellCount) y al array badProducts los que tengan menos.

const goodProducts = [];
const badProducts = [];
const productsg = [
  { name: "Funko Dr. Strange", sellCount: 10 },
  { name: "Mochila de protones: Ghostbusters", sellCount: 302 },
  { name: "Sable laser FX", sellCount: 23 },
  { name: "Varita de Voldemort", sellCount: 6 },
];

for (const product of productsg) {
  if (product.sellCount > 20) {
      goodProducts.push(product)
  } else {
      badProducts.push(product)
  }
}

console.log(goodProducts);
console.log(badProducts);

