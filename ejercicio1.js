console.log("Inventario de celulares");

function Celular(marca, modelo, almacenamiento, precio) {
  this.marca = marca;
  this.modelo = modelo;
  this.almacenamiento = almacenamiento;
  this.precio = precio;
}

const celular1 = new Celular("iPhone", "17 Pro Max", "256GB", 4500000);
const celular2 = new Celular("Samsung", "Galaxy S26", "512GB", 6500000);
const celular3 = new Celular("Redmi", "15 Pro", "128GB", 1300000);


console.log(celular1);
console.log(celular2);
console.log(celular3);