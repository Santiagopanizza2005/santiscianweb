// Los dos efectos de texto de la portada, para usarlos igual en otras
// secciones. Acá se arman las palabras; la animación está en
// src/styles/global.css ("Texto que aparece").
// - Mezcladas (el título de la portada, el de "Cómo trabajamos"): cada palabra
//   entra desde un lado distinto, girada y desenfocada, en un orden
//   mezclado, y se acomoda en su lugar. Va con la clase .palabra-mezclada.
// - Escritas (la descripción de la portada, el subtítulo de "Cómo
//   trabajo"): las palabras aparecen una detrás de la otra, desenfocadas,
//   como si se escribieran. Va con la clase .palabra-escrita.

// Pseudo-random con semilla fija: el "desorden" es el mismo en cada carga y
// en el build. Cambiar la semilla da otra mezcla.
const azar = (semilla: number) => {
  let actual = semilla;
  return () => ((actual = (actual * 16807) % 2147483647) - 1) / 2147483646;
};

/** Las palabras de un título, cada una con de dónde llega (--x, --y), cuánto
 * está girada (--r) y cuánto espera (--d). */
export const palabrasMezcladas = (texto: string, semilla = 123456) => {
  const rand = azar(semilla);
  return texto.split(" ").map((text) => {
    const side = rand() < 0.5 ? -1 : 1;
    const x = Math.round(side * (60 + rand() * 100));
    const y = Math.round((rand() * 2 - 1) * 48);
    const r = Math.round((rand() * 2 - 1) * 16);
    const d = (rand() * 0.35).toFixed(2);
    return { text, style: `--x:${x}px;--y:${y}px;--r:${r}deg;--d:${d}s` };
  });
};

/** Las palabras de un texto de uno o más renglones, numeradas seguidas
 * (--i): el segundo renglón se "escribe" después del primero. */
export const palabrasEscritas = (renglones: string[]) => {
  let cuenta = 0;
  return renglones.map((renglon) => renglon.split(" ").map((word) => ({ word, i: cuenta++ })));
};
