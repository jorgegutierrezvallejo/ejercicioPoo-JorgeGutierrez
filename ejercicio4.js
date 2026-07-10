console.log("Sistema de biblioteca");

function Libro(titulo, autor, genero, editorial) {
  this.titulo = titulo;
  this.autor = autor;
  this.genero = genero;
  this.editorial = editorial;
  this.prestado = false;

  this.prestar = function() {
    if (this.prestado === false) {
      this.prestado = true;
      console.log("El libro '" + this.titulo + "' fue prestado correctamente.");
    } else {
      console.log("El libro '" + this.titulo + "' ya está prestado.");
    }
 };

 this.devolver = function() {
  if (this.prestado === true) {
    this.prestado = false;
    console.log("El libro '" + this.titulo + "' fue devuelto correctamente.");
  } else {
    console.log("El libro '" + this.titulo + "' no estaba prestado.");
  }
};
}

const libro1 = new Libro(
  "Cortos",
  "Juan Carlos Ortiz",
  "Autobiografía",
  "Ediciones Gamma"
);

const libro2 = new Libro(
  "Fuego y Sangre",
  "George R. R. Martin",
  "Fantasía",
  "Plaza & Janés"
);

const libro3 = new Libro(
  "El cuento de la criada",
  "Margaret Atwood",
  "Distopía",
  "Salamandra"
);

const libro4 = new Libro(
  "Juego de tronos",
  "George R. R. Martin",
  "Fantasía épica",
  "Gigamesh"
);

console.log(libro1);
console.log(libro2);
console.log(libro3);
console.log(libro4);

libro2.prestar();
libro2.prestar();

libro2.devolver();
libro2.devolver();

console.log(libro2);