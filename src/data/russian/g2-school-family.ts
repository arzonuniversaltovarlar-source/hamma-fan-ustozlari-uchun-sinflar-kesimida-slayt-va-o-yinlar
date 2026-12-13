import { QuizQuestion, TopicData } from '../../types/curriculum';

const schoolFamilyQuiz: QuizQuestion[] = [
  {
    id: 'rg2sf1',
    prompt: { uz: '«Кто это?» savoliga qaysi soʻz toʻgʻri javob boʻladi?', ru: 'Какое слово отвечает на вопрос «Кто это?»?', en: 'Which Russian word answers «Кто это?» (Who is this?)?' },
    options: [
      { uz: 'Учитель (oʻqituvchi)', ru: 'Учитель', en: 'Учитель (teacher)' },
      { uz: 'Тетрадь (daftar)', ru: 'Тетрадь', en: 'Тетрадь (notebook)' },
      { uz: 'Пенал (qalamdon)', ru: 'Пенал', en: 'Пенал (pencil case)' },
    ],
    correctIndex: 0,
    explanation: { uz: '«Кто это?» jonli shaxslar va hayvonlar uchun beriladi: учитель, ученик, мама.', ru: 'Вопрос «Кто это?» задаётся к одушевлённым предметам: учитель.', en: '«Кто это?» is for living beings like учитель (teacher).' },
  },
  {
    id: 'rg2sf2',
    prompt: { uz: '«Что это?» savoli qaysi buyumga beriladi?', ru: 'К какому слову задаётся вопрос «Что это?»?', en: 'Which word takes the question «Что это?» (What is this?)?' },
    options: [
      { uz: 'Портфель (sumka)', ru: 'Портфель', en: 'Портфель (school bag)' },
      { uz: 'Девочка (qizaloq)', ru: 'Девочка', en: 'Девочка (girl)' },
      { uz: 'Бабушка (buvi)', ru: 'Бабушка', en: 'Бабушка (grandma)' },
    ],
    correctIndex: 0,
    explanation: { uz: '«Что это?» jonsiz buyumlarga beriladi: портфель, книга, стол.', ru: 'К неодушевлённым предметам (портфель) задаём вопрос «Что это?».', en: '«Что это?» asks about non-living things like портфель.' },
  },
  {
    id: 'rg2sf3',
    prompt: { uz: 'Qaysi birikma toʻgʻri: «Мой, моя, моё»?', ru: 'Выберите правильное сочетание с «мой / моя / моё»:', en: 'Pick the correct Russian possessive phrase:' },
    options: [
      { uz: 'Моя книга', ru: 'Моя книга', en: 'Моя книга' },
      { uz: 'Мой книга', ru: 'Мой книга', en: 'Мой книга' },
      { uz: 'Моё книга', ru: 'Моё книга', en: 'Моё книга' },
    ],
    correctIndex: 0,
    explanation: { uz: '«Книга» — jenskiy rod (-а), shuning uchun «Моя книга» va «Твоя книга»!', ru: 'Слово «книга» женского рода — «моя книга».', en: 'Книга is feminine (-а), so it takes моя.' },
  },
  {
    id: 'rg2sf4',
    prompt: { uz: '«Сколько тебе лет?» savoliga 2-sinf oʻquvchisi qanday javob beradi?', ru: 'Как второклассник ответит на вопрос «Сколько тебе лет?»?', en: 'How does an 8-year-old answer «Сколько тебе лет?»?' },
    options: [
      { uz: 'Мне восемь лет', ru: 'Мне восемь лет', en: 'Мне восемь лет' },
      { uz: 'Меня зовут восемь', ru: 'Меня зовут восемь', en: 'Меня зовут восемь' },
      { uz: 'Я восемь школа', ru: 'Я восемь школа', en: 'Я восемь школа' },
    ],
    correctIndex: 0,
    explanation: { uz: 'Yoshni aytishda «Мне восемь лет» (Men sakkiz yoshdaman) deyiladi.', ru: 'Правильный ответ о возрасте: «Мне восемь лет».', en: 'Say «Мне восемь лет» for "I am eight years old".' },
  },
  {
    id: 'rg2sf5',
    prompt: { uz: '«Чему мы учимся в школе?» — maktabda nimalarni oʻrganamiz?', ru: 'Выберите верный ответ на вопрос «Чему мы учимся в школе?»:', en: 'What do we learn at school (Чему мы учимся в школе?)?' },
    options: [
      { uz: 'Читать, писать, считать', ru: 'Читать, писать, считать', en: 'Читать, писать, считать' },
      { uz: 'Только спать', ru: 'Только спать', en: 'Только спать' },
      { uz: 'Терять тетради', ru: 'Терять тетради', en: 'Терять тетради' },
    ],
    correctIndex: 0,
    explanation: { uz: 'Maktabda oʻqish (читать), yozish (писать) va hisoblash (считать)ni oʻrganamiz!', ru: 'В школе мы учимся читать, писать, считать и рисовать!', en: 'We learn to read, write, and count!' },
  },
  {
    id: 'rg2sf6',
    prompt: { uz: '«Помогаем маме» mavzusida qaysi harakat uy yumushiga kiradi?', ru: 'Как мы помогаем маме дома?', en: 'Which phrase means "helping mom" at home?' },
    options: [
      { uz: 'Мыть посуду и убирать комнату', ru: 'Мыть посуду и убирать комнату', en: 'Мыть посуду и убирать комнату' },
      { uz: 'Смотреть в цирке на клоуна', ru: 'Смотреть в цирке на клоуна', en: 'Смотреть в цирке на клоуна' },
      { uz: 'Прятать игрушки', ru: 'Прятать игрушки', en: 'Прятать игрушки' },
    ],
    correctIndex: 0,
    explanation: { uz: 'Idish yuvish (мыть посуду) va xonani yigʻishtirish (убирать комнату) — onamizga yordam!', ru: 'Мы помогаем маме: моем посуду и убираем комнату.', en: 'Washing dishes and tidying the room!' },
  },
  {
    id: 'rg2sf7',
    prompt: { uz: 'Yangi yil bayramiga nima yasaymiz (Делаем ... на ёлку)?', ru: 'Что мы мастерим к новогоднему празднику по учебнику?', en: 'What craft do students make for the New Year tree?' },
    options: [
      { uz: 'Снеговика и открытку', ru: 'Снеговика и поздравительную открытку', en: 'Снеговика и открытку' },
      { uz: 'Портфель', ru: 'Портфель', en: 'Портфель' },
      { uz: 'Парту', ru: 'Парту', en: 'Парту' },
    ],
    correctIndex: 0,
    explanation: { uz: 'Loyiha darsida archa uchun «снеговик» (qor odam) va bayram «открытка»si yasaymiz!', ru: 'На проекте мы делаем снеговика на ёлку и открытку!', en: 'We craft a snowman and a greeting card!' },
  },
  {
    id: 'rg2sf8',
    prompt: { uz: '«Один или много?» — «Карандаш» soʻzining koʻplik shakli qaysi?', ru: 'Какое слово обозначает «много» от слова «карандаш»?', en: 'What is the plural of «карандаш»?' },
    options: [
      { uz: 'Карандаши', ru: 'Карандаши', en: 'Карандаши' },
      { uz: 'Карандашо', ru: 'Карандашо', en: 'Карандашо' },
      { uz: 'Карандаша', ru: 'Карандаша', en: 'Карандаша' },
    ],
    correctIndex: 0,
    explanation: { uz: 'Один карандаш — много карандаши! (Ш harfidan keyin И yoziladi).', ru: 'Один карандаш — много карандаши (жи–ши пиши с И).', en: 'Один карандаш → много карандаши.' },
  },
];

export const russianG2SchoolFamilyTopic: TopicData = {
  id: 'ru-g2-school-family',
  subjectId: 'russian',
  grades: [2],
  status: 'ready',
  title: {
    uz: '2-sinf: Maktab olami va Mening oilam (Школьный мир. Моя семья)',
    ru: '2 класс: Школьный мир и Моя семья',
    en: 'Grade 2 Russian: School World & My Family',
  },
  subtitle: {
    uz: 'Знакомство, Кто/Что это?, Мой/моя/моё, Один/много, Семья, Наш дом, Помогаем маме va Bayram!',
    ru: 'Знакомство, Кто/Что это?, Мой/моя/моё, Один/много, Семья, Комната и Новый год',
    en: 'Greetings, Who/What, Possessives, Plurals, Family, Home & New Year',
  },
  keywords: {
    uz: ['2-sinf', 'rus tili', 'школьный мир', 'семья', 'кто это', 'что это', 'мой моя моё', 'новый год'],
    ru: ['2 класс', 'школьный мир', 'моя семья', 'кто это', 'что это', 'помогаем маме', 'в цирке'],
    en: ['grade 2 russian', 'school world', 'family', 'who what', 'my home'],
  },
  slides: [
    {
      id: 'rg2sf-s1',
      kind: 'title',
      title: { uz: 'Школьный мир: Знакомство va Кто/Что это?', ru: 'Школьный мир: Знакомство, Кто это? и Что это?', en: 'School World: Greetings, Who & What' },
      body: {
        uz: 'Tanishuv: «Привет! Как тебя зовут? — Меня зовут... Сколько тебе лет? — Мне 8 лет». Jonli shaxslarga «Кто это?» (учитель, ученик), buyumlarga «Что это?» (книга, ручка, пенал) beriladi!',
        ru: 'Знакомство: «Меня зовут... Мне восемь лет». О людях и животных спрашиваем «Кто это?», о предметах — «Что это?».',
        en: 'Introduce yourself with «Меня зовут... Мне 8 лет». Use «Кто это?» for people/animals and «Что это?» for things!',
      },
      highlight: { uz: 'Кто это? 👩‍🏫 Учитель · Что это? 📘 Книга', ru: 'Кто это? 👩‍🏫 Учитель · Что это? 📘 Книга', en: 'Кто это? 👩‍🏫 Учитель · Что это? 📘 Книга' },
      visual: 'ru-school-world',
    },
    {
      id: 'rg2sf-s2',
      kind: 'explanation',
      title: { uz: 'Мой, моя, моё / Твой, твоя, твоё', ru: 'Мой, моя, моё и Твой, твоя, твоё', en: 'Possessives: Мой, Моя, Моё' },
      body: {
        uz: '«Мой / твой» (mujskiy): карандаш, портфель, стол. «Моя / твоя» (jenskiy): ручка, книга, тетрадь. «Моё / твоё» (sredniy): яблоко, окно, дерево.',
        ru: 'Мой / твой (он): карандаш, стол. Моя / твоя (она): книга, ручка. Моё / твоё (оно): окно, яблоко.',
        en: 'Мой (masculine): карандаш, портфель. Моя (feminine): книга, ручка. Моё (neuter): окно, яблоко.',
      },
      visual: 'ru-school-world',
    },
    {
      id: 'rg2sf-s3',
      kind: 'example',
      title: { uz: 'Чему мы учимся в школе? va Один или много?', ru: 'Чему мы учимся в школе? Один или много?', en: 'School Skills & Singular vs Plural' },
      body: {
        uz: 'Maktabda: читать (oʻqish), писать (yozish), считать (sanash), рисовать (rasm chizish), петь (kuylash). Birlik → Koʻplik: книга → книги, стол → столы, карандаш → карандаши.',
        ru: 'В школе мы учимся читать, писать, считать и рисовать. Один стол — много столы, одна книга — много книги.',
        en: 'At school we read, write, count, and draw. Plurals: книга → книги, стол → столы, карандаш → карандаши.',
      },
      visual: 'russian-grammar',
    },
    {
      id: 'rg2sf-s4',
      kind: 'explanation',
      title: { uz: 'Моя семья, В комнате va Наш дом', ru: 'Моя семья, Наш дом и В комнате', en: 'My Family, Our Home & Room' },
      body: {
        uz: 'Oila: мама, папа, брат, сестра, бабушка, дедушка. Xonamizda (В комнате): кровать, шкаф, стол, стул, лампа, ковёр, окно.',
        ru: 'Семья: мама, папа, брат, сестра, бабушка, дедушка. В комнате стоят кровать, шкаф, стол, стул и горит лампа.',
        en: 'Family members + room furniture: кровать (bed), шкаф (wardrobe), стол (table), стул (chair), лампа (lamp).',
      },
      visual: 'russian-letters',
    },
    {
      id: 'rg2sf-s5',
      kind: 'example',
      title: { uz: 'Кто что делает? Помогаем маме!', ru: 'Кто что делает? Помогаем маме!', en: 'Who Does What? Helping Mom' },
      body: {
        uz: 'Папа читает, мама готовит, сестра рисует. Biz onamizga yordam beramiz: моем посуду (idish yuvamiz), убираем комнату (xonani yigʻamiz), поливаем цветы (gullarga suv quyamiz)!',
        ru: 'Мама готовит, папа читает, а дети помогают маме: моют посуду, убирают игрушки и поливают цветы.',
        en: 'Helping mom: моем посуду (wash dishes), убираем комнату (tidy up), поливаем цветы (water plants).',
      },
      visual: 'ru-school-world',
    },
    {
      id: 'rg2sf-s6',
      kind: 'fact',
      title: { uz: 'В цирке va Подготовка к новогоднему празднику', ru: 'В цирке и Подготовка к новогоднему празднику', en: 'At the Circus & New Year Holiday' },
      body: {
        uz: 'Sirkda (В цирке) quvnoq masxaraboz (клоун) va akrobatlar chiqadi! Bayramda esa: наряжаем ёлку, танцуем и поём, делаем снеговика на ёлку и открытку!',
        ru: 'В цирке выступают клоун и артисты. К Новому году мы наряжаем ёлку, танцуем и поём, делаем снеговика и открытку!',
        en: 'At the circus we see clowns; for the New Year party we decorate the tree, dance, sing, and craft a snowman & card!',
      },
      visual: 'custom-sparkles',
    },
    {
      id: 'rg2sf-s7',
      kind: 'summary',
      title: { uz: 'Oʻyinlar orqali mustahkamlaymiz!', ru: 'Закрепим тему в играх!', en: 'Let’s play and master the unit!' },
      body: {
        uz: 'Endi «Мой / Моя / Моё» savatchalari, «Один/много» juftligi, poyga va soʻz tuzish oʻyinlarini oʻynang!',
        ru: 'Сортируйте слова «мой / моя / моё», ищите пары и соревнуйтесь в гонке!',
        en: 'Sort Мой/Моя/Моё, match singular-plural pairs, and race with teams!',
      },
      visual: 'ru-school-world',
    },
  ],
  games: [
    {
      id: 'rg2sf-sort',
      type: 'drag-sort',
      title: { uz: 'Savatchalarga ajrat: Мой, Моя, Моё', ru: 'Разложи по корзинкам: Мой, Моя, Моё', en: 'Sort Мой, Моя, Моё' },
      instruction: {
        uz: 'Har bir soʻzni mos jins savatchasiga tashlang!',
        ru: 'Перетащите каждое слово в нужную корзину: мой, моя или моё!',
        en: 'Sort each Russian noun into Мой, Моя, or Моё!',
      },
      baskets: [
        { id: 'moy', label: { uz: 'Мой (он)', ru: 'Мой (он)', en: 'Мой (he)' }, color: '#3B82F6' },
        { id: 'moya', label: { uz: 'Моя (она)', ru: 'Моя (она)', en: 'Моя (she)' }, color: '#E11D48' },
        { id: 'moyo', label: { uz: 'Моё (оно)', ru: 'Моё (оно)', en: 'Моё (it)' }, color: '#F59E0B' },
      ],
      sortCards: [
        { id: 'sf-c1', label: { uz: '🎒 портфель', ru: '🎒 портфель', en: '🎒 портфель' }, basketId: 'moy', explanation: { uz: 'Мой портфель (mujskiy).', ru: 'Портфель — мужской род (мой).', en: 'Мой портфель.' } },
        { id: 'sf-c2', label: { uz: '✏️ карандаш', ru: '✏️ карандаш', en: '✏️ карандаш' }, basketId: 'moy', explanation: { uz: 'Мой карандаш.', ru: 'Карандаш — мужской род (мой).', en: 'Мой карандаш.' } },
        { id: 'sf-c3', label: { uz: '🪑 стол', ru: '🪑 стол', en: '🪑 стол' }, basketId: 'moy', explanation: { uz: 'Мой стол.', ru: 'Стол — мой.', en: 'Мой стол.' } },
        { id: 'sf-c4', label: { uz: '📘 книга', ru: '📘 книга', en: '📘 книга' }, basketId: 'moya', explanation: { uz: 'Моя книга (-а).', ru: 'Книга — женский род (моя).', en: 'Моя книга.' } },
        { id: 'sf-c5', label: { uz: '🖊️ ручка', ru: '🖊️ ручка', en: '🖊️ ручка' }, basketId: 'moya', explanation: { uz: 'Моя ручка (-а).', ru: 'Ручка — женский род (моя).', en: 'Моя ручка.' } },
        { id: 'sf-c6', label: { uz: '👩 семья', ru: '👩 семья', en: '👩 семья' }, basketId: 'moya', explanation: { uz: 'Моя семья (-я).', ru: 'Семья — женский род (моя).', en: 'Моя семья.' } },
        { id: 'sf-c7', label: { uz: '🍎 яблоко', ru: '🍎 яблоко', en: '🍎 яблоко' }, basketId: 'moyo', explanation: { uz: 'Моё яблоко (-о).', ru: 'Яблоко — средний род (моё).', en: 'Моё яблоко.' } },
        { id: 'sf-c8', label: { uz: '🪟 окно', ru: '🪟 окно', en: '🪟 окно' }, basketId: 'moyo', explanation: { uz: 'Моё окно (-о).', ru: 'Окно — средний род (моё).', en: 'Моё окно.' } },
        { id: 'sf-c9', label: { uz: '✉️ письмо', ru: '✉️ письмо', en: '✉️ письмо' }, basketId: 'moyo', explanation: { uz: 'Моё письмо (-о).', ru: 'Письмо — средний род (моё).', en: 'Моё письмо.' } },
      ],
    },
    {
      id: 'rg2sf-pairs',
      type: 'match-pairs',
      title: { uz: 'Один — Много va Oila juftligi', ru: 'Пары: Один — Много и Дом', en: 'Match Singular–Plural & Home' },
      instruction: {
        uz: 'Birlikdagi soʻzni koʻpligi yoki maʼnosi bilan bogʻlang!',
        ru: 'Соедините «один» и «много», а также слова о доме и празднике!',
        en: 'Match singular words to plurals and home vocabulary!',
      },
      pairs: [
        { id: 'sfp1', left: { uz: 'Книга (1)', ru: 'Книга (одна)', en: 'Книга (1)' }, right: { uz: 'Книги (много)', ru: 'Книги (много)', en: 'Книги (many)' } },
        { id: 'sfp2', left: { uz: 'Стол (1)', ru: 'Стол (один)', en: 'Стол (1)' }, right: { uz: 'Столы (много)', ru: 'Столы (много)', en: 'Столы (many)' } },
        { id: 'sfp3', left: { uz: 'Карандаш (1)', ru: 'Карандаш (один)', en: 'Карандаш (1)' }, right: { uz: 'Карандаши (много)', ru: 'Карандаши (много)', en: 'Карандаши (many)' } },
        { id: 'sfp4', left: { uz: 'Кто это?', ru: 'Кто это?', en: 'Кто это?' }, right: { uz: '👩‍🏫 Учитель', ru: '👩‍🏫 Учитель', en: '👩‍🏫 Учитель' } },
        { id: 'sfp5', left: { uz: 'Что это?', ru: 'Что это?', en: 'Что это?' }, right: { uz: '📓 Тетрадь', ru: '📓 Тетрадь', en: '📓 Тетрадь' } },
        { id: 'sfp6', left: { uz: 'Праздник', ru: 'Праздник', en: 'Holiday' }, right: { uz: '⛄ Снеговик и 🎄 ёлка', ru: '⛄ Снеговик и 🎄 ёлка', en: '⛄ Снеговик и 🎄 ёлка' } },
      ],
    },
    {
      id: 'rg2sf-car',
      type: 'car-race',
      title: { uz: 'Moshina poygasi: Школьный мир', ru: 'Гонка: Школьный мир и Семья', en: 'Car race: School & Family' },
      instruction: {
        uz: 'Birinchi toʻgʻri javob bergan jamoa rangi oldinga siljiydi!',
        ru: 'Первая команда, давшая правильный ответ, вырывается вперёд!',
        en: 'First team color to answer speeds forward!',
      },
      quizQuestions: schoolFamilyQuiz,
    },
    {
      id: 'rg2sf-word',
      type: 'word-builder',
      title: { uz: 'Darslik soʻzlarini tuz', ru: 'Собери слова по теме', en: 'Build Russian textbook words' },
      instruction: {
        uz: 'Ruscha harflarni bosib maktab va oila soʻzlarini tuzing!',
        ru: 'Составьте изученные слова из букв!',
        en: 'Tap letters to build Grade 2 Russian words!',
      },
      wordItems: [
        { id: 'sfw1', word: 'ШКОЛА', visualEmoji: '🏫', clue: { uz: 'Maktab (Школьный мир)', ru: 'Где мы учимся читать и писать', en: 'School' }, hint: { uz: 'Ш harfidan boshlanadi', ru: 'Начинается на Ш', en: 'Starts with Ш' }, explanation: { uz: 'ШКОЛА — maktab.', ru: 'ШКОЛА!', en: 'ШКОЛА!' } },
        { id: 'sfw2', word: 'ПЕНАЛ', visualEmoji: '✏️', clue: { uz: 'Qalamdon (Что это?)', ru: 'Домик для ручек и карандашей', en: 'Pencil case' }, hint: { uz: 'П harfidan boshlanadi', ru: 'Начинается на П', en: 'Starts with П' }, explanation: { uz: 'ПЕНАЛ — qalamdon.', ru: 'Мой пенал!', en: 'ПЕНАЛ!' } },
        { id: 'sfw3', word: 'СЕМЬЯ', visualEmoji: '👨‍👩‍👧‍👦', clue: { uz: 'Oila (Моя семья)', ru: 'Мама, папа, брат, сестра и я', en: 'Family' }, hint: { uz: 'С harfidan boshlanadi', ru: 'Начинается на С', en: 'Starts with С' }, explanation: { uz: 'СЕМЬЯ — oila.', ru: 'Дружная семья!', en: 'СЕМЬЯ!' } },
        { id: 'sfw4', word: 'ЁЛКА', visualEmoji: '🎄', clue: { uz: 'Yangi yil archasi', ru: 'Новогоднее зелёное дерево', en: 'New Year tree' }, hint: { uz: 'Ё harfidan boshlanadi', ru: 'Первая буква Ё', en: 'Starts with Ё' }, explanation: { uz: 'ЁЛКА — bayram archasi.', ru: 'Нарядная ёлка!', en: 'ЁЛКА!' } },
        { id: 'sfw5', word: 'ЦИРК', visualEmoji: '🎪', clue: { uz: 'Masxarabozlar tomoshasi (В цирке)', ru: 'Весёлое представление с клоунами', en: 'Circus' }, hint: { uz: 'Ц harfidan boshlanadi', ru: 'Первая буква Ц', en: 'Starts with Ц' }, explanation: { uz: 'ЦИРК — sirk.', ru: 'Весёлый цирк!', en: 'ЦИРК!' } },
        { id: 'sfw6', word: 'КНИГА', visualEmoji: '📘', clue: { uz: 'Kitob (Моя ...)', ru: 'Её мы читаем на уроке', en: 'Book' }, hint: { uz: 'К harfidan boshlanadi', ru: 'Первая буква К', en: 'Starts with К' }, explanation: { uz: 'КНИГА — kitob.', ru: 'Моя книга!', en: 'КНИГА!' } },
      ],
    },
  ],
};
