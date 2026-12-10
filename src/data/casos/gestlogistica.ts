// La página de Gestlogística (ver Caso en src/data/proyectos.ts).
import type { Caso } from "../proyectos";

export default {
  desafio: {
    es: [
      "Gestlogística organiza el transporte y la logística de empresas en Ecuador. Lo que cobra a cada cliente está en las facturas; lo que le cuesta atenderlo está repartido entre fletes, bodegaje, demoras y reentregas, cada cosa registrada en un lugar distinto. Las tarifas se fijan con un margen previsto, pero en la operación aparecen costos que no estaban en la cuenta.",
      "Para saber si un cliente o un viaje deja dinero, hay que juntar todo a mano en planillas, y cuando el número está listo el mes ya cerró. Mientras tanto, un cliente puede estar dejando pérdida mes tras mes sin que nadie lo note: en la factura, todo parece en orden.",
    ],
    en: [
      "Gestlogística runs transport and logistics for companies in Ecuador. What it charges each client is in the invoices; what it costs to serve them is spread across freight, warehousing, delays and redeliveries, each recorded somewhere different. Rates are set with an expected margin, but day-to-day operations bring costs that weren’t in the math.",
      "Finding out whether a client or a trip makes money means pulling everything together by hand in spreadsheets, and by the time the number is ready the month has already closed. Meanwhile, a client can be losing the company money month after month without anyone noticing: on the invoice, everything looks fine.",
    ],
    pt: [
      "A Gestlogística cuida do transporte e da logística de empresas no Equador. O que ela cobra de cada cliente está nas faturas; o que custa atendê-lo está espalhado entre fretes, armazenagem, atrasos e reentregas, cada coisa registrada num lugar diferente. As tarifas são definidas com uma margem prevista, mas na operação aparecem custos que não estavam na conta.",
      "Para saber se um cliente ou uma viagem dá lucro, é preciso juntar tudo à mão em planilhas, e quando o número fica pronto o mês já fechou. Enquanto isso, um cliente pode estar dando prejuízo mês após mês sem que ninguém perceba: na fatura, tudo parece em ordem.",
    ],
  },
  solucion: {
    es: [
      "Un agente que junta solo las facturas, los costos y los registros de cada operación, y asigna cada uno al viaje y al cliente que corresponde. Con eso calcula la rentabilidad real: lo facturado menos todo lo que costó atender a cada cliente, incluidas las demoras y las reentregas, y la compara con el margen que debería dejar según la tarifa.",
      "El resultado es un panel que se actualiza solo, con el margen por cliente y por viaje. La gerencia ve de un vistazo quién deja dinero y quién no. Cuando un margen baja, el agente señala de dónde viene la diferencia: un costo que creció, una demora o un servicio que se prestó y no se facturó. Con eso, el equipo decide si revisar la tarifa o la operación.",
    ],
    en: [
      "An agent that pulls together the invoices, costs and records of every operation on its own, and assigns each one to the right trip and client. With that, it calculates the real profitability: what was billed minus everything it cost to serve each client, delays and redeliveries included, and compares it with the margin the rate should leave.",
      "The result is a dashboard that updates itself, with the margin per client and per trip. Management can see at a glance who makes money and who doesn’t. When a margin drops, the agent points to where the gap comes from: a cost that went up, a delay, or a service that was delivered but never billed. From there, the team decides whether to revisit the rate or the operation.",
    ],
    pt: [
      "Um agente que junta sozinho as faturas, os custos e os registros de cada operação, e atribui cada um à viagem e ao cliente certos. Com isso, calcula a rentabilidade real: o que foi faturado menos tudo o que custou atender cada cliente, incluindo atrasos e reentregas, e compara com a margem que a tarifa deveria deixar.",
      "O resultado é um painel que se atualiza sozinho, com a margem por cliente e por viagem. A diretoria vê num relance quem dá lucro e quem não dá. Quando uma margem cai, o agente aponta de onde vem a diferença: um custo que subiu, um atraso ou um serviço que foi prestado e não foi faturado. A partir daí, a equipe decide se revê a tarifa ou a operação.",
    ],
  },
  capacidades: {
    es: [
      { titulo: "Junta los datos dispersos", texto: "Toma las facturas, los costos y los registros de operación de donde estén, sin pasar nada a mano a una planilla." },
      { titulo: "Asigna cada costo", texto: "Relaciona cada flete, bodegaje, demora o reentrega con el viaje y el cliente al que pertenece." },
      { titulo: "Calcula el margen real", texto: "Resta a lo facturado todos los costos de cada operación y lo compara con el margen que marca la tarifa." },
      { titulo: "Explica las diferencias", texto: "Cuando un cliente deja menos de lo esperado, señala la causa: demoras, reentregas o servicios sin facturar." },
    ],
    en: [
      { titulo: "Pulls scattered data together", texto: "Takes invoices, costs and operations records from wherever they live, with nothing copied into a spreadsheet by hand." },
      { titulo: "Assigns every cost", texto: "Links each freight charge, warehousing fee, delay or redelivery to the trip and client it belongs to." },
      { titulo: "Calculates the real margin", texto: "Subtracts every operating cost from what was billed and compares the result with the margin set by the rate." },
      { titulo: "Explains the gaps", texto: "When a client brings in less than expected, it points to the cause: delays, redeliveries or services never billed." },
    ],
    pt: [
      { titulo: "Junta os dados espalhados", texto: "Pega as faturas, os custos e os registros de operação de onde estiverem, sem passar nada à mão para uma planilha." },
      { titulo: "Atribui cada custo", texto: "Relaciona cada frete, armazenagem, atraso ou reentrega com a viagem e o cliente a que pertence." },
      { titulo: "Calcula a margem real", texto: "Desconta do faturado todos os custos de cada operação e compara com a margem prevista na tarifa." },
      { titulo: "Explica as diferenças", texto: "Quando um cliente rende menos que o esperado, aponta a causa: atrasos, reentregas ou serviços não faturados." },
    ],
  },
  pasos: {
    es: [
      { titulo: "Junta facturas y costos", texto: "Toma lo facturado a cada cliente y los costos de cada viaje: fletes, bodegaje, demoras y reentregas." },
      { titulo: "Los cruza con la operación", texto: "Asocia cada factura y cada costo al viaje que corresponde, para saber qué se cobró y qué se gastó en cada uno." },
      { titulo: "Calcula la rentabilidad", texto: "Obtiene el margen real de cada viaje y de cada cliente, y lo compara con el previsto por la tarifa." },
      { titulo: "Lo muestra en el panel", texto: "Actualiza el panel solo y marca los clientes y viajes que dejan pérdida, con la causa." },
    ],
    en: [
      { titulo: "Gathers invoices and costs", texto: "Takes what was billed to each client and the costs of every trip: freight, warehousing, delays and redeliveries." },
      { titulo: "Matches them to operations", texto: "Links every invoice and cost to its trip, to know what was charged and what was spent on each one." },
      { titulo: "Calculates profitability", texto: "Works out the real margin of every trip and client, and compares it with the one the rate called for." },
      { titulo: "Shows it on the dashboard", texto: "Updates the dashboard on its own and flags the clients and trips that lose money, along with the cause." },
    ],
    pt: [
      { titulo: "Junta faturas e custos", texto: "Pega o que foi faturado a cada cliente e os custos de cada viagem: fretes, armazenagem, atrasos e reentregas." },
      { titulo: "Cruza com a operação", texto: "Associa cada fatura e cada custo à viagem certa, para saber o que foi cobrado e o que foi gasto em cada uma." },
      { titulo: "Calcula a rentabilidade", texto: "Chega à margem real de cada viagem e de cada cliente e compara com a prevista na tarifa." },
      { titulo: "Mostra no painel", texto: "Atualiza o painel sozinho e marca os clientes e as viagens que dão prejuízo, com a causa." },
    ],
  },
} satisfies Caso;
