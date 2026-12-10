// La página de Guest Incoming (ver Caso en src/data/proyectos.ts).
import type { Caso } from "../proyectos";

export default {
  desafio: {
    es: [
      "Las agencias de viajes le escriben a Guest Incoming desde distintos países, cada una a su manera y en su idioma, para pedir un programa en España o Portugal: cuántas personas viajan, en qué fechas, qué destinos quieren recorrer, qué les interesa y, muchas veces, cuánto quieren gastar por persona. Con eso, el equipo tiene que convertir un correo en un viaje completo, día por día.",
      "Armar cada propuesta llevaba horas: elegir hoteles de la categoría pedida, sumar guías, traslados y visitas, aplicar la tarifa de cada proveedor, las gratuidades y el margen, y llegar a un precio por persona que entrara en el presupuesto. Mientras tanto, otros pedidos esperaban. Y como una agencia suele pedir precio a más de un receptivo, responder tarde podía significar perder el grupo.",
    ],
    en: [
      "Travel agencies write to Guest Incoming from different countries, each in its own way and its own language, asking for a program in Spain or Portugal: how many people are traveling, on what dates, which places they want to see, what they’re interested in and, often, how much they want to spend per person. From that, the team has to turn an email into a complete trip, day by day.",
      "Putting each proposal together took hours: choosing hotels in the requested category, adding guides, transfers and visits, applying each supplier’s rate, the free places for tour leaders and the margin, and landing on a price per person that fit the budget. Meanwhile, other requests waited. And since an agency usually asks more than one DMC for a quote, answering late could mean losing the group.",
    ],
    pt: [
      "As agências de viagens escrevem para a Guest Incoming de vários países, cada uma do seu jeito e no seu idioma, pedindo um programa na Espanha ou em Portugal: quantas pessoas vão viajar, em que datas, que destinos querem conhecer, do que gostam e, muitas vezes, quanto querem gastar por pessoa. A partir disso, a equipe precisa transformar um e-mail numa viagem completa, dia a dia.",
      "Montar cada proposta levava horas: escolher hotéis da categoria pedida, somar guias, traslados e passeios, aplicar a tarifa de cada fornecedor, as gratuidades e a margem, e chegar a um preço por pessoa que coubesse no orçamento. Enquanto isso, outros pedidos esperavam. E como a agência costuma pedir cotação a mais de um receptivo, responder tarde podia significar perder o grupo.",
    ],
  },
  solucion: {
    es: [
      "Un agente que lee cada pedido apenas llega, en cualquier idioma, y saca lo que importa: grupo, fechas, vuelos, destinos, intereses, categoría de hotel y presupuesto. Con los hoteles, guías y transportistas con los que Guest Incoming ya trabaja, arma el itinerario día por día, aplica tarifas, gratuidades y margen, y calcula el precio por persona.",
      "La propuesta queda lista en minutos, en un documento con el formato de Guest Incoming y con el precio comparado con el presupuesto de la agencia. El equipo la revisa, ajusta lo que haga falta con su conocimiento del destino y la envía. Sigue decidiendo qué se ofrece; lo que ya no hace es armar cada propuesta desde cero.",
    ],
    en: [
      "An agent that reads each request as soon as it arrives, in any language, and pulls out what matters: group, dates, flights, destinations, interests, hotel category and budget. Using the hotels, guides and transport companies Guest Incoming already works with, it builds the day-by-day itinerary, applies rates, free places and margin, and calculates the price per person.",
      "The proposal is ready in minutes, in a document with Guest Incoming’s own format and the price checked against the agency’s budget. The team reviews it, adjusts whatever needs adjusting with what it knows about the destination, and sends it. It still decides what to offer; what it no longer does is build every proposal from scratch.",
    ],
    pt: [
      "Um agente que lê cada pedido assim que chega, em qualquer idioma, e separa o que importa: grupo, datas, voos, destinos, interesses, categoria de hotel e orçamento. Com os hotéis, guias e transportadoras com quem a Guest Incoming já trabalha, monta o roteiro dia a dia, aplica tarifas, gratuidades e margem, e calcula o preço por pessoa.",
      "A proposta fica pronta em minutos, num documento no formato da Guest Incoming e com o preço comparado ao orçamento da agência. A equipe revisa, ajusta o que for preciso com o conhecimento que tem do destino e envia. Quem decide o que oferecer continua sendo a equipe; o que ela não faz mais é montar cada proposta do zero.",
    ],
  },
  capacidades: {
    es: [
      { titulo: "Entiende cada pedido", texto: "Lee el correo de la agencia en su idioma y saca el grupo, las fechas, los vuelos, los intereses y el presupuesto." },
      { titulo: "Arma el itinerario", texto: "Propone un programa día por día con hoteles, guías, traslados y visitas que encajan con lo que busca el grupo." },
      { titulo: "Calcula el precio", texto: "Aplica las tarifas de cada proveedor, las gratuidades y el margen, y da el precio por persona y el total del grupo." },
      { titulo: "Entrega la propuesta lista", texto: "Deja el documento listo para enviar, con el formato de Guest Incoming y el precio comparado con el presupuesto." },
    ],
    en: [
      { titulo: "Understands every request", texto: "Reads the agency’s email in its own language and pulls out the group, dates, flights, interests and budget." },
      { titulo: "Builds the itinerary", texto: "Proposes a day-by-day program with hotels, guides, transfers and visits that fit what the group is looking for." },
      { titulo: "Calculates the price", texto: "Applies each supplier’s rates, the free places and the margin, and gives the price per person and the group total." },
      { titulo: "Delivers a finished proposal", texto: "Leaves the document ready to send, in Guest Incoming’s format, with the price checked against the budget." },
    ],
    pt: [
      { titulo: "Entende cada pedido", texto: "Lê o e-mail da agência no idioma dela e separa o grupo, as datas, os voos, os interesses e o orçamento." },
      { titulo: "Monta o roteiro", texto: "Propõe um programa dia a dia com hotéis, guias, traslados e passeios que combinam com o que o grupo procura." },
      { titulo: "Calcula o preço", texto: "Aplica as tarifas de cada fornecedor, as gratuidades e a margem, e dá o preço por pessoa e o total do grupo." },
      { titulo: "Entrega a proposta pronta", texto: "Deixa o documento pronto para enviar, no formato da Guest Incoming e com o preço comparado ao orçamento." },
    ],
  },
  pasos: {
    es: [
      { titulo: "Recibe el pedido", texto: "La agencia escribe por correo; el agente identifica el grupo, las fechas, los destinos, los intereses y el presupuesto." },
      { titulo: "Arma el itinerario", texto: "Elige hoteles, guías, traslados y actividades entre los proveedores de Guest Incoming y los ordena día por día." },
      { titulo: "Calcula el precio", texto: "Aplica tarifas, gratuidades y margen, saca el precio por persona y lo compara con el presupuesto de la agencia." },
      { titulo: "El equipo revisa y envía", texto: "La propuesta queda lista en minutos; el equipo la ajusta si hace falta y la manda a la agencia." },
    ],
    en: [
      { titulo: "Receives the request", texto: "The agency sends an email; the agent identifies the group, dates, destinations, interests and budget." },
      { titulo: "Builds the itinerary", texto: "Picks hotels, guides, transfers and activities from Guest Incoming’s suppliers and lays them out day by day." },
      { titulo: "Calculates the price", texto: "Applies rates, free places and margin, works out the price per person and compares it with the agency’s budget." },
      { titulo: "The team reviews and sends", texto: "The proposal is ready in minutes; the team adjusts it if needed and sends it to the agency." },
    ],
    pt: [
      { titulo: "Recebe o pedido", texto: "A agência escreve por e-mail; o agente identifica o grupo, as datas, os destinos, os interesses e o orçamento." },
      { titulo: "Monta o roteiro", texto: "Escolhe hotéis, guias, traslados e atividades entre os fornecedores da Guest Incoming e organiza tudo dia a dia." },
      { titulo: "Calcula o preço", texto: "Aplica tarifas, gratuidades e margem, chega ao preço por pessoa e compara com o orçamento da agência." },
      { titulo: "A equipe revisa e envia", texto: "A proposta fica pronta em minutos; a equipe ajusta se precisar e manda para a agência." },
    ],
  },
} satisfies Caso;
