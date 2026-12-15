// Every text the player reads, in Brazilian Portuguese.
// To add a language, copy this file (e.g. en.js), translate the values
// and register it in languages.js.
const ptBR = {
  common: {
    close: 'Fechar',
  },
  institutional: {
    museum: 'Museu Paraense Emílio Goeldi',
    government: 'Governo Federal',
  },
  brand: {
    title: 'BEASTS',
    subtitle: 'Explore as incríveis criaturas brasileiras do passado em 3D',
  },
  loading: {
    label: 'Carregando',
    playButton: 'JOGAR',
    tapToStart: 'Toque para começar',
  },
  start: {
    startButton: 'INICIAR',
    settingsButton: 'Configurações',
    musicOffButton: 'Desligar música',
    musicOnButton: 'Ligar música',
  },
  languageModal: {
    title: 'Idioma',
    chooseLanguage: 'Escolher idioma',
  },
  panel: {
    title: 'GRRR! Toque e revele a fera!',
    trophyLocked: 'Troféu: veja todas as criaturas para ganhar',
    trophyWon: 'Troféu conquistado!',
    lockedCreature: 'Criatura bloqueada',
    newCreature: 'Nova criatura! Toque para revelar',
  },
  idle: {
    title: 'Ei, tem alguém aí?',
    countdown: (seconds) => `O jogo vai recomeçar em ${seconds}...`,
    yesButton: 'SIM',
    timerLabel: 'Tempo sem tocar na tela',
  },
  congratulations: {
    title: 'PARABÉNS!',
    message: ['Você completou o BEASTS', 'e é digno(a) do seu troféu!'],
    collectButton: 'COLETAR',
    trophyLabel: 'Troféu de campeão',
  },
  creature: {
    backButton: 'VOLTAR',
    modelComingSoon: 'Modelo 3D em breve!',
    modelCredit: (credit) => `Modelo 3D: ${credit}`,
    // Shown when BACK is tapped before enough curiosity points were opened.
    backLocked: {
      title: 'Ei, curioso!',
      text: (missing) =>
        missing === 1
          ? 'Falta só 1 bolinha cinza! Toque nela para descobrir mais um segredo desta fera e seguir rumo ao troféu.'
          : `Você ainda não tocou nas bolinhas cinza! Toque em ${missing} delas para descobrir os segredos desta fera e seguir rumo ao troféu.`,
    },
  },
  curiosity: {
    pointLabel: (title) => `Curiosidade: ${title}`,
    nextButton: 'Próxima curiosidade',
    // Default titles of the three points. A creature can override title and
    // text under creatures.<id>.curiosities.<point>.
    titles: {
      head: 'Cabeça',
      body: 'Corpo',
      tail: 'Cauda',
    },
    // TEXTO DE EXEMPLO: placeholder until the museum sends reviewed facts.
    about: {
      head: 'a cabeça',
      body: 'o corpo',
      tail: 'a cauda',
    },
    // Every curiosity starts with the creature's name (`subject`).
    placeholderText: (subject, about) =>
      `${subject}: texto de exemplo sobre ${about}, que o museu ainda vai revisar.`,
  },
  // `subject` is how a text names the creature (article + name). Scientific
  // names are Latin, the same in every language.
  // Head point: size, weight and where fossils were found. Body point: a
  // behavior known from fossil studies (hunting, fighting, eating). Tail
  // point: a research finding, by Brazilian researchers when one exists.
  // Researched from public sources (Wikipedia, scientific papers, university news) on
  // 12/12/2026; estimates vary between sources. TO BE REVIEWED BY THE MUSEUM.
  creatures: {
    smilodon: {
      name: 'Tigre-dente-de-sabre',
      subject: 'O tigre-dente-de-sabre',
      curiosities: {
        head: {
          title: 'Tamanho e fósseis',
          text: 'O tigre-dente-de-sabre (Smilodon populator) pesava até 400 kg e tinha cerca de 1,2 m de altura. Seus primeiros fósseis foram achados em cavernas de Lagoa Santa (MG).',
        },
        body: {
          title: 'Como vivia',
          text: 'O tigre-dente-de-sabre esperava escondido e pulava na presa. Segurava ela com os braços fortes e só então mordia o pescoço com seus dentes longos.',
        },
        tail: {
          title: 'Descoberta recente',
          text: 'O tigre-dente-de-sabre também viveu no Espírito Santo! Em 2024, pesquisadores da UFES e da UFBA acharam seus fósseis numa caverna de Castelo (ES), com cerca de 34 mil anos.',
        },
      },
    },
    doedicurus: {
      name: 'Tatu antigo',
      subject: 'O tatu antigo',
      curiosities: {
        head: {
          title: 'Tamanho e fósseis',
          text: 'O tatu antigo (Doedicurus clavicaudatus) tinha cerca de 1,5 m de altura e pesava até 2 toneladas. No Brasil, há fósseis em Santa Vitória do Palmar (RS).',
        },
        body: {
          title: 'Como vivia',
          text: 'O tatu antigo tinha na cauda uma clava cheia de espinhos. Os cientistas acham que ele a usava para brigar com outros da sua espécie, batendo no casco do rival.',
        },
        tail: {
          title: 'Descoberta recente',
          text: 'O tatu antigo era um gliptodonte. Em 2026, cientistas da UFPE acharam uma nova espécie dessa família num crânio guardado desde o século 19, vindo de Lagoa Santa (MG).',
        },
      },
    },
    purussaurus: {
      name: 'Purussauro',
      subject: 'O purussauro',
      curiosities: {
        head: {
          title: 'Tamanho e fósseis',
          text: 'O purussauro (Purussaurus brasiliensis) media até 12 m de comprimento e pesava de 5 a 8 toneladas. Há fósseis em Brasileia (AC) e Boca do Acre (AM).',
        },
        body: {
          title: 'Como vivia',
          text: 'O purussauro era o maior predador dos rios e lagos da Amazônia antiga. Os cientistas calculam que ele precisava comer uns 40 kg de comida por dia!',
        },
        tail: {
          title: 'Descoberta recente',
          text: 'O purussauro tinha uma das mordidas mais fortes de todos os tempos: cerca de 7 toneladas de força! O cálculo foi feito por pesquisadores brasileiros.',
        },
      },
    },
    terrorBird: {
      name: 'Ave-do-terror',
      subject: 'A ave-do-terror',
      curiosities: {
        head: {
          title: 'Tamanho e fósseis',
          text: 'A ave-do-terror brasileira (Paraphysornis brasiliensis) tinha cerca de 1,4 m de altura até o quadril e pesava uns 180 kg. Seu esqueleto foi achado em Tremembé (SP).',
        },
        body: {
          title: 'Como vivia',
          text: 'A ave-do-terror não voava. Como era pesada, ela provavelmente ficava escondida e atacava de surpresa, usando seu bico grande e curvo.',
        },
        tail: {
          title: 'Descoberta recente',
          text: 'A ave-do-terror pode ter vivido até bem pouco tempo atrás. O pesquisador brasileiro Herculano Alvarenga achou um osso que mostra que ela sumiu só no fim da Era do Gelo.',
        },
      },
    },
    megatherium: {
      name: 'Preguiça-gigante',
      subject: 'A preguiça-gigante',
      curiosities: {
        head: {
          title: 'Tamanho e fósseis',
          text: 'A preguiça-gigante (Megatherium americanum) media cerca de 6 m de comprimento e pesava até 4 toneladas. No Brasil, há fósseis em Caçapava do Sul (RS).',
        },
        body: {
          title: 'Como vivia',
          text: 'A preguiça-gigante vivia no chão, não nas árvores. Ela se apoiava na cauda e nas patas de trás para ficar em pé e puxar galhos altos com as garras.',
        },
        tail: {
          title: 'Descoberta recente',
          text: 'A preguiça-gigante conviveu com os primeiros humanos do Brasil! Em Mato Grosso, cientistas acharam pingentes feitos com ossos de preguiça, de uns 25 mil anos.',
        },
      },
    },
    titanoboa: {
      name: 'Titanoboa',
      subject: 'A titanoboa',
      curiosities: {
        head: {
          title: 'Tamanho e fósseis',
          text: 'A titanoboa (Titanoboa cerrejonensis) media cerca de 13 m de comprimento e pesava mais de 1 tonelada. Seus fósseis só foram achados na Colômbia, não no Brasil.',
        },
        body: {
          title: 'Como vivia',
          text: 'A titanoboa era enorme, mas comia principalmente peixes! Vivia em rios de um lugar muito quente, porque, como toda cobra, precisava do calor do ambiente.',
        },
        tail: {
          title: 'Descoberta recente',
          text: 'A titanoboa não estava sozinha: em 2024, cientistas descobriram que outra cobra grande, de uns 8 metros, vivia nos mesmos rios que ela.',
        },
      },
    },
  },
}

export default ptBR
