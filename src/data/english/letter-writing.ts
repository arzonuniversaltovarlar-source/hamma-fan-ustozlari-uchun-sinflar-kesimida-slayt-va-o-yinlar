import { QuizQuestion, TopicData, WritingStrokeItem } from '../../types/curriculum';

export const ENGLISH_LETTER_WRITING_ITEMS: WritingStrokeItem[] = [
  {
    id: 'en-a',
    symbol: 'A',
    label: { uz: 'A a harfi (Ingliz tili)', ru: 'Буква A a (Англ.)', en: 'Letter A a (English)' },
    hint: {
      uz: '1) Chap qiya tayoqcha, 2) oʻng qiya tayoqcha, 3) oʻrtada chapdan oʻngga gorizontal belbogʻ.',
      ru: '1) Левая наклонная, 2) правая наклонная, 3) перекладина слева направо.',
      en: 'Step 1: slant down left, Step 2: slant down right, Step 3: bridge crossbar.',
    },
    elements: [
      { id: 'ena1', name: { uz: 'Chap qiya chiziq', ru: 'Левая наклонная', en: 'Left slant line' }, previewPath: 'M20 8 L9 32' },
      { id: 'ena2', name: { uz: 'Oʻng qiya chiziq', ru: 'Правая наклонная', en: 'Right slant line' }, previewPath: 'M20 8 L31 32' },
      { id: 'ena3', name: { uz: 'Oʻrta belbogʻ', ru: 'Средняя перекладина', en: 'Middle crossbar' }, previewPath: 'M12 24 H28' },
    ],
    strokes: [
      { d: 'M100 36 L52 165', start: [100, 36], checkpoints: [[78, 95], [54, 162]] },
      { d: 'M100 36 L148 165', start: [100, 36], checkpoints: [[124, 95], [146, 162]] },
      { d: 'M68 122 H132', start: [68, 122], checkpoints: [[100, 122]] },
    ],
    wrongElementNames: [
      { uz: 'Tik ustun + 3 ta koʻndalang', ru: 'Столбик + 3 горизонтали', en: 'Stem + 3 crossbars' },
      { uz: '4 ta zig-zag qiya chiziq', ru: '4 зигзаг-линии', en: '4 zig-zag slants' },
      { uz: 'Toʻlqinli S-egri chiziq', ru: 'Волнистая кривая S', en: 'Wavy S curve' },
    ],
  },
  {
    id: 'en-b',
    symbol: 'B',
    label: { uz: 'B b harfi (Ingliz tili)', ru: 'Буква B b (Англ.)', en: 'Letter B b (English)' },
    hint: {
      uz: '1) Tepadan pastga tik ustun, 2) ustki yarim halqa, 3) pastki yumaloq halqa.',
      ru: '1) Столбик сверху вниз, 2) верхний полуовал, 3) нижний полуовал.',
      en: 'Step 1: straight spine down, Step 2: top bump, Step 3: bottom bump.',
    },
    elements: [
      { id: 'enb1', name: { uz: 'Tik ustun', ru: 'Вертикальный столбик', en: 'Vertical spine' }, previewPath: 'M12 7 V33' },
      { id: 'enb2', name: { uz: 'Yuqori yarim halqa', ru: 'Верхний полуовал', en: 'Upper bump loop' }, previewPath: 'M12 7 H24 C31 7 31 19 23 19 H12' },
      { id: 'enb3', name: { uz: 'Pastki yarim halqa', ru: 'Нижний полуовал', en: 'Lower bump loop' }, previewPath: 'M12 19 H25 C33 19 33 33 24 33 H12' },
    ],
    strokes: [
      { d: 'M64 36 V165', start: [64, 36], checkpoints: [[64, 100], [64, 162]] },
      { d: 'M64 36 H112 C144 36 144 96 110 96 H64', start: [64, 36], checkpoints: [[134, 66], [96, 96]] },
      { d: 'M64 96 H116 C152 96 152 165 114 165 H64', start: [64, 96], checkpoints: [[142, 130], [96, 165]] },
    ],
    wrongElementNames: [
      { uz: '2 ta tik ustun + oʻrta koʻprik', ru: '2 столбика + мостик', en: '2 stems + center bridge' },
      { uz: 'Tik ustun + qiya oyoqcha', ru: 'Столбик + наклонная ножка', en: 'Stem + slanted leg' },
      { uz: 'Katta S-toʻlqin', ru: 'Волнистая кривая', en: 'Big wavy S' },
    ],
  },
  {
    id: 'en-e',
    symbol: 'E',
    label: { uz: 'E e harfi (Ingliz tili)', ru: 'Буква E e (Англ.)', en: 'Letter E e (English)' },
    hint: {
      uz: '1) Tik ustun, 2) yuqori gorizontal, 3) oʻrta qisqaroq chiziq, 4) pastki gorizontal.',
      ru: '1) Столбик вниз, 2) верхняя черта, 3) средняя короче, 4) нижняя черта.',
      en: 'Step 1: vertical stem, then add top, shorter middle, and bottom bars left to right.',
    },
    elements: [
      { id: 'ene1', name: { uz: 'Tik ustun', ru: 'Вертикальный столбик', en: 'Vertical stem' }, previewPath: 'M11 7 V33' },
      { id: 'ene2', name: { uz: 'Yuqori va pastki gorizontal', ru: 'Верхняя и нижняя черты', en: 'Top & bottom bars' }, previewPath: 'M11 7 H31 M11 33 H31' },
      { id: 'ene3', name: { uz: 'Oʻrta qisqa koʻndalang', ru: 'Короткая средняя черта', en: 'Short middle bar' }, previewPath: 'M11 20 H26' },
    ],
    strokes: [
      { d: 'M64 36 V165', start: [64, 36], checkpoints: [[64, 100], [64, 162]] },
      { d: 'M64 36 H146', start: [64, 36], checkpoints: [[105, 36], [142, 36]] },
      { d: 'M64 100 H132', start: [64, 100], checkpoints: [[98, 100], [130, 100]] },
      { d: 'M64 165 H146', start: [64, 165], checkpoints: [[105, 165], [142, 165]] },
    ],
    wrongElementNames: [
      { uz: '2 ta qiya chiziq + oʻrta chiziq', ru: '2 наклонные + перекладина', en: '2 slants + crossbar' },
      { uz: 'Yarim halqa + qiya oyoqcha', ru: 'Полуовал + ножка', en: 'Loop + slant leg' },
      { uz: '4 ta zig-zag chiziq', ru: '4 линии зигзага', en: '4 zig-zag strokes' },
    ],
  },
  {
    id: 'en-h',
    symbol: 'H',
    label: { uz: 'H h harfi (Ingliz tili)', ru: 'Буква H h (Англ.)', en: 'Letter H h (English)' },
    hint: {
      uz: '1) Chap tik ustun, 2) oʻng tik ustun, 3) oʻrtadan ikkalasini tutashtiruvchi gorizontal koʻprik!',
      ru: '1) Левый столбик, 2) правый столбик, 3) соединяющий мостик посередине.',
      en: 'Step 1: left stem down, Step 2: right stem down, Step 3: center bridge.',
    },
    elements: [
      { id: 'enh1', name: { uz: 'Chap tik ustun', ru: 'Левый столбик', en: 'Left vertical stem' }, previewPath: 'M10 7 V33' },
      { id: 'enh2', name: { uz: 'Oʻng tik ustun', ru: 'Правый столбик', en: 'Right vertical stem' }, previewPath: 'M30 7 V33' },
      { id: 'enh3', name: { uz: 'Oʻrta bogʻlovchi koʻprik', ru: 'Средний мостик', en: 'Center bridge bar' }, previewPath: 'M10 20 H30' },
    ],
    strokes: [
      { d: 'M58 36 V165', start: [58, 36], checkpoints: [[58, 100], [58, 162]] },
      { d: 'M142 36 V165', start: [142, 36], checkpoints: [[142, 100], [142, 162]] },
      { d: 'M58 100 H142', start: [58, 100], checkpoints: [[100, 100]] },
    ],
    wrongElementNames: [
      { uz: 'Ustki tom + 2 ta halqa', ru: 'Крыша + 2 полуовала', en: 'Top bar + 2 loops' },
      { uz: '2 ta qiya vodiycha', ru: '2 наклонные галочки', en: '2 slant valleys' },
      { uz: 'Toʻlqinli egri chiziq', ru: 'Волнистая дуга', en: 'Wavy S curve' },
    ],
  },
  {
    id: 'en-m',
    symbol: 'M',
    label: { uz: 'M m harfi (Ingliz tili)', ru: 'Буква M m (Англ.)', en: 'Letter M m (English)' },
    hint: {
      uz: '1) Chap tik ustun, 2) oʻrtaga qiya pastga, 3) oʻrta nuqtadan oʻngga qiya tepaga, 4) oʻng tik ustun.',
      ru: '1) Левый столбик, 2) галочка вниз к центру, 3) вверх вправо, 4) правый столбик.',
      en: 'Left stem, diagonal down to center V, diagonal up right, and right stem down.',
    },
    elements: [
      { id: 'enm1', name: { uz: 'Ikki yon tik ustun', ru: 'Два боковых столбика', en: 'Two outer stems' }, previewPath: 'M8 8 V33 M32 8 V33' },
      { id: 'enm2', name: { uz: 'Markaziy V-vodiy chizigʻi', ru: 'Центральная V-галочка', en: 'Center V valley' }, previewPath: 'M8 8 L20 26 L32 8' },
    ],
    strokes: [
      { d: 'M48 36 V165', start: [48, 36], checkpoints: [[48, 100], [48, 162]] },
      { d: 'M48 36 L100 124', start: [48, 36], checkpoints: [[74, 80], [98, 120]] },
      { d: 'M100 124 L152 36', start: [100, 124], checkpoints: [[126, 80], [150, 40]] },
      { d: 'M152 36 V165', start: [152, 36], checkpoints: [[152, 100], [152, 162]] },
    ],
    wrongElementNames: [
      { uz: '3 ta gorizontal tayoq', ru: '3 горизонтальные черты', en: '3 horizontal bars' },
      { uz: 'Yopiq aylana + dumcha', ru: 'Овал + хвостик', en: 'Closed oval + tail' },
      { uz: 'Tik ustun + yarim halqa', ru: 'Столбик + полуовал', en: 'Stem + single bump' },
    ],
  },
  {
    id: 'en-r',
    symbol: 'R',
    label: { uz: 'R r harfi (Ingliz tili)', ru: 'Буква R r (Англ.)', en: 'Letter R r (English)' },
    hint: {
      uz: '1) Tik ustun, 2) tepaga yarim halqa (P kabi), 3) oʻrtadan oʻng pastga qiya oyoqcha!',
      ru: '1) Столбик вниз, 2) верхний полуовал (как P), 3) наклонная ножка вправо вниз!',
      en: 'Step 1: vertical stem, Step 2: upper loop (like P), Step 3: kick-out slant leg.',
    },
    elements: [
      { id: 'enr1', name: { uz: 'Tik ustun', ru: 'Вертикальный столбик', en: 'Vertical stem' }, previewPath: 'M11 7 V33' },
      { id: 'enr2', name: { uz: 'Yuqori yarim halqa', ru: 'Верхний полуовал', en: 'Upper loop' }, previewPath: 'M11 7 H24 C32 7 32 20 24 20 H11' },
      { id: 'enr3', name: { uz: 'Qiya oyoqcha', ru: 'Наклонная ножка', en: 'Diagonal kick leg' }, previewPath: 'M20 20 L31 33' },
    ],
    strokes: [
      { d: 'M62 36 V165', start: [62, 36], checkpoints: [[62, 100], [62, 162]] },
      { d: 'M62 36 H112 C146 36 146 98 112 98 H62', start: [62, 36], checkpoints: [[138, 66], [100, 98]] },
      { d: 'M96 98 L146 165', start: [96, 98], checkpoints: [[120, 130], [144, 162]] },
    ],
    wrongElementNames: [
      { uz: '2 ta yarim halqa (B kabi)', ru: '2 полуовала (как B)', en: 'Two loops (like B)' },
      { uz: '3 ta parallel tik ustun', ru: '3 параллельных столбика', en: '3 vertical stems' },
      { uz: 'Pastki sedil ilgakcha', ru: 'Нижний крючок', en: 'Bottom cedilla hook' },
    ],
  },
  {
    id: 'en-s',
    symbol: 'S',
    label: { uz: 'S s harfi (Ingliz tili)', ru: 'Буква S s (Англ.)', en: 'Letter S s (English)' },
    hint: {
      uz: 'Bitta uzluksiz toʻlqinli chiziq: yuqoridan chapga aylantirib, oʻrtadan oʻngga qayriling va pastga buriling!',
      ru: 'Плавная волна: от верха влево по дуге, затем через центр вправо и закругление внизу.',
      en: 'One smooth S-curve: curve left at the top, sweep through center, curve back right at bottom.',
    },
    elements: [
      { id: 'ens1', name: { uz: 'Yuqori chapga egri yoy', ru: 'Верхняя дуга влево', en: 'Top left-curving arc' }, previewPath: 'M28 10 C12 6 12 19 20 20' },
      { id: 'ens2', name: { uz: 'Pastki oʻngga egri yoy', ru: 'Нижняя дуга вправо', en: 'Bottom right-curving arc' }, previewPath: 'M20 20 C29 21 29 34 11 31' },
    ],
    strokes: [
      {
        d: 'M138 56 C100 32 62 52 72 82 C82 110 136 104 136 136 C136 166 84 170 60 148',
        start: [138, 56],
        checkpoints: [[86, 52], [102, 102], [128, 146], [68, 150]],
      },
    ],
    wrongElementNames: [
      { uz: 'Tik ustun + 3 ta koʻndalang', ru: 'Столбик + 3 перекладины', en: 'Stem + 3 crossbars' },
      { uz: '4 ta oʻtkir zig-zag', ru: '4 острых зигзага', en: '4 sharp zig-zags' },
      { uz: 'Ikki qiya + oʻrta belbogʻ', ru: 'Две наклонные + мостик', en: 'Two slants + bridge' },
    ],
  },
  {
    id: 'en-w',
    symbol: 'W',
    label: { uz: 'W w harfi (Ingliz tili)', ru: 'Буква W w (Англ.)', en: 'Letter W w (English)' },
    hint: {
      uz: 'Ikkita «V» yonma-yon: 1) pastga, 2) oʻrta tepaga, 3) yana pastga, 4) oʻng tepaga!',
      ru: 'Две галочки V рядом: 1) вниз, 2) вверх, 3) вниз, 4) вверх!',
      en: 'Four smooth slant strokes down-up-down-up, like two V shapes joined together!',
    },
    elements: [
      { id: 'enw1', name: { uz: 'Birinchi V-vodiycha (pastga–tepaga)', ru: 'Первая галочка V (вниз–вверх)', en: 'First V valley (down-up)' }, previewPath: 'M6 9 L14 31 L20 15' },
      { id: 'enw2', name: { uz: 'Ikkinchi V-vodiycha (pastga–tepaga)', ru: 'Вторая галочка V (вниз–вверх)', en: 'Second V valley (down-up)' }, previewPath: 'M20 15 L26 31 L34 9' },
    ],
    strokes: [
      { d: 'M36 42 L68 162 L100 72', start: [36, 42], checkpoints: [[56, 118], [84, 118]] },
      { d: 'M100 72 L132 162 L164 42', start: [100, 72], checkpoints: [[118, 122], [148, 102]] },
    ],
    wrongElementNames: [
      { uz: 'Tik ustun + yarim halqa', ru: 'Столбик + полуовал', en: 'Vertical stem + loop' },
      { uz: 'Ustki gorizontal soyabon', ru: 'Верхний козырёк', en: 'Top horizontal cap' },
      { uz: 'Yopiq katta oval', ru: 'Замкнутый овал', en: 'Closed oval' },
    ],
  },
];

const englishStrokeQuiz: QuizQuestion[] = [
  {
    id: 'ensq1',
    prompt: { uz: 'Inglizcha «E» harfida nechta gorizontal tayoqcha bor?', ru: 'Сколько горизонтальных перекладин у английской буквы «E»?', en: 'How many horizontal bars does capital "E" have?' },
    options: [{ uz: '3 ta (yuqori, oʻrta, pastki)', ru: '3 (верхняя, средняя, нижняя)', en: '3 (top, middle, bottom)' }, { uz: '2 ta', ru: '2', en: '2' }, { uz: '1 ta', ru: '1', en: '1' }],
    correctIndex: 0,
    explanation: { uz: 'Bosh «E» harfi 1 ta tik ustun va 3 ta gorizontal tayoqchadan iborat.', ru: 'Заглавная E: 1 столбик и 3 горизонтали.', en: 'Capital E has 1 vertical stem and 3 horizontal bars.' },
  },
  {
    id: 'ensq2',
    prompt: { uz: '«R» harfi «P» harfidan qaysi element bilan farqlanadi?', ru: 'Какой элемент отличает букву «R» от «P»?', en: 'Which stroke element turns "P" into "R"?' },
    options: [
      { uz: 'Pastga oʻngga tushuvchi qiya oyoqcha', ru: 'Наклонная ножка вправо вниз', en: 'A diagonal kick-out leg' },
      { uz: 'Tepasidagi ikki nuqta', ru: 'Две точки сверху', en: 'Two top dots' },
      { uz: 'Pastki gorizontal chiziq', ru: 'Нижняя горизонтальная полка', en: 'A bottom horizontal shelf' },
    ],
    correctIndex: 0,
    explanation: { uz: 'P + qiya oyoqcha = R!', ru: 'P + наклонная ножка = R.', en: 'Adding a diagonal leg to P creates R.' },
  },
  {
    id: 'ensq3',
    prompt: { uz: '«W» harfi necha ta navbatma-navbat qiya chiziqdan tuzilgan?', ru: 'Из скольких наклонных штрихов состоит буква «W»?', en: 'How many slanted strokes form the letter "W"?' },
    options: [
      { uz: '4 ta (pastga, tepaga, pastga, tepaga)', ru: '4 (вниз, вверх, вниз, вверх)', en: '4 (down, up, down, up)' },
      { uz: '2 ta', ru: '2', en: '2' },
      { uz: '5 ta', ru: '5', en: '5' },
    ],
    correctIndex: 0,
    explanation: { uz: 'W ikkita V qoʻshilganiga oʻxshaydi: jami 4 ta qiya chiziq.', ru: 'W состоит из четырёх наклонных линий.', en: 'W has 4 slanted strokes like a double V.' },
  },
  {
    id: 'ensq4',
    prompt: { uz: '«H» harfini chizishda 3-bosqich qaysi element?', ru: 'Какой 3-й шаг при написании буквы «H»?', en: 'What is Step 3 when writing capital "H"?' },
    options: [
      { uz: 'Ikki ustunni birlashtiruvchi oʻrta koʻprik', ru: 'Средний мостик между столбиками', en: 'The center horizontal bridge' },
      { uz: 'Pastki egri ilgak', ru: 'Нижний крючок', en: 'Bottom hook' },
      { uz: 'Yuqori aylana', ru: 'Верхний круг', en: 'Top circle' },
    ],
    correctIndex: 0,
    explanation: { uz: 'Avval 2 ta tik ustun, keyin oʻrtadagi koʻprik chiziladi.', ru: 'Сначала два столбика, потом перекладина.', en: 'First two vertical stems, then the center crossbar.' },
  },
  {
    id: 'ensq5',
    prompt: { uz: 'Qaysi ingliz harfida toʻgʻri burchakli chiziq yoʻq — faqat egri toʻlqin bor?', ru: 'Какая английская буква состоит только из плавных изгибов без прямых палочек?', en: 'Which English letter is made purely of smooth curves with no straight lines?' },
    options: [{ uz: 'S', ru: 'S', en: 'S' }, { uz: 'E', ru: 'E', en: 'E' }, { uz: 'H', ru: 'H', en: 'H' }],
    correctIndex: 0,
    explanation: { uz: 'S harfi boshidan oxirigacha egri yoydan iborat.', ru: 'Буква S пишется одной плавной волнистой кривой.', en: 'S is one continuous curved wave.' },
  },
];

export const englishLetterWritingTopic: TopicData = {
  id: 'en-letter-writing',
  subjectId: 'english',
  grades: [0, 1, 2],
  status: 'ready',
  title: {
    uz: 'Ingliz tili: Harf elementlari va yozilish bosqichlari',
    ru: 'Английский: Элементы и этапы письма букв',
    en: 'English Letters: Stroke Elements & Stages',
  },
  subtitle: {
    uz: 'A, B, E, H, M, R, S, W harflarining elementlari va bosqichli yozuvi!',
    ru: 'Изучаем штрихи, элементы и пошаговое письмо A, B, E, H, M, R, S, W!',
    en: 'Master stroke elements and step-by-step tracing for A, B, E, H, M, R, S, W!',
  },
  keywords: {
    uz: ['ingliz tili', 'harf elementlari', 'bosqich', 'abc', 'yozuv', 'husnixat'],
    ru: ['английские буквы', 'элементы письма', 'этапы', 'abc'],
    en: ['english handwriting', 'letter strokes', 'elements', 'stages', 'abc'],
  },
  slides: [
    {
      id: 'enlw-s1',
      kind: 'title',
      title: { uz: 'Ingliz harflari elementlari (Letter Elements)', ru: 'Элементы английских букв', en: 'English Letter Stroke Elements' },
      body: {
        uz: 'Ingliz alifbosidagi harflar 4 ta asosiy elementdan tuziladi: Vertical Stem (tik ustun), Crossbar (koʻndalang), Slant (qiya chiziq) va Curve/Loop (egri yoy/halqa).',
        ru: 'Английские буквы строятся из 4 элементов: вертикальный столбик, перекладина, наклонный штрих и дуга/полуовал.',
        en: 'English letters are built from 4 core strokes: vertical stems, crossbars, slants, and smooth curves!',
      },
      visual: 'english-alphabet-strokes',
    },
    {
      id: 'enlw-s2',
      kind: 'explanation',
      title: { uz: 'Bosqichli yozish qoidalari (Writing Stages)', ru: 'Этапы правильного письма', en: 'Golden Rules of Writing Order' },
      body: {
        uz: '1) Tik chiziqlar doim yuqoridan pastga chiziladi (B, E, H, R). 2) Gorizontal chiziqlar chapdan oʻngga tortiladi (A, E, H).',
        ru: '1) Вертикали всегда ведут сверху вниз (B, E, H, R). 2) Горизонтали — слева направо (A, E, H).',
        en: '1) Always pull vertical lines top-to-bottom. 2) Always draw horizontal bars left-to-right.',
      },
      visual: 'english-alphabet-strokes',
    },
    {
      id: 'enlw-s3',
      kind: 'example',
      title: { uz: 'M va W — zig-zag vodiysi; B va R — halqalar', ru: 'M и W — углы; B и R — полуовалы', en: 'Angles in M & W, Loops in B & R' },
      body: {
        uz: 'M da markaziy V vodiy boʻlsa, W ikkita V qoʻshilishidan yasaladi! B ikki halqali, R esa bitta halqa + qiya oyoqchali.',
        ru: 'В M есть центральная галочка V, а W — двойная V! У B два полуовала, а у R — один и ножка.',
        en: 'M dips into a center V while W forms a double V. B stacks two bumps while R kicks out a slant leg!',
      },
      visual: 'english-alphabet-strokes',
    },
    {
      id: 'enlw-s4',
      kind: 'summary',
      title: { uz: 'Keling, yozamiz va oʻynaymiz!', ru: 'Начинаем практику и игры!', en: 'Let’s trace and race!' },
      body: {
        uz: 'Harflarni bosqichlar boʻyicha chizing, bosqich tartibini toʻgʻrilang va jamoa bilan bellashing!',
        ru: 'Обводите буквы, собирайте правильный порядок этапов и соревнуйтесь!',
        en: 'Trace letters step by step, order stroke stages, and race with friends!',
      },
      visual: 'english-alphabet-strokes',
    },
  ],
  games: [
    {
      id: 'enlw-stroke',
      type: 'stroke-writing',
      title: { uz: 'Ingliz harflarini bosqichli yozish', ru: 'Пошаговое письмо английских букв', en: 'Trace English letter stages' },
      instruction: {
        uz: 'Raqamli bosqichlarga amal qilib yozing yoki elementlar musobaqasida tezkor javob bering!',
        ru: 'Обводите буквы по шагам или угадывайте элементы на скорость!',
        en: 'Trace English strokes step by step or quiz stroke elements!',
      },
      writingItems: ENGLISH_LETTER_WRITING_ITEMS,
    },
    {
      id: 'enlw-order',
      type: 'put-in-order',
      title: { uz: 'Ingliz harfi bosqichlarini tartibla', ru: 'Расставь этапы английских букв', en: 'Order English stroke steps' },
      instruction: {
        uz: 'Harfni yozish bosqichlarini 1-dan oxirigacha toʻgʻri tartibga qoʻying!',
        ru: 'Выстройте шаги письма от 1-го до последнего!',
        en: 'Put the writing steps in the exact order!',
      },
      orderPuzzles: [
        {
          id: 'eno-a',
          prompt: { uz: '«A» harfi yozilish bosqichlari:', ru: 'Этапы написания буквы «A»:', en: 'Order steps to write "A":' },
          items: [
            { id: 'ea1', label: { uz: '1. Tepadan chapga qiya chiziq', ru: '1. Левая наклонная вниз', en: '1. Slant down to the left' } },
            { id: 'ea2', label: { uz: '2. Tepadan oʻngga qiya chiziq', ru: '2. Правая наклонная вниз', en: '2. Slant down to the right' } },
            { id: 'ea3', label: { uz: '3. Oʻrtadan belbogʻ chizigʻi', ru: '3. Перекладина посередине', en: '3. Draw middle crossbar' } },
          ],
          explanation: { uz: 'A: chap qiya → oʻng qiya → oʻrta belbogʻ.', ru: 'A: левая → правая → перекладина.', en: 'A: left slant → right slant → crossbar.' },
        },
        {
          id: 'eno-r',
          prompt: { uz: '«R» harfi yozilish bosqichlari:', ru: 'Этапы написания буквы «R»:', en: 'Order steps to write "R":' },
          items: [
            { id: 'er1', label: { uz: '1. Yuqoridan pastga tik ustun', ru: '1. Столбик сверху вниз', en: '1. Straight stem top to bottom' } },
            { id: 'er2', label: { uz: '2. Yuqoriga yarim halqa chizish', ru: '2. Верхний полуовал', en: '2. Upper curved loop' } },
            { id: 'er3', label: { uz: '3. Oʻng pastga qiya oyoqcha tortish', ru: '3. Наклонная ножка вправо вниз', en: '3. Diagonal kick-out leg' } },
          ],
          explanation: { uz: 'R: tik ustun → ustki halqa → qiya oyoqcha.', ru: 'R: столбик → полуовал → ножка.', en: 'R: stem → loop → slant leg.' },
        },
        {
          id: 'eno-e',
          prompt: { uz: '«E» harfi yozilish bosqichlari:', ru: 'Этапы написания буквы «E»:', en: 'Order steps to write "E":' },
          items: [
            { id: 'ee1', label: { uz: '1. Chap tik ustunni chizish', ru: '1. Вертикальный столбик вниз', en: '1. Draw vertical spine down' } },
            { id: 'ee2', label: { uz: '2. Yuqori va oʻrta chiziqlarni qoʻyish', ru: '2. Верхняя и средняя перекладины', en: '2. Draw top and middle bars' } },
            { id: 'ee3', label: { uz: '3. Pastki gorizontal bilan tugatish', ru: '3. Завершить нижней чертой', en: '3. Finish with bottom bar' } },
          ],
          explanation: { uz: 'E: tik ustun → yuqori & oʻrta → pastki chiziq.', ru: 'E: столбик → верх/середина → низ.', en: 'E: stem → top & middle → bottom.' },
        },
      ],
    },
    {
      id: 'enlw-pairs',
      type: 'match-pairs',
      title: { uz: 'Ingliz harfi va elementini juftla', ru: 'Соедини букву с элементом', en: 'Match English letter & element' },
      instruction: {
        uz: 'Har bir ingliz harfini uning asosiy elementi bilan bogʻlang.',
        ru: 'Соедините английскую букву с её ключевым элементом.',
        en: 'Match each English letter to its signature stroke element.',
      },
      pairs: [
        { id: 'enlp1', left: { uz: 'E', ru: 'E', en: 'E' }, right: { uz: '1 ustun + 3 gorizontal', ru: '1 столбик + 3 черты', en: '1 stem + 3 bars' } },
        { id: 'enlp2', left: { uz: 'R', ru: 'R', en: 'R' }, right: { uz: 'Halqa + qiya oyoqcha', ru: 'Полуовал + ножка', en: 'Loop + kick leg' } },
        { id: 'enlp3', left: { uz: 'W', ru: 'W', en: 'W' }, right: { uz: '4 ta zig-zag qiya', ru: '4 зигзага (двойная V)', en: '4 slant zig-zags' } },
        { id: 'enlp4', left: { uz: 'B', ru: 'B', en: 'B' }, right: { uz: 'Ustun + 2 ta halqa', ru: 'Столбик + 2 полуовала', en: 'Stem + 2 loops' } },
        { id: 'enlp5', left: { uz: 'H', ru: 'H', en: 'H' }, right: { uz: '2 ustun + oʻrta koʻprik', ru: '2 столбика + мостик', en: '2 stems + bridge' } },
        { id: 'enlp6', left: { uz: 'S', ru: 'S', en: 'S' }, right: { uz: 'Uzluksiz egri toʻlqin', ru: 'Плавная S-волна', en: 'Smooth S-curve' } },
      ],
    },
    {
      id: 'enlw-car',
      type: 'car-race',
      title: { uz: 'Moshina poygasi: Harf elementlari', ru: 'Гонка: Элементы букв', en: 'Car race: Letter elements' },
      instruction: {
        uz: 'Birinchi boʻlib toʻgʻri elementni topgan jamoa oldinga chiqadi!',
        ru: 'Первая команда с правильным ответом ускоряется!',
        en: 'First team to pick the right English stroke element speeds ahead!',
      },
      quizQuestions: englishStrokeQuiz,
    },
  ],
};
