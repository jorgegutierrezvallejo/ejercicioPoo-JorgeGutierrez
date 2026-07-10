console.log("Sistema de concesionario");

const prompt = require("prompt-sync")();

function Vehiculo(marca, modelo, color, anio, precio, kilometraje) {
  this.marca = marca;
  this.modelo = modelo;
  this.color = color;
  this.anio = anio;
  this.precio = precio;
  this.kilometraje = kilometraje;
  this.disponible = true;

  this.mostrarInformacion = function() {
    console.log("Vehículo: " + this.marca + " " + this.modelo);
    console.log("Color: " + this.color);
    console.log("Año: " + this.anio);
    console.log("Precio: $" + this.precio);
    console.log("Kilometraje: " + this.kilometraje + " km");
    console.log("Disponible: " + this.disponible);
    console.log("-----------------------------");
  };

  this.vender = function() {
    if (this.disponible === true) {
      this.disponible = false;
      console.log("El vehículo " + this.marca + " " + this.modelo + " fue vendido correctamente.");
    } else {
      console.log("El vehículo " + this.marca + " " + this.modelo + " ya no está disponible.");
    }
  };

  this.aplicarDescuento = function(porcentaje) {
    if (this.disponible === true) {
      const descuento = this.precio * porcentaje / 100;
      this.precio = this.precio - descuento;
      console.log("Se aplicó un descuento del " + porcentaje + "% al vehículo " + this.marca + " " + this.modelo + ".");
    } else {
      console.log("No se puede aplicar descuento porque el vehículo ya fue vendido.");
    }
  };

  this.actualizarKilometraje = function(nuevoKilometraje) {
    if (nuevoKilometraje > this.kilometraje) {
      this.kilometraje = nuevoKilometraje;
      console.log("El kilometraje del vehículo " + this.marca + " " + this.modelo + " fue actualizado.");
    } else {
      console.log("El nuevo kilometraje debe ser mayor al kilometraje actual.");
    }
  };
}

const vehiculos = [];

for (let i = 1; i <= 3; i++) {
  console.log("Registro del vehículo " + i);

  const marca = prompt("Ingrese la marca del vehículo: ");
  const modelo = prompt("Ingrese el modelo del vehículo: ");
  const color = prompt("Ingrese el color del vehículo: ");
  const anio = Number(prompt("Ingrese el año del vehículo: "));
  const precio = Number(prompt("Ingrese el precio del vehículo: "));
  const kilometraje = Number(prompt("Ingrese el kilometraje del vehículo: "));

  const vehiculo = new Vehiculo(marca, modelo, color, anio, precio, kilometraje);

  vehiculos.push(vehiculo);

  console.log("Vehículo registrado correctamente.");
  console.log("-----------------------------");
}

console.log("Vehículos registrados en el concesionario:");
vehiculos[0].mostrarInformacion();
vehiculos[1].mostrarInformacion();
vehiculos[2].mostrarInformacion();

console.log("Aplicando acciones sobre los vehículos:");

vehiculos[0].aplicarDescuento(10);
vehiculos[0].mostrarInformacion();

vehiculos[1].vender();
vehiculos[1].mostrarInformacion();

vehiculos[2].actualizarKilometraje(50000);
vehiculos[2].mostrarInformacion();