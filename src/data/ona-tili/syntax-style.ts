import { QuizQuestion, TopicData } from '../../types/curriculum';

const syntaxQuestions: QuizQuestion[] = [
  {
    id: 'sy1',
    prompt: { uz: '«Biz ertaga muzeyga boramiz» gapida ega qaysi soʻz?', ru: 'Какое слово является подлежащим в «Biz ertaga muzeyga boramiz»?', en: 'In "Biz ertaga muzeyga boramiz", which word is the subject (ega)?' },
    options: [{ uz: 'Biz', ru: 'Biz (Мы)', en: 'Biz (We)' }, { uz: 'ertaga', ru: 'ertaga (завтра)', en: 'ertaga' }, { uz: 'muzeyga', ru: 'muzeyga', en: 'muzeyga' }, { uz: 'boramiz', ru: 'boramiz', en: 'boramiz' }],
    correctIndex: 0,
    explanation: { uz: 'Kim? — Biz. Harakatni bajaruvchi shaxs ega boʻladi.', ru: 'Кто? — Biz (мы). Это подлежащее.', en: '"Biz" answers Who? (Kim?) — the subject.' },
  },
  {
    id: 'sy2',
    prompt: { uz: '«Gullar chiroyli ochildi» gapida «chiroyli» qaysi gap boʻlagi?', ru: 'Каким членом предложения является «chiroyli»?', en: 'In "Gullar chiroyli ochildi", what is "chiroyli"?' },
    options: [{ uz: 'Hol (qanday tarzda?)', ru: 'Обстоятельство (как?)', en: 'Adverbial (hol)' }, { uz: 'Ega', ru: 'Подлежащее', en: 'Subject' }, { uz: 'Kesim', ru: 'Сказуемое', en: 'Predicate' }],
    correctIndex: 0,
    explanation: { uz: 'Feʼldan oldin kelib qay tarzda bajarilishini bildirgani uchun ravish holi.', ru: 'Отвечает на вопрос «как открылись?» — обстоятельство образа действия.', en: 'Modifies the verb "ochildi" (how?) -> adverbial.' },
  },
  {
    id: 'sy3',
    prompt: { uz: 'Qaysi soʻzda tutuq belgisi (ʼ) toʻgʻri qoʻllangan?', ru: 'В каком слове разделительный знак (ʼ) стоит правильно?', en: 'Which word uses the Uzbek glottal stop (ʼ) correctly?' },
    options: [{ uz: 'Maʼno', ru: 'Maʼno', en: 'Maʼno' }, { uz: 'Mʼano', ru: 'Mʼano', en: 'Mʼano' }, { uz: 'Manʼo', ru: 'Manʼo', en: 'Manʼo' }, { uz: 'Maʼnʼo', ru: 'Maʼnʼo', en: 'Maʼnʼo' }],
    correctIndex: 0,
    explanation: { uz: 'Maʼno, raʼy, taʼlim kabi soʻzlarda unlidan keyin tutuq belgisi qoʻyiladi.', ru: 'В словах maʼno, taʼlim знак ставится после гласной.', en: 'In maʼno, the mark splits the syllable cleanly.' },
  },
  {
    id: 'sy4',
    prompt: { uz: 'Sinonimlar qatorini belgilang:', ru: 'Укажите ряд синонимов:', en: 'Identify the pair of synonyms:' },
    options: [{ uz: 'Vatan — Yurt', ru: 'Vatan — Yurt (Родина)', en: 'Vatan — Yurt' }, { uz: 'Katta — Kichik', ru: 'Katta — Kichik (Большой — маленький)', en: 'Katta — Kichik' }, { uz: 'Issiq — Sovuq', ru: 'Issiq — Sovuq', en: 'Issiq — Sovuq' }],
    correctIndex: 0,
    explanation: { uz: 'Vatan va yurt maʼnodosh (sinonim) soʻzlar, qolganlari antonimdir.', ru: 'Vatan и Yurt близки по значению (синонимы).', en: 'Vatan and Yurt share meaning; the others are opposites.' },
  },
  {
    id: 'sy5',
    prompt: { uz: 'Oʻzbek tilida kelishiklar soni nechta?', ru: 'Сколько падежей в узбекском языке?', en: 'How many grammatical cases exist in Uzbek?' },
    options: [{ uz: '6 ta', ru: '6', en: '6' }, { uz: '4 ta', ru: '4', en: '4' }, { uz: '8 ta', ru: '8', en: '8' }],
    correctIndex: 0,
    explanation: { uz: 'Bosh, Qaratqich (-ning), Tushum (-ni), Joʻnalish (-ga), Oʻrin-payt (-da), Chiqish (-dan).', ru: 'В узбекском языке 6 падежей.', en: 'There are 6 standard Uzbek noun cases.' },
  },
  {
    id: 'sy6',
    prompt: { uz: 'Yangilangan oʻzbek alifbosida «Maʼrifatparvarlik» soʻzida nechta maxsus belgi bor?', ru: 'Какой знак используется в «Taʼlim»?', en: 'Which mark appears inside «Taʼlim» and «Saʼnat»?' },
    options: [{ uz: 'Tutuq belgisi (ʼ)', ru: 'Апостроф / гортанная смычка (ʼ)', en: 'Glottal stop mark (ʼ)' }, { uz: 'Tire (—)', ru: 'Тире', en: 'Dash' }, { uz: 'Undov (!)', ru: 'Восклицательный знак', en: 'Exclamation mark' }],
    correctIndex: 0,
    explanation: { uz: 'Tutuq belgisi unlini choʻzish yoki boʻgʻinni ajratish uchun saqlab qolingan.', ru: 'Знак (ʼ) разделяет слоги или удлиняет гласную.', en: 'The glottal mark (ʼ) remains essential in Uzbek spelling.' },
  },
];

export const syntaxStyleTopic: TopicData = {
  id: 'ot-syntax-style',
  subjectId: 'ona-tili',
  grades: [6, 7, 8, 9],
  status: 'ready',
  title: { uz: 'Gap boʻlaklari, kelishiklar va uslubiyat', ru: 'Синтаксис, падежи и орфография (6–9 кл.)', en: 'Uzbek Syntax, Cases & Style (Grades 6–9)' },
  subtitle: { uz: 'Ega, kesim, ikkinchi darajali boʻlaklar, sinonimlar va imlo qoidalari', ru: 'Главные и второстепенные члены предложения, падежи и лексика', en: 'Sentence parts, 6 noun cases, synonyms & spelling rules' },
  keywords: { uz: ['sintaksis', 'gap bolaklari', 'kelishik', 'sinonim', 'imlo', 'tutuq belgisi'], ru: ['синтаксис', 'падежи', 'члены предложения', 'орфография'], en: ['syntax', 'sentence parts', 'cases', 'orthography'] },
  slides: [
    {
      id: 'sy-s1',
      kind: 'title',
      title: { uz: 'Gap boʻlaklari va sintaksis', ru: 'Члены предложения в узбекском языке', en: 'Sentence Structure in Uzbek' },
      body: { uz: 'Gapning bosh boʻlaklari — Ega va Kesim. Ikkinchi darajali boʻlaklar — Aniqlovchi, Toʻldiruvchi va Hol.', ru: 'Главные члены — подлежащее (Ega) и сказуемое (Kesim); второстепенные — определение, дополнение и обстоятельство.', en: 'Core parts: Ega (Subject) & Kesim (Predicate). Secondary parts add detail.' },
      visual: 'uzbek-alphabet-strokes',
    },
    {
      id: 'sy-s2',
      kind: 'explanation',
      title: { uz: '6 ta kelishik va soʻz maʼnolari', ru: '6 падежей и лексическое значение', en: 'The 6 Noun Cases' },
      body: { uz: 'Bosh (—), Qaratqich (-ning), Tushum (-ni), Joʻnalish (-ga), Oʻrin-payt (-da), Chiqish (-dan).', ru: 'Падежи: Bosh, -ning, -ni, -ga, -da, -dan.', en: 'Suffixes -ning, -ni, -ga, -da, -dan show grammatical roles.' },
      visual: 'vowels-consonants',
    },
    {
      id: 'sy-s3',
      kind: 'example',
      title: { uz: 'Yangilangan imlo va tutuq belgisi', ru: 'Орфография и знак ʼ', en: 'Modern Spelling & Glottal Mark' },
      body: { uz: 'Yangi alifboda Ö, Ğ, Ş, Ç harflari ishlatiladi, shuningdek «maʼno», «eʼlon», «taʼlim» soʻzlarida tutuq belgisi (ʼ) saqlanadi.', ru: 'В новом письме применяются Ö, Ğ, Ş, Ç и знак ʼ в словах типа maʼno, taʼlim.', en: 'Updated letters Ö, Ğ, Ş, Ç pair cleanly with the ʼ glottal mark.' },
      visual: 'uzbek-alphabet-strokes',
    },
    {
      id: 'sy-s4',
      kind: 'summary',
      title: { uz: 'Jamoaviy sinovga tayyormisiz?', ru: 'Готовы к командному турниру?', en: 'Ready for the grammar challenge?' },
      body: { uz: 'Savatlarga ajrating, mantiqiy savollarni yeching va gʻolib boʻling!', ru: 'Сортируйте слова и побеждайте в викторинах!', en: 'Sort parts of speech and win the race!' },
      visual: 'uzbek-alphabet-strokes',
    },
  ],
  games: [
    {
      id: 'sy-sort',
      type: 'drag-sort',
      title: { uz: 'Sinonim va Antonimlarni ajrat', ru: 'Синонимы и антонимы', en: 'Sort Synonyms vs Antonyms' },
      instruction: { uz: 'Soʻz juftliklarini mos savatlarga joylang!', ru: 'Разделите пары на синонимы и антонимы!', en: 'Sort each word pair into Synonym or Antonym!' },
      baskets: [
        { id: 'syn', label: { uz: 'Sinonimlar (Maʼnodosh)', ru: 'Синонимы', en: 'Synonyms' }, color: '#4F5DFF' },
        { id: 'ant', label: { uz: 'Antonimlar (Zid maʼno)', ru: 'Антонимы', en: 'Antonyms' }, color: '#E11D48' },
      ],
      sortCards: [
        { id: 'sc1', label: { uz: 'Vatan — Yurt', ru: 'Vatan — Yurt', en: 'Vatan — Yurt' }, basketId: 'syn', explanation: { uz: 'Bir xil maʼnoli soʻzlar.', ru: 'Слова с близким значением.', en: 'Both mean homeland.' } },
        { id: 'sc2', label: { uz: 'Chiroyli — Goʻzal', ru: 'Chiroyli — Goʻzal', en: 'Chiroyli — Goʻzal' }, basketId: 'syn', explanation: { uz: 'Ikkalasi ham maʼnodosh.', ru: 'Оба означают «красивый».', en: 'Both mean beautiful.' } },
        { id: 'sc3', label: { uz: 'Baxt — Saodat', ru: 'Baxt — Saodat', en: 'Baxt — Saodat' }, basketId: 'syn', explanation: { uz: 'Maʼnodosh soʻzlar.', ru: 'Оба значат «счастье».', en: 'Both mean happiness.' } },
        { id: 'sc4', label: { uz: 'Baland — Past', ru: 'Baland — Past', en: 'Baland — Past' }, basketId: 'ant', explanation: { uz: 'Qarama-qarshi maʼno.', ru: 'Противоположности: высокий — низкий.', en: 'High vs low.' } },
        { id: 'sc5', label: { uz: 'Yorugʻ — Qorongʻi', ru: 'Yorugʻ — Qorongʻi', en: 'Yorugʻ — Qorongʻi' }, basketId: 'ant', explanation: { uz: 'Zid maʼnoli soʻzlar.', ru: 'Светлый — тёмный.', en: 'Bright vs dark.' } },
        { id: 'sc6', label: { uz: 'Yosh — Qari', ru: 'Yosh — Qari', en: 'Yosh — Qari' }, basketId: 'ant', explanation: { uz: 'Antonim juftlik.', ru: 'Молодой — старый.', en: 'Young vs old.' } },
      ],
    },
    {
      id: 'sy-quiz',
      type: 'quiz-race',
      title: { uz: 'Sintaksis poygasi', ru: 'Синтаксическая гонка', en: 'Syntax quiz race' },
      instruction: { uz: 'Birinchi toʻgʻri javob bergan jamoa ball oladi!', ru: 'Первая команда с верным ответом получает балл!', en: 'First team color to tap right scores!' },
      quizQuestions: syntaxQuestions,
    },
    {
      id: 'sy-tug',
      type: 'tug-of-war',
      title: { uz: 'Arqon tortish: Ona tili', ru: 'Перетягивание каната: Родной язык', en: 'Tug of war: Grammar' },
      instruction: { uz: 'Grammatik savolni yechib arqonni torting!', ru: 'Ответьте на вопрос по грамматике и тяните канат!', en: 'Solve the grammar puzzle first!' },
      quizQuestions: syntaxQuestions,
    },
    {
      id: 'sy-team',
      type: 'team-battle',
      title: { uz: 'Jamoaviy bellashuv', ru: 'Командный бой', en: 'Team battle' },
      instruction: { uz: '5 tagacha jamoa bellashadi!', ru: 'До 5 команд одновременно!', en: 'Up to 5 teams battle!' },
      quizQuestions: syntaxQuestions,
    },
  ],
};
