import { QuizQuestion, TopicData } from '../../types/curriculum';

const holidaysAnimalsQuiz: QuizQuestion[] = [
  {
    id: 'rg2ha1',
    prompt: { uz: 'Bahor bayrami «Навруз»ning asosiy milliy taomi qaysi?', ru: 'Какое главное угощение готовят на весенний праздник Навруз?', en: 'Which traditional dish is celebrated on Навруз?' },
    options: [
      { uz: 'Сумаляк (Sumalak)', ru: 'Сумаляк', en: 'Сумаляк (Sumalak)' },
      { uz: 'Снеговик', ru: 'Снеговик', en: 'Снеговик' },
      { uz: 'Портфель', ru: 'Портфель', en: 'Портфель' },
    ],
    correctIndex: 0,
    explanation: { uz: 'Навруз — bahor va yangilanish bayrami; uning ramzi — sumalak (сумаляк)!', ru: 'На Навруз варят вкусный и целебный сумаляк.', en: 'Sumalak is the signature spring dish of Navruz!' },
  },
  {
    id: 'rg2ha2',
    prompt: { uz: '«Масленица» bayramida qanday quyoshsimon taom pishiriladi?', ru: 'Что символизирует солнце и пекут на праздник Масленица?', en: 'What sun-shaped food is baked during Масленица?' },
    options: [
      { uz: 'Блины (Quymoq / Blini)', ru: 'Блины', en: 'Блины (pancakes)' },
      { uz: 'Арбузы', ru: 'Арбузы', en: 'Арбузы' },
      { uz: 'Морковь', ru: 'Морковь', en: 'Морковь' },
    ],
    correctIndex: 0,
    explanation: { uz: 'Масленицада issiq va dumaloq «блины» pishirib, qish bilan xayrlashiladi.', ru: 'На Масленицу пекут румяные блины — символ весеннего солнца.', en: 'Golden pancakes (блины) symbolize the spring sun!' },
  },
  {
    id: 'rg2ha3',
    prompt: { uz: '«Мамин праздник» (8 Марта) qachon nishonlanadi?', ru: 'Когда отмечают Международный женский день — Мамин праздник?', en: 'When is Мамин праздник (Mother’s/Women’s Day) celebrated?' },
    options: [
      { uz: '8 Марта (bahorda)', ru: '8 Марта', en: 'March 8 (8 Марта)' },
      { uz: '31 Декабря', ru: '31 Декабря', en: 'December 31' },
      { uz: '1 Сентября', ru: '1 Сентября', en: 'September 1' },
    ],
    correctIndex: 0,
    explanation: { uz: '8-mart — onajonlar va buvijonlar bayrami («Мамин праздник»)!', ru: '8 Марта — Мамин праздник с цветами и поздравлениями.', en: 'March 8 is celebrated with flowers and gifts for moms!' },
  },
  {
    id: 'rg2ha4',
    prompt: { uz: '«Космос» mavzusidan: koinotga uchadigan inson kim?', ru: 'Как называют человека, который летает в космос на ракете?', en: 'Who flies into «Космос» aboard a rocket?' },
    options: [
      { uz: 'Космонавт', ru: 'Космонавт', en: 'Космонавт (astronaut)' },
      { uz: 'Клоун', ru: 'Клоун', en: 'Клоун (clown)' },
      { uz: 'Петух', ru: 'Петух', en: 'Петух' },
    ],
    correctIndex: 0,
    explanation: { uz: 'Космонавт ракета (ракета)da yulduzlar va sayyoralar (планеты) sari uchadi!', ru: 'Космонавт отправляется в космос на ракете.', en: 'A cosmonaut/astronaut travels in space on a rocket.' },
  },
  {
    id: 'rg2ha5',
    prompt: { uz: 'Qaysi hayvon «Домашние животные и птицы» guruhiga kiradi?', ru: 'Кто относится к домашним животным и птицам?', en: 'Which one is a domestic farm animal/bird?' },
    options: [
      { uz: 'Корова и курица', ru: 'Корова и курица', en: 'Корова и курица' },
      { uz: 'Волк и медведь', ru: 'Волк и медведь', en: 'Волк и медведь' },
      { uz: 'Лиса и сова', ru: 'Лиса и сова', en: 'Лиса и сова' },
    ],
    correctIndex: 0,
    explanation: { uz: 'Корова (sigir), лошадь, собака, курица (tovuq) — uy hayvonlari va parrandalari!', ru: 'Корова и курица живут рядом с человеком — это домашние животные.', en: 'Cows and chickens live on farms as domestic animals.' },
  },
  {
    id: 'rg2ha6',
    prompt: { uz: '«В лесу» (oʻrmonda) yashovchi yovvoyi hayvon va qushni toping:', ru: 'Кто из них является диким лесным жителем («В лесу»)?', en: 'Which pair lives wild in the forest («В лесу»)?' },
    options: [
      { uz: 'Медведь и заяц', ru: 'Медведь и заяц', en: 'Медведь и заяц' },
      { uz: 'Кошка и утка', ru: 'Кошка и утка', en: 'Кошка и утка' },
      { uz: 'Овца и петух', ru: 'Овца и петух', en: 'Овца и петух' },
    ],
    correctIndex: 0,
    explanation: { uz: 'Медведь (ayiq), лиса (tulki), волк (boʻri), заяц (quyon) oʻrmonda yashaydi.', ru: 'Медведь и заяц — дикие животные, они живут в лесу.', en: 'Bears and hares are wild forest animals.' },
  },
  {
    id: 'rg2ha7',
    prompt: { uz: 'Koinotdagi Yerga eng yaqin yulduz nima?', ru: 'Какая яркая звезда согревает нашу планету Земля?', en: 'Which star warms planet Earth?' },
    options: [
      { uz: 'Солнце (Quyosh)', ru: 'Солнце', en: 'Солнце (the Sun)' },
      { uz: 'Луна (Oy)', ru: 'Луна', en: 'Луна (the Moon)' },
      { uz: 'Ракета', ru: 'Ракета', en: 'Ракета' },
    ],
    correctIndex: 0,
    explanation: { uz: 'Солнце — eng katta yulduz, Земля esa bizning sayyoramiz!', ru: 'Солнце — звезда, вокруг которой вращаются планеты.', en: 'The Sun (Солнце) is our star!' },
  },
];

export const russianG2HolidaysAnimalsTopic: TopicData = {
  id: 'ru-g2-holidays-animals',
  subjectId: 'russian',
  grades: [2],
  status: 'ready',
  title: {
    uz: '2-sinf: Bayramlar, Koinot va Hayvonot olami (Праздники. Космос. В мире животных)',
    ru: '2 класс: Праздники, Космос и В мире животных',
    en: 'Grade 2 Russian: Holidays, Space & Animals',
  },
  subtitle: {
    uz: 'Масленица, Мамин праздник, Навруз, Космос, Домашние и дикие животные и птицы, В лесу',
    ru: 'Масленица, Мамин праздник, Навруз, Космос, Домашние и дикие животные',
    en: 'Maslenitsa, Women’s Day, Navruz, Space, Domestic & Wild Animals',
  },
  keywords: {
    uz: ['2-sinf', 'rus tili', 'масленица', 'мамин праздник', 'навруз', 'космос', 'животные', 'в лесу'],
    ru: ['2 класс', 'праздники', 'масленица', 'навруз', 'космос', 'домашние животные', 'дикие животные'],
    en: ['grade 2 russian', 'navruz', 'space', 'animals', 'forest'],
  },
  slides: [
    {
      id: 'rg2ha-s1',
      kind: 'title',
      title: { uz: 'Праздники: Масленица, Мамин праздник va Навруз', ru: 'Весенние праздники: Масленица, 8 Марта и Навруз', en: 'Spring Holidays: Maslenitsa, March 8 & Navruz' },
      body: {
        uz: 'Масленица — quvnoq qish kuzatish va блины bayrami. 8 Марта — Мамин праздник (onajonlarga gullar!). Навруз — bahor, doʻstlik va sumalak bayrami!',
        ru: 'Масленица — весёлые проводы зимы с блинами. 8 Марта — Мамин праздник с цветами. Навруз — праздник весны, сумаляка и дружбы!',
        en: 'Maslenitsa celebrates spring with блины; March 8 is Мамин праздник; Navruz celebrates spring and sumalak!',
      },
      visual: 'ru-animals-holidays',
    },
    {
      id: 'rg2ha-s2',
      kind: 'explanation',
      title: { uz: 'Космос (Koinot olami)', ru: 'Космос: звёзды, планеты и ракеты', en: 'Space Exploration (Космос)' },
      body: {
        uz: 'Космос soʻzlari: ракета (raketa), космонавт (kosmonavt), планета Земля (Yer sayyorasi), Солнце (Quyosh), Луна (Oy), звёзды (yulduzlar).',
        ru: 'В космосе летят ракеты, сияют звёзды и кружатся планеты: Земля, Марс, Юпитер. Космонавты изучают Вселенную!',
        en: 'Space words: ракета (rocket), космонавт (astronaut), планета (planet), звезда (star), Земля (Earth).',
      },
      visual: 'ru-animals-holidays',
    },
    {
      id: 'rg2ha-s3',
      kind: 'example',
      title: { uz: 'Домашние животные и птицы (Uy hayvonlari)', ru: 'Домашние животные и птицы', en: 'Domestic Animals & Farm Birds' },
      body: {
        uz: 'Inson parvarish qiladi: корова (sigir — sut beradi), лошадь (ot), овца (qoʻy), собака (it), кошка (mushuk), курица (tovuq), петух (xoʻroz).',
        ru: 'Рядом с домом живут корова, лошадь, овца, собака, кошка, а из птиц — курица, петух и утка.',
        en: 'Farm animals and birds: корова (cow), лошадь (horse), овца (sheep), собака (dog), курица (hen), петух (rooster).',
      },
      visual: 'ru-animals-holidays',
    },
    {
      id: 'rg2ha-s4',
      kind: 'example',
      title: { uz: 'Дикие животные и птицы / В лесу (Oʻrmonda)', ru: 'Дикие животные и птицы в лесу', en: 'Wild Animals & Birds in the Forest' },
      body: {
        uz: 'Oʻrmonda yashaydi (В лесу): медведь (ayiq), волк (boʻri), лиса (tulki), заяц (quyon), ёж (tipratikan), белка (olmaxon), сова (boyqush).',
        ru: 'В лесу живут дикие звери и птицы: медведь, волк, лиса, заяц, ёж, белка и мудрая сова.',
        en: 'Wild animals in the forest: медведь (bear), волк (wolf), лиса (fox), заяц (hare), белка (squirrel), сова (owl).',
      },
      visual: 'ru-animals-holidays',
    },
    {
      id: 'rg2ha-s5',
      kind: 'summary',
      title: { uz: 'Oʻyinlarga tayyormisiz?', ru: 'Закрепим темы в играх!', en: 'Play and reinforce!' },
      body: {
        uz: 'Uy va yovvoyi hayvonlarni ajrating, bayram va koinot poygasida qatnashing, iloncha va xotira oʻyinini oʻynang!',
        ru: 'Рассортируйте домашних и диких животных, поиграйте в змейку и проверьте память!',
        en: 'Sort domestic vs wild animals, play Snake Quiz, and match holiday cards!',
      },
      visual: 'ru-animals-holidays',
    },
  ],
  games: [
    {
      id: 'rg2ha-sort',
      type: 'drag-sort',
      title: { uz: 'Uy va yovvoyi hayvonlarni ajrat', ru: 'Домашние или Дикие животные?', en: 'Sort Domestic vs Wild Animals' },
      instruction: {
        uz: 'Hayvon va qushlarni «Домашние» yoki «Дикие (В лесу)» savatchasiga ajrating!',
        ru: 'Отправьте каждого зверя или птицу в свою среду обитания!',
        en: 'Sort each animal or bird into Domestic or Wild Forest!',
      },
      baskets: [
        { id: 'dom', label: { uz: '🏡 Домашние', ru: '🏡 Домашние', en: '🏡 Domestic' }, color: '#F59E0B' },
        { id: 'wild', label: { uz: '🌲 Дикие (В лесу)', ru: '🌲 Дикие (В лесу)', en: '🌲 Wild (Forest)' }, color: '#059669' },
      ],
      sortCards: [
        { id: 'ha1', label: { uz: '🐄 Корова', ru: '🐄 Корова', en: '🐄 Корова' }, basketId: 'dom', explanation: { uz: 'Корова — домашнее животное.', ru: 'Корова живёт на ферме, даёт молоко.', en: 'Cow is domestic.' } },
        { id: 'ha2', label: { uz: '🐓 Петух', ru: '🐓 Петух', en: '🐓 Петух' }, basketId: 'dom', explanation: { uz: 'Петух — домашняя птица.', ru: 'Петух и курица — домашние птицы.', en: 'Rooster is domestic.' } },
        { id: 'ha3', label: { uz: '🐎 Лошадь', ru: '🐎 Лошадь', en: '🐎 Лошадь' }, basketId: 'dom', explanation: { uz: 'Лошадь — домашнее животное.', ru: 'Лошадь помогает человеку.', en: 'Horse is domestic.' } },
        { id: 'ha4', label: { uz: '🐑 Овца', ru: '🐑 Овца', en: '🐑 Овца' }, basketId: 'dom', explanation: { uz: 'Овца — домашнее животное.', ru: 'Овца даёт шерсть.', en: 'Sheep is domestic.' } },
        { id: 'ha5', label: { uz: '🐻 Медведь', ru: '🐻 Медведь', en: '🐻 Медведь' }, basketId: 'wild', explanation: { uz: 'Медведь живёт в лесу.', ru: 'Медведь — дикий зверь.', en: 'Bear is wild.' } },
        { id: 'ha6', label: { uz: '🦊 Лиса', ru: '🦊 Лиса', en: '🦊 Лиса' }, basketId: 'wild', explanation: { uz: 'Лиса — дикое животное.', ru: 'Лиса живёт в лесу.', en: 'Fox is wild.' } },
        { id: 'ha7', label: { uz: '🐺 Волк', ru: '🐺 Волк', en: '🐺 Волк' }, basketId: 'wild', explanation: { uz: 'Волк — дикий лесной зверь.', ru: 'Волк живёт в лесу.', en: 'Wolf is wild.' } },
        { id: 'ha8', label: { uz: '🦉 Сова', ru: '🦉 Сова', en: '🦉 Сова' }, basketId: 'wild', explanation: { uz: 'Сова — дикая лесная птица.', ru: 'Сова живёт в лесу.', en: 'Owl is a wild bird.' } },
      ],
    },
    {
      id: 'rg2ha-quiz',
      type: 'quiz-race',
      title: { uz: 'Poyga: Bayramlar va Koinot', ru: 'Гонка: Праздники, Космос и Животные', en: 'Quiz race: Holidays & Space' },
      instruction: {
        uz: 'Birinchi toʻgʻri javob bergan jamoa raketasi oldinga uchadi!',
        ru: 'Первая команда с верным ответом запускает ракету вперёд!',
        en: 'First team color to answer launches its rocket!',
      },
      quizQuestions: holidaysAnimalsQuiz,
    },
    {
      id: 'rg2ha-snake',
      type: 'snake-quiz',
      title: { uz: 'Iloncha: Koinot va Hayvonlar', ru: 'Змейка: Космос и В лесу', en: 'Snake quiz: Space & Animals' },
      instruction: {
        uz: 'Ilonchani toʻgʻri javobli olmalar tomon yoʻnaltiring!',
        ru: 'Направляйте змейку к яблоку с верным ответом!',
        en: 'Guide the snake to the right answer apple!',
      },
      quizQuestions: holidaysAnimalsQuiz,
    },
    {
      id: 'rg2ha-memory',
      type: 'memory-cards',
      title: { uz: 'Xotira: Bayramlar va Koinot', ru: 'Память: Праздники, Космос и Звери', en: 'Memory: Holidays & Space' },
      instruction: {
        uz: 'Mos juftliklarni topib kartalarni oching!',
        ru: 'Найдите все совпадающие пары карточек!',
        en: 'Flip and match all pairs!',
      },
      pairs: [
        { id: 'hap1', left: { uz: 'Навруз', ru: 'Навруз', en: 'Навруз' }, right: { uz: '🌸 Сумаляк', ru: '🌸 Сумаляк', en: '🌸 Сумаляк' } },
        { id: 'hap2', left: { uz: 'Масленица', ru: 'Масленица', en: 'Масленица' }, right: { uz: '🥞 Блины', ru: '🥞 Блины', en: '🥞 Блины' } },
        { id: 'hap3', left: { uz: 'Космос', ru: 'Космос', en: 'Космос' }, right: { uz: '🚀 Ракета', ru: '🚀 Ракета', en: '🚀 Ракета' } },
        { id: 'hap4', left: { uz: '8 Марта', ru: '8 Марта', en: '8 Марта' }, right: { uz: '🌷 Мамин праздник', ru: '🌷 Мамин праздник', en: '🌷 Мамин праздник' } },
        { id: 'hap5', left: { uz: 'В лесу', ru: 'В лесу', en: 'В лесу' }, right: { uz: '🐻 Медведь и 🦊 лиса', ru: '🐻 Медведь и 🦊 лиса', en: '🐻 Медведь и 🦊 лиса' } },
        { id: 'hap6', left: { uz: 'На ферме', ru: 'Домашние', en: 'Farm' }, right: { uz: '🐄 Корова и 🐓 петух', ru: '🐄 Корова и 🐓 петух', en: '🐄 Корова и 🐓 петух' } },
      ],
    },
  ],
};
