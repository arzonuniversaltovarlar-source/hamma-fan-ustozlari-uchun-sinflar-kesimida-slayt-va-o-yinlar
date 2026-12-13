import { QuizQuestion, TopicData } from '../../types/curriculum';

const literatureQuiz: QuizQuestion[] = [
  {
    id: 'lit1',
    prompt: { uz: '«Tilga eʼtibor — elga eʼtibor» hikmati qaysi buyuk mutafakkir ijodidan?', ru: 'К какому великому мыслителю восходит завет о ценности языка «Tilga eʼtibor — elga eʼtibor»?', en: 'Which great poet & thinker wrote extensively on the dignity of the Uzbek language?' },
    options: [{ uz: 'Alisher Navoiy', ru: 'Алишер Навои', en: 'Alisher Navoi' }, { uz: 'Ibn Sino', ru: 'Ибн Сина', en: 'Avicenna' }, { uz: 'Al-Xorazmiy', ru: 'Аль-Хорезми', en: 'Al-Khwarizmi' }],
    correctIndex: 0,
    explanation: { uz: 'Alisher Navoiy «Muhokamat ul-lugʻatayn» asarida ona tilimiz boyligini isbotlagan.', ru: 'Алишер Навои прославил богатство языка в трудах и поэзии.', en: 'Alisher Navoi championed the richness of Turkic literature.' },
  },
  {
    id: 'lit2',
    prompt: { uz: '«Oʻtkan kunlar» romani muallifi kim?', ru: 'Кто автор первого узбекского романа «Минувшие дни» («Oʻtkan kunlar»)?', en: 'Who wrote the landmark novel "Oʻtkan kunlar" (Bygone Days)?' },
    options: [{ uz: 'Abdulla Qodiriy', ru: 'Абдулла Кадыри', en: 'Abdulla Qodiriy' }, { uz: 'Gʻafur Gʻulom', ru: 'Гафур Гулям', en: 'Gʻafur Gʻulom' }, { uz: 'Oybek', ru: 'Айбек', en: 'Oybek' }],
    correctIndex: 0,
    explanation: { uz: 'Abdulla Qodiriy — oʻzbek romanchiligining asoschisi.', ru: 'Абдулла Кадыри — основоположник узбекского романа.', en: 'Abdulla Qodiriy founded the modern Uzbek novel.' },
  },
  {
    id: 'lit3',
    prompt: { uz: '«Bulutlar yigʻlab yubordi» — bu qaysi badiiy tasvir vositasi?', ru: '«Тучи заплакали» — какой это художественный приём?', en: '"The clouds wept" — which literary device is this?' },
    options: [{ uz: 'Jonlantirish (tashxis)', ru: 'Олицетворение', en: 'Personification' }, { uz: 'Mubolagʻa', ru: 'Гипербола', en: 'Hyperbole' }, { uz: 'Qofiya', ru: 'Рифма', en: 'Rhyme' }],
    correctIndex: 0,
    explanation: { uz: 'Jonsiz narsalarga inson xususiyatini berish jonlantirish deyiladi.', ru: 'Наделение неживой природы качествами человека — олицетворение.', en: 'Giving human feelings to nature is personification.' },
  },
  {
    id: 'lit4',
    prompt: { uz: '«Bilagi zoʻr birni yiqar, bilimi zoʻr — mingni» maqolining asosiy gʻoyasi nima?', ru: 'Главная мысль пословицы «Сильный одолеет одного, а знающий — тысячу»:', en: 'What is the main message of "Strength beats one; knowledge beats a thousand"?' },
    options: [{ uz: 'Ilm-maʼrifat kuchdan ustundir', ru: 'Знания и разум сильнее физической силы', en: 'Wisdom and learning triumph over brute force' }, { uz: 'Sport bilan shugʻullanmaslik kerak', ru: 'Не нужно заниматься спортом', en: 'Sports are unnecessary' }, { uz: 'Vaqt juda tez oʻtadi', ru: 'Время быстро летит', en: 'Time passes quickly' }],
    correctIndex: 0,
    explanation: { uz: 'Aql va bilim bilan katta muammolarni hal etish mumkin.', ru: 'Разум и образование открывают любые вершины.', en: 'Knowledge empowers people far beyond physical strength.' },
  },
  {
    id: 'lit5',
    prompt: { uz: 'Besh dostonni oʻz ichiga olgan majmua adabiyotda nima deyiladi?', ru: 'Как называется цикл из пяти крупных поэм в классической восточной литературе?', en: 'What is a classical cycle of five epic poems called?' },
    options: [{ uz: 'Xamsa', ru: 'Хамса', en: 'Khamsa' }, { uz: 'Ruboiy', ru: 'Рубаи', en: 'Rubaiyat' }, { uz: 'Masnaviy', ru: 'Маснави', en: 'Masnavi' }],
    correctIndex: 0,
    explanation: { uz: '«Xamsa» arabchadan «beshlik» degan maʼnoni anglatadi.', ru: '«Хамса» означает «пятерица» — пять поэм.', en: 'Khamsa means "quintet" — five epic poems.' },
  },
  {
    id: 'lit6',
    prompt: { uz: 'Matnning asosiy gʻoyasini (gʻoyaviy mazmunini) qanday aniqlaymiz?', ru: 'Как определить главную идею прочитанного текста?', en: 'How do we identify a passage’s central theme?' },
    options: [{ uz: 'Muallif nimani uqtirmoqchi ekanini tahlil qilib', ru: 'Понять, что автор хочет донести до читателя', en: 'Examine the core message the author conveys' }, { uz: 'Faqat birinchi soʻzni oʻqib', ru: 'Прочитать только первое слово', en: 'Read only the first word' }, { uz: 'Gaplar sonini sanab', ru: 'Посчитать количество точек', en: 'Count the periods' }],
    correctIndex: 0,
    explanation: { uz: 'Asosiy gʻoya qahramonlar harakati va xulosa orqali anglashiladi.', ru: 'Главная мысль раскрывается через поступки героев и итог.', en: 'Analyze character choices and resolution to find the theme.' },
  },
];

export const literatureAnalysisTopic: TopicData = {
  id: 'read-literature-upper',
  subjectId: 'reading',
  grades: [5, 6, 7, 8, 9],
  status: 'ready',
  title: { uz: 'Adabiy tahlil, maqollar va mumtoz meros', ru: 'Анализ текста, пословицы и классика (5–9 кл.)', en: 'Literary Analysis, Proverbs & Classics (Grades 5–9)' },
  subtitle: { uz: '5–9-sinflar uchun badiiy tasvir vositalari, matn gʻoyasi va buyuk siymolar', ru: 'Тропы, главная мысль текста, пословицы и великие авторы для 5–9 классов', en: 'Metaphors, reading comprehension & classical authors' },
  keywords: { uz: ['adabiyot', 'navoiy', 'qodiriy', 'maqol', 'tahlil', 'xamsa'], ru: ['литература', 'анализ текста', 'пословицы', 'навои'], en: ['literature', 'reading comprehension', 'proverbs', 'analysis'] },
  slides: [
    {
      id: 'lit-s1',
      kind: 'title',
      title: { uz: 'Matnni chuqur tushunib oʻqish', ru: 'Вдумчивое чтение и анализ текста', en: 'Deep Reading & Literary Analysis' },
      body: { uz: 'Yuqori sinflarda matnning asosiy gʻoyasini topish, jonlantirish, oʻxshatish va mubolagʻa kabi badiiy vositalarni ajratish oʻrganiladi.', ru: 'В 5–9 классах мы анализируем идею текста и художественные приёмы: олицетворение, сравнение и гиперболу.', en: 'Grades 5–9 focus on central themes, figurative devices, and classical heritage.' },
      visual: 'fairy-tale-book',
    },
    {
      id: 'lit-s2',
      kind: 'explanation',
      title: { uz: 'Badiiy tasvir vositalari', ru: 'Выразительные средства речи', en: 'Figurative Devices' },
      body: { uz: 'Oʻxshatish (-dek/-day), Jonlantirish (tabiatga jon kiritish), Mubolagʻa (kuchaytirib tasvirlash).', ru: 'Сравнение, олицетворение (оживление природы) и гипербола (преувеличение).', en: 'Simile, Personification, and Hyperbole bring prose and poetry to life.' },
      visual: 'fairy-tale-book',
    },
    {
      id: 'lit-s3',
      kind: 'summary',
      title: { uz: 'Adabiy bellashuv!', ru: 'Литературная викторина!', en: 'Literary Quiz Time!' },
      body: { uz: 'Maqol va adabiy savollarda bilimdonligingizni koʻrsating!', ru: 'Покажите знание произведений и пословиц!', en: 'Test your knowledge of classics and proverbs!' },
      visual: 'fairy-tale-book',
    },
  ],
  games: [
    {
      id: 'lit-quiz',
      type: 'quiz-race',
      title: { uz: 'Adabiyot poygasi', ru: 'Литературная гонка', en: 'Literature quiz race' },
      instruction: { uz: 'Savollarga birinchi boʻlib javob bering!', ru: 'Ответьте быстрее соперников!', en: 'First team color to answer wins!' },
      quizQuestions: literatureQuiz,
    },
    {
      id: 'lit-pairs',
      type: 'match-pairs',
      title: { uz: 'Adib va asarni juftlang', ru: 'Соедини автора и произведение', en: 'Match author & work' },
      instruction: { uz: 'Asarlarni mualliflari bilan bogʻlang.', ru: 'Соедините авторов с их знаменитыми трудами.', en: 'Match famous writers with their works.' },
      pairs: [
        { id: 'lp1', left: { uz: 'Alisher Navoiy', ru: 'Алишер Навои', en: 'Alisher Navoi' }, right: { uz: 'Xamsa', ru: 'Хамса', en: 'Khamsa' } },
        { id: 'lp2', left: { uz: 'Abdulla Qodiriy', ru: 'Абдулла Кадыри', en: 'Abdulla Qodiriy' }, right: { uz: 'Oʻtkan kunlar', ru: 'Минувшие дни', en: 'Bygone Days' } },
        { id: 'lp3', left: { uz: 'Zahiriddin Bobur', ru: 'Захириддин Бабур', en: 'Babur' }, right: { uz: 'Boburnoma', ru: 'Бабурнаме', en: 'Baburnama' } },
        { id: 'lp4', left: { uz: 'Gʻafur Gʻulom', ru: 'Гафур Гулям', en: 'Gʻafur Gʻulom' }, right: { uz: 'Shum bola', ru: 'Озорник', en: 'Shum bola' } },
        { id: 'lp5', left: { uz: 'Xudoyberdi Toʻxtaboyev', ru: 'Худойберды Тухтабаев', en: 'X. Toʻxtaboyev' }, right: { uz: 'Sariq devni minib', ru: 'Верхом на жёлтом диве', en: 'Riding the Yellow Giant' } },
        { id: 'lp6', left: { uz: 'Chingiz Aytmatov', ru: 'Чингиз Айтматов', en: 'Chingiz Aitmatov' }, right: { uz: 'Oq kema', ru: 'Белый пароход', en: 'The White Ship' } },
      ],
    },
    {
      id: 'lit-tug',
      type: 'tug-of-war',
      title: { uz: 'Arqon tortish: Adabiyot', ru: 'Перетягивание каната: Литература', en: 'Tug of war: Literature' },
      instruction: { uz: 'Tezkor javob berib arqonni torting!', ru: 'Ответьте первым и тяните канат!', en: 'Answer first to pull the rope!' },
      quizQuestions: literatureQuiz,
    },
  ],
};
