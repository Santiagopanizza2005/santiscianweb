// La página de NTS Logistics (ver Caso en src/data/proyectos.ts).
import type { Caso } from "../proyectos";

export default {
  desafio: {
    es: [
      "NTS Logistics mueve cargas que superan el tamaño o el peso permitidos en la ruta: excavadoras, maquinaria industrial, vehículos pesados. Cada viaje que pasa por varios estados necesita un permiso de cada uno, y cada estado tiene sus propias reglas: límites de ancho, alto, largo y peso, tarifas, días y horarios en que se puede circular, y cuándo hace falta un vehículo escolta.",
      "Tramitarlos a mano era lento y era fácil equivocarse. Había que cargar los mismos datos en el portal de permisos de cada estado, seguir cada solicitud por separado y vigilar las fechas. Si la salida se demoraba y un permiso vencía antes de que el camión cruzara ese estado, o si un dato estaba mal, la carga podía quedar detenida en la ruta o recibir una multa.",
    ],
    en: [
      "NTS Logistics moves loads that exceed the legal size or weight limits on the road: excavators, industrial machinery, heavy vehicles. Every trip that crosses several states needs a permit from each one, and every state has its own rules: width, height, length and weight limits, fees, the days and hours the load can travel, and when an escort vehicle is required.",
      "Handling them by hand was slow and easy to get wrong. The same data had to be entered on each state’s permit portal, every application followed up separately and every date watched. If a departure slipped and a permit expired before the truck crossed that state, or if a detail was wrong, the load could be stopped on the road or fined.",
    ],
    pt: [
      "A NTS Logistics transporta cargas que passam do tamanho ou do peso permitidos na estrada: escavadeiras, máquinas industriais, veículos pesados. Cada viagem que atravessa vários estados precisa de uma licença de cada um, e cada estado tem suas próprias regras: limites de largura, altura, comprimento e peso, taxas, dias e horários em que a carga pode circular e quando é obrigatório um veículo de escolta.",
      "Tirar as licenças à mão era lento e fácil de errar. Era preciso digitar os mesmos dados no portal de licenças de cada estado, acompanhar cada pedido separadamente e ficar de olho nas datas. Se a saída atrasava e uma licença vencia antes de o caminhão cruzar aquele estado, ou se um dado estava errado, a carga podia ser parada na estrada ou multada.",
    ],
  },
  solucion: {
    es: [
      "Un agente que toma las medidas y el peso de la carga, el remolque y la ruta prevista, y divide la ruta por estado: cuántas millas recorre en cada uno y qué día entra. Para cada estado detecta qué exige, arma la solicitud del permiso y reúne sus condiciones de viaje: horarios permitidos, escoltas y restricciones en zonas urbanas.",
      "Después sigue cada solicitud hasta que se aprueba y muestra todos los permisos del viaje en una sola pantalla. El equipo revisa las solicitudes antes de presentarlas y solo interviene cuando hace falta: un estado que pide más datos o un permiso que vence antes de que pase la carga. Ahí el agente avisa con tiempo y prepara el pedido de extensión.",
    ],
    en: [
      "An agent that takes the load’s dimensions and weight, the trailer and the planned route, and splits the route by state: how many miles it covers in each one and on what day it enters. For each state it works out the requirements, prepares the permit application and gathers the travel conditions: allowed hours, escorts and restrictions in metro areas.",
      "It then follows each application until it’s approved and shows every permit for the trip on one screen. The team reviews the applications before they’re submitted and only steps in when needed: a state asking for more information, or a permit that expires before the load gets there. Then the agent warns in time and prepares the extension request.",
    ],
    pt: [
      "Um agente que recebe as medidas e o peso da carga, a carreta e a rota prevista, e divide a rota por estado: quantas milhas percorre em cada um e em que dia entra. Para cada estado identifica o que é exigido, prepara o pedido de licença e reúne as condições de viagem: horários permitidos, escoltas e restrições em áreas urbanas.",
      "Depois acompanha cada pedido até a aprovação e mostra todas as licenças da viagem numa só tela. A equipe revisa os pedidos antes do envio e só entra em ação quando precisa: um estado que pede mais informações ou uma licença que vence antes de a carga passar. Aí o agente avisa com antecedência e prepara o pedido de prorrogação.",
    ],
  },
  capacidades: {
    es: [
      { titulo: "Sabe qué pide cada estado", texto: "Según las medidas, el peso y la ruta, identifica el permiso, las escoltas y las restricciones de cada estado del recorrido." },
      { titulo: "Arma las solicitudes", texto: "Prepara la solicitud de cada estado con las medidas, el peso, el remolque y el tramo de ruta correctos." },
      { titulo: "Sigue cada permiso", texto: "Muestra en una sola pantalla qué permisos están aprobados, en revisión o esperando algo del equipo." },
      { titulo: "Avisa antes del vencimiento", texto: "Compara la vigencia de cada permiso con el día en que la carga cruza ese estado y avisa si no alcanza." },
    ],
    en: [
      { titulo: "Works out each state’s rules", texto: "Based on dimensions, weight and route, it identifies the permit, escorts and restrictions for every state along the way." },
      { titulo: "Prepares the applications", texto: "Drafts each state’s application with the right dimensions, weight, trailer and route segment." },
      { titulo: "Tracks every permit", texto: "Shows on one screen which permits are approved, in review or waiting on the team." },
      { titulo: "Warns before expiration", texto: "Compares each permit’s valid dates with the day the load crosses that state and flags it if they don’t line up." },
    ],
    pt: [
      { titulo: "Identifica as regras estaduais", texto: "Pelas medidas, pelo peso e pela rota, identifica a licença, as escoltas e as restrições de cada estado do percurso." },
      { titulo: "Prepara os pedidos", texto: "Monta o pedido de cada estado com as medidas, o peso, a carreta e o trecho de rota certos." },
      { titulo: "Acompanha cada licença", texto: "Mostra numa só tela quais licenças estão aprovadas, em análise ou esperando algo da equipe." },
      { titulo: "Avisa antes do vencimento", texto: "Compara a validade de cada licença com o dia em que a carga cruza aquele estado e avisa se não fecha." },
    ],
  },
  pasos: {
    es: [
      { titulo: "Recibe carga y ruta", texto: "El equipo ingresa medidas, peso, remolque y ruta; el agente calcula el tramo y la fecha de paso por cada estado." },
      { titulo: "Detecta los requisitos", texto: "Para cada estado del recorrido identifica qué permiso hace falta, cuánto cuesta y qué restricciones de circulación impone." },
      { titulo: "Arma las solicitudes", texto: "Prepara cada solicitud con los datos correctos; el equipo la revisa y se presenta ante el estado." },
      { titulo: "Vigila los vencimientos", texto: "Controla el estado y la vigencia de cada permiso, y avisa con tiempo si alguno vence antes de que pase la carga." },
    ],
    en: [
      { titulo: "Takes the load and route", texto: "The team enters dimensions, weight, trailer and route; the agent works out the segment and date in each state." },
      { titulo: "Works out the requirements", texto: "For each state on the route, it identifies which permit is needed, what it costs and what travel restrictions apply." },
      { titulo: "Prepares the applications", texto: "Drafts each application with the right data; the team reviews it and it’s submitted to the state." },
      { titulo: "Watches expiration dates", texto: "Monitors each permit’s status and valid dates, and warns in time if one expires before the load gets there." },
    ],
    pt: [
      { titulo: "Recebe carga e rota", texto: "A equipe informa medidas, peso, carreta e rota; o agente calcula o trecho e a data de passagem em cada estado." },
      { titulo: "Identifica as exigências", texto: "Para cada estado do percurso, identifica qual licença é necessária, quanto custa e que restrições de circulação traz." },
      { titulo: "Prepara os pedidos", texto: "Monta cada pedido com os dados certos; a equipe revisa e ele é enviado ao estado." },
      { titulo: "Vigia os vencimentos", texto: "Controla a situação e a validade de cada licença e avisa com antecedência se alguma vence antes de a carga passar." },
    ],
  },
} satisfies Caso;
