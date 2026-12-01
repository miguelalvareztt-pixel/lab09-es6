
 // ===== Cálculos de los estudiantes =====

// Calcular el promedio utilizando rest
export const promedio = (...notas) => {
  const suma = notas.reduce((total, nota) => total + nota, 0);
  return suma / notas.length;
};

// Determinar si el estudiante está aprobado
export const estado = (nota, minima = 13) =>
  nota >= minima ? "Aprobado" : "Desaprobado";

// Crear el reporte utilizando desestructuración
const reporte = ({ nombre, notas }) => {
  const prom = promedio(...notas);
  return `${nombre}: ${prom.toFixed(1)} - ${estado(prom)}`;
};

// Exportación por defecto
export default reporte;
