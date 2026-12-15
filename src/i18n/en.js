// Every text the player reads, in English. Same keys as pt-BR.js.
const en = {
  common: {
    close: 'Close',
  },
  institutional: {
    museum: 'Museu Paraense Emílio Goeldi',
    government: 'Brazilian Federal Government',
  },
  brand: {
    title: 'BEASTS',
    subtitle: 'Explore the amazing Brazilian creatures of the past in 3D',
  },
  loading: {
    label: 'Loading',
    playButton: 'PLAY',
    tapToStart: 'Tap to start',
  },
  start: {
    startButton: 'START',
    settingsButton: 'Settings',
    musicOffButton: 'Turn music off',
    musicOnButton: 'Turn music on',
  },
  languageModal: {
    title: 'Language',
    chooseLanguage: 'Choose language',
  },
  panel: {
    title: 'GRRR! Tap and reveal the beast!',
    trophyLocked: 'Trophy: see every creature to win it',
    trophyWon: 'Trophy won!',
    lockedCreature: 'Locked creature',
    newCreature: 'New creature! Tap to reveal',
  },
  idle: {
    title: 'Hey, is anyone there?',
    countdown: (seconds) => `The game will restart in ${seconds}...`,
    yesButton: 'YES',
    timerLabel: 'Time without touching the screen',
  },
  congratulations: {
    title: 'CONGRATULATIONS!',
    message: ['You completed BEASTS', 'and earned your trophy!'],
    collectButton: 'COLLECT',
    trophyLabel: "Champion's trophy",
  },
  creature: {
    backButton: 'BACK',
    modelComingSoon: '3D model coming soon!',
    modelCredit: (credit) => `3D model: ${credit}`,
    // Shown when BACK is tapped before enough curiosity points were opened.
    backLocked: {
      title: 'Hey, explorer!',
      text: (missing) =>
        missing === 1
          ? 'Just 1 more gray dot! Tap it to discover another secret of this beast and keep going to the trophy.'
          : `You haven't tapped the gray dots yet! Tap ${missing} of them to discover this beast's secrets and keep going to the trophy.`,
    },
  },
  curiosity: {
    pointLabel: (title) => `Fun fact: ${title}`,
    nextButton: 'Next fun fact',
    titles: {
      head: 'Head',
      body: 'Body',
      tail: 'Tail',
    },
    about: {
      head: 'the head',
      body: 'the body',
      tail: 'the tail',
    },
    placeholderText: (subject, about) =>
      `${subject}: sample text about ${about}, still to be reviewed by the museum.`,
  },
  // Translated from pt-BR.js; the same museum review applies.
  creatures: {
    smilodon: {
      name: 'Saber-toothed cat',
      subject: 'The saber-toothed cat',
      curiosities: {
        head: {
          title: 'Size and fossils',
          text: 'The saber-toothed cat (Smilodon populator) weighed up to 400 kg and stood about 1.2 m tall. Its first fossils were found in caves in Lagoa Santa (MG), Brazil.',
        },
        body: {
          title: 'How it lived',
          text: 'The saber-toothed cat waited in hiding and leaped onto its prey. It held the prey with its strong arms and only then bit the neck with its long teeth.',
        },
        tail: {
          title: 'Recent discovery',
          text: 'The saber-toothed cat also lived in Espírito Santo! In 2024, researchers from UFES and UFBA found its fossils in a cave in Castelo (ES), about 34,000 years old.',
        },
      },
    },
    doedicurus: {
      name: 'Ancient armadillo',
      subject: 'The ancient armadillo',
      curiosities: {
        head: {
          title: 'Size and fossils',
          text: 'The ancient armadillo (Doedicurus clavicaudatus) stood about 1.5 m tall and weighed up to 2 tons. In Brazil, there are fossils in Santa Vitória do Palmar (RS).',
        },
        body: {
          title: 'How it lived',
          text: "The ancient armadillo had a spiky club on its tail. Scientists think it used it to fight others of its kind, hitting the rival's shell.",
        },
        tail: {
          title: 'Recent discovery',
          text: 'The ancient armadillo was a glyptodont. In 2026, UFPE scientists found a new species of this family in a skull kept since the 1800s, from Lagoa Santa (MG).',
        },
      },
    },
    purussaurus: {
      name: 'Purussaurus',
      subject: 'The purussaurus',
      curiosities: {
        head: {
          title: 'Size and fossils',
          text: 'The purussaurus (Purussaurus brasiliensis) was up to 12 m long and weighed 5 to 8 tons. There are fossils in Brasileia (AC) and Boca do Acre (AM).',
        },
        body: {
          title: 'How it lived',
          text: 'The purussaurus was the top predator of the rivers and lakes of the ancient Amazon. Scientists estimate it needed to eat about 40 kg of food a day!',
        },
        tail: {
          title: 'Recent discovery',
          text: 'The purussaurus had one of the strongest bites of all time: about 7 tons of force! The calculation was made by Brazilian researchers.',
        },
      },
    },
    terrorBird: {
      name: 'Terror bird',
      subject: 'The terror bird',
      curiosities: {
        head: {
          title: 'Size and fossils',
          text: 'The Brazilian terror bird (Paraphysornis brasiliensis) stood 1.4 m tall at the hip and weighed about 180 kg. Its skeleton was found in Tremembé (SP).',
        },
        body: {
          title: 'How it lived',
          text: 'The terror bird could not fly. Since it was heavy, it probably hid and attacked by surprise, using its big hooked beak.',
        },
        tail: {
          title: 'Recent discovery',
          text: 'The terror bird may have lived until not so long ago. Brazilian researcher Herculano Alvarenga found a bone showing it only vanished at the end of the Ice Age.',
        },
      },
    },
    megatherium: {
      name: 'Giant sloth',
      subject: 'The giant sloth',
      curiosities: {
        head: {
          title: 'Size and fossils',
          text: 'The giant sloth (Megatherium americanum) was about 6 m long and weighed up to 4 tons. In Brazil, there are fossils in Caçapava do Sul (RS).',
        },
        body: {
          title: 'How it lived',
          text: 'The giant sloth lived on the ground, not in trees. It leaned on its tail and hind legs to stand up and pull down high branches with its claws.',
        },
        tail: {
          title: 'Recent discovery',
          text: 'The giant sloth lived alongside the first humans in Brazil! In Mato Grosso, scientists found pendants made from sloth bones, about 25,000 years old.',
        },
      },
    },
    titanoboa: {
      name: 'Titanoboa',
      subject: 'The titanoboa',
      curiosities: {
        head: {
          title: 'Size and fossils',
          text: 'The titanoboa (Titanoboa cerrejonensis) was about 13 m long and weighed more than 1 ton. Its fossils have only been found in Colombia, not in Brazil.',
        },
        body: {
          title: 'How it lived',
          text: 'The titanoboa was huge, but it ate mostly fish! It lived in rivers in a very hot place because, like every snake, it needed heat from its surroundings.',
        },
        tail: {
          title: 'Recent discovery',
          text: 'The titanoboa was not alone: in 2024, scientists found that another big snake, about 8 m long, lived in the same rivers.',
        },
      },
    },
  },
}

export default en
