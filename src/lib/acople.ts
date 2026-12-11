// Los botones de arriba de una página se acomodan en la barra del menú
// cuando, al bajar, la barra les llega encima: el que tiene
// data-acoplar="izq" va a la izquierda del Menú; el de data-acoplar="der", a
// la derecha de la última pastilla (en Monitor y Guardia, a la derecha de
// Guardia). Los lugares son los .top-acople de components/SiteMenu.astro.
// Al volver a subir, cuando su lugar en la página asoma debajo de la barra,
// vuelven ahí.
// Viajan animados: cada botón sale de donde estaba y llega a la barra
// mientras se achica a su ícono (el estilo achicado, .is-acoplado, lo pone
// cada componente; .en-barra, mientras está en la barra). Con
// data-acoplar-hijos viaja cada hijo por su lado (en la página pueden estar
// en dos renglones y en la barra quedan en uno).
// En la página queda su lugar, del mismo tamaño (lo de abajo no se mueve).
// Al volver, se agrandan adentro de ese lugar y en los mismos renglones que
// tenían: así nada se reacomoda a mitad de camino.

const DURACION = 550;
const CURVA = "cubic-bezier(0.22, 1, 0.36, 1)";

interface Grupo {
  el: HTMLElement;
  slot: HTMLElement;
  pista: HTMLElement;
  /** Su lugar en la página: está mientras se fue a la barra y mientras vuelve. */
  lugar: HTMLElement | null;
  /** Si está en la barra. */
  dentro: boolean;
  /** Con data-acoplar-hijos: qué hijos empezaban un renglón, y el espacio entre renglones. */
  renglones: number[];
  entreRenglones: number;
  fin: number;
}

const bar = document.querySelector<HTMLElement>(".top-bar");
const sinMovimiento = matchMedia("(prefers-reduced-motion: reduce)");

const grupos: Grupo[] = [];
for (const el of document.querySelectorAll<HTMLElement>("[data-acoplar]")) {
  const slot = bar?.querySelector<HTMLElement>(`.top-acople[data-acople="${el.dataset.acoplar}"]`);
  const pista = slot?.querySelector<HTMLElement>(".top-acople-pista");
  if (slot && pista) grupos.push({ el, slot, pista, lugar: null, dentro: false, renglones: [], entreRenglones: 0, fin: 0 });
}

const conHijos = (g: Grupo) => g.el.hasAttribute("data-acoplar-hijos");
const piezas = (g: Grupo) =>
  (conHijos(g) ? [...g.el.querySelectorAll(":scope > :not([data-corte])")] : [g.el]) as HTMLElement[];

/** Cuánto va a ocupar ya achicado: una copia invisible, sin animar. */
function anchoAcoplado(g: Grupo) {
  const copia = g.el.cloneNode(true) as HTMLElement;
  copia.removeAttribute("data-acoplar");
  copia.setAttribute("aria-hidden", "true");
  copia.querySelectorAll("[data-corte]").forEach((x) => x.remove());
  copia.classList.add("en-barra", "is-acoplado");
  for (const x of [copia, ...copia.querySelectorAll<HTMLElement>("*")]) x.style.transition = "none";
  copia.style.position = "absolute";
  copia.style.visibility = "hidden";
  copia.style.margin = "";
  g.pista.append(copia);
  const estilo = getComputedStyle(copia);
  const ancho = copia.offsetWidth + parseFloat(estilo.marginLeft) + parseFloat(estilo.marginRight);
  copia.remove();
  return ancho;
}

/** Si el foco estaba adentro, que no se pierda al moverlo. */
function conFoco(el: HTMLElement, mover: () => void) {
  const activo = el.contains(document.activeElement) ? (document.activeElement as HTMLElement) : null;
  mover();
  activo?.focus({ preventScroll: true });
}

/** Saca los cortes de renglón que se ponen mientras vuelve. */
function sinCortes(g: Grupo) {
  g.el.querySelectorAll("[data-corte]").forEach((x) => x.remove());
  g.el.style.rowGap = "";
  g.el.classList.remove("volviendo");
}

/** Ya de vuelta: deja de estar adentro de su lugar. */
function terminar(g: Grupo) {
  if (g.dentro || !g.lugar) return;
  sinCortes(g);
  const lugar = g.lugar;
  conFoco(g.el, () => lugar.replaceWith(g.el));
  g.el.style.margin = "";
  g.lugar = null;
}

/** Lo pasa a la barra, todavía con su tamaño de la página. */
function acoplar(g: Grupo) {
  clearTimeout(g.fin);
  sinCortes(g);
  g.slot.style.setProperty("--ancho", `${anchoAcoplado(g)}px`);
  if (!g.lugar) {
    // Su lugar: del mismo tamaño y con los mismos márgenes.
    const r = g.el.getBoundingClientRect();
    const estilo = getComputedStyle(g.el);
    const lugar = document.createElement("div");
    lugar.style.cssText = `display:flex;align-items:center;flex:none;width:${r.width}px;height:${r.height}px;margin:${estilo.margin}`;
    g.lugar = lugar;
    if (conHijos(g)) {
      const tops = piezas(g).map((x) => x.offsetTop);
      g.renglones = tops.flatMap((top, i) => (i > 0 && top > tops[i - 1] + 1 ? [i] : []));
      g.entreRenglones = parseFloat(estilo.rowGap) || 0;
    }
    g.el.before(lugar);
  }
  conFoco(g.el, () => {
    g.el.classList.add("en-barra");
    g.el.style.margin = "";
    g.pista.append(g.el);
  });
  g.dentro = true;
}

/** Lo devuelve a su lugar, todavía achicado (su lugar en la barra se cierra solo). */
function soltar(g: Grupo, animar: boolean) {
  const lugar = g.lugar!;
  conFoco(g.el, () => lugar.append(g.el));
  g.el.style.margin = "0";
  g.dentro = false;
  if (!animar) return terminar(g);
  // Mientras se agranda, los textos en un renglón (cada componente lo
  // dice con .volviendo): que no se partan y lo empujen.
  g.el.classList.add("volviendo");
  // Los mismos renglones que va a tener ya grande (achicados entrarían en menos).
  const hijos = piezas(g);
  for (const i of g.renglones) {
    const corte = document.createElement("span");
    corte.dataset.corte = "";
    corte.setAttribute("aria-hidden", "true");
    corte.style.cssText = `flex:0 0 100%;height:${g.entreRenglones}px`;
    hijos[i].before(corte);
  }
  if (g.renglones.length) g.el.style.rowGap = "0px";
  clearTimeout(g.fin);
  g.fin = window.setTimeout(() => terminar(g), DURACION + 50);
}

function revisar(animar = true) {
  if (!bar) return;
  animar &&= !sinMovimiento.matches;
  const limite = bar.getBoundingClientRect().bottom;
  const cambian = grupos.filter((g) => {
    const debe = (g.lugar ?? g.el).getBoundingClientRect().top < limite;
    return debe !== g.dentro;
  });
  if (!cambian.length) return;

  // Todos juntos: primero dónde se ve cada pieza, después se mueven, y
  // recién ahí dónde quedan (si se movieran de a uno, lo que se mueve
  // segundo correría al primero).
  const todas = cambian.flatMap(piezas);
  const antes = todas.map((x) => x.getBoundingClientRect());
  todas.forEach((x) => x.getAnimations().forEach((a) => a.cancel()));
  if (!animar) bar.classList.add("sin-acople-animado");

  const entran = cambian.filter((g) => !g.dentro);
  for (const g of cambian) {
    if (g.dentro) soltar(g, animar);
    else acoplar(g);
  }

  // Así como estaban (los que se van, ya en la barra; los que vuelven,
  // todavía achicados), para que desde ahí se anime el cambio.
  if (animar) bar.offsetWidth;
  for (const g of cambian) {
    const dentro = entran.includes(g);
    g.el.classList.toggle("en-barra", dentro);
    g.el.classList.toggle("is-acoplado", dentro);
    g.slot.classList.toggle("tiene", dentro);
  }
  bar.classList.toggle(
    "con-acople",
    grupos.some((g) => g.dentro),
  );

  if (animar) {
    todas.forEach((x, i) => {
      const despues = x.getBoundingClientRect();
      const dx = antes[i].left - despues.left;
      const dy = antes[i].top - despues.top;
      if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) return;
      x.animate([{ translate: `${dx}px ${dy}px` }, { translate: "0 0" }], { duration: DURACION, easing: CURVA });
    });
  } else {
    bar.offsetWidth;
    requestAnimationFrame(() => bar.classList.remove("sin-acople-animado"));
  }
}

if (grupos.length) {
  let pendiente = false;
  addEventListener(
    "scroll",
    () => {
      if (pendiente) return;
      pendiente = true;
      requestAnimationFrame(() => {
        pendiente = false;
        revisar();
      });
    },
    { passive: true },
  );
  addEventListener("resize", () => revisar(false));
  // Al cargar ya abajo (volviendo atrás, o con el lugar guardado), sin animar.
  revisar(false);
}
