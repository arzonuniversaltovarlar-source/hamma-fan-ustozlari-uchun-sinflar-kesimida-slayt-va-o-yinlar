import { QuizQuestion, TopicData } from '../../types/curriculum';

const algorithmsQuiz: QuizQuestion[] = [
  {
    id: 'alg1',
    prompt: { uz: 'Ikkilik sanoq sistemasida (Binary) 1010₂ oʻnlikda nechaga teng?', ru: 'Чему равно двоичное число 1010₂ в десятичной системе?', en: 'What is binary 1010₂ in decimal?' },
    options: [{ uz: '10', ru: '10', en: '10' }, { uz: '8', ru: '8', en: '8' }, { uz: '12', ru: '12', en: '12' }, { uz: '5', ru: '5', en: '5' }],
    correctIndex: 0,
    explanation: { uz: '1×8 + 0×4 + 1×2 + 0×1 = 8 + 2 = 10.', ru: '1×8 + 0×4 + 1×2 + 0×1 = 10.', en: '8 + 2 = 10.' },
  },
  {
    id: 'alg2',
    prompt: { uz: 'Algoritmning shart tekshirish (tarmoqlanish) bloki qaysi shakl bilan chiziladi?', ru: 'Какой фигурой на блок-схеме обозначают условие (ветвление)?', en: 'Which flowchart shape represents a decision / branch?' },
    options: [{ uz: 'Romb 💠', ru: 'Ромб 💠', en: 'Diamond 💠' }, { uz: 'Doira ⭕', ru: 'Круг ⭕', en: 'Circle ⭕' }, { uz: 'Toʻgʻri toʻrtburchak ▭', ru: 'Прямоугольник ▭', en: 'Rectangle ▭' }],
    correctIndex: 0,
    explanation: { uz: 'Romb shartni tekshiradi: Ha (True) yoki Yoʻq (False).', ru: 'Ромб проверяет условие: Да или Нет.', en: 'Diamonds represent True/False conditions.' },
  },
  {
    id: 'alg3',
    prompt: { uz: '1 bayt nechta bitga teng?', ru: 'Сколько бит содержится в 1 байте?', en: 'How many bits are in 1 byte?' },
    options: [{ uz: '8 bit', ru: '8 бит', en: '8 bits' }, { uz: '4 bit', ru: '4 бита', en: '4 bits' }, { uz: '16 bit', ru: '16 бит', en: '16 bits' }, { uz: '1024 bit', ru: '1024 бита', en: '1024 bits' }],
    correctIndex: 0,
    explanation: { uz: '1 bayt = 8 bit (masalan, 01000001).', ru: '1 байт равен ровно 8 битам.', en: '1 byte = 8 bits.' },
  },
  {
    id: 'alg4',
    prompt: { uz: 'Qaysi parol eng ishonchli hisoblanadi?', ru: 'Какой пароль считается самым надёжным?', en: 'Which password is the strongest?' },
    options: [{ uz: 'K9#mP!24xQ', ru: 'K9#mP!24xQ', en: 'K9#mP!24xQ' }, { uz: '12345678', ru: '12345678', en: '12345678' }, { uz: 'password1', ru: 'password1', en: 'password1' }],
    correctIndex: 0,
    explanation: { uz: 'Katta-kichik harflar, raqam va maxsus belgilar aralashmasi kuchli parol yaratadi.', ru: 'Сочетание букв разного регистра, цифр и символов надёжнее всего.', en: 'Mixing uppercase, lowercase, digits, and symbols maximizes strength.' },
  },
  {
    id: 'alg5',
    prompt: { uz: 'Python/dasturlashda «for i in range(4):» sikli necha marta aylanadi?', ru: 'Сколько раз выполнится цикл «for i in range(4):» в Python?', en: 'How many times does "for i in range(4):" run in Python?' },
    options: [{ uz: '4 marta (0, 1, 2, 3)', ru: '4 раза (0, 1, 2, 3)', en: '4 times (0, 1, 2, 3)' }, { uz: '5 marta', ru: '5 раз', en: '5 times' }, { uz: '3 marta', ru: '3 раза', en: '3 times' }],
    correctIndex: 0,
    explanation: { uz: 'range(4) 0 dan 3 gacha jami 4 ta qiymat beradi.', ru: 'range(4) генерирует 0, 1, 2, 3 — всего 4 шага.', en: 'range(4) iterates 0, 1, 2, 3 (4 times total).' },
  },
  {
    id: 'alg6',
    prompt: { uz: '«Phishing» (fishing) hujumi nima?', ru: 'Что такое фишинг (Phishing)?', en: 'What is a phishing attack?' },
    options: [
      { uz: 'Soxta xat/sayt orqali parol va maʼlumot oʻgʻirlash', ru: 'Кража паролей через поддельные сайты и письма', en: 'Tricking users via fake links to steal passwords' },
      { uz: 'Monitorni tozalash dasturi', ru: 'Очистка экрана монитора', en: 'Cleaning a computer screen' },
      { uz: 'Fayllarni siqish usuli', ru: 'Сжатие файлов в архив', en: 'Compressing files' },
    ],
    correctIndex: 0,
    explanation: { uz: 'Hech qachon shubhali havolalarga parol va karta kodini kiritmang!', ru: 'Никогда не вводите пароли на подозрительных сайтах!', en: 'Never enter credentials on suspicious links.' },
  },
];

export const algorithmsSecurityTopic: TopicData = {
  id: 'inf-algorithms-security',
  subjectId: 'informatics',
  grades: [7, 8, 9],
  status: 'ready',
  title: { uz: 'Algoritmlar, ikkilik sanoq va kiberxavfsizlik', ru: 'Алгоритмы, двоичный код и кибербезопасность (7–9 кл.)', en: 'Algorithms, Binary Logic & Cybersecurity (Grades 7–9)' },
  subtitle: { uz: '7–9-sinflar uchun 0 va 1 kodi, sikllar, blok-sxemalar va internet xavfsizligi', ru: 'Двоичная система, циклы, блок-схемы и защита данных для 7–9 классов', en: 'Binary arithmetic, loops, flowcharts & digital safety' },
  keywords: { uz: ['algoritm', 'ikkilik', 'binary', 'sikl', 'kiberxavfsizlik', 'python'], ru: ['алгоритм', 'двоичная система', 'цикл', 'пароль', 'python'], en: ['algorithms', 'binary', 'cybersecurity', 'loops', 'python'] },
  slides: [
    {
      id: 'as-s1',
      kind: 'title',
      title: { uz: 'Kompyuter tili — 0 va 1', ru: 'Язык компьютера — 0 и 1', en: 'The Binary Language (0 & 1)' },
      body: { uz: 'Protsessor barcha matn, rasm va tovushlarni ikkilik bitlar (0 va 1) koʻrinishida qayta ishlaydi. 8 bit = 1 bayt!', ru: 'Процессор хранит и обрабатывает любую информацию как биты 0 и 1. 8 бит = 1 байт!', en: 'Processors represent all data as bits (0 and 1). 8 bits = 1 byte.' },
      visual: 'informatics-binary',
    },
    {
      id: 'as-s2',
      kind: 'explanation',
      title: { uz: 'Algoritm turlari va kiberxavfsizlik', ru: 'Виды алгоритмов и безопасность', en: 'Algorithm Control Flow & Security' },
      body: { uz: 'Chiziqli, tarmoqlanuvchi (if/else) va takrorlanuvchi (for/while) algoritmlar. Parollar kamida 10 belgili va murakkab boʻlishi shart!', ru: 'Линейные, ветвления (if/else) и циклы (for/while). Защищайте аккаунты сложными паролями!', en: 'Sequence, branching (if/else), and loops (for/while) power every program.' },
      visual: 'informatics-binary',
    },
    {
      id: 'as-s3',
      kind: 'summary',
      title: { uz: 'Kodlash va himoya musobaqasi!', ru: 'К викторине и лабиринту!', en: 'Ready for tech challenges!' },
      body: { uz: 'Ikkilik sonlarni hisoblang va poygada birinchi boʻling!', ru: 'Переводите двоичный код и соревнуйтесь командами!', en: 'Convert binary numbers and race!' },
      visual: 'informatics-binary',
    },
  ],
  games: [
    {
      id: 'as-car',
      type: 'car-race',
      title: { uz: 'Moshina poygasi: Informatika', ru: 'Гонка: Алгоритмы и код', en: 'Car race: Algorithms & Binary' },
      instruction: { uz: 'Birinchi toʻgʻri javob bergan rang turbo oladi!', ru: 'Первая команда с верным ответом получает турбо!', en: 'First team color to answer boosts ahead!' },
      quizQuestions: algorithmsQuiz,
    },
    {
      id: 'as-team',
      type: 'team-battle',
      title: { uz: 'Jamoaviy bellashuv: Kiber-musobaqa', ru: 'Командный бой: Кибер-турнир', en: 'Team battle: Tech Quiz' },
      instruction: { uz: '5 tagacha jamoa doskada bellashadi!', ru: 'До 5 команд одновременно на доске!', en: 'Up to 5 teams battle simultaneously!' },
      quizQuestions: algorithmsQuiz,
    },
    {
      id: 'as-tug',
      type: 'tug-of-war',
      title: { uz: 'Arqon tortish: Binary', ru: 'Перетягивание каната: Информатика', en: 'Tug of war: Informatics' },
      instruction: { uz: 'Tezkor yechib arqonni torting!', ru: 'Ответьте быстрее и тяните канат!', en: 'Answer first to pull the rope!' },
      quizQuestions: algorithmsQuiz,
    },
  ],
};
