# Logos de empresas

## SVG listos para usar (`svg/`)

El logo elegido de 11 empresas en SVG: en vectores y sin fondo.

- **`svg/gris/`:** los logos para la web. Todos en el mismo gris que el texto "Ayudo a las empresas a sumar empleados de IA…" de la portada: `#a3a3a0` (el `--muted` de `src/styles/global.css` sobre el fondo negro `#232323`). Para cambiar el gris, alcanza con cambiar ese valor, que aparece una sola vez en cada archivo. El carrusel de la portada usa una copia de estos archivos, en `public/empresas/`: si cambia alguno, hay que copiarlo también ahí.
- **`svg/color/`:** el logo con sus colores originales. Cada color es un solo trazado (`<path fill="#…">`): para cambiar un color alcanza con cambiar ese valor.
- **`svg/un-color/`:** el mismo logo en un solo color (`fill="currentColor"`). Si el SVG va dentro del HTML, toma el color del texto (`color` en CSS); si se abre suelto, se ve negro.

En las versiones de un solo color (`gris/` y `un-color/`), lo que en el original va encima del ícono queda calado (como un hueco), para que se siga leyendo: las letras de Bonell dentro del rombo y los detalles blancos de Chronos.

| Empresa | Sale de | Cómo |
| --- | --- | --- |
| Indioquímica | indioquimica-horizontal-color.png (1638 px de ancho) | redibujado en vectores |
| Kankay | kankay-horizontal-negro.webp + kankay-icono-negro.png | redibujado en vectores; la cabeza de toro sale del ícono, que es mucho más grande, para que tenga más detalle |
| Izrastzoff | izrastzoff-horizontal-color.svg | SVG original de la empresa, limpio |
| Bonell | bonell-horizontal-color.png + bonell-icono-color.png | redibujado en vectores; el rombo sale del ícono, que es más grande |
| Guest Incoming | guest-incoming-horizontal-color.png (5906 px) | redibujado en vectores |
| Surus | surus-vertical-azul.png + surus-icono.png | redibujado en vectores; las barras salen del ícono, que es más grande |
| Glipsa | glipsa-logo-color.png (150 px) | redibujado en vectores. El círculo es un círculo perfecto. Las dos frases de abajo se rearmaron con la tipografía Trebuchet MS Bold Italic, porque en el original miden 6 a 8 px y no se leen |
| Chronos | chronos-logo-color.svg | SVG original de la empresa, limpio |
| Loginet | loginet-logo-blanco.png (es más grande que el de color) con los colores de loginet-logo-color.png | redibujado en vectores |
| Intelogsa | intelogsa-logo-color.png + intelogsa-icono.png | redibujado en vectores; las rayas de la ruta salen del ícono, que es más grande |
| Gestlogística | gestlogistica-logo-color.png | redibujado en vectores |

- **No usados:** "Be theme" y "Logitic" son logos de ejemplo de las plantillas que usan las webs de Intelogsa y Gestlogística; para Intelogsa se usó su logo propio. "AutoTransport" es otra marca del grupo NTS.
- **Sin SVG:** NTS Logistics (el logo del camión, que se dejó afuera a pedido), PLM Logistics y Midland Travel (no estaban entre los elegidos) y Mindpraxis (no tiene logo).

## Originales

Logos originales, descargados de la web oficial de cada empresa (diciembre 2026).
Los archivos no se modificaron: son los mismos que publica cada empresa.

**Cómo se nombran:** `empresa-forma-color`.

- **horizontal / vertical / texto:** cómo está armado el logo.
- **icono:** solo el símbolo, sin el nombre.
- **color:** para fondo claro.
- **blanco / claro:** para fondo oscuro.
- **fondo-azul / fondo-blanco:** el logo ya viene con ese fondo pintado.

**SVG originales:** solo 5 empresas publican su logo en SVG: Izrastzoff, NTS, Bonell (solo el ícono), Chronos y Midland Travel. Las demás solo tienen PNG en su web; sus SVG de `svg/` están redibujados a partir de esos PNG.

| País | Empresa | Web de donde salen | Archivos |
| --- | --- | --- | --- |
| Argentina | Indioquímica | indioquimica.com | 6 PNG: horizontal en color, horizontal en blanco y con fondo azul o blanco; ícono con fondo azul o blanco |
| Argentina | Kankay | kankayargentina.com | horizontal en negro (WebP original y una copia en PNG) e ícono (PNG) |
| Argentina | Izrastzoff Inmobiliaria | izr.com.ar | 2 SVG (horizontal y solo texto), texto claro (PNG) e ícono chico (PNG, 32 px) |
| EE.UU. | NTS Logistics | ntslogistics.com | SVG en color, PNG en color, versión cuadrada y versión gris |
| EE.UU. | Bonell Manufacturing Company | bonellmfg.com | horizontal en color (PNG), ícono en color (PNG) e ícono en negro (SVG) |
| España | Guest Incoming DMC | guestincoming.com | horizontal en color y en blanco, vertical en blanco con lema, ícono e ícono en círculo |
| España | Surus Inversa | surusin.com | vertical azul, azul claro y blanco, e ícono |
| México | Glipsa | glipsa.com.mx | logo en color (PNG chico, 150 px: es el único que hay en su web) |
| México | PLM Logistics | plmlogistics.com.mx | logo en color (PNG) e ícono en blanco (ICO) |
| México | Chronos Mexico | chronosmexico.com | logo en color (SVG) e ícono (PNG) |
| Ecuador | Loginet | loginetgroup.com | logo en color, logo en blanco e ícono |
| Ecuador | Intelogsa | intelogsa.com | logo en color, logo en blanco e ícono |
| Ecuador | Gestlogística | gestlogistica.com | logo en color (PNG) |
| Ecuador | Midland Travel | midlandtravel.com.ec | logo en color (SVG) |

## Lo que falta

- **Mindpraxis:** no tiene web. El dominio mindpraxis.com está estacionado (no tiene contenido) y en internet no aparece ninguna consultora con ese nombre.

## Lo que se dejó afuera a propósito

- Marcas hermanas: Heavy Equipment Transport, AutoTransport y Container Transport (de NTS); Logipack y Totalogistic (de Loginet); DWO Guest Bahrain (de Guest Incoming).
- Logos de ejemplo de plantillas que quedaron en algunas webs ("Be theme" en Intelogsa, "Logitic" en Gestlogística).
- Logos de clientes, sponsors y certificaciones que aparecen en esas webs.
