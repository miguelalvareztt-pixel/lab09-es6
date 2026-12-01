
 // ===== Tarea: Refactorización de ES5 a ES6+ =====

// Importar los datos y las funciones
import { curso, estudiantes } from "./datos.js";
import reporte from "./calculos.js";

// Crear una copia de Ana con un nuevo nombre (spread)
const nuevo = { ...estudiantes[0], nombre: "Ana María" };

// Agregar la nueva estudiante al arreglo (spread)
const todos = [...estudiantes, nuevo];

// Mostrar el nombre del curso en la página
document.querySelector("h1").textContent = `Curso: ${curso}`;

// Mostrar los reportes en la página
const lista = document.querySelector("#reportes");

lista.innerHTML = todos
  .map(estudiante => `<li>${reporte(estudiante)}</li>`)
  .join("");

// Mostrar también los resultados en la consola
console.log(`Curso: ${curso}`);

todos.forEach(estudiante => {
  console.log(reporte(estudiante));
});
