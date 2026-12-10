// La página de Izrastzoff (ver Caso en src/data/proyectos.ts).
import type { Caso } from "../proyectos";

export default {
  desafio: {
    es: [
      "Mucha gente busca propiedades en su tiempo libre: ve un aviso en un portal inmobiliario o un cartel en un edificio por la noche o el fin de semana, y llama en ese momento. En Izrastzoff, buena parte de esas llamadas entra cuando la oficina ya cerró y no hay nadie para atenderlas.",
      "Si nadie atiende, quien llama no suele esperar: prueba con otra inmobiliaria que tenga algo parecido. Y en la oficina, al día siguiente queda, como mucho, un número en la lista de llamadas perdidas, sin nombre y sin saber qué propiedad le interesaba, qué estaba buscando ni cuándo convenía volver a llamarlo.",
    ],
    en: [
      "Many people look for property in their free time: they see a listing online or a sign on a building in the evening or on the weekend, and call right then. At Izrastzoff, a good share of those calls come in after the office has closed, with no one there to answer them.",
      "If nobody picks up, the caller usually doesn’t wait: they try another agency with something similar. And at the office, the next day there’s at best a number in the missed calls list, with no name and no way of knowing which property they wanted, what they were looking for or when to call them back.",
    ],
    pt: [
      "Muita gente procura imóvel no tempo livre: vê um anúncio num portal imobiliário ou uma placa num prédio à noite ou no fim de semana e liga na hora. Na Izrastzoff, boa parte dessas ligações chega quando o escritório já fechou e não há ninguém para atender.",
      "Se ninguém atende, quem liga não costuma esperar: tenta outra imobiliária que tenha algo parecido. E no escritório, no dia seguinte sobra, no máximo, um número na lista de chamadas perdidas, sem nome e sem saber qual imóvel interessava à pessoa, o que ela procurava nem quando valia a pena retornar.",
    ],
  },
  solucion: {
    es: [
      "Un agente de voz con IA que atiende las llamadas que entran fuera de horario. Saluda en nombre de Izrastzoff, conversa con quien llama y le pregunta lo necesario: qué propiedad le interesa o qué está buscando, su nombre, su teléfono y su mail. Antes de terminar la llamada, confirma los datos y le avisa que el equipo lo va a contactar.",
      "Apenas termina la llamada, el equipo recibe un mail con todo lo que se habló: los datos de contacto, la consulta y un resumen de la conversación. Al día siguiente, cada consulta ya está anotada y se puede devolver la llamada sabiendo de qué se trata. Además, en el panel del agente, el equipo ve las llamadas recibidas día a día.",
    ],
    en: [
      "An AI voice agent that answers the calls that come in after hours. It greets callers on behalf of Izrastzoff, talks with them and asks what it needs to know: which property they’re interested in or what they’re looking for, their name, phone number and email. Before ending the call, it confirms the details and lets them know the team will get in touch.",
      "As soon as the call ends, the team gets an email with everything that was said: the contact details, the inquiry and a summary of the conversation. The next day, every inquiry is already written down, and the team can call back knowing what it’s about. The agent’s dashboard also shows the team the calls received day by day.",
    ],
    pt: [
      "Um agente de voz com IA que atende as ligações que chegam fora do horário. Ele cumprimenta em nome da Izrastzoff, conversa com quem liga e pergunta o necessário: qual imóvel interessa ou o que a pessoa procura, nome, telefone e e-mail. Antes de encerrar a ligação, confirma os dados e avisa que a equipe vai entrar em contato.",
      "Assim que a ligação termina, a equipe recebe um e-mail com tudo o que foi falado: os dados de contato, a consulta e um resumo da conversa. No dia seguinte, cada consulta já está anotada e dá para retornar a ligação sabendo do que se trata. No painel do agente, a equipe também vê as ligações recebidas dia a dia.",
    ],
  },
  capacidades: {
    es: [
      { titulo: "Atiende fuera de horario", texto: "Por la noche, los fines de semana y los feriados, atiende las llamadas que entran cuando la oficina está cerrada." },
      { titulo: "Conversa con quien llama", texto: "Escucha la consulta y hace las preguntas necesarias para entender qué propiedad le interesa y qué está buscando." },
      { titulo: "Toma los datos completos", texto: "Pide nombre, teléfono y mail, y los repite para confirmarlos antes de terminar la llamada." },
      { titulo: "Manda todo por mail", texto: "El equipo recibe los datos, la consulta y un resumen de cada llamada, listos para devolverla." },
    ],
    en: [
      { titulo: "Answers after hours", texto: "At night, on weekends and on holidays, it answers the calls that come in while the office is closed." },
      { titulo: "Talks with the caller", texto: "Listens to the inquiry and asks the right questions to understand which property they want and what they’re looking for." },
      { titulo: "Takes complete details", texto: "Asks for name, phone number and email, and reads them back to confirm before ending the call." },
      { titulo: "Emails everything", texto: "The team receives the details, the inquiry and a summary of each call, ready to call back." },
    ],
    pt: [
      { titulo: "Atende fora do horário", texto: "À noite, nos fins de semana e nos feriados, atende as ligações que chegam com o escritório fechado." },
      { titulo: "Conversa com quem liga", texto: "Escuta a consulta e faz as perguntas necessárias para entender qual imóvel interessa e o que a pessoa procura." },
      { titulo: "Anota os dados completos", texto: "Pede nome, telefone e e-mail e repete tudo para confirmar antes de encerrar a ligação." },
      { titulo: "Envia tudo por e-mail", texto: "A equipe recebe os dados, a consulta e um resumo de cada ligação, prontos para retornar." },
    ],
  },
  pasos: {
    es: [
      { titulo: "Atiende la llamada", texto: "Cuando la oficina está cerrada, el agente atiende las llamadas que entran a la línea de la inmobiliaria." },
      { titulo: "Entiende la consulta", texto: "Conversa con quien llama y le pregunta qué propiedad le interesa y qué necesita saber." },
      { titulo: "Toma sus datos", texto: "Le pide su nombre, su teléfono y su mail, y se los confirma antes de despedirse." },
      { titulo: "Le avisa al equipo", texto: "Manda por mail todo lo que se habló, para que el equipo devuelva la llamada apenas abre la oficina." },
    ],
    en: [
      { titulo: "Answers the call", texto: "When the office is closed, the agent answers the calls that come in on the agency’s line." },
      { titulo: "Understands the inquiry", texto: "Talks with the caller and asks which property they’re calling about and what they need to know." },
      { titulo: "Takes their details", texto: "Asks for their name, phone number and email, and confirms them before saying goodbye." },
      { titulo: "Lets the team know", texto: "Emails everything from the conversation, so the team can call back as soon as the office opens." },
    ],
    pt: [
      { titulo: "Atende a ligação", texto: "Com o escritório fechado, o agente atende as ligações que chegam na linha da imobiliária." },
      { titulo: "Entende a consulta", texto: "Conversa com quem liga e pergunta qual é o imóvel e o que a pessoa quer saber." },
      { titulo: "Anota os dados", texto: "Pede nome, telefone e e-mail e confirma tudo antes de se despedir." },
      { titulo: "Avisa a equipe", texto: "Envia por e-mail tudo o que foi conversado, para a equipe retornar assim que o escritório abre." },
    ],
  },
} satisfies Caso;
