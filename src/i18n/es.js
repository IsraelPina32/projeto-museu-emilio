// Every text the player reads, in Spanish. Same keys as pt-BR.js.
const es = {
  common: {
    close: 'Cerrar',
  },
  institutional: {
    museum: 'Museu Paraense Emílio Goeldi',
    government: 'Gobierno Federal de Brasil',
  },
  brand: {
    title: 'BEASTS',
    subtitle: 'Explora las increíbles criaturas brasileñas del pasado en 3D',
  },
  loading: {
    label: 'Cargando',
    playButton: 'JUGAR',
    tapToStart: 'Toca para empezar',
  },
  start: {
    startButton: 'INICIAR',
    settingsButton: 'Ajustes',
    musicOffButton: 'Apagar música',
    musicOnButton: 'Encender música',
  },
  languageModal: {
    title: 'Idioma',
    chooseLanguage: 'Elegir idioma',
  },
  panel: {
    title: '¡GRRR! ¡Toca y descubre la fiera!',
    trophyLocked: 'Trofeo: mira todas las criaturas para ganarlo',
    trophyWon: '¡Trofeo ganado!',
    lockedCreature: 'Criatura bloqueada',
    newCreature: '¡Nueva criatura! Toca para descubrirla',
  },
  idle: {
    title: 'Oye, ¿hay alguien ahí?',
    countdown: (seconds) => `El juego se reiniciará en ${seconds}...`,
    yesButton: 'SÍ',
    timerLabel: 'Tiempo sin tocar la pantalla',
  },
  congratulations: {
    title: '¡FELICIDADES!',
    message: ['Completaste BEASTS', '¡y ganaste tu trofeo!'],
    collectButton: 'RECOGER',
    trophyLabel: 'Trofeo de campeón',
  },
  creature: {
    backButton: 'VOLVER',
    modelComingSoon: '¡Modelo 3D muy pronto!',
    modelCredit: (credit) => `Modelo 3D: ${credit}`,
    // Shown when BACK is tapped before enough curiosity points were opened.
    backLocked: {
      title: '¡Oye, curioso!',
      text: (missing) =>
        missing === 1
          ? '¡Solo falta 1 bolita gris! Tócala para descubrir otro secreto de esta fiera y seguir hacia el trofeo.'
          : `¡Todavía no tocaste las bolitas grises! Toca ${missing} de ellas para descubrir los secretos de esta fiera y seguir hacia el trofeo.`,
    },
  },
  curiosity: {
    pointLabel: (title) => `Curiosidad: ${title}`,
    nextButton: 'Siguiente curiosidad',
    titles: {
      head: 'Cabeza',
      body: 'Cuerpo',
      tail: 'Cola',
    },
    about: {
      head: 'la cabeza',
      body: 'el cuerpo',
      tail: 'la cola',
    },
    placeholderText: (subject, about) =>
      `${subject}: texto de ejemplo sobre ${about}, que el museo todavía revisará.`,
  },
  // Translated from pt-BR.js; the same museum review applies.
  creatures: {
    smilodon: {
      name: 'Tigre dientes de sable',
      subject: 'El tigre dientes de sable',
      curiosities: {
        head: {
          title: 'Tamaño y fósiles',
          text: 'El tigre dientes de sable (Smilodon populator) pesaba hasta 400 kg y medía cerca de 1,2 m de alto. Sus primeros fósiles se hallaron en cuevas de Lagoa Santa (MG).',
        },
        body: {
          title: 'Cómo vivía',
          text: 'El tigre dientes de sable esperaba escondido y saltaba sobre su presa. La sujetaba con sus brazos fuertes y solo entonces mordía el cuello con sus dientes largos.',
        },
        tail: {
          title: 'Descubrimiento reciente',
          text: '¡El tigre dientes de sable también vivió en Espírito Santo! En 2024, la UFES y la UFBA hallaron sus fósiles en una cueva de Castelo (ES), de unos 34 mil años.',
        },
      },
    },
    doedicurus: {
      name: 'Armadillo antiguo',
      subject: 'El armadillo antiguo',
      curiosities: {
        head: {
          title: 'Tamaño y fósiles',
          text: 'El armadillo antiguo (Doedicurus clavicaudatus) medía cerca de 1,5 m de alto y pesaba hasta 2 toneladas. En Brasil hay fósiles en Santa Vitória do Palmar (RS).',
        },
        body: {
          title: 'Cómo vivía',
          text: 'El armadillo antiguo tenía en la cola una maza llena de púas. Los científicos creen que la usaba para pelear con otros de su especie, golpeando el caparazón del rival.',
        },
        tail: {
          title: 'Descubrimiento reciente',
          text: 'El armadillo antiguo era un gliptodonte. En 2026, la UFPE describió un nuevo gliptodonte con un cráneo hallado en Lagoa Santa (MG) en el siglo 19.',
        },
      },
    },
    purussaurus: {
      name: 'Purussaurio',
      subject: 'El purussaurio',
      curiosities: {
        head: {
          title: 'Tamaño y fósiles',
          text: 'El purussaurio (Purussaurus brasiliensis) medía hasta 12 m de largo y pesaba de 5 a 8 toneladas. Hay fósiles en Brasileia (AC) y Boca do Acre (AM).',
        },
        body: {
          title: 'Cómo vivía',
          text: 'El purussaurio era el mayor depredador de los ríos y lagos de la antigua Amazonía. ¡Los científicos calculan que necesitaba comer unos 40 kg de comida al día!',
        },
        tail: {
          title: 'Descubrimiento reciente',
          text: 'El purussaurio tenía una de las mordidas más fuertes de todos los tiempos: ¡cerca de 7 toneladas de fuerza! El cálculo lo hicieron investigadores brasileños.',
        },
      },
    },
    terrorBird: {
      name: 'Ave del terror',
      subject: 'El ave del terror',
      curiosities: {
        head: {
          title: 'Tamaño y fósiles',
          text: 'El ave del terror brasileña (Paraphysornis brasiliensis) medía cerca de 1,4 m hasta la cadera y pesaba unos 180 kg. Su esqueleto se halló en Tremembé (SP).',
        },
        body: {
          title: 'Cómo vivía',
          text: 'El ave del terror no volaba. Como era pesada, probablemente se escondía y atacaba por sorpresa, usando su pico grande y curvo.',
        },
        tail: {
          title: 'Descubrimiento reciente',
          text: 'El ave del terror pudo vivir hasta hace poco. El brasileño Herculano Alvarenga halló un hueso que muestra que desapareció solo al final de la Edad de Hielo.',
        },
      },
    },
    megatherium: {
      name: 'Perezoso gigante',
      subject: 'El perezoso gigante',
      curiosities: {
        head: {
          title: 'Tamaño y fósiles',
          text: 'El perezoso gigante (Megatherium americanum) medía cerca de 6 m de largo y pesaba hasta 4 toneladas. En Brasil hay fósiles en Caçapava do Sul (RS).',
        },
        body: {
          title: 'Cómo vivía',
          text: 'El perezoso gigante vivía en el suelo, no en los árboles. Se apoyaba en la cola y las patas traseras para ponerse de pie y bajar ramas altas con sus garras.',
        },
        tail: {
          title: 'Descubrimiento reciente',
          text: '¡El perezoso gigante convivió con los primeros humanos de Brasil! En Mato Grosso, científicos hallaron colgantes hechos con huesos de perezoso, de unos 25 mil años.',
        },
      },
    },
    titanoboa: {
      name: 'Titanoboa',
      subject: 'La titanoboa',
      curiosities: {
        head: {
          title: 'Tamaño y fósiles',
          text: 'La titanoboa (Titanoboa cerrejonensis) medía cerca de 13 m de largo y pesaba más de 1 tonelada. Sus fósiles solo se hallaron en Colombia, no en Brasil.',
        },
        body: {
          title: 'Cómo vivía',
          text: '¡La titanoboa era enorme, pero comía sobre todo peces! Vivía en ríos de un lugar muy caluroso porque, como toda serpiente, necesitaba el calor del ambiente.',
        },
        tail: {
          title: 'Descubrimiento reciente',
          text: 'La titanoboa no estaba sola: en 2024, científicos descubrieron que otra serpiente grande, de unos 8 m, vivía en los mismos ríos que ella.',
        },
      },
    },
  },
}

export default es
