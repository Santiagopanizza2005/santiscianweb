// La página de Indioquímica (ver Caso en src/data/proyectos.ts).
import type { Caso } from "../proyectos";

export default {
  desafio: {
    es: [
      "Indioquímica vende especialidades químicas a clientes industriales de Argentina y el Mercosur, que las usan como insumo en su producción. Compran los mismos productos una y otra vez, cada uno con su propio ritmo y sus cantidades habituales. Saber cuándo le tocaba reponer a cada cliente dependía de que el vendedor lo tuviera presente entre todas sus cuentas.",
      "Si el vendedor llamaba tarde, el cliente ya estaba corto de stock y el pedido salía con apuro, o se lo llevaba otro proveedor. Y cada lote que sale necesita su certificado de análisis, con los resultados del laboratorio para ese lote. Se armaba a mano, valor por valor, y un número mal copiado en ese documento puede frenar la recepción del material en la planta del cliente.",
    ],
    en: [
      "Indioquímica sells specialty chemicals to industrial clients in Argentina and across Mercosur, who use them as inputs in their own production. They buy the same products again and again, each at its own pace and in its usual quantities. Knowing when each client was due to reorder depended on the sales rep keeping it in mind across all their accounts.",
      "If the rep called late, the client was already running low and the order went out in a rush, or went to another supplier. And every batch that ships needs its certificate of analysis, with the lab results for that batch. It was put together by hand, value by value, and a number copied wrong on that document can hold up the material at the client’s plant.",
    ],
    pt: [
      "A Indioquímica vende especialidades químicas para clientes industriais da Argentina e do Mercosul, que as usam como insumo na própria produção. Eles compram os mesmos produtos de novo e de novo, cada um no seu ritmo e nas suas quantidades de sempre. Saber quando cada cliente precisava repor dependia de o vendedor lembrar, no meio de todas as suas contas.",
      "Se o vendedor ligava tarde, o cliente já estava com pouco estoque e o pedido saía às pressas, ou ia para outro fornecedor. E cada lote que sai precisa do seu certificado de análise, com os resultados do laboratório daquele lote. Ele era montado à mão, valor por valor, e um número copiado errado nesse documento pode travar o recebimento do material na fábrica do cliente.",
    ],
  },
  solucion: {
    es: [
      "Un agente que mira el historial de compra de cada cliente, producto por producto, y aprende cada cuánto compra y en qué cantidad. Con eso predice cuándo le toca reponer y deja armado el pedido sugerido, con el producto, la cantidad y el envase de siempre, a tiempo para que llegue antes de que el cliente se quede sin stock.",
      "El vendedor ve los pedidos sugeridos de la semana, con el día en que conviene confirmar cada uno, y los confirma, los ajusta o los descarta. Y para cada lote que se despacha, el agente genera el certificado de análisis con los resultados del laboratorio, listo para viajar con la mercadería.",
    ],
    en: [
      "An agent that looks at each client’s purchase history, product by product, and learns how often they buy and how much. From that it predicts when they’re due to reorder and drafts the suggested order, with the usual product, quantity and packaging, early enough for it to arrive before the client runs out.",
      "The sales rep sees the week’s suggested orders, with the day each one should be confirmed, and confirms, adjusts or drops each one. And for every batch that ships, the agent generates the certificate of analysis from the lab results, ready to travel with the goods.",
    ],
    pt: [
      "Um agente que olha o histórico de compras de cada cliente, produto por produto, e aprende de quanto em quanto tempo ele compra e em que quantidade. Com isso, prevê quando ele precisa repor e deixa montado o pedido sugerido, com o produto, a quantidade e a embalagem de sempre, a tempo de chegar antes que o estoque do cliente acabe.",
      "O vendedor vê os pedidos sugeridos da semana, com o dia em que convém confirmar cada um, e confirma, ajusta ou descarta. E para cada lote despachado, o agente gera o certificado de análise com os resultados do laboratório, pronto para seguir junto com a mercadoria.",
    ],
  },
  capacidades: {
    es: [
      { titulo: "Aprende cómo compra cada cliente", texto: "Lee el historial de compra y detecta cada cuánto pide cada cliente, qué productos y en qué cantidades." },
      { titulo: "Predice la próxima reposición", texto: "Calcula cuándo le toca reponer a cada cliente, con margen para que el pedido llegue antes de que se quede sin stock." },
      { titulo: "Deja el pedido armado", texto: "Prepara el pedido sugerido con el producto, la cantidad y el envase habitual, para que el vendedor solo lo confirme." },
      { titulo: "Genera los certificados", texto: "Arma el certificado de análisis de cada lote con los resultados del laboratorio, sin copiar valores a mano." },
    ],
    en: [
      { titulo: "Learns how each client buys", texto: "Reads the purchase history and works out how often each client orders, which products and in what quantities." },
      { titulo: "Predicts the next reorder", texto: "Calculates when each client is due to reorder, with enough lead time for the order to arrive before they run out." },
      { titulo: "Drafts the order", texto: "Prepares the suggested order with the usual product, quantity and packaging, so the sales rep only has to confirm it." },
      { titulo: "Generates the certificates", texto: "Builds each batch’s certificate of analysis from the lab results, without copying values by hand." },
    ],
    pt: [
      { titulo: "Aprende como cada cliente compra", texto: "Lê o histórico de compras e identifica de quanto em quanto tempo cada cliente pede, quais produtos e em que quantidades." },
      { titulo: "Prevê a próxima reposição", texto: "Calcula quando cada cliente precisa repor, com folga para o pedido chegar antes que o estoque acabe." },
      { titulo: "Deixa o pedido montado", texto: "Prepara o pedido sugerido com o produto, a quantidade e a embalagem de sempre, para o vendedor só confirmar." },
      { titulo: "Gera os certificados", texto: "Monta o certificado de análise de cada lote com os resultados do laboratório, sem copiar valores à mão." },
    ],
  },
  pasos: {
    es: [
      { titulo: "Lee el historial", texto: "Toma las compras de cada cliente: productos, cantidades, envases y la fecha de cada pedido." },
      { titulo: "Predice la reposición", texto: "Estima cuándo le toca reponer a cada uno, teniendo en cuenta el plazo de entrega." },
      { titulo: "El vendedor confirma", texto: "El pedido sugerido aparece listo; el vendedor lo confirma, lo ajusta o lo descarta." },
      { titulo: "Sale con su certificado", texto: "Cuando el lote se despacha, el agente genera su certificado de análisis para enviarlo con la mercadería." },
    ],
    en: [
      { titulo: "Reads the history", texto: "Takes each client’s purchases: products, quantities, packaging and the date of every order." },
      { titulo: "Predicts the reorder", texto: "Estimates when each one is due to reorder, taking delivery time into account." },
      { titulo: "The rep confirms", texto: "The suggested order shows up ready; the sales rep confirms it, adjusts it or drops it." },
      { titulo: "Ships with its certificate", texto: "When the batch ships, the agent generates its certificate of analysis to go out with the goods." },
    ],
    pt: [
      { titulo: "Lê o histórico", texto: "Reúne as compras de cada cliente: produtos, quantidades, embalagens e a data de cada pedido." },
      { titulo: "Prevê a reposição", texto: "Estima quando cada um precisa repor, levando em conta o prazo de entrega." },
      { titulo: "O vendedor confirma", texto: "O pedido sugerido aparece pronto; o vendedor confirma, ajusta ou descarta." },
      { titulo: "Sai com seu certificado", texto: "Quando o lote é despachado, o agente gera o certificado de análise para seguir com a mercadoria." },
    ],
  },
} satisfies Caso;
