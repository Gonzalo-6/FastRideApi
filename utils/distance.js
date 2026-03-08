/**
 * Calcula la distancia entre dos puntos
 */

export const calcularDistancia = (puntoA, puntoB) => {

  const dx = puntoA.lat - puntoB.lat;
  const dy = puntoA.lng - puntoB.lng;

  return Math.sqrt(dx * dx + dy * dy);

};