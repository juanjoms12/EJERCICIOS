let libro = {
  titulo: "IT",
  autor: "Stephen King",
  mostrarInfo: function () {
    console.log(this.titulo + " - " + this.autor);
  }
};

libro.mostrarInfo();

class Animal {
  constructor(nombre) {
    this.nombre = nombre;
  }

  saludar() {
    return "Hola, soy " + this.nombre;
  }
}

let animal1 = new Animal("Apolo");
console.log(animal1.saludar());


class Perro extends Animal {
  constructor(nombre, raza) {
    super(nombre);
    this.raza = raza;
  }

  saludar() {
    return "Hola, soy " + this.nombre + " y soy un " + this.raza;
  }
}


let perro1 = new Perro("Apolo", "Bulldog");
console.log(perro1.saludar());