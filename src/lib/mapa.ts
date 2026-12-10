// El mapa del mundo de arriba de los testimonios (ver
// src/components/MapaClientes.astro). Se arma al construir la web, no en el
// navegador: la página trae las formas de los países ya dibujadas.
// Países: world-atlas (Natural Earth, escala 1:110 millones; sin la
// Antártida). Proyección de Miller: como la de Mercator, pero sin agrandar
// tanto los países del norte.
import { geoArea, geoCentroid, geoPath, geoProjection, type GeoRawProjection } from "d3-geo";
import type { Feature, FeatureCollection, Geometry } from "geojson";
import { feature } from "topojson-client";
import type { GeometryCollection, Topology } from "topojson-specification";
import datos from "world-atlas/countries-110m.json";

type Pais = Feature<Geometry, { name: string }>;

const mundo = datos as unknown as Topology<{ countries: GeometryCollection<{ name: string }> }>;
const ANTARTIDA = "010";
const paises = (feature(mundo, mundo.objects.countries) as FeatureCollection<Geometry, { name: string }>).features.filter(
  (pais) => pais.id !== ANTARTIDA,
) as Pais[];

const miller: GeoRawProjection = (x, y) => [x, 1.25 * Math.log(Math.tan(Math.PI / 4 + 0.4 * y))];
miller.invert = (x, y) => [x, 2.5 * Math.atan(Math.exp(0.8 * y)) - 0.625 * Math.PI];

/** Ancho del dibujo (unidades del viewBox). El alto sale de la proyección. */
export const ANCHO = 2000;
const proyeccion = geoProjection(miller).fitWidth(ANCHO, { type: "FeatureCollection", features: paises });
const camino = geoPath(proyeccion).digits(0);
export const ALTO = Math.ceil(camino.bounds({ type: "FeatureCollection", features: paises })[1][1]);

// d3 dibuja con coordenadas absolutas ("M120,40L123,38…"); pasadas a
// relativas ("M120 40l3-2…") el mapa pesa la mitad. Cada país empieza con
// una M absoluta: así se pueden juntar varios en una sola forma.
const relativo = (d: string) => {
  let salida = "";
  let x = 0;
  let y = 0;
  let inicioX = 0;
  let inicioY = 0;
  let primero = true;
  let conLetra = false;
  const par = (a: number, b: number) => `${a}${b < 0 ? "" : " "}${b}`;
  for (const [, comando, args] of d.matchAll(/([MLZ])([^MLZ]*)/g)) {
    if (comando === "Z") {
      salida += "z";
      [x, y] = [inicioX, inicioY];
      continue;
    }
    const [px, py] = args.split(",").map(Number);
    if (comando === "M") {
      // La primera, absoluta; las demás, desde donde cerró la anterior.
      // Después de una M, la primera línea necesita la l (si no, sería
      // absoluta); después de una m, las líneas siguen sin repetir la letra.
      salida += primero ? `M${par(px, py)}` : `m${par(px - x, py - y)}`;
      conLetra = primero;
      primero = false;
      [inicioX, inicioY] = [px, py];
    } else {
      const [dx, dy] = [px - x, py - y];
      const antes = conLetra ? "l" : dx < 0 ? "" : " ";
      salida += `${antes}${par(dx, dy)}`;
      conLetra = false;
    }
    [x, y] = [px, py];
  }
  return salida;
};

const forma = (pais: Pais) => relativo(camino(pais) ?? "");

const paisDe = (numero: string) => {
  const pais = paises.find((p) => p.id === numero);
  if (!pais) throw new Error(`El mapa no tiene el país ${numero} (ver src/data/clientes.ts).`);
  return pais;
};

/** La forma de un país, por su código numérico ISO 3166-1 ("032"). */
export const formaDe = (numero: string) => forma(paisDe(numero));

/** Los continentes, de izquierda a derecha: en ese orden aparece el mapa. */
export const CONTINENTES = ["america-norte", "america-sur", "europa", "africa", "asia", "oceania"] as const;
export type Continente = (typeof CONTINENTES)[number];

// El continente de un país, por dónde cae el centro de su parte más grande:
// Francia va con Europa aunque tenga la Guayana; Rusia, con Asia. Las
// costuras: el Atlántico (-25°), Panamá y Colombia, el Mediterráneo, el mar
// Rojo (de Suez a Bab el-Mandeb), el Bósforo y el Cáucaso. Las islas del sur
// del Índico (Kerguelen), con África, como las agrupa la ONU.
const continente = (pais: Pais): Continente => {
  const g = pais.geometry;
  const partes: Geometry[] =
    g.type === "MultiPolygon" ? g.coordinates.map((coordinates) => ({ type: "Polygon" as const, coordinates })) : [g];
  const mayor = partes.reduce((a, b) => (geoArea(b) > geoArea(a) ? b : a));
  const [lon, lat] = geoCentroid(mayor);
  if (lon < -25) return lat < 7 || (lon > -77.5 && lat < 13) ? "america-sur" : "america-norte";
  if ((lon > 110 && lat < -10) || (lon > 130 && lat < 0)) return "oceania";
  if (lat < -35 || (lat < 35.5 && lon < 52 && (lat < 12.5 || lon < 32.5 + (30 - lat) / 1.59))) return "africa";
  if (lon < 29.5 || (lat > 45 && lon < 60)) return "europa";
  return "asia";
};
const continentes = new Map(paises.map((p) => [p, continente(p)]));

/** El continente de un país, por su código numérico ISO 3166-1. */
export const continenteDe = (numero: string) => continente(paisDe(numero));

/** Cada continente, en el orden de CONTINENTES: sus países en una sola
 * forma, menos los que se dibujan aparte (excepto), y su centro en % del
 * dibujo (desde ahí crece al aparecer). */
export const formaContinentes = (excepto: string[]) =>
  CONTINENTES.map((nombre) => {
    const suyos = paises.filter((p) => continentes.get(p) === nombre);
    const [x, y] = camino.centroid({ type: "FeatureCollection", features: suyos });
    return {
      nombre,
      forma: suyos
        .filter((p) => !excepto.includes(String(p.id)))
        .map(forma)
        .join(""),
      centro: `${((x / ANCHO) * 100).toFixed(1)}% ${((y / ALTO) * 100).toFixed(1)}%`,
    };
  });
