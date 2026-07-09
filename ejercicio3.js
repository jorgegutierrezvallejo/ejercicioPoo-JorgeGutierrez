console.log("Bienvenido a EduKtech");

function Estudiante(nombre, programa, notaFinal) {
  this.nombre = nombre;
  this.programa = programa;
  this.notaFinal = notaFinal;
  this.aprobado = notaFinal >= 3.0;

  this.mostrarResultado = function() {
    if (this.aprobado) {
      console.log(this.nombre + " aprobó el programa de " + this.programa + " con una nota de " + this.notaFinal);
    } else {
      console.log(this.nombre + " reprobó el programa de " + this.programa + " con una nota de " + this.notaFinal);
    }
  };
}

const estudiante1 = new Estudiante("Kelly", "Desarrollo Web", 4.2);
const estudiante2 = new Estudiante("Jorge", "Diseño UX/UI", 4.3);
const estudiante3 = new Estudiante("María", "JavaScript", 2.8);
const estudiante4 = new Estudiante("Luis", "Python", 3.0);

estudiante1.mostrarResultado();
estudiante2.mostrarResultado();
estudiante3.mostrarResultado();
estudiante4.mostrarResultado();