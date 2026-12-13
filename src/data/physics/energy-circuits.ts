import { QuizQuestion, TopicData } from '../../types/curriculum';

const energyCircuitsQuiz: QuizQuestion[] = [
  {
    id: 'ecq1',
    prompt: { uz: 'Om qonuni formulasi qaysi?', ru: 'Укажите формулу закона Ома для участка цепи:', en: 'Which formula is Ohm’s Law?' },
    options: [{ uz: 'I = U / R', ru: 'I = U / R', en: 'I = U / R' }, { uz: 'F = m · g', ru: 'F = m · g', en: 'F = m · g' }, { uz: 'E = m · c²', ru: 'E = m · c²', en: 'E = m · c²' }],
    correctIndex: 0,
    explanation: { uz: 'Tok kuchi I kuchlanish U ga toʻgʻri, qarshilik R ga teskari proporsional: I = U / R.', ru: 'Сила тока I = U / R.', en: 'Current I equals voltage U divided by resistance R.' },
  },
  {
    id: 'ecq2',
    prompt: { uz: 'Kuchlanish 12 V, qarshilik 4 Ω boʻlsa, tok kuchi I nechchi?', ru: 'Напряжение 12 В, сопротивление 4 Ом. Чему равна сила тока I?', en: 'Voltage = 12 V, Resistance = 4 Ω. What is current I?' },
    options: [{ uz: '3 A', ru: '3 А', en: '3 A' }, { uz: '48 A', ru: '48 А', en: '48 A' }, { uz: '8 A', ru: '8 А', en: '8 A' }],
    correctIndex: 0,
    explanation: { uz: 'I = U / R = 12 / 4 = 3 A (Amper).', ru: 'I = 12 / 4 = 3 А.', en: 'I = 12 / 4 = 3 Amperes.' },
  },
  {
    id: 'ecq3',
    prompt: { uz: 'Nyutonning 2-qonuni qanday yoziladi?', ru: 'Какова формула второго закона Ньютона?', en: 'Which formula represents Newton’s Second Law?' },
    options: [{ uz: 'F = m · a', ru: 'F = m · a', en: 'F = m · a' }, { uz: 'v = s / t', ru: 'v = s / t', en: 'v = s / t' }, { uz: 'P = F / S', ru: 'P = F / S', en: 'P = F / S' }],
    correctIndex: 0,
    explanation: { uz: 'Kuch = massa × tezlanish (F = m·a), birligi Nyuton (N).', ru: 'Сила равна произведению массы на ускорение: F = m·a.', en: 'Force = mass × acceleration.' },
  },
  {
    id: 'ecq4',
    prompt: { uz: 'Energiya va ishning SI tizimidagi oʻlchov birligi nima?', ru: 'В каких единицах СИ измеряют энергию и работу?', en: 'What is the SI unit of energy and work?' },
    options: [{ uz: 'Joul (J)', ru: 'Джоуль (Дж)', en: 'Joule (J)' }, { uz: 'Vatt (W)', ru: 'Ватт (Вт)', en: 'Watt (W)' }, { uz: 'Amper (A)', ru: 'Ампер (А)', en: 'Ampere (A)' }],
    correctIndex: 0,
    explanation: { uz: 'Energiya va ish Joul (J), quvvat esa Vatt (W) da oʻlchanadi.', ru: 'Энергия и работа измеряются в джоулях (Дж).', en: 'Work and energy are measured in Joules (J).' },
  },
  {
    id: 'ecq5',
    prompt: { uz: 'Harakatlanayotgan jism ega boʻladigan energiya turi qaysi?', ru: 'Какой энергией обладает движущееся тело?', en: 'Which energy does a moving object possess?' },
    options: [{ uz: 'Kinetik energiya (mv²/2)', ru: 'Кинетическая энергия (mv²/2)', en: 'Kinetic energy (½mv²)' }, { uz: 'Potensial energiya', ru: 'Потенциальная энергия', en: 'Potential energy' }, { uz: 'Yadro energiyasi', ru: 'Ядерная энергия', en: 'Nuclear energy' }],
    correctIndex: 0,
    explanation: { uz: 'Tezlikka bogʻliq harakat energiyasi kinetik energiyadir.', ru: 'Энергия движения — кинетическая.', en: 'Energy of motion is kinetic energy.' },
  },
  {
    id: 'ecq6',
    prompt: { uz: 'Yorugʻlikning koʻzgudan qaytishida tushish burchagi 35° boʻlsa, qaytish burchagi nechchi?', ru: 'Угол падения луча на зеркало равен 35°. Чему равен угол отражения?', en: 'Light hits a mirror at 35° angle of incidence. What is the angle of reflection?' },
    options: [{ uz: '35°', ru: '35°', en: '35°' }, { uz: '55°', ru: '55°', en: '55°' }, { uz: '70°', ru: '70°', en: '70°' }],
    correctIndex: 0,
    explanation: { uz: 'Qaytish qonuniga koʻra tushish burchagi qaytish burchagiga teng.', ru: 'Угол падения равен углу отражения: 35°.', en: 'Angle of incidence equals angle of reflection (35°).' },
  },
];

export const energyCircuitsTopic: TopicData = {
  id: 'phys-energy-circuits',
  subjectId: 'physics',
  grades: [8, 9],
  status: 'ready',
  title: { uz: 'Energiya, Nyuton qonunlari va elektr zanjirlari', ru: 'Энергия, законы Ньютона и электрические цепи (8–9 кл.)', en: 'Energy, Newton’s Laws & Electric Circuits (Grades 8–9)' },
  subtitle: { uz: '8–9-sinflar uchun F = m·a, I = U/R, kinetik energiya va optika', ru: 'Закон Ома, кинетическая энергия, оптика и динамика для 8–9 классов', en: 'Ohm’s law, work & energy, Newton’s 2nd law & optics' },
  keywords: { uz: ['elektr', 'om qonuni', 'energiya', 'nyuton', 'fizika', 'optika'], ru: ['физика', 'закон ома', 'энергия', 'ньютон', 'электричество'], en: ['physics', 'ohms law', 'energy', 'circuits', 'optics'] },
  slides: [
    {
      id: 'ec-s1',
      kind: 'title',
      title: { uz: 'Dinamika va Elektr sirlari', ru: 'Динамика и электричество (8–9 кл.)', en: 'Dynamics & Electricity (Grades 8–9)' },
      body: { uz: 'Kuch va tezlanish (F = m·a), Kinetik energiya (E = mv²/2) hamda Elektr zanjiri uchun Om qonuni (I = U/R).', ru: 'Сила F = m·a, кинетическая энергия mv²/2 и закон Ома I = U/R.', en: 'Connect force (F=ma), energy (½mv²), and circuits (I=U/R).' },
      visual: 'physics-circuits',
    },
    {
      id: 'ec-s2',
      kind: 'explanation',
      title: { uz: 'Om qonuni va elektr kattaliklar', ru: 'Закон Ома и величины тока', en: 'Ohm’s Law Breakdown' },
      body: { uz: 'I (Amper) — tok kuchi, U (Volt) — kuchlanish, R (Om) — qarshilik. Kalit yopilganda zanjir tutashib lampa yonadi!', ru: 'Сила тока I (А) = Напряжение U (В) / Сопротивление R (Ом).', en: 'Current (A) = Voltage (V) ÷ Resistance (Ω).' },
      visual: 'physics-circuits',
    },
    {
      id: 'ec-s3',
      kind: 'summary',
      title: { uz: 'Fizika poygasiga olgʻa!', ru: 'К гонке по физике!', en: 'Time for Physics Challenges!' },
      body: { uz: 'Formulalarni qoʻllang va jamoaviy poygada gʻolib boʻling!', ru: 'Решайте задачи быстрее соперников и тяните канат!', en: 'Solve physics questions first to win!' },
      visual: 'physics-circuits',
    },
  ],
  games: [
    {
      id: 'ec-car',
      type: 'car-race',
      title: { uz: 'Moshina poygasi: Elektr va Energiya', ru: 'Гонка: Электричество и энергия', en: 'Car race: Energy & Circuits' },
      instruction: { uz: 'Masalani birinchi toʻgʻri yechgan rang oldinga chiqadi!', ru: 'Первая команда с верным ответом ускоряет машину!', en: 'First team color to solve triggers turbo!' },
      quizQuestions: energyCircuitsQuiz,
    },
    {
      id: 'ec-tug',
      type: 'tug-of-war',
      title: { uz: 'Arqon tortish: Nyuton va Om', ru: 'Перетягивание каната: Физика', en: 'Tug of war: Physics Laws' },
      instruction: { uz: 'Toʻgʻri javob berib arqonni torting!', ru: 'Ответьте быстрее и тяните канат!', en: 'Answer first to pull the rope!' },
      quizQuestions: energyCircuitsQuiz,
    },
    {
      id: 'ec-team',
      type: 'team-battle',
      title: { uz: 'Jamoaviy bellashuv: 8–9-sinf', ru: 'Командный бой: 8–9 класс', en: 'Team battle: Grades 8–9' },
      instruction: { uz: '5 tagacha jamoa doskada bellashadi!', ru: 'До 5 команд соревнуются на доске!', en: 'Up to 5 teams race!' },
      quizQuestions: energyCircuitsQuiz,
    },
  ],
};
