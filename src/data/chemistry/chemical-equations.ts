import { QuizQuestion, TopicData } from '../../types/curriculum';

const reactionQuiz: QuizQuestion[] = [
  {
    id: 'crq1',
    prompt: {
      uz: '2H₂ + O₂ → 2H₂O reaksiyasida chap va oʻng tomonda nechta kislorod (O) atomi bor?',
      ru: 'Сколько атомов кислорода (O) с каждой стороны в уравнении 2H₂ + O₂ → 2H₂O?',
      en: 'In 2H₂ + O₂ → 2H₂O, how many oxygen (O) atoms are on each side?',
    },
    options: [
      { uz: '2 ta', ru: '2', en: '2' },
      { uz: '1 ta', ru: '1', en: '1' },
      { uz: '4 ta', ru: '4', en: '4' },
    ],
    correctIndex: 0,
    explanation: {
      uz: 'Chapda O₂ da 2 ta, oʻngda 2H₂O da 2×1 = 2 ta O atomi bor.',
      ru: 'Слева в O₂ два атома O, справа в 2H₂O тоже 2×1 = 2 атома O.',
      en: 'O₂ has 2 O atoms on the left, and 2H₂O has 2×1 = 2 O atoms on the right.',
    },
  },
  {
    id: 'crq2',
    prompt: {
      uz: 'Kimyoviy tenglamani tenglashtirishda nimani oʻzgartirish MUMKIN, nimani MUMKIN EMAS?',
      ru: 'Что МОЖНО менять при уравнивании реакции, а что НЕЛЬЗЯ?',
      en: 'When balancing a chemical equation, what can you change?',
    },
    options: [
      {
        uz: 'Koeffitsiyentni oʻzgartirish mumkin, indeksni emas',
        ru: 'Меняем только коэффициенты, но не индексы',
        en: 'Change coefficients, never change subscripts',
      },
      {
        uz: 'Faqat indeks raqamlarini oʻzgartiramiz',
        ru: 'Меняем только нижние индексы',
        en: 'Change subscripts only',
      },
      {
        uz: 'Yangi element qoʻshib yozamiz',
        ru: 'Дописываем новые элементы',
        en: 'Add new elements',
      },
    ],
    correctIndex: 0,
    explanation: {
      uz: 'Indeksni oʻzgartirsak moddaning oʻzi oʻzgarib ketadi (masalan H₂O ≠ H₂O₂)!',
      ru: 'Изменение индекса меняет само вещество (H₂O ≠ H₂O₂).',
      en: 'Changing subscripts alters the compound identity!',
    },
  },
  {
    id: 'crq3',
    prompt: {
      uz: 'CaCO₃ → CaO + CO₂ reaksiya qaysi turga kiradi?',
      ru: 'К какому типу относится реакция CaCO₃ → CaO + CO₂?',
      en: 'What type of reaction is CaCO₃ → CaO + CO₂?',
    },
    options: [
      { uz: 'Parchalanish reaksiyasi', ru: 'Реакция разложения', en: 'Decomposition reaction' },
      { uz: 'Birikish reaksiyasi', ru: 'Реакция соединения', en: 'Synthesis reaction' },
      { uz: 'Almashinish reaksiyasi', ru: 'Реакция обмена', en: 'Double replacement' },
    ],
    correctIndex: 0,
    explanation: {
      uz: 'Bitta murakkab moddadan ikki yangi modda hosil boʻldi — parchalanish.',
      ru: 'Из одного сложного вещества образовались два новых — разложение.',
      en: 'One compound breaks down into two simpler products — decomposition.',
    },
  },
  {
    id: 'crq4',
    prompt: {
      uz: 'N₂ + 3H₂ → ?NH₃ tenglamada soʻroq oʻrniga qaysi koeffitsiyent qoʻyiladi?',
      ru: 'Какой коэффициент нужен вместо «?» в уравнении N₂ + 3H₂ → ?NH₃?',
      en: 'What coefficient completes N₂ + 3H₂ → ?NH₃?',
    },
    options: [
      { uz: '2', ru: '2', en: '2' },
      { uz: '3', ru: '3', en: '3' },
      { uz: '1', ru: '1', en: '1' },
      { uz: '6', ru: '6', en: '6' },
    ],
    correctIndex: 0,
    explanation: {
      uz: '2 ta N va 6 ta H atomini tenglash uchun 2NH₃ yoziladi.',
      ru: 'Чтобы получить 2 N и 6 H, пишем 2NH₃.',
      en: '2NH₃ provides 2 N and 6 H atoms, matching N₂ + 3H₂.',
    },
  },
  {
    id: 'crq5',
    prompt: {
      uz: 'Moddalar massasining saqlanish qonuniga koʻra reaksiyadan keyin massa qanday oʻzgaradi?',
      ru: 'Как меняется общая масса веществ после химической реакции по закону сохранения массы?',
      en: 'According to the Law of Conservation of Mass, total mass after reaction:',
    },
    options: [
      { uz: 'Oʻzgarmaydi (reagentlar massasi = mahsulotlar massasi)', ru: 'Остаётся неизменной (масса реагентов = массе продуктов)', en: 'Stays equal (mass of reactants = mass of products)' },
      { uz: 'Doim ikki barobar kamayadi', ru: 'Всегда уменьшается вдвое', en: 'Always drops by half' },
      { uz: 'Faqat ortadi', ru: 'Только увеличивается', en: 'Always increases' },
    ],
    correctIndex: 0,
    explanation: {
      uz: 'Atomlar yoʻqolmaydi va yangidan paydo boʻlmaydi — faqat qayta birikadi!',
      ru: 'Атомы не исчезают и не появляются из ниоткуда — они лишь перегруппируются.',
      en: 'Atoms are conserved and rearranged; total mass stays identical.',
    },
  },
];

export const chemicalEquationsTopic: TopicData = {
  id: 'chem-equations',
  subjectId: 'chemistry',
  grades: [7, 8, 9],
  status: 'ready',
  title: {
    uz: 'Kimyoviy reaksiya tenglamalari',
    ru: 'Уравнения химических реакций',
    en: 'Chemical Reaction Equations',
  },
  subtitle: {
    uz: 'Reagentlar, mahsulotlar, reaksiya turlari va koeffitsiyentlarni tenglashtirish',
    ru: 'Реагенты, продукты, типы реакций и расстановка коэффициентов',
    en: 'Conservation of mass, reaction types, and balancing coefficients',
  },
  keywords: {
    uz: ['kimyo', 'reaksiya', 'tenglama', 'koeffitsiyent', 'reagent', 'mahsulot'],
    ru: ['химия', 'реакция', 'уравнение', 'коэффициент', 'реагенты'],
    en: ['chemistry', 'reaction', 'equation', 'balancing', 'stoichiometry'],
  },
  slides: [
    {
      id: 'ce-s1',
      kind: 'title',
      title: {
        uz: 'Kimyoviy reaksiya tenglamasi nima?',
        ru: 'Что такое уравнение химической реакции?',
        en: 'What Is a Chemical Equation?',
      },
      body: {
        uz: 'Reaksiya tenglamasi — moddalar orasidagi kimyoviy oʻzgarishni formulalar va strelka (→) yordamida qisqa yozishdir. Chapda reagentlar, oʻngda esa mahsulotlar turadi.',
        ru: 'Химическое уравнение записывает превращение веществ с помощью формул: слева — исходные реагенты, справа — образовавшиеся продукты.',
        en: 'A chemical equation records reactions symbolically: reactants on the left arrow into new products on the right.',
      },
      highlight: {
        uz: '2H₂ + O₂  →  2H₂O',
        ru: '2H₂ + O₂  →  2H₂O',
        en: '2H₂ + O₂  →  2H₂O',
      },
      visual: 'chem-reactions',
    },
    {
      id: 'ce-s2',
      kind: 'explanation',
      title: {
        uz: 'Massaning saqlanish qonuni',
        ru: 'Закон сохранения массы веществ',
        en: 'Law of Conservation of Mass',
      },
      body: {
        uz: 'Reaksiya davomida atomlar soni oʻzgarmaydi! Shuning uchun chap tomondagi har bir element atomlari soni oʻng tomondagiga teng boʻlishi shart.',
        ru: 'Число атомов каждого элемента до реакции всегда равно числу атомов после реакции. Для этого перед формулами ставят коэффициенты.',
        en: 'Atoms are never created or destroyed in a reaction — coefficients before formulas balance every atom count.',
      },
      visual: 'chem-reactions',
    },
    {
      id: 'ce-s3',
      kind: 'example',
      title: {
        uz: 'Asosiy reaksiya turlari',
        ru: 'Основные типы химических реакций',
        en: 'Four Main Types of Reactions',
      },
      body: {
        uz: '1) Birikish (A + B → AB), 2) Parchalanish (AB → A + B), 3) Oʻrin olish (A + BC → AC + B), 4) Almashinish (AB + CD → AD + CB).',
        ru: '1) Соединение, 2) Разложение, 3) Замещение, 4) Обмен.',
        en: 'Synthesis (combine), Decomposition (split), Single replacement (swap one), Double replacement (swap partners).',
      },
      highlight: {
        uz: 'Birikish · Parchalanish · Oʻrin olish · Almashinish',
        ru: 'Соединение · Разложение · Замещение · Обмен',
        en: 'Synthesis · Decomposition · Single · Double',
      },
      visual: 'chemistry-atoms',
    },
    {
      id: 'ce-s4',
      kind: 'summary',
      title: {
        uz: 'Reaksiyalarni tenglashtirishga tayyormisiz?',
        ru: 'Готовы уравнивать реакции?',
        en: 'Ready to Balance Equations?',
      },
      body: {
        uz: 'Pastdagi laboratoriya oʻyinida koeffitsiyentlarni sozlab atomlar balansini tenglang!',
        ru: 'Подбирайте коэффициенты в интерактивном балансировщике и побеждайте в играх!',
        en: 'Balance coefficients live in the Chemistry Balancer and race your classmates!',
      },
      visual: 'chem-reactions',
    },
  ],
  games: [
    {
      id: 'ce-balance',
      type: 'reaction-balance',
      title: {
        uz: 'Reaksiya tenglamalarini tenglashtir',
        ru: 'Уравнивание реакций',
        en: 'Reaction Equation Balancer',
      },
      instruction: {
        uz: 'Chap va oʻng tomondagi atomlar soni tenglashguncha koeffitsiyentlarni sozlang!',
        ru: 'Подберите коэффициенты так, чтобы число атомов слева и справа совпало!',
        en: 'Adjust coefficients until every element has equal atoms on both sides!',
      },
    },
    {
      id: 'ce-sort',
      type: 'drag-sort',
      title: {
        uz: 'Reaksiya turlarini ajrat',
        ru: 'Определи тип реакции',
        en: 'Sort Reaction Types',
      },
      instruction: {
        uz: 'Har bir kimyoviy reaksiyani mos turiga joylashtiring!',
        ru: 'Распределите уравнения по типам химических реакций!',
        en: 'Match each reaction equation to its reaction category!',
      },
      baskets: [
        { id: 'syn', label: { uz: 'Birikish (A+B→AB)', ru: 'Соединение', en: 'Synthesis' }, color: '#2563EB' },
        { id: 'dec', label: { uz: 'Parchalanish (AB→A+B)', ru: 'Разложение', en: 'Decomposition' }, color: '#D97706' },
        { id: 'rep', label: { uz: 'Oʻrin olish (A+BC→AC+B)', ru: 'Замещение', en: 'Replacement' }, color: '#059669' },
      ],
      sortCards: [
        {
          id: 'rcs1',
          label: { uz: '2H₂ + O₂ → 2H₂O', ru: '2H₂ + O₂ → 2H₂O', en: '2H₂ + O₂ → 2H₂O' },
          basketId: 'syn',
          explanation: { uz: '2 ta oddiy moddadan 1 ta murakkab modda hosil boʻldi.', ru: 'Два вещества соединились в одно.', en: 'Two reactants combine into one compound.' },
        },
        {
          id: 'rcs2',
          label: { uz: 'N₂ + 3H₂ → 2NH₃', ru: 'N₂ + 3H₂ → 2NH₃', en: 'N₂ + 3H₂ → 2NH₃' },
          basketId: 'syn',
          explanation: { uz: 'Azot va vodorod birikib ammiak hosil qildi.', ru: 'Азот и водород соединились в аммиак.', en: 'Nitrogen and hydrogen combine into ammonia.' },
        },
        {
          id: 'rcs3',
          label: { uz: 'CaCO₃ → CaO + CO₂', ru: 'CaCO₃ → CaO + CO₂', en: 'CaCO₃ → CaO + CO₂' },
          basketId: 'dec',
          explanation: { uz: 'Bitta modda 2 ta moddaga parchalandi.', ru: 'Одно вещество распалось на два.', en: 'One substance splits into two.' },
        },
        {
          id: 'rcs4',
          label: { uz: '2KClO₃ → 2KCl + 3O₂', ru: '2KClO₃ → 2KCl + 3O₂', en: '2KClO₃ → 2KCl + 3O₂' },
          basketId: 'dec',
          explanation: { uz: 'Qizdirilganda kislorod ajralib parchalanadi.', ru: 'Разложение с выделением кислорода.', en: 'Thermal decomposition releasing oxygen.' },
        },
        {
          id: 'rcs5',
          label: { uz: 'Fe + 2HCl → FeCl₂ + H₂', ru: 'Fe + 2HCl → FeCl₂ + H₂', en: 'Fe + 2HCl → FeCl₂ + H₂' },
          basketId: 'rep',
          explanation: { uz: 'Temir kislotadagi vodorod oʻrnini oldi.', ru: 'Железо замещает водород.', en: 'Iron replaces hydrogen in HCl.' },
        },
        {
          id: 'rcs6',
          label: { uz: 'Zn + CuSO₄ → ZnSO₄ + Cu', ru: 'Zn + CuSO₄ → ZnSO₄ + Cu', en: 'Zn + CuSO₄ → ZnSO₄ + Cu' },
          basketId: 'rep',
          explanation: { uz: 'Rux misni tuz eritmasidan siqib chiqardi.', ru: 'Цинк вытесняет медь из соли.', en: 'Zinc displaces copper from solution.' },
        },
      ],
    },
    {
      id: 'ce-car',
      type: 'car-race',
      title: { uz: 'Moshina poygasi: Kimyo tenglamalari', ru: 'Гонка: Уравнения реакций', en: 'Car race: Reactions' },
      instruction: { uz: 'Savolga birinchi javob bergan jamoa oldinga chiqadi!', ru: 'Первая команда с верным ответом ускоряет машину!', en: 'First team color to answer boosts ahead!' },
      quizQuestions: reactionQuiz,
    },
    {
      id: 'ce-meteor',
      type: 'meteor-blast',
      title: { uz: 'Meteor hujumi: Kimyoviy reaksiyalar', ru: 'Метеоры: Химические реакции', en: 'Meteor blast: Reactions' },
      instruction: { uz: 'Toʻgʻri javobli meteoritni urib tushiring!', ru: 'Сбейте метеорит с правильным ответом!', en: 'Blast the meteor matching each reaction question!' },
      quizQuestions: reactionQuiz,
    },
  ],
};
