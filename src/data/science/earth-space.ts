import { QuizQuestion, TopicData } from '../../types/curriculum';

const earthSpaceQuiz: QuizQuestion[] = [
  {
    id: 'esq1',
    prompt: { uz: 'Quyosh tizimidagi eng katta sayyora qaysi?', ru: 'Какая планета Солнечной системы самая большая?', en: 'Which is the largest planet in our Solar System?' },
    options: [{ uz: 'Yupiter', ru: 'Юпитер', en: 'Jupiter' }, { uz: 'Mars', ru: 'Марс', en: 'Mars' }, { uz: 'Saturn', ru: 'Сатурн', en: 'Saturn' }, { uz: 'Yer', ru: 'Земля', en: 'Earth' }],
    correctIndex: 0,
    explanation: { uz: 'Yupiter — Quyosh tizimidagi eng ulkan gaz giganti.', ru: 'Юпитер — крупнейшая планета-гигант.', en: 'Jupiter is the largest gas giant.' },
  },
  {
    id: 'esq2',
    prompt: { uz: 'Suvning suyuq holatdan bugʻga aylanishi nima deyiladi?', ru: 'Как называется переход воды из жидкого состояния в пар?', en: 'What do we call water turning from liquid to vapor?' },
    options: [{ uz: 'Bugʻlanish', ru: 'Испарение', en: 'Evaporation' }, { uz: 'Kondensatsiya', ru: 'Конденсация', en: 'Condensation' }, { uz: 'Muzlash', ru: 'Замерзание', en: 'Freezing' }],
    correctIndex: 0,
    explanation: { uz: 'Quyosh issiqligi taʼsirida suv bugʻlanadi va koʻtariladi.', ru: 'Под действием солнечного тепла вода испаряется вверх.', en: 'Sunlight warms water so it evaporates upward.' },
  },
  {
    id: 'esq3',
    prompt: { uz: 'Oziq zanjirida birinchi boʻgʻin doimo nima boʻladi?', ru: 'Что всегда стоит в начале пищевой цепи (продуценты)?', en: 'What always starts a natural food chain (producers)?' },
    options: [{ uz: 'Yashil oʻsimliklar', ru: 'Зелёные растения', en: 'Green plants' }, { uz: 'Sher va boʻrilar', ru: 'Хищники', en: 'Predators' }, { uz: 'Toshlar', ru: 'Камни', en: 'Rocks' }],
    correctIndex: 0,
    explanation: { uz: 'Oʻsimliklar quyosh nuridan organik modda ishlab chiqaradi (produtsentlar).', ru: 'Растения создают органику на свету — они продуценты.', en: 'Plants capture solar energy to feed ecosystems.' },
  },
  {
    id: 'esq4',
    prompt: { uz: 'Inson organizmida qonni butun tanaga haydaydigan aʼzo qaysi?', ru: 'Какой орган перекачивает кровь по всему телу человека?', en: 'Which organ pumps blood throughout the human body?' },
    options: [{ uz: 'Yurak', ru: 'Сердце', en: 'The heart' }, { uz: 'Oshqozon', ru: 'Желудок', en: 'The stomach' }, { uz: 'Buyrak', ru: 'Почки', en: 'Kidneys' }],
    correctIndex: 0,
    explanation: { uz: 'Yurak toʻxtovsiz nasos vazifasini bajarib qon aylantiradi.', ru: 'Сердце — мышечный насос кровеносной системы.', en: 'The heart pumps blood continuously.' },
  },
  {
    id: 'esq5',
    prompt: { uz: 'Quyoshdan uzoqligi boʻyicha Yer nechanchi sayyora?', ru: 'Какая по счёту планета от Солнца — наша Земля?', en: 'Which planet number from the Sun is Earth?' },
    options: [{ uz: '3-sayyora', ru: '3-я планета', en: '3rd planet' }, { uz: '1-sayyora', ru: '1-я планета', en: '1st planet' }, { uz: '5-sayyora', ru: '5-я планета', en: '5th planet' }],
    correctIndex: 0,
    explanation: { uz: 'Merkuriy (1), Venera (2), Yer (3), Mars (4).', ru: 'Меркурий, Венера, затем 3-я — Земля.', en: 'Mercury (1), Venus (2), Earth (3).' },
  },
  {
    id: 'esq6',
    prompt: { uz: 'Nafas olishda oʻpkalarimiz havodan qaysi gazni qonga oʻtkazadi?', ru: 'Какой газ лёгкие передают из воздуха в кровь при вдохе?', en: 'Which gas do lungs absorb into blood?' },
    options: [{ uz: 'Kislorod (O₂)', ru: 'Кислород (O₂)', en: 'Oxygen (O₂)' }, { uz: 'Argon', ru: 'Аргон', en: 'Argon' }, { uz: 'Metan', ru: 'Метан', en: 'Methane' }],
    correctIndex: 0,
    explanation: { uz: 'Oʻpkalar kislorodni qabul qilib, karbonat angidridni chiqaradi.', ru: 'Лёгкие усваивают кислород и выводят углекислый газ.', en: 'Lungs take in oxygen and breathe out CO₂.' },
  },
];

export const earthSpaceTopic: TopicData = {
  id: 'sci-earth-space',
  subjectId: 'science',
  grades: [5, 6, 7, 8, 9],
  status: 'ready',
  title: { uz: 'Ekotizimlar, Yer va Koinot', ru: 'Экосистемы, человек и Солнечная система (5–9 кл.)', en: 'Ecosystems, Human Body & Solar System (Grades 5–9)' },
  subtitle: { uz: '5–9-sinflar uchun oziq zanjiri, suv aylanishi, anatomiya va sayyoralar', ru: 'Пищевые цепи, круговорот воды, органы человека и планеты', en: 'Food webs, water cycle, body systems & planetary science' },
  keywords: { uz: ['ekotizim', 'koinot', 'sayyoralar', 'suv aylanishi', 'yurak', 'oʻpka'], ru: ['экосистема', 'космос', 'планеты', 'круговорот воды', 'органы'], en: ['ecosystems', 'solar system', 'water cycle', 'anatomy'] },
  slides: [
    {
      id: 'es-s1',
      kind: 'title',
      title: { uz: 'Tabiatning ulkan zanjiri', ru: 'Большая система природы', en: 'Interconnected Nature & Space' },
      body: { uz: 'Oziq zanjirlari, suvning tabiatda aylanishi, inson tanasi tizimlari va Quyosh tizimidagi sayyoralar.', ru: 'Пищевые цепи, круговорот воды, системы человека и движение планет.', en: 'Explore food chains, the water cycle, human organs, and our Solar System.' },
      visual: 'science-ecosystems',
    },
    {
      id: 'es-s2',
      kind: 'explanation',
      title: { uz: 'Quyosh tizimining 8 sayyorasi', ru: '8 планет Солнечной системы', en: 'The 8 Planets in Order' },
      body: { uz: 'Merkuriy → Venera → Yer → Mars → Yupiter → Saturn → Uran → Neptun.', ru: 'Меркурий → Венера → Земля → Марс → Юпитер → Сатурн → Уран → Нептун.', en: 'Mercury → Venus → Earth → Mars → Jupiter → Saturn → Uranus → Neptune.' },
      visual: 'science-ecosystems',
    },
    {
      id: 'es-s3',
      kind: 'summary',
      title: { uz: 'Sayyoralarni tartiblang va bellashing!', ru: 'Соберите порядок планет и побеждайте!', en: 'Order the planets & compete!' },
      body: { uz: 'Tartibga solish va poyga oʻyinlarida bilimni mustahkamlaymiz!', ru: 'Проверьте знания в играх на порядок и скорость!', en: 'Play ordering and race challenges!' },
      visual: 'science-ecosystems',
    },
  ],
  games: [
    {
      id: 'es-order',
      type: 'put-in-order',
      title: { uz: 'Jarayonlarni tartibga sol', ru: 'Расставь по порядку', en: 'Put science steps in order' },
      instruction: { uz: 'Sayyoralar va tabiiy jarayonlarni toʻgʻri ketma-ketlikka qoʻying!', ru: 'Выстройте планеты и природные циклы по порядку!', en: 'Arrange planets and natural cycles in sequence!' },
      orderPuzzles: [
        {
          id: 'eso1',
          prompt: { uz: 'Quyoshga eng yaqindan boshlab 4 ta ichki sayyorani tartiblang:', ru: 'Расставьте 4 внутренние планеты от Солнца:', en: 'Order the 4 inner planets from the Sun:' },
          items: [
            { id: 'p1', label: { uz: '1. Merkuriy', ru: '1. Меркурий', en: '1. Mercury' } },
            { id: 'p2', label: { uz: '2. Venera', ru: '2. Венера', en: '2. Venus' } },
            { id: 'p3', label: { uz: '3. Yer 🌍', ru: '3. Земля 🌍', en: '3. Earth 🌍' } },
            { id: 'p4', label: { uz: '4. Mars 🔴', ru: '4. Марс 🔴', en: '4. Mars 🔴' } },
          ],
          explanation: { uz: 'Merkuriy → Venera → Yer → Mars.', ru: 'Меркурий → Венера → Земля → Марс.', en: 'Mercury, Venus, Earth, Mars.' },
        },
        {
          id: 'eso2',
          prompt: { uz: 'Suv aylanishi bosqichlarini tartiblang:', ru: 'Этапы круговорота воды по порядку:', en: 'Order the Water Cycle stages:' },
          items: [
            { id: 'w1', label: { uz: '☀️ Bugʻlanish (Evaporation)', ru: '☀️ Испарение', en: '☀️ Evaporation' } },
            { id: 'w2', label: { uz: '☁️ Kondensatsiya (Bulut hosil boʻlishi)', ru: '☁️ Конденсация (Облака)', en: '☁️ Condensation' } },
            { id: 'w3', label: { uz: '🌧️ Yogʻingarchilik (Yomgʻir / qor)', ru: '🌧️ Осадки (Дождь)', en: '🌧️ Precipitation' } },
            { id: 'w4', label: { uz: '🌊 Daryo va dengizlarga oqish', ru: '🌊 Сток в реки и моря', en: '🌊 Collection' } },
          ],
          explanation: { uz: 'Bugʻlanish → Bulutlar → Yomgʻir → Oqim.', ru: 'Испарение → Облака → Осадки → Сток.', en: 'Evaporation → Condensation → Precipitation → Collection.' },
        },
      ],
    },
    {
      id: 'es-car',
      type: 'car-race',
      title: { uz: 'Moshina poygasi: Tabiat', ru: 'Гонка: Наука о Земле', en: 'Car race: Earth & Space' },
      instruction: { uz: 'Birinchi toʻgʻri javob bergan jamoa mashinasi gʻolib boʻladi!', ru: 'Первая команда с верным ответом вырывается вперёд!', en: 'First team color to answer boosts ahead!' },
      quizQuestions: earthSpaceQuiz,
    },
    {
      id: 'es-team',
      type: 'team-battle',
      title: { uz: 'Jamoaviy bellashuv: Koinot', ru: 'Командный бой: Космос', en: 'Team battle: Science' },
      instruction: { uz: '5 tagacha jamoa doskada bellashadi!', ru: 'До 5 команд соревнуются на доске!', en: 'Up to 5 teams race!' },
      quizQuestions: earthSpaceQuiz,
    },
  ],
};
