console.log("Sistema de veterinaria");

function Paciente(nombre, tipoAnimal, raza, sexo, edad, peso) {
  this.nombre = nombre;
  this.tipoAnimal = tipoAnimal;
  this.raza = raza;
  this.sexo = sexo;
  this.edad = edad;
  this.peso = peso;

  this.presentarse = function() {
    return "Hola, soy " + this.nombre + ", soy un " + this.tipoAnimal + " de raza " + this.raza + ", mi sexo es " + this.sexo + ", tengo " + this.edad + " años y peso " + this.peso + " kg.";
  };
}

const paciente1 = new Paciente("Max", "Perro", "Labrador", "Macho", 12, 23);
const paciente2 = new Paciente("Jerry", "Hámster", "Criollo", "Macho", 1, 0.5);
const paciente3 = new Paciente("London", "Perro", "Pomerania", "Hembra", 4, 4);
const paciente4 = new Paciente("Rio", "Perro", "Pomerania", "Macho", 4, 3.5);

console.log(paciente1.presentarse());
console.log(paciente2.presentarse());
console.log(paciente3.presentarse());
console.log(paciente4.presentarse());