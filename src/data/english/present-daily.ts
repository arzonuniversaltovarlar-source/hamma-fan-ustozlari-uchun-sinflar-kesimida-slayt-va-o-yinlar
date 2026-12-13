import { QuizQuestion, TopicData } from '../../types/curriculum';

const presentSimpleQuiz: QuizQuestion[] = [
  {
    id: 'enp1',
    prompt: { uz: 'Toʻgʻri shaklni tanlang: «She ___ to school every morning.»', ru: 'Выберите форму глагола: «She ___ to school every morning.»', en: 'Choose the correct form: "She ___ to school every morning."' },
    options: [{ uz: 'walks', ru: 'walks', en: 'walks' }, { uz: 'walk', ru: 'walk', en: 'walk' }, { uz: 'walking', ru: 'walking', en: 'walking' }],
    correctIndex: 0,
    explanation: { uz: 'He / She / It bilan feʼlga -s/-es qoʻshiladi: She walks.', ru: 'С he/she/it к глаголу добавляется -s: She walks.', en: 'Third-person singular (she) adds -s: walks.' },
  },
  {
    id: 'enp2',
    prompt: { uz: 'Savol tuzing: «___ they like reading books?»', ru: 'Вставьте вспомогательный глагол: «___ they like reading books?»', en: 'Complete the question: "___ they like reading books?"' },
    options: [{ uz: 'Do', ru: 'Do', en: 'Do' }, { uz: 'Does', ru: 'Does', en: 'Does' }, { uz: 'Is', ru: 'Is', en: 'Is' }],
    correctIndex: 0,
    explanation: { uz: 'I, You, We, They bilan «Do» ishlatiladi.', ru: 'С местоимением they используется «Do».', en: 'Use "Do" with I / you / we / they.' },
  },
  {
    id: 'enp3',
    prompt: { uz: '«A giraffe has a very long ___»', ru: 'Закончите предложение: «A giraffe has a very long ___»', en: 'Complete: "A giraffe has a very long ___"' },
    options: [{ uz: 'neck', ru: 'neck', en: 'neck' }, { uz: 'wings', ru: 'wings', en: 'wings' }, { uz: 'fin', ru: 'fin', en: 'fin' }],
    correctIndex: 0,
    explanation: { uz: 'Giraffe — jirafa, uning boʻyni (neck) uzun.', ru: 'У жирафа длинная шея (neck).', en: 'Giraffes have a long neck.' },
  },
  {
    id: 'enp4',
    prompt: { uz: 'Inkor gapni toping: «My brother ___ play computer games at night.»', ru: 'Выберите отрицание: «My brother ___ play computer games at night.»', en: 'Choose the negative: "My brother ___ play games at night."' },
    options: [{ uz: 'doesn’t', ru: 'doesn’t', en: 'doesn’t' }, { uz: 'don’t', ru: 'don’t', en: 'don’t' }, { uz: 'aren’t', ru: 'aren’t', en: 'aren’t' }],
    correctIndex: 0,
    explanation: { uz: 'My brother = he, shuning uchun doesn’t ishlatiladi.', ru: 'My brother = he → используется doesn’t.', en: 'Singular subject "My brother" takes doesn’t.' },
  },
  {
    id: 'enp5',
    prompt: { uz: '«What time do you wake up?» savoliga qaysi javob toʻgʻri?', ru: 'Как ответить на вопрос «What time do you wake up?»?', en: 'Which reply fits "What time do you wake up?"?' },
    options: [{ uz: 'I wake up at 7 o’clock.', ru: 'I wake up at 7 o’clock.', en: 'I wake up at 7 o’clock.' }, { uz: 'I am blue.', ru: 'I am blue.', en: 'I am blue.' }, { uz: 'Yes, it is a dog.', ru: 'Yes, it is a dog.', en: 'Yes, it is a dog.' }],
    correctIndex: 0,
    explanation: { uz: 'I wake up at 7 o’clock — soat 7 da uygʻonaman.', ru: '«I wake up at 7 o’clock.» — Я просыпаюсь в 7 часов.', en: 'Give the time you wake up in Present Simple.' },
  },
  {
    id: 'enp6',
    prompt: { uz: 'Qaysi hayvon okeanda suzadi?', ru: 'Какое животное живёт в океане?', en: 'Which animal lives in the ocean?' },
    options: [{ uz: 'Dolphin 🐬', ru: 'Dolphin 🐬', en: 'Dolphin 🐬' }, { uz: 'Camel 🐪', ru: 'Camel 🐪', en: 'Camel 🐪' }, { uz: 'Eagle 🦅', ru: 'Eagle 🦅', en: 'Eagle 🦅' }],
    correctIndex: 0,
    explanation: { uz: 'Dolphin — delfin, dengiz jonivori.', ru: 'Dolphin (дельфин) живёт в океане.', en: 'Dolphins swim in the ocean.' },
  },
];

export const englishPresentTopic: TopicData = {
  id: 'en-present-daily',
  subjectId: 'english',
  grades: [3, 4, 5, 6],
  status: 'ready',
  title: { uz: 'Hayvonlar, kun tartibi va Present Simple', ru: 'Животные, распорядок дня и Present Simple (3–6 кл.)', en: 'Animals, Daily Routines & Present Simple (Grades 3–6)' },
  subtitle: { uz: '3–6-sinflar uchun kundalik odatlar, do/does va -s/-es qoʻshimchalari', ru: 'Повседневные действия, do/does и окончание -s для 3–6 классов', en: 'Daily habits, do/does questions & animal vocabulary' },
  keywords: { uz: ['ingliz tili', 'present simple', 'hayvonlar', 'do', 'does'], ru: ['английский', 'present simple', 'животные', 'распорядок'], en: ['english', 'present simple', 'animals', 'routines'] },
  slides: [
    {
      id: 'ep-s1',
      kind: 'title',
      title: { uz: 'Present Simple: Kundalik odatlar', ru: 'Время Present Simple', en: 'Present Simple for Everyday Habits' },
      body: { uz: 'Har kuni takrorlanadigan ishlar uchun: I wake up, we study, she plays, he reads.', ru: 'Для регулярных действий: I wake up, we study, she plays, he reads.', en: 'Use Present Simple for routines: I wake up, he reads, she walks.' },
      visual: 'english-grammar',
    },
    {
      id: 'ep-s2',
      kind: 'explanation',
      title: { uz: 'Do / Does va -s qoidasi', ru: 'Правило Do / Does и -s', en: 'The Do / Does & -s Rule' },
      body: { uz: 'I, You, We, They → feʼl oʻzgarishsiz (Do they play?). He, She, It → +s/+es (Does she play? She plays).', ru: 'I/You/We/They → Do + V1; He/She/It → Does + V1, в утверждении V1+s.', en: 'He/She/It takes -s in statements and uses Does in questions.' },
      visual: 'english-grammar',
    },
    {
      id: 'ep-s3',
      kind: 'summary',
      title: { uz: 'Ingliz tilida bellashamiz!', ru: 'Пора поиграть на английском!', en: 'Let’s practice English!' },
      body: { uz: 'Sharchalarni yoring, soʻzlar tuzing va mashinada poygalashing!', ru: 'Лопайте шарики, составляйте слова и обгоняйте соперников!', en: 'Pop balloons, build words, and race!' },
      visual: 'english-grammar',
    },
  ],
  games: [
    {
      id: 'ep-car',
      type: 'car-race',
      title: { uz: 'Moshina poygasi: Present Simple', ru: 'Гонка: Present Simple', en: 'Car race: Present Simple' },
      instruction: { uz: 'Toʻgʻri inglizcha shaklni birinchi boʻlib bosing!', ru: 'Первая команда с верным ответом вырывается вперёд!', en: 'First team color to pick right speeds up!' },
      quizQuestions: presentSimpleQuiz,
    },
    {
      id: 'ep-balloon',
      type: 'balloon-pop',
      title: { uz: 'Sharchani yor: Feʼllar', ru: 'Лопни шарик: Глаголы', en: 'Balloon pop: Verbs' },
      instruction: { uz: 'Toʻgʻri javob yozilgan sharchani yoring!', ru: 'Лопните шарик с правильным словом!', en: 'Pop the balloon with the right form!' },
      quizQuestions: presentSimpleQuiz,
    },
    {
      id: 'ep-word',
      type: 'word-builder',
      title: { uz: 'Inglizcha soʻz tuzing', ru: 'Соберите английское слово', en: 'Spell English words' },
      instruction: { uz: 'Harflarni ketma-ket bosib soʻzni tuzing!', ru: 'Нажимайте буквы по порядку!', en: 'Tap letters to build each English word!' },
      wordItems: [
        { id: 'epw1', word: 'TIGER', visualEmoji: '🐯', clue: { uz: 'Yoʻlbars — kuchli yirtqich', ru: 'Полосатый хищник', en: 'Striped wild cat' }, hint: { uz: 'T harfidan boshlanadi', ru: 'Начинается на T', en: 'Starts with T' }, explanation: { uz: 'TIGER — yoʻlbars.', ru: 'TIGER = тигр.', en: 'T-I-G-E-R.' } },
        { id: 'epw2', word: 'MORNING', visualEmoji: '🌅', clue: { uz: 'Tong payti', ru: 'Утро', en: 'Start of the day' }, hint: { uz: 'M harfidan boshlanadi', ru: 'Начинается на M', en: 'Starts with M' }, explanation: { uz: 'Good morning! — Xayrli tong!', ru: 'MORNING = утро.', en: 'M-O-R-N-I-N-G.' } },
        { id: 'epw3', word: 'SCHOOL', visualEmoji: '🏫', clue: { uz: 'Maktab', ru: 'Школа', en: 'Place where students learn' }, hint: { uz: 'S-C bilan boshlanadi', ru: 'Начинается на SC', en: 'Starts with SC' }, explanation: { uz: 'SCHOOL = maktab.', ru: 'SCHOOL = школа.', en: 'S-C-H-O-O-L.' } },
        { id: 'epw4', word: 'ALWAYS', visualEmoji: '⏰', clue: { uz: 'Har doim (100%)', ru: 'Всегда', en: '100% of the time' }, hint: { uz: 'A harfidan boshlanadi', ru: 'Начинается на A', en: 'Starts with A' }, explanation: { uz: 'ALWAYS = har doim.', ru: 'ALWAYS = всегда.', en: 'A-L-W-A-Y-S.' } },
        { id: 'epw5', word: 'FRIEND', visualEmoji: '🤝', clue: { uz: 'Doʻst', ru: 'Друг', en: 'Best buddy' }, hint: { uz: 'F harfidan boshlanadi', ru: 'Начинается на F', en: 'Starts with F' }, explanation: { uz: 'FRIEND = doʻst.', ru: 'FRIEND = друг.', en: 'F-R-I-E-N-D.' } },
        { id: 'epw6', word: 'OCEAN', visualEmoji: '🌊', clue: { uz: 'Katta okean', ru: 'Океан', en: 'Huge body of salt water' }, hint: { uz: 'O harfidan boshlanadi', ru: 'Начинается на O', en: 'Starts with O' }, explanation: { uz: 'OCEAN = okean.', ru: 'OCEAN = океан.', en: 'O-C-E-A-N.' } },
      ],
    },
  ],
};
