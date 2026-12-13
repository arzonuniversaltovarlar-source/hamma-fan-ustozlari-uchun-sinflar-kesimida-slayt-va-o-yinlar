import { QuizQuestion, TopicData } from '../../types/curriculum';

const upperEnglishQuiz: QuizQuestion[] = [
  {
    id: 'etq1',
    prompt: { uz: 'Toʻgʻri zamonni tanlang: «By the time we arrived, the movie ___ already ___.»', ru: 'Выберите форму: «By the time we arrived, the movie ___ already ___.»', en: 'Complete: "By the time we arrived, the movie ___ already ___."' },
    options: [{ uz: 'had / started', ru: 'had / started', en: 'had / started' }, { uz: 'has / start', ru: 'has / start', en: 'has / start' }, { uz: 'will / started', ru: 'will / started', en: 'will / started' }],
    correctIndex: 0,
    explanation: { uz: 'Oʻtmishdagi boshqa voqeadan OLDIN sodir boʻlgan ish uchun Past Perfect (had + V3) ishlatiladi.', ru: 'Past Perfect (had + V3) показывает действие раньше другого события в прошлом.', en: 'Past Perfect (had + V3) describes the earlier past action.' },
  },
  {
    id: 'etq2',
    prompt: { uz: '1st Conditionalni toʻldiring: «If it ___ tomorrow, we will stay indoors.»', ru: 'Закончите 1st Conditional: «If it ___ tomorrow, we will stay indoors.»', en: 'Complete 1st Conditional: "If it ___ tomorrow, we will stay indoors."' },
    options: [{ uz: 'rains', ru: 'rains', en: 'rains' }, { uz: 'will rain', ru: 'will rain', en: 'will rain' }, { uz: 'rained', ru: 'rained', en: 'rained' }],
    correctIndex: 0,
    explanation: { uz: 'If qismida kelasi zamon (will) emas, Present Simple ishlatiladi: If it rains.', ru: 'После «If» в 1st Conditional используется Present Simple: rains.', en: 'Never put "will" inside the if-clause of a 1st conditional.' },
  },
  {
    id: 'etq3',
    prompt: { uz: 'Passive Voice (Majhul nisbat) qaysi gapda?', ru: 'Какое предложение написано в страдательном залоге (Passive Voice)?', en: 'Which sentence is in the Passive Voice?' },
    options: [
      { uz: 'This bridge was built in 1998.', ru: 'This bridge was built in 1998.', en: 'This bridge was built in 1998.' },
      { uz: 'Engineers built this bridge.', ru: 'Engineers built this bridge.', en: 'Engineers built this bridge.' },
      { uz: 'They are building a road.', ru: 'They are building a road.', en: 'They are building a road.' },
    ],
    correctIndex: 0,
    explanation: { uz: '«was + V3 (built)» — Passive Voice shakli.', ru: 'Конструкция «be + V3» (was built) — Passive Voice.', en: '"was built" uses be + past participle.' },
  },
  {
    id: 'etq4',
    prompt: { uz: 'Qaysi modal feʼl kuchli maslahat beradi?', ru: 'Какой модальный глагол даёт совет («следует»)?', en: 'Which modal verb expresses advice ("it’s a good idea")?' },
    options: [{ uz: 'should', ru: 'should', en: 'should' }, { uz: 'might', ru: 'might', en: 'might' }, { uz: 'couldn’t', ru: 'couldn’t', en: 'couldn’t' }],
    correctIndex: 0,
    explanation: { uz: 'You should revise before the test — maslahat.', ru: 'Should — совет или рекомендация.', en: '"should" gives helpful advice.' },
  },
  {
    id: 'etq5',
    prompt: { uz: '«I ___ never ___ Samarkand yet.» (hayotiy tajriba)', ru: 'Закончите предложение о жизненном опыте: «I ___ never ___ Samarkand.»', en: 'Complete life experience: "I ___ never ___ to Bukhara."' },
    options: [{ uz: 'have / been', ru: 'have / been', en: 'have / been' }, { uz: 'did / been', ru: 'did / been', en: 'did / been' }, { uz: 'am / be', ru: 'am / be', en: 'am / be' }],
    correctIndex: 0,
    explanation: { uz: 'Hayotiy tajriba uchun Present Perfect: have/has + V3 (have been).', ru: 'Present Perfect: have/has + V3.', en: 'Use Present Perfect (have + been) for life experience.' },
  },
  {
    id: 'etq6',
    prompt: { uz: '«Although he was tired, he finished the project.» Bu yerda «Although» nimani bildiradi?', ru: 'Что означает союз «Although» в этом предложении?', en: 'What does "Although" express here?' },
    options: [{ uz: 'Garchi / -ga qaramay (qarama-qarshilik)', ru: 'Хотя (уступка/контраст)', en: 'Contrast ("even though")' }, { uz: 'Sabab (chunki)', ru: 'Причину', en: 'Reason' }, { uz: 'Vaqt (qachonki)', ru: 'Время', en: 'Time' }],
    correctIndex: 0,
    explanation: { uz: 'Although = garchi … boʻlsa ham.', ru: 'Although = «хотя».', en: 'Although introduces a contrasting idea.' },
  },
];

export const englishUpperTopic: TopicData = {
  id: 'en-tenses-syntax',
  subjectId: 'english',
  grades: [7, 8, 9],
  status: 'ready',
  title: { uz: 'Zamonlar, Conditionals va Passive Voice', ru: 'Времена, условные предложения и Passive Voice (7–9 кл.)', en: 'Tenses, Conditionals & Passive Voice (Grades 7–9)' },
  subtitle: { uz: '7–9-sinflar uchun Present Perfect, Past Perfect, Modallar va shart gaplar', ru: 'Грамматика 7–9 классов: Perfect, модальные глаголы и 1st/2nd Conditional', en: 'Perfect tenses, modals, passive voice & conditional clauses' },
  keywords: { uz: ['ingliz tili', 'zamonlar', 'passive voice', 'conditional', '9-sinf'], ru: ['времена', 'английский', 'passive', 'conditional'], en: ['english grammar', 'perfect tenses', 'conditionals', 'passive voice'] },
  slides: [
    {
      id: 'et-s1',
      kind: 'title',
      title: { uz: 'Ingliz tili grammatikasi: 7–9-sinf', ru: 'Продвинутая грамматика английского (7–9 кл.)', en: 'Upper-Grade English Grammar' },
      body: { uz: 'Present Perfect vs Past Simple, First Conditional (If + Present, will + V1) va Passive Voice tuzilmalari.', ru: 'Present Perfect, Past Simple, условные предложения с «If» и страдательный залог.', en: 'Master Perfect aspects, Conditionals, Modals, and Passive structures.' },
      visual: 'english-grammar',
    },
    {
      id: 'et-s2',
      kind: 'explanation',
      title: { uz: '1st Conditional & Passive Formula', ru: 'Формулы Conditional и Passive', en: 'Key Formulas' },
      body: { uz: 'If + V1/Vs, will + V1 (real kelajak). Passive: am/is/are/was/were + V3.', ru: 'If + Present Simple, will + V1. Passive: be + V3.', en: '1st Conditional: If + Present, will + V1. Passive: be + Past Participle (V3).' },
      visual: 'english-grammar',
    },
    {
      id: 'et-s3',
      kind: 'summary',
      title: { uz: 'Endi jamoaviy poyga!', ru: 'К командной викторине!', en: 'Time for the grammar battle!' },
      body: { uz: 'Har bir gapni tez va aniq tahlil qilib jamoangizga ball keltiring!', ru: 'Определите верную грамматическую форму быстрее всех!', en: 'Spot the exact form first to win points!' },
      visual: 'english-grammar',
    },
  ],
  games: [
    {
      id: 'et-car',
      type: 'car-race',
      title: { uz: 'Moshina poygasi: Zamonlar', ru: 'Гонка: Времена и залоги', en: 'Car race: English grammar' },
      instruction: { uz: 'Toʻgʻri variantni birinchi bosgan jamoa oldinga chiqadi!', ru: 'Первая команда с верным ответом ускоряется!', en: 'First team color to answer boosts ahead!' },
      quizQuestions: upperEnglishQuiz,
    },
    {
      id: 'et-tug',
      type: 'tug-of-war',
      title: { uz: 'Arqon tortish: Conditionals', ru: 'Перетягивание каната: Грамматика', en: 'Tug of war: English syntax' },
      instruction: { uz: 'Savolga toʻgʻri javob berib arqonni torting!', ru: 'Ответьте первым и перетяните канат!', en: 'Answer first to pull the rope!' },
      quizQuestions: upperEnglishQuiz,
    },
    {
      id: 'et-team',
      type: 'team-battle',
      title: { uz: 'Jamoaviy bellashuv: 7–9-sinf', ru: 'Командный бой: 7–9 класс', en: 'Team battle: Grades 7–9' },
      instruction: { uz: '5 tagacha jamoa doskada bellashadi!', ru: 'До 5 команд одновременно!', en: 'Up to 5 teams race simultaneously!' },
      quizQuestions: upperEnglishQuiz,
    },
  ],
};
