import { QuizQuestion, TopicData, WritingStrokeItem } from '../../types/curriculum';

export const RUSSIAN_LETTER_WRITING_ITEMS: WritingStrokeItem[] = [
  {
    id: 'ru-a',
    symbol: 'А',
    label: { uz: 'А а harfi (Rus tili)', ru: 'Буква А а', en: 'Russian Letter А а' },
    hint: {
      uz: '1-bosqich: chap qiya tayoqcha, 2-bosqich: oʻng qiya tayoqcha, 3-bosqich: oʻrtada gorizontal belbogʻ.',
      ru: '1) Левая наклонная, 2) правая наклонная, 3) горизонтальная перекладина посередине.',
      en: 'Step 1: left slant down, Step 2: right slant down, Step 3: middle crossbar.',
    },
    elements: [
      { id: 'rua1', name: { uz: 'Chap qiya tayoqcha', ru: 'Левая наклонная палочка', en: 'Left slant line' }, previewPath: 'M20 8 L9 32' },
      { id: 'rua2', name: { uz: 'Oʻng qiya tayoqcha', ru: 'Правая наклонная палочка', en: 'Right slant line' }, previewPath: 'M20 8 L31 32' },
      { id: 'rua3', name: { uz: 'Oʻrta belbogʻ', ru: 'Перекладина', en: 'Center crossbar' }, previewPath: 'M12 24 H28' },
    ],
    strokes: [
      { d: 'M100 36 L52 165', start: [100, 36], checkpoints: [[78, 95], [54, 162]] },
      { d: 'M100 36 L148 165', start: [100, 36], checkpoints: [[124, 95], [146, 162]] },
      { d: 'M68 122 H132', start: [68, 122], checkpoints: [[100, 122]] },
    ],
    wrongElementNames: [
      { uz: 'Tik ustun + ikki halqa', ru: 'Столбик + два полуовала', en: 'Stem + two loops' },
      { uz: 'Ustki soyabon + oyoqcha', ru: 'Верхняя крышечка + ножки', en: 'Top cap + feet' },
      { uz: 'Uchta tik ustun + taglik', ru: 'Три столбика + основание', en: 'Three stems + base' },
    ],
  },
  {
    id: 'ru-be',
    symbol: 'Б',
    label: { uz: 'Б б harfi (Rus tili)', ru: 'Буква Б б', en: 'Russian Letter Б б' },
    hint: {
      uz: '1) Tepadan pastga tik ustun, 2) tepasiga oʻngga gorizontal soyabon, 3) pastki qismiga yumaloq qorin.',
      ru: '1) Вертикальный столбик вниз, 2) верхняя перекладина вправо, 3) нижний полуовал.',
      en: 'Step 1: vertical stem down, Step 2: top right roof bar, Step 3: lower rounded belly loop.',
    },
    elements: [
      { id: 'rub1', name: { uz: 'Tik ustun', ru: 'Вертикальный столбик', en: 'Vertical stem' }, previewPath: 'M12 8 V33' },
      { id: 'rub2', name: { uz: 'Yuqori gorizontal soyabon', ru: 'Верхний козырёк', en: 'Top roof bar' }, previewPath: 'M12 8 H31' },
      { id: 'rub3', name: { uz: 'Pastki yumaloq halqa', ru: 'Нижний полуовал', en: 'Lower belly loop' }, previewPath: 'M12 20 H24 C32 20 32 33 23 33 H12' },
    ],
    strokes: [
      { d: 'M64 36 V165', start: [64, 36], checkpoints: [[64, 98], [64, 162]] },
      { d: 'M64 36 H144', start: [64, 36], checkpoints: [[104, 36], [142, 36]] },
      { d: 'M64 98 H114 C150 98 150 165 112 165 H64', start: [64, 98], checkpoints: [[138, 130], [98, 165]] },
    ],
    wrongElementNames: [
      { uz: 'Ikkita teng yarim halqa', ru: 'Два одинаковых полуовала', en: 'Two stacked loops' },
      { uz: 'Chap va oʻng qanotlar', ru: 'Боковые крылышки', en: 'Side wings' },
      { uz: 'Pastki ikkita oyoqcha', ru: 'Две нижние ножки', en: 'Two bottom feet' },
    ],
  },
  {
    id: 'ru-ve',
    symbol: 'В',
    label: { uz: 'В в harfi (Rus tili)', ru: 'Буква В в', en: 'Russian Letter В в' },
    hint: {
      uz: '1) Tik ustun chizing, 2) yuqori kichikroq yarim halqa, 3) pastki kattaroq yarim halqa.',
      ru: '1) Столбик сверху вниз, 2) верхний малый полуовал, 3) нижний большой полуовал.',
      en: 'Step 1: vertical stem, Step 2: upper loop, Step 3: slightly wider lower loop.',
    },
    elements: [
      { id: 'ruv1', name: { uz: 'Tik ustun', ru: 'Вертикальный столбик', en: 'Vertical stem' }, previewPath: 'M12 7 V33' },
      { id: 'ruv2', name: { uz: 'Yuqori yarim halqa', ru: 'Верхний полуовал', en: 'Upper loop' }, previewPath: 'M12 7 H24 C31 7 31 19 23 19 H12' },
      { id: 'ruv3', name: { uz: 'Pastki katta yarim halqa', ru: 'Нижний полуовал', en: 'Lower loop' }, previewPath: 'M12 19 H25 C33 19 33 33 24 33 H12' },
    ],
    strokes: [
      { d: 'M64 36 V165', start: [64, 36], checkpoints: [[64, 100], [64, 162]] },
      { d: 'M64 36 H112 C144 36 144 96 110 96 H64', start: [64, 36], checkpoints: [[134, 66], [96, 96]] },
      { d: 'M64 96 H116 C152 96 152 165 114 165 H64', start: [64, 96], checkpoints: [[142, 130], [96, 165]] },
    ],
    wrongElementNames: [
      { uz: 'Tik ustun + bitta soyabon', ru: 'Столбик + один козырёк', en: 'Stem + single roof' },
      { uz: 'Chap qiya + oʻng qiya', ru: 'Две наклонные линии', en: 'Two diagonal lines' },
      { uz: 'Ustki tom + ikki ustun', ru: 'Крыша + два столбика', en: 'Top bar + two stems' },
    ],
  },
  {
    id: 'ru-ge',
    symbol: 'Г',
    label: { uz: 'Г г harfi (Rus tili)', ru: 'Буква Г г', en: 'Russian Letter Г г' },
    hint: {
      uz: 'Eng sodda 2 element: 1) tik ustun yuqoridan pastga, 2) tepasidan oʻngga gorizontal soyabon.',
      ru: 'Всего 2 элемента: 1) вертикальная палочка вниз, 2) верхняя перекладина вправо.',
      en: '2 clean elements: vertical stem down, then top horizontal bar right.',
    },
    elements: [
      { id: 'rug1', name: { uz: 'Tik ustun', ru: 'Вертикальная палочка', en: 'Vertical stem' }, previewPath: 'M12 8 V33' },
      { id: 'rug2', name: { uz: 'Yuqori gorizontal chiziq', ru: 'Верхняя горизонталь', en: 'Top horizontal bar' }, previewPath: 'M12 8 H31' },
    ],
    strokes: [
      { d: 'M70 38 V165', start: [70, 38], checkpoints: [[70, 102], [70, 162]] },
      { d: 'M70 38 H148', start: [70, 38], checkpoints: [[110, 38], [146, 38]] },
    ],
    wrongElementNames: [
      { uz: 'Tik ustun + 3 ta koʻndalang', ru: 'Столбик + 3 перекладины', en: 'Stem + 3 crossbars' },
      { uz: 'Yopiq katta oval', ru: 'Большой замкнутый овал', en: 'Large closed oval' },
      { uz: 'Ikki yoy + pastki ilgak', ru: 'Две дуги + хвостик', en: 'Two arcs + tail' },
    ],
  },
  {
    id: 'ru-de',
    symbol: 'Д',
    label: { uz: 'Д д harfi (Rus tili)', ru: 'Буква Д д', en: 'Russian Letter Д д' },
    hint: {
      uz: 'Uy shaklida: 1) tom va devorlar (trapetsiya), 2) pastki poydevor chizigʻi, 3–4) ikkita qisqa oyoqcha!',
      ru: 'Похожа на домик: 1) верхняя рама-трапеция, 2) нижняя перекладина, 3–4) две ножки вниз.',
      en: 'Shaped like a little house: upper frame, long base line, then left and right legs down.',
    },
    elements: [
      { id: 'rud1', name: { uz: 'Uy devorlari (trapetsiya)', ru: 'Стенки домика (трапеция)', en: 'House frame walls' }, previewPath: 'M14 9 L10 27 M14 9 H27 L30 27' },
      { id: 'rud2', name: { uz: 'Keng taglik chizigʻi', ru: 'Широкое основание', en: 'Wide base line' }, previewPath: 'M6 27 H34' },
      { id: 'rud3', name: { uz: 'Ikki pastki oyoqcha', ru: 'Две нижние ножки', en: 'Two short legs' }, previewPath: 'M6 27 V34 M34 27 V34' },
    ],
    strokes: [
      { d: 'M76 42 L58 136 M76 42 H126 L142 136', start: [76, 42], checkpoints: [[66, 92], [104, 42], [136, 100]] },
      { d: 'M42 136 H158', start: [42, 136], checkpoints: [[100, 136], [154, 136]] },
      { d: 'M42 136 V170 M158 136 V170', start: [42, 136], checkpoints: [[42, 166], [158, 166]] },
    ],
    wrongElementNames: [
      { uz: 'Bitta tik ustun + halqa', ru: 'Один столбик + овал', en: 'One stem + oval' },
      { uz: 'Uchta qiya tayoqcha', ru: 'Три наклонные линии', en: 'Three diagonal lines' },
      { uz: 'Toʻlqinli S-egri chiziq', ru: 'Волнистая дуга S', en: 'Wavy S curve' },
    ],
  },
  {
    id: 'ru-zhe',
    symbol: 'Ж',
    label: { uz: 'Ж ж harfi (Rus tili)', ru: 'Буква Ж ж', en: 'Russian Letter Ж ж' },
    hint: {
      uz: '1) Markazdan tik ustun, 2) chap tomonga «<» qanotcha, 3) oʻng tomonga «>» qanotcha!',
      ru: '1) Центральный столбик, 2) левое крылышко «<», 3) правое крылышко «>».',
      en: 'Step 1: center vertical line, Step 2: left wing V, Step 3: right wing V.',
    },
    elements: [
      { id: 'ruz1', name: { uz: 'Markaziy tik ustun', ru: 'Центральный столбик', en: 'Center stem' }, previewPath: 'M20 7 V33' },
      { id: 'ruz2', name: { uz: 'Chap qanot element (<)', ru: 'Левое крыло (<)', en: 'Left wing angle' }, previewPath: 'M8 9 L19 20 L8 31' },
      { id: 'ruz3', name: { uz: 'Oʻng qanot element (>)', ru: 'Правое крыло (>)', en: 'Right wing angle' }, previewPath: 'M32 9 L21 20 L32 31' },
    ],
    strokes: [
      { d: 'M100 36 V165', start: [100, 36], checkpoints: [[100, 100], [100, 162]] },
      { d: 'M46 42 L94 100 L46 160', start: [46, 42], checkpoints: [[84, 96], [48, 158]] },
      { d: 'M154 42 L106 100 L154 160', start: [154, 42], checkpoints: [[116, 96], [152, 158]] },
    ],
    wrongElementNames: [
      { uz: 'Uchta tik ustun + taglik', ru: 'Три столбика + низ', en: 'Three stems + bottom bar' },
      { uz: 'Katta oval + qiya dumcha', ru: 'Овал + хвостик', en: 'Oval + diagonal tail' },
      { uz: 'Ikkita yarim halqa', ru: 'Два полуовала', en: 'Two half-loops' },
    ],
  },
  {
    id: 'ru-pe',
    symbol: 'П',
    label: { uz: 'П п harfi (Rus tili)', ru: 'Буква П п', en: 'Russian Letter П п' },
    hint: {
      uz: 'Darvoza shaklida: 1) chap tik ustun, 2) oʻng tik ustun, 3) tepadan tutashtiruvchi tom chizigʻi.',
      ru: 'Как ворота: 1) левый столбик, 2) правый столбик, 3) верхняя перекладина.',
      en: 'Like a gate: left stem, right stem, and top connecting bar.',
    },
    elements: [
      { id: 'rup1', name: { uz: 'Chap tik ustun', ru: 'Левый столбик', en: 'Left vertical stem' }, previewPath: 'M10 9 V33' },
      { id: 'rup2', name: { uz: 'Oʻng tik ustun', ru: 'Правый столбик', en: 'Right vertical stem' }, previewPath: 'M30 9 V33' },
      { id: 'rup3', name: { uz: 'Yuqori tom chizigʻi', ru: 'Верхняя перекладина', en: 'Top roof line' }, previewPath: 'M10 9 H30' },
    ],
    strokes: [
      { d: 'M56 38 V165', start: [56, 38], checkpoints: [[56, 102], [56, 162]] },
      { d: 'M144 38 V165', start: [144, 38], checkpoints: [[144, 102], [144, 162]] },
      { d: 'M56 38 H144', start: [56, 38], checkpoints: [[100, 38]] },
    ],
    wrongElementNames: [
      { uz: 'Pastki taglik + 3 ustun', ru: 'Нижняя основа + 3 столбика', en: 'Bottom bar + 3 stems' },
      { uz: 'Oʻrta belbogʻ + qiya chiziq', ru: 'Средняя черта + наклонная', en: 'Middle bar + slant' },
      { uz: 'Ikki yarim halqa', ru: 'Два полуовала', en: 'Two loops' },
    ],
  },
  {
    id: 'ru-sha',
    symbol: 'Ш',
    label: { uz: 'Ш ш harfi (Rus tili)', ru: 'Буква Ш ш', en: 'Russian Letter Ш ш' },
    hint: {
      uz: '1–3) Uchta bir xil tik ustun yuqoridan pastga, 4) ularni pastdan bitta gorizontal chiziq bilan bogʻlang!',
      ru: '1–3) Три ровных столбика вниз, 4) соединить их снизу одной горизонтальной линией!',
      en: 'Three vertical stems from top to bottom, then connect all three across the bottom!',
    },
    elements: [
      { id: 'rush1', name: { uz: 'Uchta parallel tik ustun', ru: 'Три вертикальных столбика', en: 'Three vertical stems' }, previewPath: 'M9 8 V31 M20 8 V31 M31 8 V31' },
      { id: 'rush2', name: { uz: 'Pastki birlashtiruvchi chiziq', ru: 'Нижняя соединительная линия', en: 'Bottom connecting bar' }, previewPath: 'M9 31 H31' },
    ],
    strokes: [
      { d: 'M46 38 V162', start: [46, 38], checkpoints: [[46, 100], [46, 158]] },
      { d: 'M100 38 V162', start: [100, 38], checkpoints: [[100, 100], [100, 158]] },
      { d: 'M154 38 V162', start: [154, 38], checkpoints: [[154, 100], [154, 158]] },
      { d: 'M46 162 H154', start: [46, 162], checkpoints: [[100, 162]] },
    ],
    wrongElementNames: [
      { uz: 'Uy devorlari + oyoqcha', ru: 'Трапеция + ножки', en: 'House walls + feet' },
      { uz: 'Katta aylana + tayoqcha', ru: 'Большой круг + палочка', en: 'Big circle + stem' },
      { uz: 'Chap va oʻng qanotlar', ru: 'Боковые крылышки', en: 'Side wings' },
    ],
  },
];

const russianStrokeQuiz: QuizQuestion[] = [
  {
    id: 'rusq1',
    prompt: { uz: 'Ruscha «Д» harfi qaysi element bilan tugaydi?', ru: 'Какими элементами заканчивается написание буквы «Д»?', en: 'Which elements finish the Russian letter «Д»?' },
    options: [
      { uz: 'Pastki taglik va ikkita qisqa oyoqcha', ru: 'Нижнее основание и две короткие ножки', en: 'Wide base and two short feet' },
      { uz: 'Tepasiga ikkita nuqta', ru: 'Две точки сверху', en: 'Two dots on top' },
      { uz: 'Oʻng tomonda yumaloq halqa', ru: 'Полуовал справа', en: 'Right-side loop' },
    ],
    correctIndex: 0,
    explanation: { uz: 'Д harfi uycha shaklida chiziladi va pastki burchaklarida 2 ta oyoqcha tushiriladi.', ru: 'У буквы Д широкое основание и две ножки по краям.', en: 'Letter Д has a wide base with two short legs below.' },
  },
  {
    id: 'rusq2',
    prompt: { uz: '«Б» harfi bilan «В» harfining elementlaridagi asosiy farq nima?', ru: 'Чем отличаются элементы букв «Б» и «В»?', en: 'What is the main element difference between «Б» and «В»?' },
    options: [
      { uz: 'Б da ustki soyabon, В da esa ikkita halqa bor', ru: 'У Б верхний козырёк, а у В — два полуовала', en: 'Б has a top bar, while В has two stacked loops' },
      { uz: 'Б da 3 ta ustun bor', ru: 'У Б три столбика', en: 'Б has three vertical stems' },
      { uz: 'Farqi yoʻq', ru: 'Они одинаковые', en: 'No difference' },
    ],
    correctIndex: 0,
    explanation: { uz: 'Б — tepasi ochiq soyabon + bitta pastki qorin; В — tepada va pastda ikki halqa.', ru: 'У Б козырёк и нижний овал, у В — два полуовала.', en: 'Б has one top roof bar and one lower loop; В has two loops.' },
  },
  {
    id: 'rusq3',
    prompt: { uz: '«Ж» harfini yozishda 1-bosqich qayerdan boshlanadi?', ru: 'С какого элемента начинают писать букву «Ж»?', en: 'Where does Step 1 start when writing Russian «Ж»?' },
    options: [
      { uz: 'Markaziy tik ustundan', ru: 'С центрального вертикального столбика', en: 'From the center vertical stem' },
      { uz: 'Pastki oyoqchadan', ru: 'С нижней полочки', en: 'From the bottom line' },
      { uz: 'Katta doiradan', ru: 'С большого круга', en: 'From a circle' },
    ],
    correctIndex: 0,
    explanation: { uz: 'Avval oʻrta tik tayoqcha, keyin chap va oʻng qanotlar chiziladi.', ru: 'Сначала центр, затем левое и правое крылышки.', en: 'Draw the center stem first, then the two side wings.' },
  },
  {
    id: 'rusq4',
    prompt: { uz: '«Ш» harfida nechta vertikal ustun va nechta gorizontal taglik bor?', ru: 'Сколько столбиков и оснований у буквы «Ш»?', en: 'How many stems and bottom bars form Russian «Ш»?' },
    options: [
      { uz: '3 ta tik ustun + 1 ta pastki taglik', ru: '3 столбика + 1 нижняя перекладина', en: '3 vertical stems + 1 bottom bar' },
      { uz: '2 ta ustun + 2 ta soyabon', ru: '2 столбика + 2 крышки', en: '2 stems + 2 bars' },
      { uz: '4 ta qiya tayoqcha', ru: '4 наклонные палочки', en: '4 slant lines' },
    ],
    correctIndex: 0,
    explanation: { uz: 'Ш harfida 3 ta parallel tik ustun pastdan 1 ta chiziq bilan birlashadi.', ru: 'Три вертикали соединяются одной нижней чертой.', en: '3 parallel stems connected by 1 bottom horizontal bar.' },
  },
  {
    id: 'rusq5',
    prompt: { uz: '«Г» va «П» harflari qaysi umumiy elementga ega?', ru: 'Какой общий элемент есть у букв «Г» и «П»?', en: 'Which stroke elements do «Г» and «П» share?' },
    options: [
      { uz: 'Tik ustun va yuqori gorizontal tom', ru: 'Вертикальный столбик и верхняя горизонталь', en: 'Vertical stem and top horizontal bar' },
      { uz: 'Pastki yumaloq qorin', ru: 'Нижний овал', en: 'Bottom belly loop' },
      { uz: 'Markaziy xoch', ru: 'Крестик посередине', en: 'Center cross' },
    ],
    correctIndex: 0,
    explanation: { uz: 'Г = 1 ustun + tom; П = 2 ustun + tom.', ru: 'Обе буквы имеют столбик и верхнюю перекладину.', en: 'Both Г and П share vertical stems and a top horizontal bar.' },
  },
  {
    id: 'rusq6',
    prompt: { uz: '«А» harfi nechta elementdan tashkil topgan?', ru: 'Из скольких элементов состоит печатная буква «А»?', en: 'How many stroke elements make up «А»?' },
    options: [
      { uz: '3 ta: 2 qiya tayoqcha + 1 oʻrta belbogʻ', ru: '3 элемента: 2 наклонные + перекладина', en: '3 elements: 2 slant lines + 1 crossbar' },
      { uz: '5 ta element', ru: '5 элементов', en: '5 elements' },
      { uz: '1 ta aylana', ru: '1 круг', en: '1 circle' },
    ],
    correctIndex: 0,
    explanation: { uz: 'Chap qiya, oʻng qiya va oʻrtadagi gorizontal tayoqcha — jami 3 ta element.', ru: 'Две наклонные палочки и перекладина посередине.', en: 'Two slants and one crossbar = 3 elements.' },
  },
];

export const russianLetterWritingTopic: TopicData = {
  id: 'ru-letter-writing',
  subjectId: 'russian',
  grades: [0, 1, 2],
  status: 'ready',
  title: {
    uz: 'Rus tili: Harf elementlari va yozilish bosqichlari',
    ru: 'Элементы и этапы письма русских букв',
    en: 'Russian Letters: Stroke Elements & Stages',
  },
  subtitle: {
    uz: 'А, Б, В, Г, Д, Ж, П, Ш harflarini elementlar va bosqichlar boʻyicha yozing!',
    ru: 'Изучаем элементы букв и пошагово пишем А, Б, В, Г, Д, Ж, П, Ш!',
    en: 'Trace Cyrillic letters step by step and master their stroke elements!',
  },
  keywords: {
    uz: ['rus tili', 'harf elementlari', 'bosqich', 'yozuv', 'husnixat', 'а б в г д ж п ш'],
    ru: ['элементы букв', 'этапы письма', 'прописи', 'русский алфавит'],
    en: ['russian writing', 'cyrillic strokes', 'elements', 'stages'],
  },
  slides: [
    {
      id: 'rulw-s1',
      kind: 'title',
      title: { uz: 'Rus harflari qanday elementlardan tuziladi?', ru: 'Из каких элементов состоят русские буквы?', en: 'Building Blocks of Russian Letters' },
      body: {
        uz: 'Har bir rus harfi oddiy chiziqlardan yasaladi: tik ustun (столбик), gorizontal chiziq (перекладина), qiya tayoqcha (наклонная) va yarim halqa (полуовал)!',
        ru: 'Каждая буква строится из простых элементов: столбик, перекладина, наклонная палочка и полуовал!',
        en: 'Every Cyrillic letter uses simple strokes: vertical stems, horizontal bars, slants, and loops!',
      },
      visual: 'russian-alphabet-strokes',
    },
    {
      id: 'rulw-s2',
      kind: 'explanation',
      title: { uz: '1-qoida: Yuqoridan pastga va chapdan oʻngga!', ru: 'Правило 1: Сверху вниз и слева направо!', en: 'Rule 1: Top to Bottom, Left to Right' },
      body: {
        uz: 'Б, В, Г, П, Ш harflarida avval chap tik ustunlar yuqoridan pastga tortiladi, soʻng ustki soyabon yoki halqalar qoʻyiladi.',
        ru: 'В буквах Б, В, Г, П, Ш сначала ведут вертикальные столбики сверху вниз, а затем добавляют козырёк или полуовалы.',
        en: 'For Б, В, Г, П, Ш, draw vertical stems top-to-bottom before adding top bars or curved loops.',
      },
      visual: 'russian-alphabet-strokes',
    },
    {
      id: 'rulw-s3',
      kind: 'example',
      title: { uz: '«Д» va «Ж» harflari siri', ru: 'Секрет написания букв «Д» и «Ж»', en: 'Steps for «Д» and «Ж»' },
      body: {
        uz: 'Д: avval uycha romi → poydevor chizigʻi → ikkita kichik oyoqcha. Ж: avval oʻrta ustun → chap qanot (<) → oʻng qanot (>).',
        ru: 'Д: домик → широкая полка → две ножки. Ж: центральный столбик → левое крыло → правое крыло.',
        en: 'Д: house frame → wide base → two feet. Ж: center line → left wing → right wing.',
      },
      highlight: { uz: '1️⃣ Ustun → 2️⃣ Element → 3️⃣ Yakuniy qism', ru: '1️⃣ Основа → 2️⃣ Элемент → 3️⃣ Завершение', en: '1️⃣ Base → 2️⃣ Detail → 3️⃣ Finish' },
      visual: 'russian-alphabet-strokes',
    },
    {
      id: 'rulw-s4',
      kind: 'summary',
      title: { uz: 'Mashqlarga tayyormisiz?', ru: 'К играм по элементам письма!', en: 'Ready to trace and play!' },
      body: {
        uz: 'Endi yozuv taxtasida harflarni chizib koʻring, bosqichlarni tartiblang va jamoa bilan elementlarni toping!',
        ru: 'Обводите буквы по стрелкам, расставляйте этапы и соревнуйтесь в командной викторине!',
        en: 'Trace letters on the notebook board, order writing steps, and race with teams!',
      },
      visual: 'russian-alphabet-strokes',
    },
  ],
  games: [
    {
      id: 'rulw-stroke',
      type: 'stroke-writing',
      title: { uz: 'Rus harflarini bosqichma-bosqich yoz', ru: 'Пошаговое письмо русских букв', en: 'Trace Russian letter stages' },
      instruction: {
        uz: 'Raqamlangan bosqichlar boʻyicha rus harflarini chizing yoki elementlar musobaqasini oʻynang!',
        ru: 'Обводите русские буквы по пронумерованным этапам или соревнуйтесь в выборе элементов!',
        en: 'Trace Cyrillic strokes step by step or quiz stroke elements!',
      },
      writingItems: RUSSIAN_LETTER_WRITING_ITEMS,
    },
    {
      id: 'rulw-order',
      type: 'put-in-order',
      title: { uz: 'Yozilish bosqichlarini tartibla', ru: 'Расставь этапы письма по порядку', en: 'Order Russian stroke steps' },
      instruction: {
        uz: 'Harfni toʻgʻri yozish uchun 1-bosqichdan oxirigacha tartiblang!',
        ru: 'Выстройте шаги написания буквы от первого к последнему!',
        en: 'Arrange the writing stages from step 1 to the final stroke!',
      },
      orderPuzzles: [
        {
          id: 'ruo-b',
          prompt: { uz: '«Б» harfi yozilish bosqichlarini tartiblang:', ru: 'Этапы написания буквы «Б»:', en: 'Order steps to write «Б»:' },
          items: [
            { id: 'b1', label: { uz: '1. Yuqoridan pastga tik ustun chizish', ru: '1. Провести вертикальный столбик вниз', en: '1. Draw vertical stem top to bottom' } },
            { id: 'b2', label: { uz: '2. Tepasiga oʻngga soyabon tortish', ru: '2. Добавить верхний козырёк вправо', en: '2. Add top horizontal roof bar' } },
            { id: 'b3', label: { uz: '3. Pastki qismiga yumaloq qorin chizish', ru: '3. Нарисовать нижний полуовал', en: '3. Draw lower rounded loop' } },
          ],
          explanation: { uz: 'Б: tik ustun → ustki soyabon → pastki halqa.', ru: 'Б: столбик → козырёк → нижний полуовал.', en: 'Б: stem → top bar → lower loop.' },
        },
        {
          id: 'ruo-d',
          prompt: { uz: '«Д» harfi yozilish bosqichlarini tartiblang:', ru: 'Этапы написания буквы «Д»:', en: 'Order steps to write «Д»:' },
          items: [
            { id: 'd1', label: { uz: '1. Yuqori trapetsiya devorlarini chizish', ru: '1. Нарисовать стенки домика-трапеции', en: '1. Draw upper house frame' } },
            { id: 'd2', label: { uz: '2. Pastidan keng gorizontal taglik tortish', ru: '2. Провести широкую нижнюю полку', en: '2. Draw wide horizontal base' } },
            { id: 'd3', label: { uz: '3. Ikkita chetdan qisqa oyoqcha tushirish', ru: '3. Опустить две короткие ножки по краям', en: '3. Add two short legs at ends' } },
          ],
          explanation: { uz: 'Д: trapetsiya → keng taglik → ikki oyoqcha.', ru: 'Д: домик → полка → ножки.', en: 'Д: frame → base → two feet.' },
        },
        {
          id: 'ruo-zh',
          prompt: { uz: '«Ж» harfi yozilish bosqichlarini tartiblang:', ru: 'Этапы написания буквы «Ж»:', en: 'Order steps to write «Ж»:' },
          items: [
            { id: 'z1', label: { uz: '1. Markaziy tik ustunni chizish', ru: '1. Провести центральный столбик', en: '1. Draw center vertical stem' } },
            { id: 'z2', label: { uz: '2. Chap qanotcha (<) chizish', ru: '2. Нарисовать левое крылышко (<)', en: '2. Add left side wing (<)' } },
            { id: 'z3', label: { uz: '3. Oʻng qanotcha (>) bilan yakunlash', ru: '3. Завершить правым крылышком (>)', en: '3. Finish with right wing (>)' } },
          ],
          explanation: { uz: 'Ж: markaziy ustun → chap qanot → oʻng qanot.', ru: 'Ж: центр → левое крыло → правое крыло.', en: 'Ж: center → left wing → right wing.' },
        },
      ],
    },
    {
      id: 'rulw-pairs',
      type: 'match-pairs',
      title: { uz: 'Rus harfi va elementini juftla', ru: 'Соедини букву с её элементом', en: 'Match Russian letter & element' },
      instruction: {
        uz: 'Har bir rus harfini unga xos yozilish elementi bilan bogʻlang.',
        ru: 'Соедините русскую букву с её характерным элементом.',
        en: 'Match each Cyrillic letter with its key stroke feature.',
      },
      pairs: [
        { id: 'rulp1', left: { uz: 'Д', ru: 'Д', en: 'Д' }, right: { uz: 'Keng taglik + 2 oyoqcha', ru: 'Полка + 2 ножки', en: 'Base + 2 legs' } },
        { id: 'rulp2', left: { uz: 'Б', ru: 'Б', en: 'Б' }, right: { uz: 'Ustki soyabon + pastki qorin', ru: 'Козырёк + нижний полуовал', en: 'Top roof + lower loop' } },
        { id: 'rulp3', left: { uz: 'Ж', ru: 'Ж', en: 'Ж' }, right: { uz: 'Markaz ustun + 2 qanot', ru: 'Центр + два крылышка', en: 'Stem + two wings' } },
        { id: 'rulp4', left: { uz: 'Ш', ru: 'Ш', en: 'Ш' }, right: { uz: '3 ta ustun + pastki chiziq', ru: '3 столбика + низ', en: '3 stems + bottom bar' } },
        { id: 'rulp5', left: { uz: 'П', ru: 'П', en: 'П' }, right: { uz: '2 ta ustun + ustki tom', ru: '2 столбика + крыша', en: '2 stems + top roof' } },
        { id: 'rulp6', left: { uz: 'В', ru: 'В', en: 'В' }, right: { uz: 'Ustun + 2 ta halqa', ru: 'Столбик + 2 полуовала', en: 'Stem + 2 loops' } },
      ],
    },
    {
      id: 'rulw-balloon',
      type: 'balloon-pop',
      title: { uz: 'Sharchani yor: Harf elementlari', ru: 'Лопни шарик: Элементы букв', en: 'Balloon pop: Stroke elements' },
      instruction: {
        uz: 'Savolga mos toʻgʻri element yozilgan sharchani yoring!',
        ru: 'Лопните шарик с правильным описанием элемента!',
        en: 'Pop the balloon with the matching Russian stroke rule!',
      },
      quizQuestions: russianStrokeQuiz,
    },
  ],
};
