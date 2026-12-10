// La página de Intelogsa (ver Caso en src/data/proyectos.ts).
import type { Caso } from "../proyectos";

export default {
  desafio: {
    es: [
      "Intelogsa guarda mercadería de muchos clientes, y cada uno tiene un contrato con sus propias tarifas: almacenaje por posición de pallet y por día, recepción de contenedores, picking por línea de pedido, paletizado, etiquetado, horas de montacargas. Todo eso queda registrado en el sistema del depósito (WMS), pero a fin de mes había que convertir esa actividad, cliente por cliente, en una factura.",
      "Hacerlo a mano, con planillas, era lento y dejaba huecos. Un servicio que se hizo pero no figuraba en el contrato, unos días con más pallets de los pactados o unas horas de montacargas fuera de turno podían quedar sin cobrar. Y cuando un cargo estaba mal calculado, el cliente reclamaba y había que reconstruir el mes para explicarlo.",
    ],
    en: [
      "Intelogsa stores goods for many clients, and each one has a contract with its own rates: storage per pallet position per day, container receiving, picking per order line, palletizing, labeling, forklift hours. All of it is recorded in the warehouse management system (WMS), but at the end of every month that activity had to be turned into an invoice, client by client.",
      "Doing it by hand, with spreadsheets, was slow and left gaps. A service that was performed but wasn’t in the contract, a few days over the agreed number of pallets or some after-hours forklift time could go unbilled. And when a charge was miscalculated, the client disputed it and the team had to rebuild the month to explain it.",
    ],
    pt: [
      "A Intelogsa armazena mercadorias de muitos clientes, e cada um tem um contrato com tarifas próprias: armazenagem por posição-palete por dia, recebimento de contêineres, picking por linha de pedido, paletização, etiquetagem, horas de empilhadeira. Tudo isso fica registrado no sistema do armazém (WMS), mas no fim de cada mês era preciso transformar essa atividade, cliente por cliente, numa fatura.",
      "Fazer isso à mão, em planilhas, era lento e deixava brechas. Um serviço feito que não estava no contrato, alguns dias com mais paletes do que o combinado ou umas horas de empilhadeira fora do turno podiam ficar sem cobrança. E quando uma cobrança saía errada, o cliente reclamava e era preciso reconstruir o mês para explicar.",
    ],
  },
  solucion: {
    es: [
      "Un agente que toma la actividad del mes en el WMS y la convierte en conceptos facturables para cada cliente: cuenta las posiciones ocupadas día por día, las recepciones, las líneas de picking y cada servicio de manipulación, y les aplica la tarifa de su contrato. Con eso arma la prefactura, con cada concepto, su cantidad, su tarifa y su importe.",
      "Al cierre del mes, el equipo de facturación encuentra las prefacturas armadas. Revisa lo que el agente marca, como una actividad sin tarifa en el contrato o un servicio que no estaba pactado, decide cómo cobrarlo y aprueba la emisión. Si un cliente pregunta por un cargo, cada línea se puede rastrear hasta los movimientos del depósito que la originaron.",
    ],
    en: [
      "An agent that takes the month’s activity from the WMS and turns it into billable items for each client: it counts occupied positions day by day, containers received, picking lines and every handling service, and applies the rate from that client’s contract. From there it builds the pre-invoice, with every item, its quantity, its rate and its amount.",
      "At month-end, the billing team finds the pre-invoices already built. It reviews what the agent flags, such as an activity with no rate in the contract or a service that wasn’t agreed on, decides how to charge it and approves the invoice. If a client asks about a charge, every line can be traced back to the warehouse movements behind it.",
    ],
    pt: [
      "Um agente que pega a atividade do mês no WMS e a transforma em itens faturáveis para cada cliente: conta as posições ocupadas dia a dia, os recebimentos, as linhas de picking e cada serviço de manuseio, e aplica a tarifa do contrato de cada um. Com isso monta a pré-fatura, com cada item, a quantidade, a tarifa e o valor.",
      "No fechamento do mês, a equipe de faturamento encontra as pré-faturas prontas. Revisa o que o agente sinaliza, como uma atividade sem tarifa no contrato ou um serviço que não estava combinado, decide como cobrar e aprova a emissão. Se um cliente pergunta sobre uma cobrança, cada linha pode ser rastreada até as movimentações do armazém que a geraram.",
    ],
  },
  capacidades: {
    es: [
      { titulo: "Lee la actividad del WMS", texto: "Toma recepciones, despachos, movimientos y servicios del sistema del depósito, sin que nadie tenga que copiarlos a mano." },
      { titulo: "Aplica cada contrato", texto: "Cruza la actividad con las tarifas pactadas con cada cliente, por posición, por línea, por pallet o por hora." },
      { titulo: "Encuentra cobros olvidados", texto: "Detecta servicios hechos y no facturados, como días por encima de las posiciones pactadas o trabajos fuera de contrato." },
      { titulo: "Arma la prefactura", texto: "Deja la prefactura de cada cliente con cantidad, tarifa e importe por concepto, lista para aprobar y emitir." },
    ],
    en: [
      { titulo: "Reads the WMS activity", texto: "Pulls receipts, shipments, movements and services from the warehouse system, with no one copying them by hand." },
      { titulo: "Applies each contract", texto: "Matches the activity against the rates agreed with each client, per position, per line, per pallet or per hour." },
      { titulo: "Finds missed charges", texto: "Catches services performed but not invoiced, such as days over the agreed positions or work outside the contract." },
      { titulo: "Builds the pre-invoice", texto: "Prepares each client’s pre-invoice with quantity, rate and amount per item, ready to approve and issue." },
    ],
    pt: [
      { titulo: "Lê a atividade do WMS", texto: "Pega recebimentos, expedições, movimentações e serviços do sistema do armazém, sem ninguém copiar nada à mão." },
      { titulo: "Aplica cada contrato", texto: "Cruza a atividade com as tarifas combinadas com cada cliente, por posição, por linha, por palete ou por hora." },
      { titulo: "Encontra cobranças esquecidas", texto: "Identifica serviços feitos e não faturados, como dias acima das posições contratadas ou trabalhos fora do contrato." },
      { titulo: "Monta a pré-fatura", texto: "Deixa a pré-fatura de cada cliente com quantidade, tarifa e valor por item, pronta para aprovar e emitir." },
    ],
  },
  pasos: {
    es: [
      { titulo: "Toma el mes del WMS", texto: "Al cierre, reúne los registros del depósito de cada cliente: recepciones, almacenaje, picking y servicios." },
      { titulo: "Los convierte en conceptos", texto: "Agrupa la actividad de cada cliente en los conceptos facturables de su contrato, con sus cantidades." },
      { titulo: "Aplica las tarifas", texto: "Calcula cada importe con la tarifa pactada y marca lo que no tiene tarifa o no estaba en el contrato." },
      { titulo: "Facturación aprueba", texto: "El equipo revisa la prefactura, resuelve lo marcado y la aprueba para emitir la factura al cliente." },
    ],
    en: [
      { titulo: "Gathers the month’s records", texto: "At month-end, it gathers each client’s warehouse records: receipts, storage, picking and services." },
      { titulo: "Turns them into billable items", texto: "Groups each client’s activity into the billable items in its contract, with their quantities." },
      { titulo: "Applies the rates", texto: "Calculates each amount with the agreed rate and flags anything with no rate or outside the contract." },
      { titulo: "Billing approves", texto: "The team reviews the pre-invoice, resolves what was flagged and approves it to issue the client’s invoice." },
    ],
    pt: [
      { titulo: "Pega o mês no WMS", texto: "No fechamento, reúne os registros do armazém de cada cliente: recebimentos, armazenagem, picking e serviços." },
      { titulo: "Transforma em itens faturáveis", texto: "Agrupa a atividade de cada cliente nos itens faturáveis do seu contrato, com as quantidades." },
      { titulo: "Aplica as tarifas", texto: "Calcula cada valor com a tarifa combinada e sinaliza o que não tem tarifa ou não estava no contrato." },
      { titulo: "O faturamento aprova", texto: "A equipe revisa a pré-fatura, resolve o que foi sinalizado e aprova a emissão da fatura para o cliente." },
    ],
  },
} satisfies Caso;
