import { QuizQuestion, TopicData } from '../../types/curriculum';

const talesHomelandQuiz: QuizQuestion[] = [
  {
    id: 'rg2th1',
    prompt: { uz: '«Сказка о дружной работе» — sholgʻomni («Репка») kimlar birgalikda tortib chiqarishdi?', ru: 'Почему в сказке «Репка» героям удалось вытянуть большую репку?', en: 'Why did the characters succeed in pulling out the turnip («Репка»)?' },
    options: [
      { uz: 'Chunki hamma ahil va birgalikda ishladi (дружная работа)', ru: 'Потому что все работали дружно вместе', en: 'Because everyone worked together kindly' },
      { uz: 'Chunki sichqoncha yolgʻiz tortdi', ru: 'Потому что мышка тянула одна', en: 'Because mouse pulled alone' },
      { uz: 'Chunki bobo ketib qoldi', ru: 'Потому что дедка ушёл', en: 'Because grandpa left' },
    ],
    correctIndex: 0,
    explanation: { uz: 'Ahillik va hamjihatlik («дружная работа») katta kuchni yengadi!', ru: 'Вместе и дружно можно справиться с любой задачей!', en: 'Teamwork wins!' },
  },
  {
    id: 'rg2th2',
    prompt: { uz: 'Qaysi ertak oʻzbek xalq ertagi hisoblanadi («Узбекская сказка»)?', ru: 'Какая сказка является узбекской народной сказкой?', en: 'Which is a famous Uzbek folk tale?' },
    options: [
      { uz: 'Зумрад и Киммат', ru: 'Зумрад и Киммат', en: 'Зумрад и Киммат' },
      { uz: 'Колобок', ru: 'Колобок', en: 'Колобок' },
      { uz: 'Репка', ru: 'Репка', en: 'Репка' },
    ],
    correctIndex: 0,
    explanation: { uz: '«Зумрад и Киммат» mehnatsevarlik va odobni oʻrgatuvchi oʻzbek ertagi; «Колобок» va «Репка» — rus ertaklari.', ru: '«Зумрад и Киммат» — узбекская сказка, а «Колобок» и «Репка» — русские.', en: 'Zumrad and Qimmat is an Uzbek folk tale!' },
  },
  {
    id: 'rg2th3',
    prompt: { uz: '«Я живу в Узбекистане» — Oʻzbekistonning poytaxti qaysi shahar?', ru: 'Какой город является столицей Республики Узбекистан?', en: 'What is the capital of Uzbekistan (Столица)?' },
    options: [
      { uz: 'Ташкент (Toshkent)', ru: 'Ташкент', en: 'Ташкент (Tashkent)' },
      { uz: 'Самарканд', ru: 'Самарканд', en: 'Самарканд' },
      { uz: 'Хива', ru: 'Хива', en: 'Хива' },
    ],
    correctIndex: 0,
    explanation: { uz: 'Столица Узбекистана — Ташкент! (Oʻzbekiston poytaxti — Toshkent).', ru: 'Ташкент — столица нашей Родины, Узбекистана!', en: 'Tashkent is the capital of Uzbekistan!' },
  },
  {
    id: 'rg2th4',
    prompt: { uz: '«Города Узбекистана» — qaysi shaharlar Oʻzbekistonning qadimiy shaharlari?', ru: 'Какие древние города находятся в Узбекистане?', en: 'Which ancient cities belong to Uzbekistan?' },
    options: [
      { uz: 'Самарканд, Бухара, Хива', ru: 'Самарканд, Бухара, Хива', en: 'Самарканд, Бухара, Хива' },
      { uz: 'Лондон и Париж', ru: 'Лондон и Париж', en: 'Лондон и Париж' },
      { uz: 'Мадрид и Рим', ru: 'Мадрид и Рим', en: 'Мадрид и Рим' },
    ],
    correctIndex: 0,
    explanation: { uz: 'Самарканд (Registon), Бухара va Хива — goʻzal tarixiy shaharlarimiz!', ru: 'Самарканд, Бухара и Хива славятся древними памятниками.', en: 'Samarkand, Bukhara, and Khiva are historic cities of Uzbekistan!' },
  },
  {
    id: 'rg2th5',
    prompt: { uz: '«Путешествие в Россию» loyihasi: Rossiyaning poytaxti qaysi shahar?', ru: 'Какой город является столицей России?', en: 'What is the capital city of Russia?' },
    options: [
      { uz: 'Москва (Moskva)', ru: 'Москва', en: 'Москва (Moscow)' },
      { uz: 'Ташкент', ru: 'Ташкент', en: 'Ташкент' },
      { uz: 'Бухара', ru: 'Бухара', en: 'Бухара' },
    ],
    correctIndex: 0,
    explanation: { uz: 'Rossiya poytaxti — Москва shahri (Кремль va Красная площадь)!', ru: 'Столица России — Москва!', en: 'Moscow is the capital of Russia.' },
  },
  {
    id: 'rg2th6',
    prompt: { uz: '«Колобок» rus ertagida boʻgʻirsoq oxirida kimga duch keladi?', ru: 'Кто в русской сказке перехитрил Колобка?', en: 'Who tricks Kolobok in the Russian fairy tale?' },
    options: [
      { uz: 'Лиса (Tulki)', ru: 'Лиса', en: 'Лиса (Fox)' },
      { uz: 'Слон', ru: 'Слон', en: 'Слон' },
      { uz: 'Петух', ru: 'Петух', en: 'Петух' },
    ],
    correctIndex: 0,
    explanation: { uz: '«Колобок» quyon, boʻri, ayiqdan qochib, ayyor tulki (Лиса)ga duch keladi.', ru: 'В конце сказки Колобок встречает хитрую лису.', en: 'Fox (Лиса) meets Kolobok at the end!' },
  },
];

export const russianG2TalesHomelandTopic: TopicData = {
  id: 'ru-g2-tales-homeland',
  subjectId: 'russian',
  grades: [2],
  status: 'ready',
  title: {
    uz: '2-sinf: Ertaklar mehmoni va Mening Vatanim (В гостях у сказки. Моя Родина)',
    ru: '2 класс: В гостях у сказки и Моя Родина — Узбекистан',
    en: 'Grade 2 Russian: Fairy Tales & My Homeland Uzbekistan',
  },
  subtitle: {
    uz: 'Русская сказка, Узбекская сказка, Сказка о дружной работе, Я живу в Узбекистане, Ташкент, Города и Россия',
    ru: 'Русские и узбекские сказки, Сказка о дружной работе, Ташкент, Города Узбекистана и Россия',
    en: 'Russian & Uzbek fairy tales, teamwork story, Tashkent, Uzbek cities & travel to Russia',
  },
  keywords: {
    uz: ['2-sinf', 'rus tili', 'сказка', 'родина', 'узбекистан', 'ташкент', 'самарканд', 'репка', 'россия'],
    ru: ['2 класс', 'в гостях у сказки', 'моя родина', 'ташкент', 'города узбекистана', 'путешествие в россию'],
    en: ['grade 2 russian', 'fairy tales', 'uzbekistan', 'tashkent', 'samarkand', 'russia'],
  },
  slides: [
    {
      id: 'rg2th-s1',
      kind: 'title',
      title: { uz: 'В гостях у сказки (Русская и Узбекская сказки)', ru: 'В гостях у сказки: русские и узбекские сказки', en: 'Fairy Tales: Russian & Uzbek Stories' },
      body: {
        uz: 'Rus xalq ertaklari: «Репка», «Колобок», «Теремок». Oʻzbek xalq ertaklari: «Зумрад и Киммат», «Ур, токмок!» — barchasi yaxshilik va mehnatsevarlikka oʻrgatadi!',
        ru: 'Русские сказки «Репка», «Колобок», «Теремок» и узбекская сказка «Зумрад и Киммат» учат доброте и трудолюбию!',
        en: 'Russian tales (Репка, Колобок) and Uzbek tales (Зумрад и Киммат) teach kindness and hard work!',
      },
      visual: 'ru-uzbekistan-tales',
    },
    {
      id: 'rg2th-s2',
      kind: 'explanation',
      title: { uz: 'Сказка о дружной работе («Репка»)', ru: 'Сказка о дружной работе — «Репка»', en: 'Story of Teamwork («Репка»)' },
      body: {
        uz: 'Bobo yakka oʻzi tortolmadi → Buvi keldi → Nabira (внучка) → Kuchuk (Жучка) → Mushuk (кошка) → Sichqoncha (мышка)! Hamjihatlik bilan sholgʻomni chiqarishdi!',
        ru: 'Дедка за репку, бабка за дедку, внучка, Жучка, кошка и мышка — дружно вместе вытянули репку!',
        en: 'Grandpa, grandma, granddaughter, dog, cat, and little mouse pulled together as a team!',
      },
      visual: 'fairy-tale-book',
    },
    {
      id: 'rg2th-s3',
      kind: 'example',
      title: { uz: 'Моя Родина: Я живу в Узбекистане! Столица Ташкент', ru: 'Моя Родина — Узбекистан. Столица Ташкент', en: 'My Homeland Uzbekistan & Capital Tashkent' },
      body: {
        uz: 'Я живу в Узбекистане! Oʻzbekistonimiz quyoshli, mehmondoʻst va goʻzal oʻlka. Pоytaxtimiz — Столица Ташкент (метро, телебашня, парки).',
        ru: 'Я живу в Узбекистане! Наша Родина — солнечная и гостеприимная страна. Столица Узбекистана — прекрасный город Ташкент.',
        en: 'I live in Uzbekistan (Я живу в Узбекистане)! Our sunny capital city is Tashkent (Ташкент).',
      },
      highlight: { uz: '🇺🇿 Родина · Ташкент · Самарканд · Бухара · Хива', ru: '🇺🇿 Родина · Ташкент · Самарканд · Бухара · Хива', en: '🇺🇿 Родина · Ташкент · Самарканд · Бухара · Хива' },
      visual: 'ru-uzbekistan-tales',
    },
    {
      id: 'rg2th-s4',
      kind: 'fact',
      title: { uz: 'Города Узбекистана va Проект: Путешествие в Россию', ru: 'Города Узбекистана и Путешествие в Россию', en: 'Cities of Uzbekistan & Journey to Russia' },
      body: {
        uz: 'Qadimiy shaharlar: Самарканд (Registon), Бухара, Хива, Андижан, Фергана. Sayohat loyihasi (Путешествие в Россию): Москва, Кремль, Красная площадь, Эрмитаж.',
        ru: 'Древние города Узбекистана: Самарканд, Бухара и Хива. В проекте «Путешествие в Россию» мы узнаём о Москве и Кремле.',
        en: 'Explore Samarkand, Bukhara, Khiva, and travel in our project to Moscow, Russia!',
      },
      visual: 'ru-uzbekistan-tales',
    },
    {
      id: 'rg2th-s5',
      kind: 'summary',
      title: { uz: 'Yakuniy oʻyinlarga marhamat!', ru: 'Сыграем в сказочные и страноведческие игры!', en: 'Play the final unit games!' },
      body: {
        uz: '«Repka» ertagi ketma-ketligini tuzing, Doʻstlik uyini quring va Vatan haqidagi soʻzlarni yigʻing!',
        ru: 'Соберите порядок героев «Репки», постройте дом дружбы и составьте слова о Родине!',
        en: 'Order the Turnip tale, build the house, and spell Uzbekistan cities!',
      },
      visual: 'ru-uzbekistan-tales',
    },
  ],
  games: [
    {
      id: 'rg2th-order',
      type: 'put-in-order',
      title: { uz: 'Ertak tartibini tuz: Репка va Колобок', ru: 'Восстанови порядок сказки «Репка»', en: 'Order the Fairy Tale Heroes' },
      instruction: {
        uz: 'Ertak qahramonlarini ketma-ketlikda tartibga keltiring!',
        ru: 'Расставьте героев сказки по очереди, как они приходили на помощь!',
        en: 'Put the Russian fairy tale sequence in exact order!',
      },
      orderPuzzles: [
        {
          id: 'tho1',
          prompt: { uz: '«Репка» — qahramonlar navbatini tuzing (1-dan 4-gacha):', ru: 'В каком порядке приходили герои в сказке «Репка»?', en: 'Who came in order in «Репка»?' },
          items: [
            { id: 'rp1', label: { uz: '1. Дедка и Бабка 👴👵', ru: '1. Дедка и Бабка 👴👵', en: '1. Grandpa & Grandma 👴👵' } },
            { id: 'rp2', label: { uz: '2. Внучка 👧', ru: '2. Внучка 👧', en: '2. Granddaughter 👧' } },
            { id: 'rp3', label: { uz: '3. Жучка и Кошка 🐶🐱', ru: '3. Жучка и Кошка 🐶🐱', en: '3. Dog Zhuchka & Cat 🐶🐱' } },
            { id: 'rp4', label: { uz: '4. Мышка — вытянули репку! 🐭🥕', ru: '4. Мышка — вытянули репку! 🐭🥕', en: '4. Mouse — pulled it out! 🐭🥕' } },
          ],
          explanation: { uz: 'Ahil mehnat tufayli sholgʻom chiqdi!', ru: 'Дружная работа помогла вытянуть репку!', en: 'Working together made it possible!' },
        },
        {
          id: 'tho2',
          prompt: { uz: 'Oʻzbekiston poytaxti va shaharlariga sayohat tartibi:', ru: 'Маршрут путешествия по Узбекистану и в Россию:', en: 'Order the travel route:' },
          items: [
            { id: 'tr1', label: { uz: '1. Столица Ташкент 🏙️', ru: '1. Столица Ташкент 🏙️', en: '1. Capital Tashkent 🏙️' } },
            { id: 'tr2', label: { uz: '2. Древний Самарканд 🕌', ru: '2. Древний Самарканд 🕌', en: '2. Ancient Samarkand 🕌' } },
            { id: 'tr3', label: { uz: '3. Жемчужина Бухара и Хива ✨', ru: '3. Бухара и Хива ✨', en: '3. Bukhara & Khiva ✨' } },
            { id: 'tr4', label: { uz: '4. Полёт в Москву (Россия) ✈️', ru: '4. Путешествие в Москву (Россия) ✈️', en: '4. Trip to Moscow (Russia) ✈️' } },
          ],
          explanation: { uz: 'Ajoyib sayohat xaritasi!', ru: 'Отличный маршрут путешествия!', en: 'Great travel map!' },
        },
      ],
    },
    {
      id: 'rg2th-house',
      type: 'build-house',
      title: { uz: 'Uy qurish: Vatan va Ertaklar', ru: 'Построй дом дружбы: Сказки и Родина', en: 'Build House: Tales & Homeland' },
      instruction: {
        uz: 'Savollarga toʻgʻri javob berib goʻzal uyning barcha qavatlarini quring!',
        ru: 'Отвечайте на вопросы правильно, чтобы построить красивый дом!',
        en: 'Answer questions right to build every part of the house!',
      },
      quizQuestions: talesHomelandQuiz,
    },
    {
      id: 'rg2th-pairs',
      type: 'match-pairs',
      title: { uz: 'Shaharlar va Ertaklar juftligi', ru: 'Пары: Сказки и Города', en: 'Match Tales & Cities' },
      instruction: {
        uz: 'Har bir shahar va ertakni mos taʼrifi bilan bogʻlang.',
        ru: 'Соедините города и сказки с их описанием!',
        en: 'Match each city and fairy tale with its description!',
      },
      pairs: [
        { id: 'thp1', left: { uz: 'Ташкент', ru: 'Ташкент', en: 'Ташкент' }, right: { uz: '🇺🇿 Столица Узбекистана', ru: '🇺🇿 Столица Узбекистана', en: '🇺🇿 Capital of Uzbekistan' } },
        { id: 'thp2', left: { uz: 'Москва', ru: 'Москва', en: 'Москва' }, right: { uz: '🏛️ Столица России', ru: '🏛️ Столица России', en: '🏛️ Capital of Russia' } },
        { id: 'thp3', left: { uz: 'Зумрад и Киммат', ru: 'Зумрад и Киммат', en: 'Зумрад и Киммат' }, right: { uz: '📖 Узбекская сказка', ru: '📖 Узбекская сказка', en: '📖 Uzbek fairy tale' } },
        { id: 'thp4', left: { uz: 'Репка', ru: 'Репка', en: 'Репка' }, right: { uz: '🤝 Сказка о дружной работе', ru: '🤝 Сказка о дружной работе', en: '🤝 Teamwork fairy tale' } },
        { id: 'thp5', left: { uz: 'Колобок', ru: 'Колобок', en: 'Колобок' }, right: { uz: '🦊 Русская сказка', ru: '🦊 Русская сказка', en: '🦊 Russian fairy tale' } },
        { id: 'thp6', left: { uz: 'Самарканд', ru: 'Самарканд', en: 'Самарканд' }, right: { uz: '🕌 Древний город Узбекистана', ru: '🕌 Древний город Узбекистана', en: '🕌 Ancient city of Uzbekistan' } },
      ],
    },
    {
      id: 'rg2th-word',
      type: 'word-builder',
      title: { uz: 'Vatan va Ertak soʻzlarini tuz', ru: 'Собери слова о Родине и сказках', en: 'Build Homeland & Tale words' },
      instruction: {
        uz: 'Kirill harflarini bosib shaharlar va ertak soʻzlarini yozing!',
        ru: 'Составьте названия городов и сказочных слов!',
        en: 'Tap letters to build Homeland & Fairy Tale words!',
      },
      wordItems: [
        { id: 'thw1', word: 'ТАШКЕНТ', visualEmoji: '🏙️', clue: { uz: 'Oʻzbekiston poytaxti', ru: 'Столица Узбекистана', en: 'Capital of Uzbekistan' }, hint: { uz: 'Т harfidan boshlanadi', ru: 'Начинается на Т', en: 'Starts with Т' }, explanation: { uz: 'ТАШКЕНТ — jonajon poytaxtimiz!', ru: 'ТАШКЕНТ — столица Узбекистана!', en: 'Tashkent!' } },
        { id: 'thw2', word: 'РОДИНА', visualEmoji: '🇺🇿', clue: { uz: 'Vatan — rus tilida', ru: 'Родная страна, Отчизна', en: 'Homeland in Russian' }, hint: { uz: 'Р harfidan boshlanadi', ru: 'Начинается на Р', en: 'Starts with Р' }, explanation: { uz: 'РОДИНА — Vatan.', ru: 'Моя РОДИНА — Узбекистан!', en: 'РОДИНА means Homeland.' } },
        { id: 'thw3', word: 'СКАЗКА', visualEmoji: '📖', clue: { uz: 'Ertak — rus tilida', ru: 'Волшебная история для детей', en: 'Fairy tale in Russian' }, hint: { uz: 'С harfidan boshlanadi', ru: 'Начинается на С', en: 'Starts with С' }, explanation: { uz: 'СКАЗКА — ertak.', ru: 'В гостях у сказки!', en: 'СКАЗКА means fairy tale.' } },
        { id: 'thw4', word: 'РЕПКА', visualEmoji: '🥕', clue: { uz: 'Ahil mehnat haqidagi ertak', ru: 'Сказка о дружной работе', en: 'The Turnip story' }, hint: { uz: '5 ta harf: Р...', ru: '5 букв: Р...', en: '5 letters starting with Р' }, explanation: { uz: 'РЕПКА — sholgʻom.', ru: 'Дружно вытянули репку!', en: 'РЕПКА!' } },
        { id: 'thw5', word: 'БУХАРА', visualEmoji: '🕌', clue: { uz: 'Oʻzbekistonning qadimiy shahri', ru: 'Древний город Узбекистана', en: 'Ancient city Bukhara' }, hint: { uz: 'Б harfidan boshlanadi', ru: 'Первая буква Б', en: 'Starts with Б' }, explanation: { uz: 'БУХАРА — koʻhna va navqiron shahar!', ru: 'Древняя БУХАРА!', en: 'Bukhara!' } },
        { id: 'thw6', word: 'МОСКВА', visualEmoji: '🏛️', clue: { uz: 'Rossiya poytaxti', ru: 'Столица России', en: 'Capital of Russia' }, hint: { uz: 'М harfidan boshlanadi', ru: 'Начинается на М', en: 'Starts with М' }, explanation: { uz: 'МОСКВА — Rossiya poytaxti.', ru: 'Столица России — МОСКВА!', en: 'Moscow!' } },
      ],
    },
  ],
};
