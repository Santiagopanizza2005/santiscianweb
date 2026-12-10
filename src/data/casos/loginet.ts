// La página de Loginet (ver Caso en src/data/proyectos.ts).
import type { Caso } from "../proyectos";

export default {
  desafio: {
    es: [
      "Loginet distribuye cada día los pedidos de sus clientes en Quito y Guayaquil, y cada entrega tiene una ventana horaria acordada con quien la recibe. Basta un choque, un puente con tráfico o una descarga que tarda más de la cuenta para que un camión llegue tarde a todas las paradas que le quedan en la ruta.",
      "El cliente final se entera del retraso cuando ya está esperando, y entonces llama o escribe para reclamar. Atención al cliente responde una y otra vez las mismas preguntas: dónde está el pedido, a qué hora llega, si ya se entregó y quién lo recibió. Cada reclamo es trabajo para el equipo y una mala experiencia para los clientes de sus clientes.",
    ],
    en: [
      "Every day, Loginet delivers its clients’ orders across Quito and Guayaquil, and each delivery has a time window agreed with whoever receives it. All it takes is a crash, a backed-up bridge or an unloading that runs long for a truck to fall behind on every stop left on its route.",
      "The end customer finds out about the delay while they’re already waiting, and then calls or writes in to complain. Customer service answers the same questions over and over: where the order is, when it will arrive, whether it was delivered and who signed for it. Every complaint is work for the team and a bad experience for its clients’ customers.",
    ],
    pt: [
      "Todos os dias, a Loginet entrega os pedidos de seus clientes em Quito e Guayaquil, e cada entrega tem uma janela de horário combinada com quem recebe. Basta uma batida, uma ponte congestionada ou uma descarga que demora mais que o previsto para um caminhão atrasar todas as paradas que ainda faltam na rota.",
      "O cliente final só fica sabendo do atraso quando já está esperando, e aí liga ou manda mensagem para reclamar. O atendimento responde as mesmas perguntas o tempo todo: onde está o pedido, a que horas chega, se já foi entregue e quem recebeu. Cada reclamação é trabalho para a equipe e uma experiência ruim para os clientes dos seus clientes.",
    ],
  },
  solucion: {
    es: [
      "Un agente que sigue cada entrega en ruta: dónde está el camión, qué paradas le quedan y cómo está el tráfico. Con eso recalcula a qué hora va a llegar a cada parada y la compara con la ventana acordada, para saber qué entregas van a llegar tarde antes de que el retraso ocurra.",
      "Cuando una entrega viene atrasada, el agente le escribe al cliente final por WhatsApp con la nueva hora estimada, y el cliente puede confirmarla o pedir otro horario. El equipo ve en un tablero las entregas en riesgo y a quién ya se avisó. Cuando el conductor entrega el pedido, el agente le manda al cliente la prueba de entrega, sin que tenga que pedirla.",
    ],
    en: [
      "An agent that follows every delivery on the road: where the truck is, which stops it has left and what traffic looks like. With that, it recalculates when the truck will reach each stop and compares it with the agreed window, so it knows which deliveries will be late before the delay happens.",
      "When a delivery is running late, the agent messages the end customer on WhatsApp with the new estimated time, and the customer can confirm it or ask for another slot. The team sees the at-risk deliveries on a dashboard, along with who has already been notified. Once the driver hands over the order, the agent sends the customer the proof of delivery without them having to ask.",
    ],
    pt: [
      "Um agente que acompanha cada entrega em rota: onde está o caminhão, quais paradas faltam e como está o trânsito. Com isso, recalcula a que horas ele vai chegar a cada parada e compara com a janela combinada, para saber quais entregas vão atrasar antes que o atraso aconteça.",
      "Quando uma entrega está atrasada, o agente manda uma mensagem por WhatsApp ao cliente final com o novo horário previsto, e o cliente pode confirmar ou pedir outro horário. A equipe vê num painel as entregas em risco e quem já foi avisado. Quando o motorista entrega o pedido, o agente envia ao cliente o comprovante de entrega, sem que ele precise pedir.",
    ],
  },
  capacidades: {
    es: [
      { titulo: "Sigue cada entrega", texto: "Combina la ubicación de cada camión, las paradas que le quedan y el tráfico para saber dónde está cada pedido." },
      { titulo: "Predice los retrasos", texto: "Recalcula la hora de llegada a cada parada y marca las entregas que van a quedar fuera de la ventana acordada." },
      { titulo: "Avisa al cliente final", texto: "Le escribe por WhatsApp con la nueva hora estimada y le deja confirmarla o pedir otro horario." },
      { titulo: "Envía la prueba de entrega", texto: "Cuando el conductor registra la entrega, le manda al cliente la prueba sin que tenga que pedirla." },
    ],
    en: [
      { titulo: "Tracks every delivery", texto: "Combines each truck’s location, its remaining stops and traffic to know where every order is." },
      { titulo: "Predicts delays", texto: "Recalculates the arrival time at each stop and flags the deliveries that will fall outside the agreed window." },
      { titulo: "Warns the end customer", texto: "Messages them on WhatsApp with the new estimated time and lets them confirm it or ask for another slot." },
      { titulo: "Sends proof of delivery", texto: "When the driver logs the delivery, it sends the customer the proof without them having to ask." },
    ],
    pt: [
      { titulo: "Acompanha cada entrega", texto: "Combina a localização de cada caminhão, as paradas que faltam e o trânsito para saber onde está cada pedido." },
      { titulo: "Prevê os atrasos", texto: "Recalcula o horário de chegada a cada parada e marca as entregas que vão ficar fora da janela combinada." },
      { titulo: "Avisa o cliente final", texto: "Manda uma mensagem por WhatsApp com o novo horário previsto e deixa o cliente confirmar ou pedir outro horário." },
      { titulo: "Envia o comprovante", texto: "Quando o motorista registra a entrega, envia o comprovante ao cliente sem que ele precise pedir." },
    ],
  },
  pasos: {
    es: [
      { titulo: "Recibe la ruta del día", texto: "Toma los pedidos que sale a repartir cada camión, con la dirección y la ventana horaria acordada para cada uno." },
      { titulo: "Sigue cada camión", texto: "Mientras reparte, compara su avance y el tráfico con lo que le falta de la ruta y recalcula cada hora de llegada." },
      { titulo: "Avisa antes del reclamo", texto: "Si una entrega va a llegar fuera de su ventana, avisa al cliente final con la nueva hora y el equipo lo ve en el tablero." },
      { titulo: "Cierra con la prueba de entrega", texto: "Cuando el pedido se entrega, el agente le manda al cliente la prueba de entrega." },
    ],
    en: [
      { titulo: "Takes the day’s routes", texto: "Loads the orders each truck is carrying, with the address and the time window agreed for each one." },
      { titulo: "Follows each truck", texto: "As it delivers, compares its progress and traffic with the rest of the route and recalculates every arrival time." },
      { titulo: "Warns before the complaint", texto: "If a delivery will miss its window, it messages the end customer with the new time, and the team sees it on the dashboard." },
      { titulo: "Closes with proof of delivery", texto: "Once the order is delivered, the agent sends the customer the proof of delivery." },
    ],
    pt: [
      { titulo: "Recebe a rota do dia", texto: "Carrega os pedidos que cada caminhão vai entregar, com o endereço e a janela de horário combinada para cada um." },
      { titulo: "Acompanha cada caminhão", texto: "Durante a entrega, compara o avanço e o trânsito com o que falta da rota e recalcula cada horário de chegada." },
      { titulo: "Avisa antes da reclamação", texto: "Se uma entrega vai ficar fora da janela, manda ao cliente final o novo horário, e a equipe vê tudo no painel." },
      { titulo: "Fecha com o comprovante", texto: "Quando o pedido é entregue, o agente envia ao cliente o comprovante de entrega." },
    ],
  },
} satisfies Caso;
