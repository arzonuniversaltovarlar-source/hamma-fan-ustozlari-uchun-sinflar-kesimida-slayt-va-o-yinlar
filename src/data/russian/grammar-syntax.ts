import { QuizQuestion, TopicData } from '../../types/curriculum';

const russianGrammarQuiz: QuizQuestion[] = [
  {
    id: 'rgq1',
    prompt: { uz: '«Облако» qaysi jinsga (род) kiradi?', ru: 'Определите род существительного «облако»:', en: 'What gender is the Russian noun «облако»?' },
    options: [
      { uz: 'Средний род (ОНО)', ru: 'Средний род (оно)', en: 'Neuter — Средний род (ОНО)' },
      { uz: 'Мужской род (ОН)', ru: 'Мужской род (он)', en: 'Masculine — Мужской род (ОН)' },
      { uz: 'Женский род (ОНА)', ru: 'Женский род (она)', en: 'Feminine — Женский род (ОНА)' },
    ],
    correctIndex: 0,
    explanation: { uz: '-о va -е bilan tugagan otlar odatda средний род (оно): облако, море, окно.', ru: 'Окончание -о/-е указывает на средний род: моё облако.', en: 'Nouns ending in -о/-е are typically neuter (оно).' },
  },
  {
    id: 'rgq2',
    prompt: { uz: 'Qaysi savol Творительный падеж (bilan kim/nima?) ga tegishli?', ru: 'На какие вопросы отвечает Творительный падеж?', en: 'Which questions belong to the Instrumental case (Творительный падеж)?' },
    options: [
      { uz: 'Кем? Чем?', ru: 'Кем? Чем?', en: 'Кем? Чем?' },
      { uz: 'Кого? Чего?', ru: 'Кого? Чего?', en: 'Кого? Чего?' },
      { uz: 'Кому? Чему?', ru: 'Кому? Чему?', en: 'Кому? Чему?' },
      { uz: 'О ком? О чём?', ru: 'О ком? О чём?', en: 'О ком? О чём?' },
    ],
    correctIndex: 0,
    explanation: { uz: 'Творительный падеж: (писать) ручкой — чем?, (стать) врачом — кем?', ru: 'Творительный падеж отвечает на вопросы «Кем? Чем?».', en: 'Кем? Чем? — Instrumental case (with/by).' },
  },
  {
    id: 'rgq3',
    prompt: { uz: 'Toʻgʻri moslikni tanlang: «интересн__ книга»', ru: 'Выберите правильное окончание: «интересн__ книга»', en: 'Choose the right ending: «интересн__ книга»' },
    options: [{ uz: '-ая (интересная)', ru: '-ая (интересная)', en: '-ая (интересная)' }, { uz: '-ый', ru: '-ый', en: '-ый' }, { uz: '-ое', ru: '-ое', en: '-ое' }, { uz: '-ие', ru: '-ие', en: '-ие' }],
    correctIndex: 0,
    explanation: { uz: '«Книга» — женский род (она какая?), shuning uchun «интересная книга».', ru: '«Книга» — ж. р., поэтому «интересная».', en: '«Книга» is feminine singular -> -ая.' },
  },
  {
    id: 'rgq4',
    prompt: { uz: 'Qaysi feʼl tugallangan harakatni (Совершенный вид — что сделать?) bildiradi?', ru: 'Укажите глагол совершенного вида (что сделать?):', en: 'Which verb is Perfective aspect (что сделать?)?' },
    options: [{ uz: 'прочитать', ru: 'прочитать', en: 'прочитать' }, { uz: 'читать', ru: 'читать', en: 'читать' }, { uz: 'писать', ru: 'писать', en: 'писать' }, { uz: 'решать', ru: 'решать', en: 'решать' }],
    correctIndex: 0,
    explanation: { uz: '«Прочитать» — oʻqib boʻlmoq (natija bor). «Читать» — jarayon.', ru: 'Что сделать? — прочитать (завершённое действие).', en: '«прочитать» expresses a completed action.' },
  },
  {
    id: 'rgq5',
    prompt: { uz: '«Мы изучаем физику в школе» gapida «в школе» qaysi kelishikda?', ru: 'В каком падеже стоит слово «в школе» в предложении «Мы изучаем физику в школе»?', en: 'Which case is «в школе» in «Мы изучаем физику в школе»?' },
    options: [
      { uz: 'Предложный падеж (где? в чём?)', ru: 'Предложный падеж (где? о чём?)', en: 'Prepositional case (Предложный)' },
      { uz: 'Именительный падеж', ru: 'Именительный падеж', en: 'Nominative case' },
      { uz: 'Дательный падеж', ru: 'Дательный падеж', en: 'Dative case' },
    ],
    correctIndex: 0,
    explanation: { uz: '«в / на + -е» oʻrin-joyni bildirganda Предложный падеж boʻladi.', ru: 'Где? В школе — Предложный падеж с предлогом «в».', en: '«в + -е» marks location in the Prepositional case.' },
  },
  {
    id: 'rgq6',
    prompt: { uz: 'Bogʻlangan qoʻshma gap bogʻlovchisini toping: «Светило солнце, ___ дул прохладный ветер.»', ru: 'Подберите противительный союз: «Светило солнце, ___ дул прохладный ветер.»', en: 'Pick the contrasting conjunction: «Светило солнце, ___ дул прохладный ветер.»' },
    options: [{ uz: 'но (ammo)', ru: 'но', en: 'но' }, { uz: 'потому что', ru: 'потому что', en: 'потому что' }, { uz: 'чтобы', ru: 'чтобы', en: 'чтобы' }],
    correctIndex: 0,
    explanation: { uz: 'Qarama-qarshilik mazmuni uchun «но» bogʻlovchisi qoʻllanadi.', ru: 'Противительный союз «но» связывает контрастные части.', en: '«но» contrasts sunny weather with cool wind.' },
  },
];

export const russianGrammarTopic: TopicData = {
  id: 'ru-grammar-upper',
  subjectId: 'russian',
  grades: [6, 7, 8, 9],
  status: 'ready',
  title: { uz: 'Otlar jinsi, kelishiklar va sintaksis', ru: 'Род, падежи, вид глагола и синтаксис (6–9 кл.)', en: 'Russian Grammar: Gender, Cases & Aspect (Grades 6–9)' },
  subtitle: { uz: '6–9-sinflar uchun 3 ta jins, 6 ta padej, feʼl turlari va qoʻshma gaplar', ru: 'Три рода существительных, падежи, вид глагола и сложные предложения', en: 'Noun gender, 6 Russian cases, verb aspect, and complex sentences' },
  keywords: { uz: ['rus tili', 'jins', 'padej', 'kelishik', 'grammatika', '9-sinf'], ru: ['род', 'падежи', 'вид глагола', 'синтаксис', 'грамматика'], en: ['russian grammar', 'cases', 'gender', 'verb aspect'] },
  slides: [
    {
      id: 'rg-s1',
      kind: 'title',
      title: { uz: 'Rus tilida jins va kelishik tizimi', ru: 'Грамматика русского языка: род и падежи', en: 'Russian Gender & Case System' },
      body: { uz: 'Yuqori sinflarda soʻzlarning jinsini (он, она, оно), 6 ta padej qoʻshimchalarini va feʼl turlarini aniq qoʻllash muhim.', ru: 'В 6–9 классах важно уверенно различать род, падежные окончания и виды глагола.', en: 'In grades 6–9, we master noun agreement, all 6 cases, and verb aspect.' },
      visual: 'russian-grammar',
    },
    {
      id: 'rg-s2',
      kind: 'explanation',
      title: { uz: 'Otlarning 3 ta jinsi (Род существительных)', ru: 'Мужской, женский и средний род', en: 'Three Grammatical Genders' },
      body: { uz: 'Мужской (он): undosh bilan tugaydi (учебник, класс). Женский (она): -а/-я (книга, земля). Средний (оно): -о/-е (окно, здание).', ru: 'ОН — нулевое окончание (дом); ОНА — -а/-я (книга); ОНО — -о/-е (окно, море).', en: 'ОН ends in consonant; ОНА ends in -а/-я; ОНО ends in -о/-е.' },
      visual: 'russian-grammar',
    },
    {
      id: 'rg-s3',
      kind: 'example',
      title: { uz: '6 ta padej va feʼl koʻrinishlari', ru: '6 падежей и совершенный / несовершенный вид', en: 'The 6 Cases & Verb Aspect' },
      body: { uz: 'Именительный (кто?), Родительный (кого?), Дательный (кому?), Винительный (кого/что?), Творительный (кем/чем?), Предложный (о ком/где?).', ru: 'Несовершенный вид (что делать? — решать) vs совершенный вид (что сделать? — решить).', en: 'Master who/whose/to whom/whom/with/about + ongoing vs completed verbs!' },
      visual: 'russian-grammar',
    },
    {
      id: 'rg-s4',
      kind: 'summary',
      title: { uz: 'Jamoaviy rus tili bellashuvi!', ru: 'К грамматическим состязаниям!', en: 'Time for upper-grade practice!' },
      body: { uz: 'Soʻzlarni jinslariga ajrating va poygada birinchi javob bering!', ru: 'Распределяйте слова по родам и соревнуйтесь в гонке!', en: 'Sort nouns by gender and race on cases!' },
      visual: 'russian-grammar',
    },
  ],
  games: [
    {
      id: 'rg-sort',
      type: 'drag-sort',
      title: { uz: 'Otlarning jinsini aniqlang (ОН / ОНА / ОНО)', ru: 'Распределите по родам (ОН / ОНА / ОНО)', en: 'Sort nouns by gender' },
      instruction: { uz: 'Har bir ruscha soʻzni mos jins savatiga soling!', ru: 'Отнесите каждое существительное к нужному роду!', en: 'Drag or tap each noun into Masculine, Feminine, or Neuter!' },
      baskets: [
        { id: 'm', label: { uz: 'Мужской (ОН)', ru: 'Мужской (он)', en: 'Masculine (ОН)' }, color: '#2563EB' },
        { id: 'f', label: { uz: 'Женский (ОНА)', ru: 'Женский (она)', en: 'Feminine (ОНА)' }, color: '#E11D48' },
        { id: 'n', label: { uz: 'Средний (ОНО)', ru: 'Средний (оно)', en: 'Neuter (ОНО)' }, color: '#D97706' },
      ],
      sortCards: [
        { id: 'rgc1', label: { uz: 'Учебник', ru: 'Учебник', en: 'Учебник' }, basketId: 'm', explanation: { uz: 'Мой учебник — мужской род.', ru: 'Нулевое окончание — мужской род.', en: 'Consonant ending -> masculine.' } },
        { id: 'rgc2', label: { uz: 'Университет', ru: 'Университет', en: 'Университет' }, basketId: 'm', explanation: { uz: 'Наш университет — мужской род.', ru: 'Мужской род.', en: 'Masculine noun.' } },
        { id: 'rgc3', label: { uz: 'Библиотека', ru: 'Библиотека', en: 'Библиотека' }, basketId: 'f', explanation: { uz: '-а qoʻshimchasi — женский род.', ru: 'Окончание -а — женский род.', en: 'Ends in -а -> feminine.' } },
        { id: 'rgc4', label: { uz: 'Статья', ru: 'Статья', en: 'Статья' }, basketId: 'f', explanation: { uz: '-я qoʻshimchasi — женский род.', ru: 'Окончание -я — женский род.', en: 'Ends in -я -> feminine.' } },
        { id: 'rgc5', label: { uz: 'Упражнение', ru: 'Упражнение', en: 'Упражнение' }, basketId: 'n', explanation: { uz: '-е bilan tugaydi — средний род.', ru: 'Окончание -е — средний род.', en: 'Ends in -е -> neuter.' } },
        { id: 'rgc6', label: { uz: 'Искусство', ru: 'Искусство', en: 'Искусство' }, basketId: 'n', explanation: { uz: '-о bilan tugaydi — средний род.', ru: 'Окончание -о — средний род.', en: 'Ends in -о -> neuter.' } },
      ],
    },
    {
      id: 'rg-car',
      type: 'car-race',
      title: { uz: 'Moshina poygasi: Grammatika', ru: 'Гонка: Падежи и синтаксис', en: 'Car race: Russian grammar' },
      instruction: { uz: 'Birinchi toʻgʻri javob bergan rang gʻalaba qozonadi!', ru: 'Чей цвет ответит первым — получает ускорение!', en: 'First team color to answer wins!' },
      quizQuestions: russianGrammarQuiz,
    },
    {
      id: 'rg-tug',
      type: 'tug-of-war',
      title: { uz: 'Arqon tortish: Kelishiklar', ru: 'Перетягивание каната: Грамматика', en: 'Tug of war: Russian cases' },
      instruction: { uz: 'Toʻgʻri padej va feʼlni topib arqonni torting!', ru: 'Отвечайте верно и перетяните канат!', en: 'Answer first to pull the rope!' },
      quizQuestions: russianGrammarQuiz,
    },
    {
      id: 'rg-team',
      type: 'team-battle',
      title: { uz: 'Jamoaviy bellashuv: 6–9-sinf', ru: 'Командный бой: 6–9 класс', en: 'Team battle: Grades 6–9' },
      instruction: { uz: '5 tagacha jamoa doskada bellashadi!', ru: 'До 5 команд одновременно!', en: 'Up to 5 teams race simultaneously!' },
      quizQuestions: russianGrammarQuiz,
    },
  ],
};
