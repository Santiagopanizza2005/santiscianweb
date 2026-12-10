// Los efectos, al ritmo del scroll.
//
// Las apariciones de la web (las palabras de los títulos, las tarjetas que
// suben, los continentes del mapa, …) llevan su tiempo. Si alguien scrollea
// rápido, pasa por la sección antes de que terminen y se la pierde.
// Entonces, mientras se scrollea rápido, el reloj de todos los efectos
// corre más rápido, en proporción: hasta 1,2 pantallas por segundo (bajar
// leyendo) va normal; a 2,4, el doble de rápido; a 3,6, el triple; como
// mucho, 5 veces. Al frenar, vuelve enseguida a la velocidad normal y lo
// que falta se ve tranquilo. Las esperas entre un elemento y el siguiente
// (animation-delay) corren con el mismo reloj: el orden y el ritmo de cada
// sección se mantienen, solo que más rápido.
//
// Cuentan como efecto las animaciones de CSS que terminan (no las que
// siguen para siempre, como la cinta de logos) y las transiciones con
// demora (así se encienden los países del mapa). No se tocan las
// transiciones sin demora (las del mouse: pasar por encima, abrir y cerrar
// menús) ni las animaciones hechas con JS, que responden a un clic. Con
// "reducir movimiento" no hay efectos y esto no hace nada.

const TRANQUILO = 1.2; // pantallas por segundo: hasta acá, velocidad normal
const MAXIMO = 5; // a lo sumo, 5 veces más rápido
const TOPE = 10; // pantallas por segundo: un salto (un link a #algo) cuenta como mucho esto
const ACELERA = 0.06; // s: qué tan rápido sigue al scroll cuando acelera…
const FRENA = 0.25; // s: …y cuando frena

const esEfecto = (a: Animation) => {
  const tiempos = a.effect?.getTiming();
  if (!tiempos || tiempos.iterations === Infinity) return false;
  if ("animationName" in a) return true;
  return "transitionProperty" in a && Number(tiempos.delay) > 0;
};

if ("getAnimations" in document && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let velocidad = 0; // pantallas por segundo, suavizada
  let ritmo = 1;
  let y = scrollY;
  let antes = performance.now();
  let cuadro = 0;

  // El ritmo, a los efectos que están corriendo (también a los que recién
  // empiezan o todavía esperan su turno).
  const aplicar = () => {
    for (const a of document.getAnimations()) {
      if (a.playState === "running" && a.playbackRate !== ritmo && esEfecto(a)) a.playbackRate = ritmo;
    }
  };

  const paso = () => {
    const ahora = performance.now();
    const dt = Math.max((ahora - antes) / 1000, 0.001);
    antes = ahora;
    const instante = Math.min(Math.abs(scrollY - y) / innerHeight / dt, TOPE);
    y = scrollY;
    velocidad += (instante - velocidad) * (1 - Math.exp(-dt / (instante > velocidad ? ACELERA : FRENA)));
    // De a cuartos, para no cambiarlo en cada cuadro. Mientras está
    // acelerado, en cada cuadro: los efectos que recién arrancan también.
    const nuevo = Math.round(Math.min(MAXIMO, Math.max(1, velocidad / TRANQUILO)) * 4) / 4;
    if (nuevo !== ritmo || nuevo > 1) {
      ritmo = nuevo;
      aplicar();
    }
    // Quieto y a velocidad normal: se deja de mirar hasta el próximo scroll.
    cuadro = ritmo === 1 && instante === 0 ? 0 : requestAnimationFrame(paso);
  };

  addEventListener(
    "scroll",
    () => {
      if (cuadro) return;
      // Lo que bajó la velocidad mientras no se miraba. El primer cuadro
      // cuenta como uno solo, aunque haya pasado más.
      const ahora = performance.now();
      velocidad *= Math.exp(-(ahora - antes) / 1000 / FRENA);
      antes = ahora - 1000 / 60;
      cuadro = requestAnimationFrame(paso);
    },
    { passive: true },
  );
}

export {};
