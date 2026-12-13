import { QuizQuestion, TopicData } from '../../types/curriculum';

const atomsPeriodicQuiz: QuizQuestion[] = [
  {
    id: 'cpq1',
    prompt: { uz: 'Atom yadrosida qanday zarrachalar joylashgan?', ru: 'Какие частицы находятся в ядре атома?', en: 'Which particles reside inside an atom’s nucleus?' },
    options: [
      { uz: 'Protonlar (+) va Neytronlar (0)', ru: 'Протоны (+) и нейтроны (0)', en: 'Protons (+) and Neutrons (0)' },
      { uz: 'Faqat elektronlar (−)', ru: 'Только электроны (−)', en: 'Only electrons (−)' },
      { uz: 'Fotonlar va molekulalar', ru: 'Фотоны и молекулы', en: 'Photons and molecules' },
    ],
    correctIndex: 0,
    explanation: { uz: 'Yadroda musbat proton va zaryadsiz neytron boʻladi; elektronlar atrofda aylanadi.', ru: 'Ядро состоит из протонов и нейтронов, а электроны вращаются вокруг.', en: 'Protons & neutrons form the nucleus; electrons orbit outside.' },
  },
  {
    id: 'cpq2',
    prompt: { uz: 'Suv (H₂O) molekulasida nechta vodorod (H) atomi bor?', ru: 'Сколько атомов водорода (H) в молекуле воды H₂O?', en: 'How many hydrogen (H) atoms are in one H₂O molecule?' },
    options: [{ uz: '2 ta', ru: '2', en: '2' }, { uz: '1 ta', ru: '1', en: '1' }, { uz: '3 ta', ru: '3', en: '3' }],
    correctIndex: 0,
    explanation: { uz: 'H₂O — 2 ta vodorod va 1 ta kislorod atomidan tuzilgan.', ru: 'Индекс 2 у H означает 2 атома водорода и 1 кислорода.', en: 'H₂O contains 2 hydrogen atoms and 1 oxygen atom.' },
  },
  {
    id: 'cpq3',
    prompt: { uz: 'Kimyoviy belgisi «Fe» boʻlgan metall qaysi?', ru: 'Какой металл обозначается символом «Fe»?', en: 'Which metal has the chemical symbol "Fe"?' },
    options: [{ uz: 'Temir (Ferrum)', ru: 'Железо (Ferrum)', en: 'Iron (Ferrum)' }, { uz: 'Oltin', ru: 'Золото', en: 'Gold' }, { uz: 'Mis', ru: 'Медь', en: 'Copper' }, { uz: 'Kumush', ru: 'Серебро', en: 'Silver' }],
    correctIndex: 0,
    explanation: { uz: 'Fe — Temir (lotincha Ferrum). Oltin — Au, Mis — Cu, Kumush — Ag.', ru: 'Fe — железо (Ferrum).', en: 'Fe stands for Iron (Ferrum).' },
  },
  {
    id: 'cpq4',
    prompt: { uz: 'Davriy jadvalda elementning tartib raqami nimani koʻrsatadi?', ru: 'Что показывает порядковый номер элемента в Периодической таблице?', en: 'What does an element’s atomic number in the Periodic Table indicate?' },
    options: [
      { uz: 'Yadrodagi protonlar sonini', ru: 'Число протонов в ядре (и электронов)', en: 'Number of protons in the nucleus' },
      { uz: 'Moddaning rangini', ru: 'Цвет вещества', en: 'Color of the element' },
      { uz: 'Erish haroratini', ru: 'Температуру плавления', en: 'Melting point' },
    ],
    correctIndex: 0,
    explanation: { uz: 'Masalan, Kislorodning tartib raqami 8 → yadrosida 8 ta proton bor.', ru: 'Порядковый номер равен заряду ядра (числу протонов).', en: 'Atomic number = proton count (e.g., Oxygen = 8 protons).' },
  },
  {
    id: 'cpq5',
    prompt: { uz: '«NaCl» kimyoviy formulasi qaysi moddaga tegishli?', ru: 'Какое известное вещество имеет формулу NaCl?', en: 'What everyday compound is NaCl?' },
    options: [{ uz: 'Osh tuzi (Natriy xlorid)', ru: 'Поваренная соль (Хлорид натрия)', en: 'Table salt (Sodium chloride)' }, { uz: 'Shakar', ru: 'Сахар', en: 'Sugar' }, { uz: 'Ohak', ru: 'Известь', en: 'Chalk' }],
    correctIndex: 0,
    explanation: { uz: 'NaCl — oshxonada ishlatiladigan natriy xlorid tuzi.', ru: 'NaCl — хлорид натрия, обычная поваренная соль.', en: 'NaCl is sodium chloride (table salt).' },
  },
  {
    id: 'cpq6',
    prompt: { uz: 'Temirning zanglashi qanday hodisa hisoblanadi?', ru: 'К какому явлению относится ржавление железа?', en: 'Rusting of iron is an example of which change?' },
    options: [{ uz: 'Kimyoviy reaksiya (yangi modda hosil boʻladi)', ru: 'Химическая реакция (образуется новое вещество)', en: 'Chemical reaction (new substance forms)' }, { uz: 'Faqat fizik hodisa', ru: 'Только физическое явление', en: 'Purely physical change' }, { uz: 'Bugʻlanish', ru: 'Испарение', en: 'Evaporation' }],
    correctIndex: 0,
    explanation: { uz: 'Temir kislorod va suv bilan reaksiyaga kirishib temir oksid (zang) hosil qiladi.', ru: 'При ржавлении образуется новое вещество — оксид железа.', en: 'Iron reacts with oxygen to form iron oxide.' },
  },
];

export const atomsPeriodicTopic: TopicData = {
  id: 'chem-atoms-periodic',
  subjectId: 'chemistry',
  grades: [8, 9],
  status: 'ready',
  title: { uz: 'Atom tuzilishi, davriy jadval va reaksiyalar', ru: 'Строение атома, таблица Менделеева и реакции (8–9 кл.)', en: 'Atoms, Periodic Table & Reactions (Grades 8–9)' },
  subtitle: { uz: '8–9-sinflar uchun proton, neytron, valentlik va kimyoviy formulalar', ru: 'Протоны, нейтроны, химические формулы и периодический закон для 8–9 классов', en: 'Atomic structure, chemical symbols, formulas & reactions' },
  keywords: { uz: ['atom', 'molekula', 'davriy jadval', 'kimyo', 'proton', 'reaksiya'], ru: ['атом', 'таблица менделеева', 'химия', 'реакция'], en: ['atoms', 'periodic table', 'chemistry', 'reactions'] },
  slides: [
    {
      id: 'cp-s1',
      kind: 'title',
      title: { uz: 'Atom va molekula sirlari', ru: 'Строение атома и молекулы', en: 'Inside the Atom & Molecules' },
      body: { uz: 'Atom — proton (+) va neytron (0) dan iborat yadro hamda uning atrofida harakatlanuvchi elektronlardan (−) tashkil topgan.', ru: 'В центре атома — ядро из протонов (+) и нейтронов (0), а вокруг движутся электроны (−).', en: 'An atom has a nucleus of protons & neutrons orbited by negative electrons.' },
      visual: 'chemistry-atoms',
    },
    {
      id: 'cp-s2',
      kind: 'explanation',
      title: { uz: 'Kimyoviy belgilar va formulalar', ru: 'Химические символы и формулы', en: 'Symbols & Formulas' },
      body: { uz: 'H — vodorod, O — kislorod, C — uglerod, Fe — temir, Au — oltin. H₂O (suv), CO₂ (karbonat angidrid), NaCl (osh tuzi).', ru: 'H — водород, O — кислород, C — углерод, Fe — железо, Au — золото; H₂O, CO₂, NaCl.', en: 'Learn core symbols: H, O, C, Fe, Au and formulas H₂O, CO₂, NaCl.' },
      visual: 'chemistry-atoms',
    },
    {
      id: 'cp-s3',
      kind: 'summary',
      title: { uz: 'Kimyo laboratoriyasiga olgʻa!', ru: 'Вперёд в химическую лабораторию!', en: 'Enter the Chemistry Arena!' },
      body: { uz: 'Element belgilarini juftlang va poygada jamoangiz bilan gʻolib boʻling!', ru: 'Соединяйте символы элементов и побеждайте в гонке!', en: 'Match symbols and race your teammates!' },
      visual: 'chemistry-atoms',
    },
  ],
  games: [
    {
      id: 'cp-pairs',
      type: 'match-pairs',
      title: { uz: 'Element va belgisini juftla', ru: 'Соедини элемент и символ', en: 'Match element & symbol' },
      instruction: { uz: 'Kimyoviy elementlarni belgisi bilan bogʻlang.', ru: 'Соедините название элемента с его химическим символом.', en: 'Pair each chemical element with its symbol.' },
      pairs: [
        { id: 'cpp1', left: { uz: 'Vodorod', ru: 'Водород', en: 'Hydrogen' }, right: { uz: 'H', ru: 'H', en: 'H' } },
        { id: 'cpp2', left: { uz: 'Kislorod', ru: 'Кислород', en: 'Oxygen' }, right: { uz: 'O', ru: 'O', en: 'O' } },
        { id: 'cpp3', left: { uz: 'Temir', ru: 'Железо', en: 'Iron' }, right: { uz: 'Fe', ru: 'Fe', en: 'Fe' } },
        { id: 'cpp4', left: { uz: 'Oltin', ru: 'Золото', en: 'Gold' }, right: { uz: 'Au', ru: 'Au', en: 'Au' } },
        { id: 'cpp5', left: { uz: 'Uglerod', ru: 'Углерод', en: 'Carbon' }, right: { uz: 'C', ru: 'C', en: 'C' } },
        { id: 'cpp6', left: { uz: 'Osh tuzi', ru: 'Поваренная соль', en: 'Table salt' }, right: { uz: 'NaCl', ru: 'NaCl', en: 'NaCl' } },
      ],
    },
    {
      id: 'cp-car',
      type: 'car-race',
      title: { uz: 'Moshina poygasi: Kimyo', ru: 'Гонка: Атомы и элементы', en: 'Car race: Chemistry' },
      instruction: { uz: 'Birinchi toʻgʻri javob bergan jamoa mashinasi oldinga chiqadi!', ru: 'Первая команда с верным ответом ускоряется!', en: 'First team color to answer boosts ahead!' },
      quizQuestions: atomsPeriodicQuiz,
    },
    {
      id: 'cp-tug',
      type: 'tug-of-war',
      title: { uz: 'Arqon tortish: Davriy jadval', ru: 'Перетягивание каната: Химия', en: 'Tug of war: Chemistry' },
      instruction: { uz: 'Savolga birinchi javob berib arqonni torting!', ru: 'Отвечайте первым и тяните канат!', en: 'Answer first to pull the rope!' },
      quizQuestions: atomsPeriodicQuiz,
    },
  ],
};
