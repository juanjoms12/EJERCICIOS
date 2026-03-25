let global = "Soy global";

function prueba() {
  let local = "Soy local";
  console.log(global); 
  console.log(local); 
}

prueba();

console.log(global); 

let carro = {
  marca: "Toyota",
  mostrarMarca: function () {
    console.log(this.marca);
  }
};

carro.mostrarMarca();