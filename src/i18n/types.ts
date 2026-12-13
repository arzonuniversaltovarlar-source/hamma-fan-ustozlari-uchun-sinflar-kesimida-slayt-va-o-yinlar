import { GameType } from '../types/curriculum';

export interface TranslationDict {
  appName: string;
  tagline: string;
  nav: {
    home: string;
    achievements: string;
    createTopic: string;
    back: string;
    allSubjects: string;
    visitorsAria: string;
  };
  controls: {
    language: string;
    theme: string;
    themes: {
      light: string;
      dark: string;
      workly: string;
    };
    soundOn: string;
    soundOff: string;
    whiteboardOn: string;
    whiteboardOff: string;
    fullscreenEnter: string;
    fullscreenExit: string;
  };
  home: {
    heroTitle: string;
    heroSubtitle: string;
    searchPlaceholder: string;
    searchButton: string;
    clearSearch: string;
    subjectsHeading: string;
    starsEarned: string;
    readyTopicsCount: string;
    teacherShortcutTitle: string;
    teacherShortcutDesc: string;
    teacherShortcutBtn: string;
    achievementsBtn: string;
    customTopicsHeading: string;
    visitorsLabel: string;
  };
  gradeStep: {
    chooseGrade: string;
    preschool: string;
    gradeLabel: string;
    gradeBadgePreschool: string;
    discoveryNote: string;
    gradeTips: {
      preschool: string;
      primary: string;
      middle: string;
      upper: string;
    };
  };
  topicStep: {
    whichTopic: string;
    inputPlaceholder: string;
    suggestedTopics: string;
    allGradeTopics: string;
    readyLabel: string;
    comingSoonLabel: string;
    discoveryLabel: string;
    noMatchTitle: string;
    noMatchDesc: string;
    similarTopics: string;
    createItYourself: string;
    openTopic: string;
    customBadge: string;
    slidesCount: string;
    gamesCount: string;
  };
  topicPage: {
    tabs: {
      slides: string;
      games: string;
    };
    startSlides: string;
    playGame: string;
    comingSoonNotice: string;
    comingSoonDesc: string;
    backToTopics: string;
    bestStars: string;
    recommendedForGrade: string;
  };
  slides: {
    slideOf: string;
    previous: string;
    next: string;
    readAloud: string;
    stopReading: string;
    tapToReveal: string;
    hideAnswer: string;
    drawMode: string;
    pen: string;
    eraser: string;
    clearDrawing: string;
    goToGames: string;
    kindLabels: {
      title: string;
      goal: string;
      explanation: string;
      example: string;
      fact: string;
      'mini-question': string;
      summary: string;
    };
  };
  games: {
    types: Record<GameType, string>;
    difficulty: {
      label: string;
      easy: string;
      medium: string;
      hard: string;
    };
    timerLabel: string;
    timerOn: string;
    timerOff: string;
    score: string;
    questionProgress: string;
    hint: string;
    hintTitle: string;
    check: string;
    submit: string;
    nextQuestion: string;
    tryAgain: string;
    retry: string;
    nextGame: string;
    exit: string;
    correctPraise: string[];
    gentleTryAgain: string;
    finishTitle: string;
    finishSubtitle: string;
    starsEarnedLabel: string;
    startGame: string;
    tapToPlaceHint: string;
    selectedLabel: string;
    trueBtn: string;
    falseBtn: string;
    swipeHint: string;
    clearWord: string;
    spinWheelBtn: string;
    spinning: string;
    questionsRemaining: string;
    teamA: string;
    teamB: string;
    roundLabel: string;
    winnerTeamA: string;
    winnerTeamB: string;
    winnerDraw: string;
    robotCommands: {
      forward: string;
      left: string;
      right: string;
      run: string;
      reset: string;
      undo: string;
      stepsLeft: string;
      hitWall: string;
      notAtGoal: string;
      reachedGoal: string;
    };
    fractionSelectSlices: string;
    fractionTarget: string;
    orderMoveUp: string;
    orderMoveDown: string;
    memoryMoves: string;
    pairsMatched: string;
    balloonPrompt: string;
    carRace: {
      youLabel: string;
      rivalLabel: string;
      speedLabel: string;
      turbo: string;
    };
    tugOfWar: {
      ropeStatus: string;
      pullLeft: string;
      pullRight: string;
      soloVsBot: string;
      twoTeams: string;
      youWonPull: string;
      botPulled: string;
    };
    snakeQuiz: {
      eatRightAnswer: string;
      hitWallOrWrong: string;
      lengthLabel: string;
    };
    buildHouse: {
      partsBuilt: string;
      partNames: string[];
      houseComplete: string;
    };
    strokeWriting: {
      stepLabel: string;
      elementsTitle: string;
      animateBtn: string;
      clearBtn: string;
      checkBtn: string;
      tracePrompt: string;
      elementQuizPrompt: string;
      modeTrace: string;
      modeElements: string;
      goodTrace: string;
      needMoreStroke: string;
    };
    meteorBlast: {
      shieldLabel: string;
      waveLabel: string;
      fireHint: string;
      blastHit: string;
      shieldHit: string;
    };
    numberBingo: {
      targetPrompt: string;
      bingoCall: string;
      linesLabel: string;
      claimedBy: string;
    };
    scaleBalance: {
      leftPan: string;
      rightPan: string;
      balanced: string;
      tipLeft: string;
      tipRight: string;
      pickWeight: string;
    };
    reactionBalance: {
      reactantsLabel: string;
      productsLabel: string;
      atomBalanceLabel: string;
      balancedStatus: string;
      unbalancedStatus: string;
      checkBtn: string;
      pickCoeff: string;
    };
    compareOps: {
      pickSign: string;
      leftSide: string;
      rightSide: string;
      equalHint: string;
    };
    planetOrder: {
      sunTitle: string;
      orbitHint: string;
      checkOrder: string;
      clearOrder: string;
      availableBodies: string;
      slotLabel: string;
      wrongSlotHint: string;
    };
    teamSetup: {
      title: string;
      subtitle: string;
      soloLabel: string;
      teamsUnit: string;
      teamDefaultNames: string[];
      startBtn: string;
      changeTeamsBtn: string;
      activeTurn: string;
      firstWinsHint: string;
      podiumTitle: string;
      musicOn: string;
      musicOff: string;
    };
  };
  mascot: {
    name: string;
    homeGreeting: string;
    gradeGreeting: string;
    topicGreeting: string;
    slideTip: string;
    gameEncouragement: string;
    celebration: string;
  };
  achievements: {
    title: string;
    subtitle: string;
    totalStars: string;
    completedTopics: string;
    gamesPlayed: string;
    badgesTitle: string;
    topicsHistoryTitle: string;
    noCompletedYet: string;
    resetButton: string;
    resetConfirmTitle: string;
    resetConfirmDesc: string;
    resetConfirmYes: string;
    resetConfirmCancel: string;
    badges: {
      firstStar: { title: string; desc: string };
      starCollector: { title: string; desc: string };
      topicMaster: { title: string; desc: string };
      gameExplorer: { title: string; desc: string };
      teacherCreator: { title: string; desc: string };
    };
  };
  create: {
    title: string;
    subtitle: string;
    manualTab: string;
    jsonTab: string;
    importExportTitle: string;
    exportBtn: string;
    importBtn: string;
    topicNameLabel: string;
    topicNamePlaceholder: string;
    subjectLabel: string;
    gradeLabel: string;
    questionsHeading: string;
    minQuestionsNote: string;
    questionLabel: string;
    correctAnswerLabel: string;
    wrongAnswersLabel: string;
    wrongAnswersHint: string;
    explanationLabel: string;
    addQuestionBtn: string;
    removeQuestionBtn: string;
    saveTopicBtn: string;
    updateTopicBtn: string;
    savedTopicsHeading: string;
    editBtn: string;
    deleteBtn: string;
    openCreatedBtn: string;
    jsonFormatTitle: string;
    jsonFormatDesc: string;
    jsonPlaceholder: string;
    parseJsonBtn: string;
    errors: {
      titleRequired: string;
      needSixQuestions: string;
      emptyQuestionOrAnswer: string;
      invalidJson: string;
      jsonSchemaError: string;
      importError: string;
    };
    savedSuccess: string;
    deletedSuccess: string;
    languageNotice: string;
    autoGeneratedGamesNote: string;
  };
}
