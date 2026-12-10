// La página de PLM Logistics (ver Caso en src/data/proyectos.ts).
import type { Caso } from "../proyectos";

export default {
  desafio: {
    es: [
      "Cada viaje de PLM Logistics necesita su CFDI con complemento Carta Porte, el documento obligatorio para trasladar mercancía por carretera. Lleva decenas de datos que salen de lugares distintos: el RFC del cliente, los códigos postales de origen y destino, las claves de producto del SAT, los pesos, las placas de la unidad y los datos del operador. En los viajes que cruzan la frontera se suman el pedimento y la fracción arancelaria.",
      "Armarlo a mano, copiando datos de la orden de servicio, la factura y el ticket de báscula, lleva tiempo, y muchas veces se hace con la unidad lista para salir. Con prisa, es fácil equivocarse en un peso o dejar un campo vacío. Y un error en la Carta Porte aparece en el peor momento: con el camión detenido en una revisión o en la aduana, o con una multa.",
    ],
    en: [
      "Every PLM Logistics trip needs its CFDI with a Carta Porte supplement, the mandatory document for moving goods by road in Mexico. It holds dozens of details that come from different places: the client’s tax ID (RFC), origin and destination zip codes, SAT product codes, weights, the truck’s plates and the driver’s details. Trips that cross the border also need the customs entry number and the tariff code.",
      "Filling it in by hand, copying data from the service order, the invoice and the scale ticket, takes time, and it’s often done with the truck ready to leave. In a rush, it’s easy to get a weight wrong or leave a field empty. And a mistake in the Carta Porte shows up at the worst moment: with the truck held at an inspection or at customs, or with a fine.",
    ],
    pt: [
      "Cada viagem da PLM Logistics precisa do seu CFDI com complemento Carta Porte, o documento obrigatório para transportar mercadoria por rodovia. Reúne dezenas de dados que vêm de lugares diferentes: o cadastro fiscal (RFC) do cliente, os códigos postais de origem e destino, os códigos de produto do SAT, os pesos, as placas do caminhão e os dados do motorista. Nas viagens que cruzam a fronteira, entram também a declaração aduaneira e a classificação fiscal.",
      "Preencher tudo à mão, copiando dados da ordem de serviço, da fatura e do ticket de balança, leva tempo, e muitas vezes isso é feito com o caminhão pronto para sair. Na pressa, é fácil errar um peso ou deixar um campo em branco. E um erro na Carta Porte aparece na pior hora: com o caminhão parado numa fiscalização ou na alfândega, ou com uma multa.",
    ],
  },
  solucion: {
    es: [
      "Un agente que toma la orden de servicio de cada viaje y genera el complemento Carta Porte completo: emisor y receptor, origen y destino, mercancías con sus claves del SAT, pesos, unidad, operador y, si el viaje cruza la frontera, el pedimento y la fracción arancelaria. Después lo valida dato por dato, contra los catálogos del SAT y contra la factura y el ticket de báscula del viaje.",
      "Si todo está bien, el CFDI queda listo para timbrar sin que nadie tenga que revisarlo línea por línea. Si algo no coincide, el equipo ve la validación marcada, con lo que dice cada documento y la corrección que propone el agente. Puede aplicarla o corregir a mano, y la Carta Porte no se timbra hasta que todo esté resuelto.",
    ],
    en: [
      "An agent that takes each trip’s service order and generates the complete Carta Porte supplement: issuer and recipient, origin and destination, goods with their SAT codes, weights, truck, driver and, if the trip crosses the border, the customs entry number and tariff code. Then it validates every field against the SAT catalogs and against the trip’s invoice and scale ticket.",
      "If everything checks out, the CFDI is ready to be stamped without anyone going through it line by line. If something doesn’t match, the team sees the failed check highlighted, with what each document says and the correction the agent suggests. They can apply it or fix it by hand, and the Carta Porte isn’t stamped until everything is resolved.",
    ],
    pt: [
      "Um agente que recebe a ordem de serviço de cada viagem e gera o complemento Carta Porte completo: emissor e destinatário, origem e destino, mercadorias com seus códigos do SAT, pesos, caminhão, motorista e, se a viagem cruza a fronteira, o número da declaração aduaneira e a classificação fiscal. Depois valida dado por dado, contra os catálogos do SAT e contra a fatura e o ticket de balança da viagem.",
      "Se está tudo certo, o CFDI fica pronto para ser emitido sem que ninguém precise revisá-lo linha por linha. Se algo não bate, a equipe vê a validação marcada, com o que diz cada documento e a correção que o agente sugere. Ela pode aplicar a correção ou ajustar à mão, e a Carta Porte só é emitida quando tudo estiver resolvido.",
    ],
  },
  capacidades: {
    es: [
      { titulo: "Genera el complemento", texto: "Toma la orden de servicio y arma la Carta Porte del viaje, sin capturar los datos a mano." },
      { titulo: "Revisa cada dato", texto: "Comprueba RFC, códigos postales y claves del SAT, además de placas, permiso SICT, póliza de seguro y licencia federal del operador." },
      { titulo: "Cuadra pesos y mercancías", texto: "Compara pesos, cantidades y descripciones con la factura y el ticket de báscula para encontrar cualquier diferencia." },
      { titulo: "Propone la corrección", texto: "Si algo no coincide, muestra el dato correcto y de qué documento lo tomó, listo para aplicar antes de timbrar." },
    ],
    en: [
      { titulo: "Generates the supplement", texto: "Takes the service order and builds the trip’s Carta Porte, with no data keyed in by hand." },
      { titulo: "Checks every field", texto: "Verifies RFCs, zip codes and SAT codes, plus plates, SICT permit, insurance policy and the driver’s federal license." },
      { titulo: "Reconciles weights and goods", texto: "Compares weights, quantities and descriptions with the invoice and the scale ticket to catch any difference." },
      { titulo: "Suggests the fix", texto: "If something doesn’t match, it shows the correct value and which document it came from, ready to apply before stamping." },
    ],
    pt: [
      { titulo: "Gera o complemento", texto: "Recebe a ordem de serviço e monta a Carta Porte da viagem, sem digitar dados à mão." },
      { titulo: "Confere cada dado", texto: "Verifica RFC, códigos postais e códigos do SAT, além de placas, autorização da SICT, apólice de seguro e licença federal do motorista." },
      { titulo: "Confronta pesos e mercadorias", texto: "Compara pesos, quantidades e descrições com a fatura e o ticket de balança para encontrar qualquer diferença." },
      { titulo: "Sugere a correção", texto: "Se algo não bate, mostra o dado correto e de qual documento ele veio, pronto para aplicar antes da emissão." },
    ],
  },
  pasos: {
    es: [
      { titulo: "Recibe la orden de servicio", texto: "Cuando se programa un viaje, el agente toma la orden con el cliente, la ruta, la mercancía, la unidad y el operador." },
      { titulo: "Genera la Carta Porte", texto: "Llena cada campo del complemento a partir de la orden y de los documentos del viaje." },
      { titulo: "Valida el documento", texto: "Revisa cada dato contra los catálogos del SAT y contra la factura y el ticket de báscula." },
      { titulo: "Avisa antes de timbrar", texto: "Si algo no coincide, el equipo lo ve marcado con la corrección propuesta y lo resuelve antes de que salga la unidad." },
    ],
    en: [
      { titulo: "Receives the service order", texto: "When a trip is scheduled, the agent takes the order with the client, route, goods, truck and driver." },
      { titulo: "Generates the Carta Porte", texto: "Fills in every field of the supplement from the order and the trip’s documents." },
      { titulo: "Validates it", texto: "Checks every field against the SAT catalogs and against the invoice and scale ticket." },
      { titulo: "Flags it before stamping", texto: "If something doesn’t match, the team sees it highlighted with the suggested fix and resolves it before the truck leaves." },
    ],
    pt: [
      { titulo: "Recebe a ordem de serviço", texto: "Quando uma viagem é programada, o agente recebe a ordem com o cliente, a rota, a mercadoria, o caminhão e o motorista." },
      { titulo: "Gera a Carta Porte", texto: "Preenche cada campo do complemento a partir da ordem e dos documentos da viagem." },
      { titulo: "Valida o documento", texto: "Confere cada dado com os catálogos do SAT, a fatura e o ticket de balança." },
      { titulo: "Avisa antes da emissão", texto: "Se algo não bate, a equipe vê o erro marcado com a correção sugerida e resolve antes de o caminhão sair." },
    ],
  },
} satisfies Caso;
