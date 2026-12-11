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
  },
  start: {
    startButton: 'INICIAR',
    settingsButton: 'Configurações',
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
    placeholderText: (about) =>
      `Texto de exemplo: aqui vai uma curiosidade sobre ${about} deste animal, revisada pelo museu.`,
  },
  creatures: {
    smilodon: { name: 'Tigre-dente-de-sabre' },
    doedicurus: { name: 'Tatu antigo' },
    purussaurus: { name: 'Purussauro' },
    terrorBird: { name: 'Ave-do-terror' },
    megatherium: { name: 'Preguiça-gigante' },
    titanoboa: { name: 'Titanoboa' },
  },
}

export default ptBR
