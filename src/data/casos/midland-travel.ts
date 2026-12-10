// La página de Midland Travel (ver Caso en src/data/proyectos.ts).
import type { Caso } from "../proyectos";

export default {
  desafio: {
    es: [
      "Un viaje de Midland Travel puede combinar Quito, unos días en la Amazonía y un crucero por Galápagos. Para cotizarlo, alguien tiene que preguntar a cada hotel, lodge y barco si tiene cupo para esas fechas, coordinar los traslados, esperar respuestas que llegan a distintas horas y recién entonces armar el paquete con sus precios.",
      "Para un equipo chico, eso son horas por cliente, y mientras tanto quien pidió la cotización espera o pregunta en otra agencia. Después de enviar la propuesta empieza otro trabajo: escribirle a cada cliente para saber si la vio, recordarle el anticipo y el saldo, y mandarle la información antes de salir. Con muchas cotizaciones abiertas a la vez, es fácil que alguna quede sin seguimiento.",
    ],
    en: [
      "A Midland Travel trip can combine Quito, a few days in the Amazon and a Galápagos cruise. To quote it, someone has to ask every hotel, lodge and boat whether they have space on those dates, arrange the transfers, wait for replies that come in at different times, and only then put the package together with its prices.",
      "For a small team, that’s hours per client, and in the meantime the person who asked for the quote waits or checks with another agency. Once the proposal is sent, another job begins: writing to each client to see if they’ve read it, reminding them about the deposit and the balance, and sending them the information before departure. With many quotes open at once, it’s easy for one to go without follow-up.",
    ],
    pt: [
      "Uma viagem da Midland Travel pode combinar Quito, alguns dias na Amazônia e um cruzeiro por Galápagos. Para fazer o orçamento, alguém precisa perguntar a cada hotel, lodge e barco se há vaga nessas datas, combinar os traslados, esperar respostas que chegam em horários diferentes e só então montar o pacote com os preços.",
      "Para uma equipe pequena, são horas por cliente, e enquanto isso quem pediu o orçamento espera ou consulta outra agência. Depois de enviar a proposta começa outro trabalho: escrever a cada cliente para saber se viu a proposta, lembrar do sinal e do saldo e mandar as informações antes do embarque. Com muitos orçamentos abertos ao mesmo tempo, é fácil algum ficar sem acompanhamento.",
    ],
  },
  solucion: {
    es: [
      "Un motor de cotización que, con las fechas, la cantidad de viajeros y los destinos de cada pedido, consulta la disponibilidad de hoteles, barcos y transporte, y arma el paquete completo día por día, con el precio de cada servicio. Si un proveedor todavía no respondió, la cotización lo muestra como pendiente.",
      "El asesor revisa la propuesta antes de enviarla y ajusta lo que haga falta. A partir de ahí, el agente se encarga del seguimiento: le escribe a cada cliente según la etapa en que está, le recuerda los pagos pendientes y le manda la información antes del viaje. Cuando un cliente responde o hace falta una llamada, el caso vuelve al asesor.",
    ],
    en: [
      "A quoting engine that takes each request’s dates, number of travelers and destinations, checks availability with hotels, boats and transport, and builds the complete package day by day, with the price of every service. If a supplier hasn’t replied yet, the quote shows it as pending.",
      "The advisor reviews the proposal before it goes out and adjusts whatever is needed. From there, the agent handles the follow-up: it writes to each client according to where they are in the process, reminds them of pending payments and sends the information before the trip. When a client replies or a phone call is needed, the case goes back to the advisor.",
    ],
    pt: [
      "Um motor de orçamentos que, com as datas, o número de viajantes e os destinos de cada pedido, consulta a disponibilidade de hotéis, barcos e transporte e monta o pacote completo dia a dia, com o preço de cada serviço. Se um fornecedor ainda não respondeu, o orçamento mostra isso como pendente.",
      "O consultor revisa a proposta antes de enviar e ajusta o que for preciso. A partir daí, o agente cuida do acompanhamento: escreve para cada cliente de acordo com a etapa em que ele está, lembra dos pagamentos pendentes e manda as informações antes da viagem. Quando um cliente responde ou é preciso ligar, o caso volta para o consultor.",
    ],
  },
  capacidades: {
    es: [
      { titulo: "Consulta a los proveedores", texto: "Pide disponibilidad y tarifas a hoteles, lodges, barcos y transporte para las fechas y el grupo de cada pedido." },
      { titulo: "Arma el paquete completo", texto: "Junta todo en un itinerario día por día, con el precio de cada servicio y el total del viaje." },
      { titulo: "Sigue cada cotización", texto: "Después de enviar la propuesta, le escribe al cliente en cada etapa, sin que el asesor tenga que acordarse." },
      { titulo: "Acompaña hasta la salida", texto: "Con el viaje confirmado, recuerda los pagos pendientes y manda lo que el cliente necesita saber antes de viajar." },
    ],
    en: [
      { titulo: "Checks with suppliers", texto: "Asks hotels, lodges, boats and transport for availability and rates for each request’s dates and group." },
      { titulo: "Builds the full package", texto: "Puts everything into a day-by-day itinerary, with the price of each service and the trip total." },
      { titulo: "Follows every quote", texto: "Once the proposal is sent, it writes to the client at each stage, so the advisor doesn’t have to remember." },
      { titulo: "Stays in touch until departure", texto: "Once the trip is confirmed, it sends reminders about pending payments and what the client needs to know before traveling." },
    ],
    pt: [
      { titulo: "Consulta os fornecedores", texto: "Pede disponibilidade e tarifas a hotéis, lodges, barcos e transporte para as datas e o grupo de cada pedido." },
      { titulo: "Monta o pacote completo", texto: "Reúne tudo num roteiro dia a dia, com o preço de cada serviço e o total da viagem." },
      { titulo: "Faz o follow-up", texto: "Depois que a proposta é enviada, escreve para o cliente em cada etapa, sem o consultor precisar lembrar." },
      { titulo: "Acompanha até o embarque", texto: "Com a viagem confirmada, lembra dos pagamentos pendentes e envia o que o cliente precisa saber antes de viajar." },
    ],
  },
  pasos: {
    es: [
      { titulo: "Recibe el pedido", texto: "Toma las fechas, la cantidad de viajeros y los destinos que le interesan al cliente: los Andes, la Amazonía o Galápagos." },
      { titulo: "Consulta disponibilidad", texto: "Pregunta a hoteles, barcos y transporte si tienen lugar para esas fechas y a qué precio." },
      { titulo: "Arma la propuesta", texto: "Junta las respuestas en un paquete con sus precios, que el asesor revisa antes de enviar." },
      { titulo: "Sigue al cliente", texto: "Le escribe cuando ya tiene la propuesta y lo acompaña con recordatorios hasta el día del viaje." },
    ],
    en: [
      { titulo: "Receives the request", texto: "Takes the dates, the number of travelers and the destinations the client is interested in: the Andes, the Amazon or the Galápagos." },
      { titulo: "Checks availability", texto: "Asks hotels, boats and transport whether they have space on those dates and at what price." },
      { titulo: "Builds the proposal", texto: "Puts the replies together into a priced package, which the advisor reviews before sending." },
      { titulo: "Follows up with the client", texto: "Writes once the client has the proposal and keeps in touch with reminders until the day of the trip." },
    ],
    pt: [
      { titulo: "Recebe o pedido", texto: "Anota as datas, o número de viajantes e os destinos que interessam ao cliente: os Andes, a Amazônia ou Galápagos." },
      { titulo: "Consulta disponibilidade", texto: "Pergunta a hotéis, barcos e transporte se há vaga nessas datas e por qual preço." },
      { titulo: "Monta a proposta", texto: "Reúne as respostas num pacote com preços, que o consultor revisa antes de enviar." },
      { titulo: "Acompanha o cliente", texto: "Escreve quando o cliente já está com a proposta e segue em contato, com lembretes, até o dia da viagem." },
    ],
  },
} satisfies Caso;
