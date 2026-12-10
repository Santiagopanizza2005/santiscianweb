// La página de Bonell (ver Caso en src/data/proyectos.ts).
import type { Caso } from "../proyectos";

export default {
  desafio: {
    es: [
      "Bonell fabrica rodillos industriales a medida, y cada pieza es distinta: cada cliente manda su plano o su especificación, con diámetros, largos, tolerancias, material, tratamiento térmico y acabado. Antes de dar un precio, un técnico tiene que leer el plano completo, notas incluidas, y traducirlo en material, horas de máquina, procesos y plazo de entrega.",
      "Cada cotización le llevaba días, y cuando entraban varias a la vez se formaba una fila. Mientras tanto el cliente esperaba, con la opción de pedir precio en otro lado, y el técnico se pasaba buena parte del día copiando datos del plano a la cotización en lugar de dedicarse a lo que de verdad necesita su criterio.",
    ],
    en: [
      "Bonell makes custom industrial rolls, and every part is different: each customer sends their own drawing or spec, with diameters, lengths, tolerances, material, heat treatment and finish. Before giving a price, an estimator has to read the whole drawing, notes included, and translate it into material, machine hours, processes and lead time.",
      "Each quote took days, and when several came in at once a line formed. Meanwhile the customer waited, free to ask another shop for a price, and the estimator spent much of the day moving data from drawings into quotes instead of on the calls that really need their judgment.",
    ],
    pt: [
      "A Bonell fabrica rolos industriais sob medida, e cada peça é diferente: cada cliente envia seu desenho ou sua especificação, com diâmetros, comprimentos, tolerâncias, material, tratamento térmico e acabamento. Antes de dar um preço, um técnico precisa ler o desenho inteiro, notas incluídas, e traduzi-lo em material, horas de máquina, processos e prazo de entrega.",
      "Cada orçamento levava dias, e quando chegavam vários ao mesmo tempo se formava uma fila. Enquanto isso o cliente esperava, livre para pedir preço em outro lugar, e o técnico passava boa parte do tempo levando dados do desenho para o orçamento em vez de se dedicar ao que realmente pede o seu critério.",
    ],
  },
  solucion: {
    es: [
      "Un agente que recibe el plano o la especificación del cliente, en PDF o escaneado, y lee las cotas, las tolerancias y las notas. Extrae lo que define la pieza: diámetro exterior, largo de tabla, muñones, material, tratamiento térmico y acabado. Con eso arma el borrador de la cotización partida por partida, con precio por pieza, total y plazo de entrega.",
      "El técnico abre el borrador con el plano al lado y ve de dónde salió cada dato. Revisa, ajusta lo que haga falta según su criterio y envía la cotización al cliente. Si el plano deja algo sin definir, el agente lo señala para consultarlo antes de cotizar.",
    ],
    en: [
      "An agent that takes the customer’s drawing or spec, as a PDF or a scan, and reads the dimensions, tolerances and notes. It pulls out what defines the part: outside diameter, face length, journals, material, heat treatment and finish. From that it drafts the quote line by line, with price per roll, total and lead time.",
      "The estimator opens the draft with the drawing alongside and can see where every figure came from. They review it, adjust whatever their judgment calls for and send the quote to the customer. If the drawing leaves something undefined, the agent flags it so it can be checked before quoting.",
    ],
    pt: [
      "Um agente que recebe o desenho ou a especificação do cliente, em PDF ou escaneado, e lê as cotas, as tolerâncias e as notas. Extrai o que define a peça: diâmetro externo, comprimento da mesa, munhões, material, tratamento térmico e acabamento. Com isso, monta o rascunho do orçamento item por item, com preço por peça, total e prazo de entrega.",
      "O técnico abre o rascunho com o desenho ao lado e vê de onde saiu cada dado. Revisa, ajusta o que for preciso segundo o seu critério e envia o orçamento ao cliente. Se o desenho deixa algo indefinido, o agente sinaliza para que seja consultado antes de orçar.",
    ],
  },
  capacidades: {
    es: [
      { titulo: "Lee planos técnicos", texto: "Entiende cotas, tolerancias, vistas y notas, en PDF o escaneado, aunque cada cliente use su propio formato." },
      { titulo: "Extrae las especificaciones", texto: "Saca el diámetro, el largo de tabla, los muñones, el material, el tratamiento térmico y el acabado de la pieza." },
      { titulo: "Arma la cotización", texto: "Calcula material, mecanizado, tratamiento térmico, rectificado e inspección, por pieza y para el pedido completo." },
      { titulo: "Calcula el plazo", texto: "Estima cuántas semanas lleva fabricar la pieza y lo incluye en la cotización con la fecha de envío estimada." },
    ],
    en: [
      { titulo: "Reads technical drawings", texto: "Understands dimensions, tolerances, views and notes, in a PDF or a scan, whatever format each customer uses." },
      { titulo: "Extracts the specs", texto: "Pulls out the part’s diameter, face length, journals, material, heat treatment and finish." },
      { titulo: "Drafts the quote", texto: "Prices material, machining, heat treatment, grinding and inspection, per roll and for the whole order." },
      { titulo: "Works out the lead time", texto: "Estimates how many weeks the part will take and adds it to the quote with an estimated ship date." },
    ],
    pt: [
      { titulo: "Lê desenhos técnicos", texto: "Entende cotas, tolerâncias, vistas e notas, em PDF ou escaneado, seja qual for o formato de cada cliente." },
      { titulo: "Extrai as especificações", texto: "Separa o diâmetro, o comprimento da mesa, os munhões, o material, o tratamento térmico e o acabamento da peça." },
      { titulo: "Monta o orçamento", texto: "Calcula material, usinagem, tratamento térmico, retífica e inspeção, por peça e para o pedido inteiro." },
      { titulo: "Calcula o prazo", texto: "Estima quantas semanas a peça vai levar e inclui no orçamento com a data estimada de envio." },
    ],
  },
  pasos: {
    es: [
      { titulo: "Recibe el plano", texto: "El plano o la especificación llega por correo o lo carga el equipo; el agente lo asocia a la solicitud de cotización del cliente." },
      { titulo: "Extrae las especificaciones", texto: "Lee cotas, tolerancias y notas y saca los datos que definen la pieza." },
      { titulo: "Arma el borrador", texto: "Calcula cada partida, el precio y el plazo, y deja la cotización lista para revisar." },
      { titulo: "El técnico la envía", texto: "El técnico revisa el borrador con el plano al lado, ajusta lo que haga falta y lo envía al cliente." },
    ],
    en: [
      { titulo: "Receives the drawing", texto: "The drawing or spec arrives by email or is uploaded by the team; the agent links it to the customer’s request for quote." },
      { titulo: "Extracts the specs", texto: "Reads dimensions, tolerances and notes and pulls out the data that defines the part." },
      { titulo: "Drafts the quote", texto: "Prices each line item and works out the lead time, leaving the quote ready for review." },
      { titulo: "The estimator sends it", texto: "The estimator reviews the draft next to the drawing, adjusts what’s needed and sends it to the customer." },
    ],
    pt: [
      { titulo: "Recebe o desenho", texto: "O desenho ou a especificação chega por e-mail ou é enviado pela equipe; o agente o associa ao pedido de orçamento do cliente." },
      { titulo: "Extrai as especificações", texto: "Lê cotas, tolerâncias e notas e separa os dados que definem a peça." },
      { titulo: "Monta o rascunho", texto: "Calcula cada item, o preço e o prazo, e deixa o orçamento pronto para revisar." },
      { titulo: "O técnico envia", texto: "O técnico revisa o rascunho com o desenho ao lado, ajusta o que for preciso e envia ao cliente." },
    ],
  },
} satisfies Caso;
