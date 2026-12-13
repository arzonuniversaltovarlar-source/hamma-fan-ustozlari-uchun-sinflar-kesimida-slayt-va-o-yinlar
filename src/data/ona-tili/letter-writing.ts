import { QuizQuestion, TopicData, WritingStrokeItem } from '../../types/curriculum';

/**
 * Updated Uzbek Latin Alphabet (28 letters + ʼ):
 * A a, B b, D d, E e, F f, G g, Ğ ğ, H h, I i, J j, K k, L l, M m, N n,
 * O o, Ö ö, P p, Q q, R r, S s, Ş ş, Ç ç, T t, U u, V v, X x, Y y, Z z
 * Key updates replacing digraphs/apostrophes: Ö ö (Oʻ), Ğ ğ (Gʻ), Ş ş (Sh), Ç ç (Ch)
 */
export const UZBEK_LETTER_WRITING_ITEMS: WritingStrokeItem[] = [
  {
    id: 'uz-o-umlaut',
    symbol: 'Ö',
    label: { uz: 'Ö ö harfi (yangi alifbo)', ru: 'Буква Ö ö (обновлённый алфавит)', en: 'Letter Ö ö (Updated Uzbek Alphabet)' },
    hint: {
      uz: 'Yangi oʻzbek alifbosida Oʻ oʻrniga Ö yoziladi: 1-bosqich katta oval, 2–3-bosqich tepasiga ikkita nuqta!',
      ru: 'В обновлённом алфавите вместо Oʻ пишется Ö: 1) овал, 2–3) две точки сверху.',
      en: 'In the updated Uzbek alphabet, Ö replaces Oʻ: draw an oval, then place two neat dots on top.',
    },
    elements: [
      { id: 'oe1', name: { uz: 'Katta yopiq oval', ru: 'Большой овал', en: 'Large closed oval' }, previewPath: 'M20 11 C31 11 31 35 20 35 C9 35 9 11 20 11 Z' },
      { id: 'oe2', name: { uz: 'Chap ustki nuqta', ru: 'Левая верхняя точка', en: 'Top-left dot' }, previewPath: 'M14 6 H16' },
      { id: 'oe3', name: { uz: 'Oʻng ustki nuqta', ru: 'Правая верхняя точка', en: 'Top-right dot' }, previewPath: 'M24 6 H26' },
    ],
    strokes: [
      {
        d: 'M100 54 C54 54 54 166 100 166 C146 166 146 54 100 54',
        start: [100, 54],
        checkpoints: [[62, 110], [100, 166], [138, 110]],
      },
      { d: 'M82 28 L82 32', start: [82, 28], checkpoints: [[82, 30]] },
      { d: 'M118 28 L118 32', start: [118, 28], checkpoints: [[118, 30]] },
    ],
    wrongElementNames: [
      { uz: 'Yarim doira + pastki dumcha', ru: 'Полукруг + нижний хвостик', en: 'Semicircle + bottom cedilla' },
      { uz: 'Uchta qiya tayoqcha', ru: 'Три наклонные палочки', en: 'Three diagonal sticks' },
      { uz: 'Tepaki kichik yoy', ru: 'Верхняя краткая дуга', en: 'Top breve arc' },
    ],
  },
  {
    id: 'uz-g-breve',
    symbol: 'Ğ',
    label: { uz: 'Ğ ğ harfi (yangi alifbo)', ru: 'Буква Ğ ğ (обновлённый алфавит)', en: 'Letter Ğ ğ (Updated Uzbek Alphabet)' },
    hint: {
      uz: 'Yangi alifboda Gʻ oʻrniga Ğ yoziladi: 1) C-simon yoy va ichki tokcha, 2) tepasiga kichik yoy (breve).',
      ru: 'В новом алфавите вместо Gʻ пишется Ğ: 1) дуга и полка G, 2) маленькая дуга сверху.',
      en: 'Ğ replaces Gʻ: trace the open G curve with inner shelf, then add the small top arc.',
    },
    elements: [
      { id: 'ge1', name: { uz: 'Ochiq C-simon yoy', ru: 'Открытая дуга C', en: 'Open C curve' }, previewPath: 'M28 14 C12 9 8 34 26 32' },
      { id: 'ge2', name: { uz: 'Ichki gorizontal tokcha', ru: 'Горизонтальная полочка', en: 'Horizontal crossbar' }, previewPath: 'M20 24 H29 V32' },
      { id: 'ge3', name: { uz: 'Ustki kichik yoy (breve)', ru: 'Верхняя дуга (бревис)', en: 'Top breve arc' }, previewPath: 'M13 6 C17 11 23 11 27 6' },
    ],
    strokes: [
      { d: 'M138 72 C108 46 58 58 58 110 C58 160 112 172 142 150', start: [138, 72], checkpoints: [[92, 56], [58, 110], [100, 162]] },
      { d: 'M106 112 H144 V154', start: [106, 112], checkpoints: [[126, 112], [144, 140]] },
      { d: 'M78 28 C90 42 110 42 122 28', start: [78, 28], checkpoints: [[100, 38]] },
    ],
    wrongElementNames: [
      { uz: 'Ikkita ustki nuqta', ru: 'Две верхние точки', en: 'Two top dots' },
      { uz: 'Pastki ilgak (sedil)', ru: 'Нижний хвостик', en: 'Bottom cedilla' },
      { uz: 'Tik ustun + uchburchak', ru: 'Столбик + треугольник', en: 'Vertical bar + triangle' },
    ],
  },
  {
    id: 'uz-s-cedilla',
    symbol: 'Ş',
    label: { uz: 'Ş ş harfi (yangi alifbo)', ru: 'Буква Ş ş (обновлённый алфавит)', en: 'Letter Ş ş (Updated Uzbek Alphabet)' },
    hint: {
      uz: 'Yangi oʻzbek alifbosida Sh oʻrniga bitta Ş harfi yoziladi: 1) iloncha shaklidagi S, 2) tagiga kichik ilgak!',
      ru: 'Вместо Sh пишется одна буква Ş: 1) волнистая S, 2) маленький хвостик снизу.',
      en: 'Ş replaces Sh in the updated alphabet: trace the S curve, then add the small tail below.',
    },
    elements: [
      { id: 'se1', name: { uz: 'Toʻlqinli S-yoy', ru: 'Волнистая дуга S', en: 'S-curve body' }, previewPath: 'M28 10 C12 6 12 18 22 20 C32 22 30 33 12 30' },
      { id: 'se2', name: { uz: 'Pastki kichik ilgak', ru: 'Нижний хвостик (седиль)', en: 'Bottom cedilla hook' }, previewPath: 'M20 31 C22 35 18 38 15 37' },
    ],
    strokes: [
      { d: 'M136 56 C100 32 64 52 72 80 C82 108 134 102 134 134 C134 162 84 166 62 146', start: [136, 56], checkpoints: [[84, 52], [102, 102], [126, 146], [68, 148]] },
      { d: 'M100 160 C105 174 96 184 86 182', start: [100, 160], checkpoints: [[100, 174]] },
    ],
    wrongElementNames: [
      { uz: 'Ikkita ustki nuqta', ru: 'Две верхние точки', en: 'Two top dots' },
      { uz: 'Ustki qalpoqcha', ru: 'Верхняя крышечка', en: 'Top horizontal cap' },
      { uz: 'Yopiq katta doira', ru: 'Замкнутый круг', en: 'Closed circle' },
    ],
  },
  {
    id: 'uz-c-cedilla',
    symbol: 'Ç',
    label: { uz: 'Ç ç harfi (yangi alifbo)', ru: 'Буква Ç ç (обновлённый алфавит)', en: 'Letter Ç ç (Updated Uzbek Alphabet)' },
    hint: {
      uz: 'Yangi oʻzbek alifbosida Ch oʻrniga bitta Ç harfi yoziladi: 1) katta yarim doira C, 2) ostiga ilgakcha.',
      ru: 'Вместо Ch пишется одна буква Ç: 1) полукруг C, 2) нижний хвостик.',
      en: 'Ç replaces Ch: draw the open C semicircle, then add the small bottom cedilla hook.',
    },
    elements: [
      { id: 'ce1', name: { uz: 'Ochiq yarim oy (C)', ru: 'Открытый полуовал (C)', en: 'Open C crescent' }, previewPath: 'M28 10 C10 6 10 34 28 30' },
      { id: 'ce2', name: { uz: 'Pastki ilgakcha', ru: 'Нижний крючок', en: 'Bottom hook' }, previewPath: 'M20 31 C22 35 18 38 15 37' },
    ],
    strokes: [
      { d: 'M140 54 C104 32 58 54 58 102 C58 150 104 172 140 150', start: [140, 54], checkpoints: [[92, 48], [58, 102], [96, 158], [136, 150]] },
      { d: 'M100 160 C105 174 96 184 86 182', start: [100, 160], checkpoints: [[100, 174]] },
    ],
    wrongElementNames: [
      { uz: 'Oʻrta belbogʻ chizigʻi', ru: 'Средняя перекладина', en: 'Middle crossbar' },
      { uz: 'Ustki qiya nuqtalar', ru: 'Две точки сверху', en: 'Two top dots' },
      { uz: 'Ikkita tik chiziq', ru: 'Две вертикали', en: 'Two vertical bars' },
    ],
  },
  {
    id: 'uz-a',
    symbol: 'A',
    label: { uz: 'A a harfi', ru: 'Буква A a', en: 'Letter A a' },
    hint: {
      uz: '1) Chapga qiya ustun, 2) oʻngga qiya ustun, 3) oʻrtada bogʻlovchi gorizontal belbogʻ.',
      ru: '1) Левая наклонная, 2) правая наклонная, 3) перекладина посередине.',
      en: 'Step 1: left slant, Step 2: right slant, Step 3: middle crossbar.',
    },
    elements: [
      { id: 'ae1', name: { uz: 'Chap qiya ustun', ru: 'Левая наклонная', en: 'Left slant line' }, previewPath: 'M20 8 L9 32' },
      { id: 'ae2', name: { uz: 'Oʻng qiya ustun', ru: 'Правая наклонная', en: 'Right slant line' }, previewPath: 'M20 8 L31 32' },
      { id: 'ae3', name: { uz: 'Oʻrta belbogʻ', ru: 'Перекладина', en: 'Center bridge bar' }, previewPath: 'M12 24 H28' },
    ],
    strokes: [
      { d: 'M100 36 L52 165', start: [100, 36], checkpoints: [[78, 95], [54, 162]] },
      { d: 'M100 36 L148 165', start: [100, 36], checkpoints: [[124, 95], [146, 162]] },
      { d: 'M68 122 H132', start: [68, 122], checkpoints: [[100, 122]] },
    ],
    wrongElementNames: [
      { uz: 'Yopiq aylana + dumcha', ru: 'Овал + хвостик', en: 'Oval + hook' },
      { uz: 'Ikkita yarim oval', ru: 'Два полуовала', en: 'Two half-ovals' },
      { uz: 'Toʻlqinli iloncha', ru: 'Волнистая линия', en: 'Wavy S curve' },
    ],
  },
  {
    id: 'uz-q',
    symbol: 'Q',
    label: { uz: 'Q q harfi', ru: 'Буква Q q', en: 'Letter Q q' },
    hint: {
      uz: '1-bosqich: katta yopiq oval. 2-bosqich: pastki oʻng burchakdan qisqa qiya dumcha.',
      ru: '1) Замкнутый овал. 2) Короткий наклонный хвостик справа внизу.',
      en: 'Step 1: big closed oval. Step 2: short diagonal tail at the bottom right.',
    },
    elements: [
      { id: 'qe1', name: { uz: 'Katta yopiq oval', ru: 'Большой овал', en: 'Large closed oval' }, previewPath: 'M20 7 C31 7 31 33 20 33 C9 33 9 7 20 7 Z' },
      { id: 'qe2', name: { uz: 'Pastki qiya dumcha', ru: 'Нижний хвостик', en: 'Diagonal tail stroke' }, previewPath: 'M22 24 L33 35' },
    ],
    strokes: [
      { d: 'M100 36 C52 36 52 160 100 160 C148 160 148 36 100 36', start: [100, 36], checkpoints: [[62, 98], [100, 160], [138, 98]] },
      { d: 'M110 128 L152 174', start: [110, 128], checkpoints: [[132, 152], [150, 172]] },
    ],
    wrongElementNames: [
      { uz: 'Tepaki ikki nuqta', ru: 'Две точки сверху', en: 'Two top dots' },
      { uz: 'Uchta gorizontal chiziq', ru: 'Три горизонтали', en: 'Three horizontal bars' },
      { uz: 'Oʻrta kesuvchi tayoq', ru: 'Перекладина по центру', en: 'Center bar' },
    ],
  },
  {
    id: 'uz-b',
    symbol: 'B',
    label: { uz: 'B b harfi', ru: 'Буква B b', en: 'Letter B b' },
    hint: {
      uz: '1) Yuqoridan pastga tik ustun, 2) yuqori yarim halqa, 3) pastki kattaroq yarim halqa.',
      ru: '1) Столбик вниз, 2) верхний полуовал, 3) нижний полуовал.',
      en: 'Step 1: vertical stem down, Step 2: upper loop, Step 3: lower loop.',
    },
    elements: [
      { id: 'ube1', name: { uz: 'Tik ustun', ru: 'Вертикальный столбик', en: 'Vertical stem' }, previewPath: 'M12 7 V33' },
      { id: 'ube2', name: { uz: 'Yuqori yarim halqa', ru: 'Верхний полуовал', en: 'Upper loop' }, previewPath: 'M12 7 H24 C31 7 31 19 23 19 H12' },
      { id: 'ube3', name: { uz: 'Pastki yarim halqa', ru: 'Нижний полуовал', en: 'Lower loop' }, previewPath: 'M12 19 H25 C33 19 33 33 24 33 H12' },
    ],
    strokes: [
      { d: 'M64 36 V165', start: [64, 36], checkpoints: [[64, 100], [64, 162]] },
      { d: 'M64 36 H112 C144 36 144 96 110 96 H64', start: [64, 36], checkpoints: [[134, 66], [96, 96]] },
      { d: 'M64 96 H116 C152 96 152 165 114 165 H64', start: [64, 96], checkpoints: [[142, 130], [96, 165]] },
    ],
    wrongElementNames: [
      { uz: '2 qiya tayoq + belbogʻ', ru: '2 наклонные + перекладина', en: '2 slants + bridge' },
      { uz: 'Pastki sedil ilgak', ru: 'Нижний крючок', en: 'Bottom cedilla hook' },
      { uz: 'Tepaki ikki nuqta', ru: 'Две точки сверху', en: 'Two top dots' },
    ],
  },
  {
    id: 'uz-m',
    symbol: 'M',
    label: { uz: 'M m harfi', ru: 'Буква M m', en: 'Letter M m' },
    hint: {
      uz: '1) Chap tik ustun, 2) markazga qiya pastga, 3) oʻngga qiya tepaga, 4) oʻng tik ustun.',
      ru: '1) Левый столбик, 2) вниз к центру, 3) вверх вправо, 4) правый столбик.',
      en: 'Left stem, center V dip down and up, then right vertical stem.',
    },
    elements: [
      { id: 'ume1', name: { uz: 'Ikki yon tik ustun', ru: 'Два боковых столбика', en: 'Two outer stems' }, previewPath: 'M8 8 V33 M32 8 V33' },
      { id: 'ume2', name: { uz: 'Markaziy V-vodiycha', ru: 'Центральная галочка V', en: 'Center V valley' }, previewPath: 'M8 8 L20 26 L32 8' },
    ],
    strokes: [
      { d: 'M48 36 V165', start: [48, 36], checkpoints: [[48, 100], [48, 162]] },
      { d: 'M48 36 L100 124', start: [48, 36], checkpoints: [[74, 80], [98, 120]] },
      { d: 'M100 124 L152 36', start: [100, 124], checkpoints: [[126, 80], [150, 40]] },
      { d: 'M152 36 V165', start: [152, 36], checkpoints: [[152, 100], [152, 162]] },
    ],
    wrongElementNames: [
      { uz: 'Katta yopiq oval', ru: 'Большой овал', en: 'Large closed oval' },
      { uz: 'Ustki brevis yoyi', ru: 'Верхняя дуга', en: 'Top breve arc' },
      { uz: 'Pastki dumcha', ru: 'Нижний хвостик', en: 'Bottom tail' },
    ],
  },
];

const uzbekAlphabetQuiz: QuizQuestion[] = [
  {
    id: 'uzq1',
    prompt: {
      uz: 'Yangilangan oʻzbek alifbosida «Oʻ oʻ» harfi qanday yoziladi?',
      ru: 'Как пишется «Oʻ oʻ» в обновлённом узбекском алфавите?',
      en: 'How is "Oʻ oʻ" written in the updated Uzbek alphabet?',
    },
    options: [
      { uz: 'Ö ö', ru: 'Ö ö', en: 'Ö ö' },
      { uz: 'Ó ó', ru: 'Ó ó', en: 'Ó ó' },
      { uz: 'Ø ø', ru: 'Ø ø', en: 'Ø ø' },
      { uz: 'Ô ô', ru: 'Ô ô', en: 'Ô ô' },
    ],
    correctIndex: 0,
    explanation: {
      uz: 'Yangilangan oʻzbek alifbosida Oʻ harfi Ö ö shaklida belgilanadi!',
      ru: 'В обновлённом алфавите вместо Oʻ используется буква Ö ö.',
      en: 'Ö ö is the updated single letter replacing Oʻ.',
    },
  },
  {
    id: 'uzq2',
    prompt: {
      uz: 'Yangilangan alifboda «Gʻ gʻ» harfi oʻrniga qaysi belgi ishlatiladi?',
      ru: 'Какая буква заменяет «Gʻ gʻ» в обновлённом алфавите?',
      en: 'Which letter replaces "Gʻ gʻ" in the updated alphabet?',
    },
    options: [
      { uz: 'Ğ ğ', ru: 'Ğ ğ', en: 'Ğ ğ' },
      { uz: 'Ģ ģ', ru: 'Ģ ģ', en: 'Ģ ģ' },
      { uz: 'Ġ ġ', ru: 'Ġ ġ', en: 'Ġ ġ' },
    ],
    correctIndex: 0,
    explanation: {
      uz: 'Gʻ gʻ harfi tepasida kichik yoyli Ğ ğ bilan almashtirildi.',
      ru: 'Вместо Gʻ пишется Ğ ğ с дужкой наверху.',
      en: 'Ğ ğ (G with breve) replaces Gʻ gʻ.',
    },
  },
  {
    id: 'uzq3',
    prompt: {
      uz: 'Yangilangan alifboda «Sh» va «Ch» harf birikmalari qanday koʻrinishga keldi?',
      ru: 'Как теперь обозначаются «Sh» и «Ch» в обновлённом алфавите?',
      en: 'How are "Sh" and "Ch" written in the updated Uzbek alphabet?',
    },
    options: [
      { uz: 'Ş ş va Ç ç', ru: 'Ş ş и Ç ç', en: 'Ş ş and Ç ç' },
      { uz: 'Š š va Č č', ru: 'Š š и Č č', en: 'Š š and Č č' },
      { uz: 'Ś ś va Ć ć', ru: 'Ś ś и Ć ć', en: 'Ś ś and Ć ć' },
    ],
    correctIndex: 0,
    explanation: {
      uz: 'Sh → Ş ş, Ch → Ç ç bitta harf sifatida qabul qilingan.',
      ru: 'Sh → Ş ş и Ch → Ç ç стали отдельными буквами с хвостиком.',
      en: 'Ş ş and Ç ç each replace two-letter digraphs.',
    },
  },
  {
    id: 'uzq4',
    prompt: {
      uz: 'Yangilangan oʻzbek alifbosida nechta harf mavjud?',
      ru: 'Сколько букв в обновлённом узбекском латинском алфавите?',
      en: 'How many letters are in the updated Uzbek Latin alphabet?',
    },
    options: [
      { uz: '28 ta harf + tutuq belgisi (ʼ)', ru: '28 букв + знак гортанной смычки (ʼ)', en: '28 letters + glottal mark (ʼ)' },
      { uz: '24 ta harf', ru: '24 буквы', en: '24 letters' },
      { uz: '35 ta harf', ru: '35 букв', en: '35 letters' },
    ],
    correctIndex: 0,
    explanation: {
      uz: 'Yangi oʻzbek lotin alifbosi 28 ta harf (jumladan Ö, Ğ, Ş, Ç) va ʼ belgisidan iborat.',
      ru: 'Обновлённый узбекский алфавит включает 28 букв и апостроф ʼ.',
      en: 'The updated Uzbek alphabet has 28 letters plus the ʼ mark.',
    },
  },
  {
    id: 'uzq5',
    prompt: {
      uz: 'Ş harfini yozishda 2-bosqich qaysi elementdan iborat?',
      ru: 'Какой второй элемент при написании буквы Ş?',
      en: 'What is the second stroke element when writing Ş?',
    },
    options: [
      { uz: 'Pastki kichik ilgakcha', ru: 'Нижний хвостик (седиль)', en: 'Small bottom cedilla hook' },
      { uz: 'Tepaki ikki nuqta', ru: 'Две точки сверху', en: 'Two top dots' },
      { uz: 'Oʻrta chiziq', ru: 'Средняя черта', en: 'Middle bar' },
    ],
    correctIndex: 0,
    explanation: {
      uz: 'Ş va Ç harflarining ostiga kichik ilgak (sedil) chiziladi.',
      ru: 'Под буквами Ş и Ç ставится небольшой хвостик.',
      en: 'Both Ş and Ç finish with a small bottom hook.',
    },
  },
  {
    id: 'uzq6',
    prompt: {
      uz: '«Çiroq» va «Şamol» soʻzlarida qaysi yangi harflar qoʻllangan?',
      ru: 'Какие обновлённые буквы использованы в словах «Çiroq» и «Şamol»?',
      en: 'Which updated letters appear in "Çiroq" and "Şamol"?',
    },
    options: [
      { uz: 'Ç va Ş', ru: 'Ç и Ş', en: 'Ç and Ş' },
      { uz: 'Ö va Ğ', ru: 'Ö и Ğ', en: 'Ö and Ğ' },
      { uz: 'Q va X', ru: 'Q и X', en: 'Q and X' },
    ],
    correctIndex: 0,
    explanation: {
      uz: 'Chiroq → Çiroq, Shamol → Şamol shaklida ixcham yoziladi.',
      ru: 'Ch → Ç, Sh → Ş: Çiroq и Şamol.',
      en: 'Ç replaces Ch and Ş replaces Sh.',
    },
  },
];

export const uzbekLetterWritingTopic: TopicData = {
  id: 'ot-letter-writing',
  subjectId: 'ona-tili',
  grades: [0, 1, 2],
  status: 'ready',
  title: {
    uz: 'Harflar yozuvi va yangilangan oʻzbek alifbosi',
    ru: 'Написание букв и обновлённый узбекский алфавит',
    en: 'Letter Strokes & Updated Uzbek Alphabet',
  },
  subtitle: {
    uz: 'Ö, Ğ, Ş, Ç va asosiy harflarni elementlari hamda bosqichlari bilan oʻrganing!',
    ru: 'Элементы письма букв Ö, Ğ, Ş, Ç и этапы их написания!',
    en: 'Learn stroke components & steps for Ö, Ğ, Ş, Ç and core letters!',
  },
  keywords: {
    uz: ['yangi alifbo', 'harf yozish', 'element', 'bosqich', 'ö', 'ğ', 'ş', 'ç', 'husnixat'],
    ru: ['алфавит', 'элементы букв', 'прописи', 'этапы', 'обновлённый'],
    en: ['alphabet', 'letter writing', 'strokes', 'elements', 'updated uzbek'],
  },
  slides: [
    {
      id: 'ulw-s1',
      kind: 'title',
      title: { uz: 'Yangilangan oʻzbek alifbosi (28 harf)', ru: 'Обновлённый узбекский алфавит (28 букв)', en: 'Updated Uzbek Alphabet (28 letters)' },
      body: {
        uz: 'Alifbomizdagi 4 ta maxsus harf ixcham va chiroyli bitta shaklga keltirilgan: Ö ö, Ğ ğ, Ş ş, Ç ç!',
        ru: 'Четыре особых звука получили удобные отдельные буквы: Ö ö, Ğ ğ, Ş ş, Ç ç.',
        en: 'Four special Uzbek sounds are represented by sleek single letters: Ö ö, Ğ ğ, Ş ş, Ç ç.',
      },
      highlight: { uz: 'A B D E F G Ğ H I J K L M N O Ö P Q R S Ş Ç T U V X Y Z + ʼ', ru: 'A B D E F G Ğ H I J K L M N O Ö P Q R S Ş Ç T U V X Y Z + ʼ', en: 'A B D E F G Ğ H I J K L M N O Ö P Q R S Ş Ç T U V X Y Z + ʼ' },
      visual: 'uzbek-alphabet-strokes',
    },
    {
      id: 'ulw-s2',
      kind: 'explanation',
      title: { uz: 'Ö ö va Ğ ğ harflari yozilish bosqichlari', ru: 'Этапы письма букв Ö ö и Ğ ğ', en: 'Writing Steps for Ö ö and Ğ ğ' },
      body: {
        uz: 'Ö: 1-bosqich oval chiziladi, 2–3-bosqichda tepasiga ikki nuqta qoʻyiladi. Ğ: avval G chiziladi, soʻng tepasiga kichik yoy qoʻyiladi.',
        ru: 'Ö: сначала овал, затем две точки сверху. Ğ: сначала C и полочка, затем дуга-бревис сверху.',
        en: 'Ö: oval first, two dots above. Ğ: open C + inner shelf, then top breve arc.',
      },
      visual: 'uzbek-alphabet-strokes',
    },
    {
      id: 'ulw-s3',
      kind: 'example',
      title: { uz: 'Ş ş va Ç ç harflari elementlari', ru: 'Элементы букв Ş ş и Ç ç', en: 'Elements of Ş ş and Ç ç' },
      body: {
        uz: 'Ş = toʻlqinli S + pastki ilgakcha (Şamol, Şahar). Ç = ochiq yarim oy C + pastki ilgakcha (Çiroq, Çorva).',
        ru: 'Ş = волнистая S + нижний хвостик. Ç = полуовал C + нижний хвостик.',
        en: 'Ş = S curve + bottom hook. Ç = C curve + bottom hook.',
      },
      highlight: { uz: 'Şahar · Çiroq · Öquvçi · Ğazna', ru: 'Şahar · Çiroq · Öquvçi · Ğazna', en: 'Şahar · Çiroq · Öquvçi · Ğazna' },
      visual: 'uzbek-alphabet-strokes',
    },
    {
      id: 'ulw-s4',
      kind: 'mini-question',
      title: { uz: 'Bilimingizni sinang!', ru: 'Проверьте себя!', en: 'Quick test!' },
      body: { uz: 'Eski «Oʻzbekiston» va «Shahar» soʻzlari yangilangan alifboda qanday yoziladi?', ru: 'Как пишутся «Oʻzbekiston» и «Shahar» с обновлёнными буквами?', en: 'How do "Oʻzbekiston" and "Shahar" look with updated letters?' },
      miniQuestion: {
        question: { uz: 'Javobni koʻring:', ru: 'Посмотрите ответ:', en: 'Check answer:' },
        answer: { uz: 'Özbekiston va Şahar!', ru: 'Özbekiston и Şahar!', en: 'Özbekiston and Şahar!' },
      },
      visual: 'uzbek-alphabet-strokes',
    },
    {
      id: 'ulw-s5',
      kind: 'summary',
      title: { uz: 'Husnixat mashqlariga tayyormisiz?', ru: 'Готовы к практике письма?', en: 'Ready to practice strokes?' },
      body: {
        uz: 'Endi har bir harfni bosqichlar boʻyicha chizib koʻring va elementlarini toping!',
        ru: 'Обводите буквы по этапам и сопоставляйте их элементы!',
        en: 'Trace letters step by step and match their writing elements!',
      },
      visual: 'uzbek-alphabet-strokes',
    },
  ],
  games: [
    {
      id: 'ulw-stroke',
      type: 'stroke-writing',
      title: { uz: 'Harf elementlari va yozuvi', ru: 'Элементы и этапы письма букв', en: 'Letter stroke stages' },
      instruction: {
        uz: 'Harfning yozilish bosqichlarini kuzating, ustidan yozing yoki elementlarini toping!',
        ru: 'Изучайте этапы письма букв и обводите их на доске!',
        en: 'Trace each letter step by step or quiz its stroke elements!',
      },
      writingItems: UZBEK_LETTER_WRITING_ITEMS,
    },
    {
      id: 'ulw-quiz',
      type: 'quiz-race',
      title: { uz: 'Yangilangan alifbo poygasi', ru: 'Гонка по обновлённому алфавиту', en: 'Updated alphabet race' },
      instruction: {
        uz: 'Toʻgʻri javobni birinchi boʻlib toping!',
        ru: 'Выберите правильный ответ первым!',
        en: 'Pick the right updated alphabet answer first!',
      },
      quizQuestions: uzbekAlphabetQuiz,
    },
    {
      id: 'ulw-pairs',
      type: 'match-pairs',
      title: { uz: 'Harf va element juftligi', ru: 'Буква и её элемент', en: 'Match letter & element' },
      instruction: {
        uz: 'Harflarni ularga xos belgi va elementlari bilan juftlang.',
        ru: 'Соедините обновлённые буквы с их отличительными элементами.',
        en: 'Match each updated letter with its special feature.',
      },
      pairs: [
        { id: 'ulp1', left: { uz: 'Ö ö', ru: 'Ö ö', en: 'Ö ö' }, right: { uz: 'Tepasida ikkita nuqta', ru: 'Две точки сверху', en: 'Two dots above' } },
        { id: 'ulp2', left: { uz: 'Ğ ğ', ru: 'Ğ ğ', en: 'Ğ ğ' }, right: { uz: 'Tepasida kichik yoy', ru: 'Дужка сверху (бревис)', en: 'Breve arc above' } },
        { id: 'ulp3', left: { uz: 'Ş ş', ru: 'Ş ş', en: 'Ş ş' }, right: { uz: 'S harfi ostida ilgak', ru: 'S с хвостиком снизу', en: 'S with bottom hook' } },
        { id: 'ulp4', left: { uz: 'Ç ç', ru: 'Ç ç', en: 'Ç ç' }, right: { uz: 'C harfi ostida ilgak', ru: 'C с хвостиком снизу', en: 'C with bottom hook' } },
        { id: 'ulp5', left: { uz: 'Q q', ru: 'Q q', en: 'Q q' }, right: { uz: 'Oval + qiya dumcha', ru: 'Овал + правый хвостик', en: 'Oval + tail stroke' } },
        { id: 'ulp6', left: { uz: 'A a', ru: 'A a', en: 'A a' }, right: { uz: 'Ikki qiya + oʻrta belbogʻ', ru: 'Две наклонные + перекладина', en: 'Two slants + bridge' } },
      ],
    },
    {
      id: 'ulw-word',
      type: 'word-builder',
      title: { uz: 'Yangi alifboda soʻz tuzing', ru: 'Соберите слово в новом алфавите', en: 'Build updated-alphabet words' },
      instruction: {
        uz: 'Harflarni bosib yangilangan alifbodagi soʻzlarni tuzing!',
        ru: 'Составьте слова с буквами обновлённого алфавита!',
        en: 'Tap letters to spell words using the updated Uzbek alphabet!',
      },
      wordItems: [
        { id: 'ulw1', word: 'ŞAHAR', visualEmoji: '🏙️', clue: { uz: 'Katta aholi maskani (eski: Shahar)', ru: 'Город (ранее Shahar)', en: 'City (was Shahar)' }, hint: { uz: 'Ş harfidan boshlanadi', ru: 'Начинается с Ş', en: 'Starts with Ş' }, explanation: { uz: 'ŞAHAR — Sh oʻrnida bitta Ş!', ru: 'ŞAHAR пишется с Ş.', en: 'ŞAHAR uses Ş.' } },
        { id: 'ulw2', word: 'ÇIROQ', visualEmoji: '💡', clue: { uz: 'Yorugʻlik beruvchi buyum (eski: Chiroq)', ru: 'Лампа, светильник', en: 'Lamp (was Chiroq)' }, hint: { uz: 'Ç harfi bilan boshlanadi', ru: 'Начинается с Ç', en: 'Starts with Ç' }, explanation: { uz: 'ÇIROQ — Ch oʻrnida bitta Ç!', ru: 'ÇIROQ пишется с Ç.', en: 'ÇIROQ uses Ç.' } },
        { id: 'ulw3', word: 'ÖRIK', visualEmoji: '🍑', clue: { uz: 'Shirin sariq meva (eski: Oʻrik)', ru: 'Абрикос (ранее Oʻrik)', en: 'Apricot (was Oʻrik)' }, hint: { uz: 'Ö unlisidan boshlanadi', ru: 'Начинается с Ö', en: 'Starts with Ö' }, explanation: { uz: 'ÖRIK — Oʻ oʻrnida Ö!', ru: 'ÖRIK пишется с Ö.', en: 'ÖRIK uses Ö.' } },
        { id: 'ulw4', word: 'TOĞ', visualEmoji: '⛰️', clue: { uz: 'Baland qoyali choʻqqi (eski: Togʻ)', ru: 'Гора (ранее Togʻ)', en: 'Mountain (was Togʻ)' }, hint: { uz: 'Oxirgi harfi Ğ', ru: 'Оканчивается на Ğ', en: 'Ends with Ğ' }, explanation: { uz: 'TOĞ — Gʻ oʻrnida Ğ!', ru: 'TOĞ пишется с Ğ.', en: 'TOĞ uses Ğ.' } },
        { id: 'ulw5', word: 'BAĞ', visualEmoji: '🌳', clue: { uz: 'Mevali daraxtzor bogʻ (eski: Bogʻ)', ru: 'Сад (с Ğ)', en: 'Garden / orchard (with Ğ)' }, hint: { uz: 'Oxirgi harfi Ğ', ru: 'Последняя буква Ğ', en: 'Ends with Ğ' }, explanation: { uz: 'BAĞ / BOĞ — Ğ harfi bilan yoziladi.', ru: 'Использует обновлённую Ğ.', en: 'Uses updated Ğ.' } },
        { id: 'ulw6', word: 'QUYOŞ', visualEmoji: '☀️', clue: { uz: 'Yorugʻlik va issiqlik manbai (eski: Quyosh)', ru: 'Солнце (ранее Quyosh)', en: 'Sun (was Quyosh)' }, hint: { uz: 'Oxirgi harfi Ş', ru: 'Последняя буква Ş', en: 'Ends with Ş' }, explanation: { uz: 'QUYOŞ — Ş harfi bilan tugaydi.', ru: 'QUYOŞ оканчивается на Ş.', en: 'QUYOŞ ends with Ş.' } },
      ],
    },
    {
      id: 'ulw-order',
      type: 'put-in-order',
      title: { uz: 'Harf yozilish bosqichini tartibla', ru: 'Порядок этапов письма букв', en: 'Order Uzbek stroke stages' },
      instruction: {
        uz: 'Yangilangan oʻzbek harflarini yozish bosqichlarini 1-dan 3-gacha tartiblang!',
        ru: 'Расставьте шаги написания букв Ö, Ğ, Ş в правильном порядке!',
        en: 'Arrange the writing steps for Ö, Ğ, Ş in exact order!',
      },
      orderPuzzles: [
        {
          id: 'uzo-o',
          prompt: { uz: '«Ö» harfi yozilish bosqichlari:', ru: 'Этапы написания буквы «Ö»:', en: 'Order steps to write "Ö":' },
          items: [
            { id: 'uo1', label: { uz: '1. Katta yopiq oval chizish', ru: '1. Нарисовать большой овал', en: '1. Draw large closed oval' } },
            { id: 'uo2', label: { uz: '2. Tepasiga chap nuqta qoʻyish', ru: '2. Поставить левую верхнюю точку', en: '2. Place top-left dot' } },
            { id: 'uo3', label: { uz: '3. Tepasiga oʻng nuqta bilan tugatish', ru: '3. Добавить правую верхнюю точку', en: '3. Finish with top-right dot' } },
          ],
          explanation: { uz: 'Ö: avval oval, soʻng tepasiga ikkita nuqta!', ru: 'Ö: сначала овал, потом две точки сверху.', en: 'Ö: oval first, then two top dots.' },
        },
        {
          id: 'uzo-g',
          prompt: { uz: '«Ğ» harfi yozilish bosqichlari:', ru: 'Этапы написания буквы «Ğ»:', en: 'Order steps to write "Ğ":' },
          items: [
            { id: 'ug1', label: { uz: '1. Ochiq C-simon katta yoy chizish', ru: '1. Нарисовать открытую дугу C', en: '1. Draw open C curve' } },
            { id: 'ug2', label: { uz: '2. Ichki gorizontal tokchani qoʻshish', ru: '2. Добавить внутреннюю полочку G', en: '2. Add inner horizontal shelf' } },
            { id: 'ug3', label: { uz: '3. Tepasiga kichik yoy (breve) qoʻyish', ru: '3. Поставить сверху дугу-бревис', en: '3. Add small top breve arc' } },
          ],
          explanation: { uz: 'Ğ: ochiq yoy → ichki tokcha → ustki kichik yoy.', ru: 'Ğ: дуга C → полочка → верхняя дужка.', en: 'Ğ: C curve → shelf → top arc.' },
        },
        {
          id: 'uzo-s',
          prompt: { uz: '«Ş» harfi yozilish bosqichlari:', ru: 'Этапы написания буквы «Ş»:', en: 'Order steps to write "Ş":' },
          items: [
            { id: 'us1', label: { uz: '1. Yuqoridan chapga egri yoy boshlash', ru: '1. Начать верхнюю дугу S влево', en: '1. Start upper S curve left' } },
            { id: 'us2', label: { uz: '2. Pastga toʻlqinli S shaklini yakunlash', ru: '2. Завершить волнистую форму S', en: '2. Complete lower S wave' } },
            { id: 'us3', label: { uz: '3. Pastki qismiga kichik ilgak (sedil) chizish', ru: '3. Добавить нижний хвостик-седиль', en: '3. Add small bottom cedilla hook' } },
          ],
          explanation: { uz: 'Ş: S-yoy → pastki egri chiziq → ostki kichik ilgak!', ru: 'Ş: волнистая S → нижний хвостик.', en: 'Ş: complete S curve → bottom hook.' },
        },
      ],
    },
  ],
};
