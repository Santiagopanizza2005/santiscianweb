// Clientes por país: el mapa de arriba de los testimonios pinta estos
// países y, con el mouse encima de uno, un cartelito dice cuántos clientes
// hubo ahí (ver src/components/MapaClientes.astro). El total y la cantidad
// de países (que leen los lectores de pantalla) se cuentan solos.
// Para sumar un país:
// - pais: el código de 2 letras, como en src/data/testimonios.ts. La
//   bandera sale de public/banderas/<código>.svg (hoy hay AR, CO, EC, ES,
//   MX, PT, US y UY).
// - iso: el código numérico ISO 3166-1 del país, el que usa el mapa (por
//   ejemplo, en https://es.wikipedia.org/wiki/ISO_3166-1).
export type ClientesPais = {
  pais: string;
  iso: string;
  clientes: number;
};

export const CLIENTES: ClientesPais[] = [
  { pais: "AR", iso: "032", clientes: 3 },
  { pais: "EC", iso: "218", clientes: 3 },
  { pais: "ES", iso: "724", clientes: 2 },
  { pais: "MX", iso: "484", clientes: 2 },
  { pais: "US", iso: "840", clientes: 2 },
  { pais: "CO", iso: "170", clientes: 1 },
];
