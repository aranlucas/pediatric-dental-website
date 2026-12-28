/** Words for the first-visit rehearsal. Both languages share one shape, so a missing translation fails the type check. */

export type Language = "en" | "es"

export const stopIds = ["hello", "chair", "roar", "brush", "pause"] as const
export type StopId = (typeof stopIds)[number]

export const wishIds = ["explain", "tools", "break", "count", "quiet", "grownup", "comfort"] as const
export type WishId = (typeof wishIds)[number]

export const paths: Record<Language, string> = { en: "/first-visit", es: "/primera-visita" }

type Words = {
  title: string
  description: string
  back: string
  intro: string
  stamp: string
  stamped: string
  tryIt: string
  stops: Record<StopId, { title: string; story: string; tryIt: string }>
  done: string
  grownUps: string
  card: {
    skip: string
    heading: string
    intro: string
    title: string
    badge: string
    name: string
    legend: string
    wishes: Record<WishId, string>
    print: string
    privacy: string
  }
}

export const words: Record<Language, Words> = {
  en: {
    title: "My first visit",
    description:
      "Practice a first dentist visit with five jungle friends, then print a comfort card that tells the dentist what helps.",
    back: "Home",
    intro: "Going to the dentist soon? Practice with five jungle friends. Do what each one does, then stamp your paw!",
    stamp: "I did it!",
    stamped: "Stamped!",
    tryIt: "Your turn",
    stops: {
      hello: {
        title: "Say hello",
        story: "You might meet some new people. They want to meet you, too!",
        tryIt: "Stretch up tall like a giraffe and give a big wave.",
      },
      chair: {
        title: "Ride the chair",
        story: "The dentist’s chair might go up, go down and lean way back.",
        tryIt: "Lean back and wiggle all ten toes.",
      },
      roar: {
        title: "Open wide",
        story: "The dentist might count your teeth with a tiny mirror.",
        tryIt: "Open wide and show me your biggest ROAR!",
      },
      brush: {
        title: "Tickle, tickle",
        story: "A little brush might spin and hum. It can feel tickly and taste minty or sweet.",
        tryIt: "Hum like a toothbrush. Bzzzzzz!",
      },
      pause: {
        title: "Ask for a break",
        story: "Need a rest? You can always tell a grown-up. Raising your hand is a good signal to practice.",
        tryIt: "Raise your hand. Now take one slow, deep breath.",
      },
    },
    done: "You did it! All five paws are on your card.",
    grownUps:
      "For grown-ups: every office and every visit is a little different, so treat this as practice, not a schedule. Ask the dentist what your child’s visit will include.",
    card: {
      skip: "Skip to the comfort card",
      heading: "Make your comfort card",
      intro: "Pick the things that help you. Print your card, or show it on a phone when you arrive.",
      title: "My comfort card",
      badge: "Jungle Explorer",
      name: "My name",
      legend: "These things help me:",
      wishes: {
        explain: "Tell me what happens next",
        tools: "Show me the tools first",
        break: "Stop when I raise my hand",
        count: "Count out loud with me",
        quiet: "Warn me about loud sounds",
        grownup: "Keep my grown-up close",
        comfort: "Let me hold my toy or blanket",
      },
      print: "Print my card",
      privacy: "Your choices stay on this page. Nothing is sent or saved.",
    },
  },
  es: {
    title: "Mi primera visita",
    description:
      "Practica tu primera visita al dentista con cinco amigos de la selva e imprime una tarjeta que dice qué te ayuda.",
    back: "Inicio",
    intro:
      "¿Vas a ir pronto al dentista? Practica con cinco amigos de la selva. Haz lo que hace cada uno y pon tu huella.",
    stamp: "¡Ya lo hice!",
    stamped: "¡Listo!",
    tryIt: "Te toca",
    stops: {
      hello: {
        title: "Di hola",
        story: "Quizás conozcas a personas nuevas. ¡Ellas también quieren conocerte!",
        tryIt: "Estírate como una jirafa y saluda con la mano.",
      },
      chair: {
        title: "Sube a la silla",
        story: "La silla del dentista quizás suba, baje y se incline hacia atrás.",
        tryIt: "Recuéstate y mueve los diez dedos de los pies.",
      },
      roar: {
        title: "Abre la boca",
        story: "Quizás te cuenten los dientes con un espejito.",
        tryIt: "Abre bien la boca y haz tu RUGIDO más fuerte.",
      },
      brush: {
        title: "¡Qué cosquillas!",
        story: "Quizás un cepillito gire y zumbe. Puede hacer cosquillas y saber a menta o a algo dulce.",
        tryIt: "Zumba como un cepillo de dientes. ¡Bzzzzzz!",
      },
      pause: {
        title: "Pide un descanso",
        story: "¿Necesitas parar? Siempre puedes decírselo a un adulto. Levantar la mano es una buena señal para practicar.",
        tryIt: "Levanta la mano. Ahora respira hondo, muy despacio.",
      },
    },
    done: "¡Lo lograste! Tu tarjeta ya tiene las cinco huellas.",
    grownUps:
      "Para los adultos: cada consultorio y cada visita son un poco diferentes. Esto es una práctica, no un programa. Pregunten al dentista qué incluirá la visita.",
    card: {
      skip: "Ir a la tarjeta de ayuda",
      heading: "Haz tu tarjeta",
      intro: "Elige las cosas que te ayudan. Imprime tu tarjeta o muéstrala en un teléfono al llegar.",
      title: "Mi tarjeta de ayuda",
      badge: "Valiente de la selva",
      name: "Me llamo",
      legend: "Estas cosas me ayudan:",
      wishes: {
        explain: "Dime qué va a pasar",
        tools: "Muéstrame antes los instrumentos",
        break: "Detente cuando levante la mano",
        count: "Cuenta en voz alta conmigo",
        quiet: "Avísame si habrá ruidos fuertes",
        grownup: "Quiero a mi adulto cerca",
        comfort: "Déjame tener mi juguete o mi cobijita",
      },
      print: "Imprimir mi tarjeta",
      privacy: "Lo que elijas se queda en esta página. No se envía ni se guarda nada.",
    },
  },
}
