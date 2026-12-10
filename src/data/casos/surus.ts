// La página de Surus (ver Caso en src/data/proyectos.ts).
import type { Caso } from "../proyectos";

export default {
  desafio: {
    es: [
      "Cuando una empresa se muda o desmonta unas instalaciones, Surus retira lo que ya no necesita: mobiliario, equipos, stock obsoleto y residuos. Después, cada material sigue su propio camino hacia la reutilización, el reciclaje o la valorización energética, a través de distintos gestores autorizados, y cada recogida deja sus tickets de báscula y sus documentos de traslado.",
      "Al final, el cliente tiene que demostrar qué pasó con todo eso: cuántos kilos se trataron, adónde fue cada material y cuánto impacto ambiental se evitó. Lo necesita para cumplir la normativa y para sus informes de sostenibilidad. Juntar esos datos, recogida por recogida, y armar cada certificado a mano lleva tiempo, y basta un documento que falte para retrasarlo.",
    ],
    en: [
      "When a company moves or decommissions a site, Surus removes what it no longer needs: furniture, equipment, obsolete stock and waste. Each material then follows its own path to reuse, recycling or energy recovery, through different authorized waste handlers, and every pickup leaves behind its own weighbridge tickets and waste transfer documents.",
      "In the end, the client has to prove what happened to all of it: how many kilos were processed, where each material went and how much environmental impact was avoided. They need it for regulatory compliance and for their sustainability reports. Gathering that data pickup by pickup and building each certificate by hand takes time, and a single missing document can hold it up.",
    ],
    pt: [
      "Quando uma empresa muda de endereço ou desmonta uma instalação, a Surus retira o que ela não precisa mais: mobiliário, equipamentos, estoque obsoleto e resíduos. Depois, cada material segue seu próprio caminho para reutilização, reciclagem ou recuperação energética, por meio de diferentes empresas licenciadas, e cada coleta gera seus tickets de pesagem e seus documentos de transporte de resíduos.",
      "No fim, o cliente precisa comprovar o que aconteceu com tudo isso: quantos quilos foram tratados, para onde foi cada material e quanto impacto ambiental foi evitado. Ele precisa disso para cumprir a legislação e para seus relatórios de sustentabilidade. Juntar esses dados, coleta por coleta, e montar cada certificado à mão leva tempo, e basta um documento faltando para atrasar tudo.",
    ],
  },
  solucion: {
    es: [
      "Un agente que sigue cada lote desde la retirada hasta su destino final. Junta los tickets de báscula y los documentos de cada recogida, verifica que cada material tenga su peso y su gestor autorizado, y calcula los kilos tratados por destino y las emisiones de CO₂ evitadas, con factores de emisión oficiales.",
      "Con eso prepara el certificado de impacto ambiental del cliente, con el detalle por lote, listo para enviar. El equipo lo revisa y lo manda al responsable de medio ambiente del cliente. Si a una recogida le falta un documento o un peso, el agente lo marca antes de emitir el certificado, para que se pueda completar a tiempo.",
    ],
    en: [
      "An agent that follows each lot from removal to its final destination. It gathers the weighbridge tickets and documents from every pickup, checks that each material has its weight and its authorized handler, and calculates the kilos processed by destination and the CO₂ emissions avoided, using official emission factors.",
      "With that, it prepares the client’s environmental impact certificate, with a breakdown by lot, ready to send. The team reviews it and sends it to the client’s environmental manager. If a pickup is missing a document or a weight, the agent flags it before the certificate is issued, so it can be completed in time.",
    ],
    pt: [
      "Um agente que acompanha cada lote desde a retirada até o destino final. Junta os tickets de pesagem e os documentos de cada coleta, confere se cada material tem seu peso e sua empresa licenciada, e calcula os quilos tratados por destino e as emissões de CO₂ evitadas, com fatores de emissão oficiais.",
      "Com isso, prepara o certificado de impacto ambiental do cliente, com o detalhe por lote, pronto para enviar. A equipe revisa e envia ao responsável de meio ambiente do cliente. Se falta um documento ou um peso em alguma coleta, o agente avisa antes de emitir o certificado, para que dê tempo de completar.",
    ],
  },
  capacidades: {
    es: [
      { titulo: "Traza cada lote", texto: "Sigue cada recogida desde las instalaciones del cliente hasta el gestor autorizado que trató el material." },
      { titulo: "Revisa la documentación", texto: "Verifica que cada recogida tenga su ticket de báscula y su documento de traslado antes de dar los datos por buenos." },
      { titulo: "Calcula el impacto evitado", texto: "Suma los kilos reutilizados, reciclados y valorizados, y calcula las emisiones de CO₂ que se evitaron." },
      { titulo: "Prepara el certificado", texto: "Arma el certificado de cada cliente, con el detalle por lote, listo para revisar y enviar." },
    ],
    en: [
      { titulo: "Traces every lot", texto: "Follows each pickup from the client’s site to the authorized handler that processed the material." },
      { titulo: "Checks the paperwork", texto: "Makes sure every pickup has its weighbridge ticket and transfer document before treating the data as final." },
      { titulo: "Calculates the impact avoided", texto: "Adds up the kilos reused, recycled and recovered, and calculates the CO₂ emissions that were avoided." },
      { titulo: "Drafts the certificate", texto: "Puts together each client’s certificate, with a breakdown by lot, ready to review and send." },
    ],
    pt: [
      { titulo: "Rastreia cada lote", texto: "Acompanha cada coleta desde as instalações do cliente até a empresa licenciada que tratou o material." },
      { titulo: "Confere a documentação", texto: "Verifica se cada coleta tem seu ticket de pesagem e seu documento de transporte antes de dar os dados como certos." },
      { titulo: "Calcula o impacto evitado", texto: "Soma os quilos reutilizados, reciclados e recuperados e calcula as emissões de CO₂ que foram evitadas." },
      { titulo: "Prepara o certificado", texto: "Monta o certificado de cada cliente, com o detalhe por lote, pronto para revisar e enviar." },
    ],
  },
  pasos: {
    es: [
      { titulo: "Registra cada retirada", texto: "Cada recogida en las instalaciones del cliente queda asociada a su lote, con su peso y su documentación." },
      { titulo: "Sigue el material", texto: "Anota a qué gestor autorizado va cada material y si se reutiliza, se recicla o se valoriza." },
      { titulo: "Suma los kilos", texto: "Calcula cuántos kilos se trataron en cada destino y la huella ambiental que se evitó." },
      { titulo: "Emite el certificado", texto: "Genera el certificado del cliente; el equipo lo revisa y lo envía con el detalle por lote." },
    ],
    en: [
      { titulo: "Logs every removal", texto: "Each pickup at the client’s site is linked to its lot, with its weight and its paperwork." },
      { titulo: "Follows the material", texto: "Records which authorized handler each material goes to and whether it’s reused, recycled or recovered." },
      { titulo: "Adds up the kilos", texto: "Calculates how many kilos were processed at each destination and the environmental footprint avoided." },
      { titulo: "Issues the certificate", texto: "Generates the client’s certificate; the team reviews it and sends it with the breakdown by lot." },
    ],
    pt: [
      { titulo: "Registra cada retirada", texto: "Cada coleta nas instalações do cliente fica associada ao seu lote, com o peso e a documentação." },
      { titulo: "Acompanha o material", texto: "Registra para qual empresa licenciada vai cada material e se ele é reutilizado, reciclado ou recuperado." },
      { titulo: "Soma os quilos", texto: "Calcula quantos quilos foram tratados em cada destino e a pegada ambiental que foi evitada." },
      { titulo: "Emite o certificado", texto: "Gera o certificado do cliente; a equipe revisa e envia com o detalhe por lote." },
    ],
  },
} satisfies Caso;
