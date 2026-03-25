let frutas = ["Manzana", "Banana", "Fresa", "Limon"];

frutas.push("Naranja");
console.log(frutas);

frutas.pop();
console.log(frutas);

let numeros = [1, 2, 3];

let doble = numeros.map(n => n * 2);
console.log(doble);

let mayores = numeros.filter(n => n > 1);
console.log(mayores);

frutas.forEach(f => console.log(f));

console.log(frutas.find(f => f === "Banana"));

console.log(frutas.findIndex(f => f === "Fresa"));

