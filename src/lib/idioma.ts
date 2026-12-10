// Idiomas de la web: español (el de base, en "/"), inglés ("/en/") y
// portugués de Brasil ("/pt/"). Las tres portadas son la misma página
// (src/pages/en y src/pages/pt solo la repiten); cada componente elige sus
// textos según la dirección (idiomaDe).
// Los textos de cada idioma van en cada componente (o en su archivo de
// datos), en un objeto { es, en, pt }: para cambiar una frase, se cambia ahí
// en los tres idiomas.
// Al entrar, la web pasa sola al idioma del navegador (script en
// layouts/Base.astro), salvo que la persona ya haya elegido uno en el menú o
// en el pie de página: esa elección queda guardada en el navegador
// (CLAVE_IDIOMA) y manda.

export const IDIOMAS = ["es", "en", "pt"] as const;
export type Idioma = (typeof IDIOMAS)[number];

/** Un texto (o un grupo de textos) en cada idioma. */
export type Textos<T = string> = Record<Idioma, T>;

/** Nombre de cada idioma escrito en ese idioma: así lo reconoce quien lo habla. */
export const NOMBRES: Textos = { es: "Español", en: "English", pt: "Português" };

/** Para <html lang> y los links: el portugués es el de Brasil. */
export const LANG: Textos = { es: "es", en: "en", pt: "pt-BR" };

/**
 * Bandera de cada idioma en el menú (en public/banderas/): España, Estados
 * Unidos y Portugal. La de Portugal está dibujada a mano; las otras son del
 * paquete country-flag-icons, como las de los testimonios.
 */
export const BANDERA: Textos = { es: "/banderas/es.svg", en: "/banderas/us.svg", pt: "/banderas/pt.svg" };

/**
 * Ícono del idioma en el menú y el pie de página: un mundo, de trazo (para un
 * <svg viewBox="0 0 24 24"> sin relleno).
 */
export const GLOBO =
  "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM3.6 9h16.8M3.6 15h16.8" +
  "M12 3c2.4 2.5 3.6 5.5 3.6 9s-1.2 6.5-3.6 9c-2.4-2.5-3.6-5.5-3.6-9S9.6 5.5 12 3Z";

/** Portada de cada idioma. */
export const INICIO: Textos = { es: "/", en: "/en/", pt: "/pt/" };

/** Dónde guarda el navegador el idioma que eligió la persona en el menú. */
export const CLAVE_IDIOMA = "idioma";

/** El idioma de una dirección: "/en/…" → "en"; cualquier otra, español. */
export const idiomaDe = (url: URL): Idioma => {
  const primero = url.pathname.split("/")[1];
  return primero === "en" || primero === "pt" ? primero : "es";
};

/**
 * Un link a una sección de la portada ("#proceso"). En la portada queda
 * igual; desde otra página (la de un proyecto), lleva a la portada del mismo
 * idioma, a esa sección.
 */
export const aPortada = (url: URL, seccion: string): string => {
  const inicio = INICIO[idiomaDe(url)];
  return url.pathname.replace(/\/?$/, "/") === inicio ? seccion : inicio + seccion;
};
