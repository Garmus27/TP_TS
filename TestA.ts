import { Vehiculo } from "./Vehiculo";
import { HojaRuta } from "./HojaRuta";
import { Detalle } from "./Detalle";

// Crear instancia de Vehiculo
const vehiculo = new Vehiculo("ABC123", "Toyota", "Corolla");

// Crear 3 hojas de ruta
for (let i = 1; i <= 3; i++) {
  const hojaRuta = new HojaRuta(new Date(2025, 8, i), i); 

  // Crear 3 detalles por hoja de ruta
  for (let j = 1; j <= 3; j++) {
    const detalle = new Detalle(
      100 * j,
      150 * j,
      8 + j,
      17 + j,
      15,
      45
    );
    hojaRuta.addDetalle(detalle);
  }

  vehiculo.addHojaRuta(hojaRuta);

  
// Mostrar resultado
console.log("Vehículo:");
console.log(`Patente: ${vehiculo.$patente}, Marca: ${vehiculo.$marca}, Modelo: ${vehiculo.$modelo}`);
console.log("Hojas de Ruta:");

vehiculo.$hojaRuta.forEach((hojaRuta, index) => {
  console.log(`  HojaRuta #${index + 1} - Fecha: ${hojaRuta.$fecha.toDateString()}, Número: ${hojaRuta.$numero}`);

  hojaRuta.$detalles.forEach((detalle, i) => {
    console.log(`    Detalle #${i + 1}: kmSalida=${detalle.$kmSalida}, kmRegreso=${detalle.$kmRegreso}, horaSalida=${detalle.$horaSalida}:${detalle.$minSalida}, horaRegreso=${detalle.$horaRegreso}:${detalle.$minRegreso}`);
  });
});


}
