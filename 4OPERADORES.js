console.log(10 === "21");
console.log(10 == "100"); 

let numero = 7;

if (numero % 2 === 0) {
  console.log("Es par");
} else {
  console.log("Es impar");
}

for (let i = 1; i <= 5; i++) {
  console.log(i);
}

try {
  throw new Error("Este es un error.");
} catch (error) {
  console.log("Ocurrió un error:", error.message);
}