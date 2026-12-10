// La página de Glipsa (ver Caso en src/data/proyectos.ts).
import type { Caso } from "../proyectos";

export default {
  desafio: {
    es: [
      "Para mover la carga que entra y sale por Manzanillo, Glipsa trabaja con muchos proveedores: transportistas, ferrocarril, grúas y maniobras, renta de equipo y combustible. Cada servicio termina en una factura, y cada factura debería coincidir con la orden de servicio, con lo que registró la bitácora de patio y con la tarifa pactada con ese proveedor.",
      "Revisarlas una por una contra esos registros lleva horas, y con tantas facturas por mes es fácil que algo se escape: una tarifa vieja, una estadía más larga que la real, una maniobra de más, la misma factura enviada dos veces con otro folio. En logística los márgenes son ajustados, y cada sobrecobro o duplicado que se paga es dinero perdido.",
    ],
    en: [
      "To move the cargo that comes in and out through Manzanillo, Glipsa works with many suppliers: trucking carriers, the railroad, cranes and handling crews, equipment rental and fuel. Every service ends up as an invoice, and every invoice should match the service order, what the yard log recorded and the rate agreed with that supplier.",
      "Checking them one by one against those records takes hours, and with so many invoices a month it’s easy for something to slip through: an outdated rate, more detention time than the truck actually spent, an extra handling move, the same invoice sent twice under a different number. Margins in logistics are thin, and every overcharge or duplicate that gets paid is money lost.",
    ],
    pt: [
      "Para movimentar a carga que entra e sai por Manzanillo, a Glipsa trabalha com muitos fornecedores: transportadoras, ferrovia, guindastes e manobras, aluguel de equipamentos e combustível. Cada serviço vira uma fatura, e cada fatura deveria bater com a ordem de serviço, com o que ficou no registro do pátio e com a tarifa combinada com aquele fornecedor.",
      "Conferir uma por uma com esses registros leva horas, e com tantas faturas por mês é fácil algo passar: uma tarifa desatualizada, uma estadia mais longa que a real, uma manobra a mais, a mesma fatura enviada duas vezes com outro número. Na logística as margens são apertadas, e cada cobrança a mais ou duplicada que é paga é dinheiro perdido.",
    ],
  },
  solucion: {
    es: [
      "Un agente que recibe cada factura de proveedores y transportistas apenas llega, lee el CFDI y lo cruza con la orden de servicio, la bitácora de patio y la tarifa pactada con ese proveedor. Revisa el precio, las cantidades y las horas cobradas, y si esa misma factura o ese mismo servicio ya se pagó antes.",
      "Las facturas que coinciden quedan conciliadas y pasan a pago sin que nadie tenga que revisarlas. Las que no, llegan al equipo de cuentas por pagar con la diferencia calculada y la evidencia al lado: lo que cobra la factura, lo que registró el patio y lo que marca la tarifa. Con eso deciden antes de pagar si la rechazan, piden una nota de crédito o la aprueban.",
    ],
    en: [
      "An agent that receives every supplier and carrier invoice as soon as it arrives, reads the CFDI and matches it against the service order, the yard log and the rate agreed with that supplier. It checks the price, the quantities and the hours billed, and whether that same invoice or that same service was already paid.",
      "Invoices that match are marked as reconciled and move on to payment without anyone having to check them. The ones that don’t reach the accounts payable team with the difference worked out and the evidence alongside: what the invoice charges, what the yard recorded and what the rate says. With that, they decide before paying whether to reject it, ask for a credit note or approve it.",
    ],
    pt: [
      "Um agente que recebe cada fatura de fornecedores e transportadoras assim que chega, lê o CFDI e cruza com a ordem de serviço, o registro do pátio e a tarifa combinada com aquele fornecedor. Confere o preço, as quantidades e as horas cobradas, e verifica se aquela mesma fatura ou aquele mesmo serviço já foi pago.",
      "As faturas que batem ficam conciliadas e seguem para pagamento sem que ninguém precise revisá-las. As que não batem chegam à equipe de contas a pagar com a diferença calculada e a evidência ao lado: o que a fatura cobra, o que o pátio registrou e o que diz a tarifa. Com isso, a equipe decide antes de pagar se recusa, pede uma nota de crédito ou aprova.",
    ],
  },
  capacidades: {
    es: [
      { titulo: "Lee cada factura", texto: "Lee el CFDI de cada proveedor y transportista y separa sus conceptos, cantidades, horas e importes." },
      { titulo: "Compara con lo que pasó", texto: "Compara cada concepto con la orden de servicio, la bitácora de patio y la tarifa pactada con ese proveedor." },
      { titulo: "Encuentra sobrecobros y duplicados", texto: "Detecta tarifas mal aplicadas, horas o maniobras de más y facturas que ya se pagaron con otro folio." },
      { titulo: "Muestra la evidencia", texto: "Junto a cada diferencia pone lo que cobra la factura, lo que registró el patio y lo que marca la tarifa." },
    ],
    en: [
      { titulo: "Reads every invoice", texto: "Reads each supplier’s and carrier’s CFDI and pulls out its line items, quantities, hours and amounts." },
      { titulo: "Checks it against what happened", texto: "Compares every line with the service order, the yard log and the rate agreed with that supplier." },
      { titulo: "Catches overcharges and duplicates", texto: "Spots wrong rates, extra hours or handling moves, and invoices already paid under a different number." },
      { titulo: "Shows the evidence", texto: "Next to every difference it shows what the invoice charges, what the yard recorded and what the rate says." },
    ],
    pt: [
      { titulo: "Lê cada fatura", texto: "Lê o CFDI de cada fornecedor e transportadora e separa os itens, as quantidades, as horas e os valores." },
      { titulo: "Cruza com o que aconteceu", texto: "Compara cada item com a ordem de serviço, o registro do pátio e a tarifa combinada com aquele fornecedor." },
      { titulo: "Encontra cobranças indevidas", texto: "Pega tarifas mal aplicadas, horas ou manobras a mais e faturas que já foram pagas com outro número." },
      { titulo: "Mostra a evidência", texto: "Ao lado de cada diferença mostra o que a fatura cobra, o que o pátio registrou e o que diz a tarifa." },
    ],
  },
  pasos: {
    es: [
      { titulo: "Recibe la factura", texto: "Las facturas de proveedores y transportistas llegan por correo o las carga el equipo; el agente asocia cada una a su orden de servicio." },
      { titulo: "Busca lo que se hizo", texto: "Trae la orden de servicio, los registros de la bitácora de patio y la tarifa pactada para ese servicio." },
      { titulo: "Concilia concepto por concepto", texto: "Compara precio, cantidades y horas, y revisa que esa factura no se haya pagado antes." },
      { titulo: "Avisa antes del pago", texto: "Si encuentra un sobrecobro, un duplicado o un cobro sin respaldo, lo marca para que el equipo lo resuelva antes de pagar." },
    ],
    en: [
      { titulo: "Receives the invoice", texto: "Supplier and carrier invoices arrive by email or are uploaded by the team; the agent links each one to its service order." },
      { titulo: "Pulls up what was done", texto: "Brings up the service order, the yard log entries and the rate agreed for that service." },
      { titulo: "Reconciles line by line", texto: "Compares price, quantities and hours, and checks that the invoice hasn’t been paid before." },
      { titulo: "Flags it before payment", texto: "If it finds an overcharge, a duplicate or a charge with nothing to back it, it flags it for the team to resolve before paying." },
    ],
    pt: [
      { titulo: "Recebe a fatura", texto: "As faturas de fornecedores e transportadoras chegam por e-mail ou são enviadas pela equipe; o agente associa cada uma à sua ordem de serviço." },
      { titulo: "Busca o que foi feito", texto: "Traz a ordem de serviço, os registros do pátio e a tarifa combinada para aquele serviço." },
      { titulo: "Concilia item por item", texto: "Compara preço, quantidades e horas, e confere se a fatura já não foi paga antes." },
      { titulo: "Avisa antes do pagamento", texto: "Se encontra uma cobrança a mais, uma duplicada ou uma cobrança sem respaldo, marca para a equipe resolver antes de pagar." },
    ],
  },
} satisfies Caso;
