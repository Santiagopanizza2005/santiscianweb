// La página de Chronos (ver Caso en src/data/proyectos.ts).
import type { Caso } from "../proyectos";

export default {
  desafio: {
    es: [
      "Cuando un cliente de Chronos importa mercadería, cada embarque viaja con tres documentos: la factura comercial, el packing list y el conocimiento de embarque (BL). Los emiten personas distintas, en momentos distintos, y no siempre dicen lo mismo: un peso que no cuadra, una cantidad de bultos distinta, una descripción que no coincide con la clasificación arancelaria.",
      "Revisarlos a mano, campo por campo, lleva tiempo y es fácil que algo se escape. Y si el error aparece recién cuando se arma el pedimento, ya es tarde: hay que pedir documentos corregidos con el contenedor esperando en el puerto, pagando almacenaje, o arriesgarse a una multa.",
    ],
    en: [
      "When a Chronos client imports goods, every shipment travels with three documents: the commercial invoice, the packing list and the bill of lading (BL). They’re issued by different people at different times, and they don’t always agree: a weight that doesn’t add up, a different package count, a description that doesn’t match the tariff classification.",
      "Checking them by hand, field by field, takes time and things slip through. And if the mistake only shows up when the customs entry is being prepared, it’s too late: corrected documents have to be requested while the container sits in port racking up storage fees, or the company risks a fine.",
    ],
    pt: [
      "Quando um cliente da Chronos importa mercadorias, cada embarque viaja com três documentos: a fatura comercial, o packing list e o conhecimento de embarque (BL). Eles são emitidos por pessoas diferentes, em momentos diferentes, e nem sempre dizem a mesma coisa: um peso que não fecha, uma quantidade de volumes diferente, uma descrição que não bate com a classificação fiscal.",
      "Conferir à mão, campo por campo, leva tempo e é fácil algo passar. E se o erro só aparece quando a declaração de importação está sendo montada, já é tarde: é preciso pedir documentos corrigidos com o contêiner parado no porto, pagando armazenagem, ou correr o risco de uma multa.",
    ],
  },
  solucion: {
    es: [
      "Un agente que recibe los documentos de cada embarque apenas llegan, los lee aunque vengan escaneados o con el formato de cada proveedor, y compara entre sí los datos que importan para la aduana: pesos, bultos, valores, descripciones y clasificación arancelaria.",
      "Cuando todo coincide, el embarque sigue su curso sin que nadie tenga que revisarlo. Cuando algo no coincide, el equipo ve la diferencia marcada sobre el documento, con lo que dice cada uno, y puede pedir la corrección al proveedor o a la naviera con días de margen.",
    ],
    en: [
      "An agent that receives each shipment’s documents as soon as they arrive, reads them even when they’re scanned or in each supplier’s own format, and compares the data that matters for customs: weights, package counts, values, descriptions and tariff classification.",
      "When everything matches, the shipment moves on without anyone having to check it. When something doesn’t, the team sees the difference highlighted on the document, with what each one says, and can ask the supplier or the shipping line for a correction days in advance.",
    ],
    pt: [
      "Um agente que recebe os documentos de cada embarque assim que chegam, lê mesmo quando vêm escaneados ou no formato de cada fornecedor, e compara entre si os dados que importam para a alfândega: pesos, volumes, valores, descrições e classificação fiscal.",
      "Quando tudo bate, o embarque segue sem que ninguém precise revisá-lo. Quando algo não bate, a equipe vê a diferença marcada no documento, com o que diz cada um, e pode pedir a correção ao fornecedor ou ao armador com dias de antecedência.",
    ],
  },
  capacidades: {
    es: [
      { titulo: "Lee cualquier formato", texto: "PDF, escaneos o fotos: entiende la factura, el packing list y el BL aunque cada proveedor use su propio modelo." },
      { titulo: "Compara campo por campo", texto: "Cruza pesos bruto y neto, bultos, valores, descripciones y fracciones arancelarias entre los tres documentos." },
      { titulo: "Marca dónde está el error", texto: "Señala la diferencia sobre el documento y muestra qué dice cada uno, para no tener que buscarla." },
      { titulo: "Prepara la corrección", texto: "Deja listo el pedido de corrección para el proveedor o la naviera, con las diferencias detalladas." },
    ],
    en: [
      { titulo: "Reads any format", texto: "PDFs, scans or photos: it understands the invoice, packing list and BL even when every supplier uses its own template." },
      { titulo: "Compares field by field", texto: "Cross-checks gross and net weight, package counts, values, descriptions and tariff codes across the three documents." },
      { titulo: "Shows where the error is", texto: "Highlights the difference on the document and shows what each one says, so nobody has to hunt for it." },
      { titulo: "Drafts the correction", texto: "Prepares the correction request for the supplier or shipping line, with every difference spelled out." },
    ],
    pt: [
      { titulo: "Lê qualquer formato", texto: "PDF, escaneamentos ou fotos: entende a fatura, o packing list e o BL mesmo quando cada fornecedor usa seu próprio modelo." },
      { titulo: "Compara campo a campo", texto: "Cruza peso bruto e líquido, volumes, valores, descrições e classificações fiscais entre os três documentos." },
      { titulo: "Mostra onde está o erro", texto: "Marca a diferença no documento e mostra o que diz cada um, para ninguém precisar procurar." },
      { titulo: "Prepara a correção", texto: "Deixa pronto o pedido de correção para o fornecedor ou o armador, com as diferenças detalhadas." },
    ],
  },
  pasos: {
    es: [
      { titulo: "Recibe los documentos", texto: "La factura, el packing list y el BL llegan por correo o los sube el equipo; el agente los asocia al embarque que corresponde." },
      { titulo: "Extrae los datos", texto: "Lee cada documento y saca los campos que importan para la aduana." },
      { titulo: "Los cruza entre sí", texto: "Compara los tres documentos y detecta cualquier diferencia, por chica que sea." },
      { titulo: "Avisa antes de la aduana", texto: "Si algo no coincide, el equipo lo ve marcado y pide la corrección antes de transmitir el pedimento." },
    ],
    en: [
      { titulo: "Receives the documents", texto: "The invoice, packing list and BL arrive by email or are uploaded by the team; the agent links them to the right shipment." },
      { titulo: "Extracts the data", texto: "Reads each document and pulls out the fields that matter for customs." },
      { titulo: "Cross-checks them", texto: "Compares the three documents and catches any difference, however small." },
      { titulo: "Flags it before customs", texto: "If something doesn’t match, the team sees it highlighted and requests the correction before the customs entry is filed." },
    ],
    pt: [
      { titulo: "Recebe os documentos", texto: "A fatura, o packing list e o BL chegam por e-mail ou são enviados pela equipe; o agente os associa ao embarque certo." },
      { titulo: "Extrai os dados", texto: "Lê cada documento e separa os campos que importam para a alfândega." },
      { titulo: "Cruza as informações", texto: "Compara os três documentos e encontra qualquer diferença, por menor que seja." },
      { titulo: "Avisa antes da alfândega", texto: "Se algo não bate, a equipe vê a diferença marcada e pede a correção antes de registrar a declaração." },
    ],
  },
} satisfies Caso;
