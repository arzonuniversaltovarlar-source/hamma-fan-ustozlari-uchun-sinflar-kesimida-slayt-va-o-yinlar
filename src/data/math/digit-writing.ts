import { QuizQuestion, TopicData, WritingStrokeItem } from '../../types/curriculum';

export const DIGIT_WRITING_ITEMS: WritingStrokeItem[] = [
  {
    id: 'd0',
    symbol: '0',
    label: { uz: '0 raqami (Nol)', ru: 'Цифра 0 (Ноль)', en: 'Digit 0 (Zero)' },
    hint: {
      uz: 'Yuqoridan chapga qarab silliq yopiq oval chiziladi.',
      ru: 'Пишется сверху влево одним плавным замкнутым овалом.',
      en: 'Draw one smooth closed oval starting from the top left.',
    },
    elements: [
      { id: 'd0-e1', name: { uz: 'Yopiq katta oval', ru: 'Замкнутый овал', en: 'Closed oval loop' }, previewPath: 'M20 6 C30 6 32 34 20 34 C8 34 10 6 20 6 Z' },
    ],
    strokes: [
      {
        d: 'M100 35 C55 35 55 165 100 165 C145 165 145 35 100 35',
        start: [100, 35],
        checkpoints: [[100, 35], [62, 100], [100, 165], [138, 100]],
      },
    ],
    wrongElementNames: [
      { uz: 'Toʻgʻri vertikal tayoqcha + tag chiziq', ru: 'Прямая вертикаль + основание', en: 'Vertical stem + flat base' },
      { uz: 'Ikkita yarim doira', ru: 'Два полуовала', en: 'Two half-ovals' },
      { uz: 'Gorizontal qalpoq + ilgak', ru: 'Горизонтальная крыша + крючок', en: 'Top bar + hook' },
    ],
  },
  {
    id: 'd1',
    symbol: '1',
    label: { uz: '1 raqami (Bir)', ru: 'Цифра 1 (Один)', en: 'Digit 1 (One)' },
    hint: {
      uz: 'Avval qisqa qiya chiziq yuqoriga, soʻng uzun toʻgʻri chiziq pastga tushadi.',
      ru: 'Сначала короткий наклонный штрих вверх, затем длинная прямая вниз.',
      en: 'First a short slanted tick up, then a tall straight vertical line down.',
    },
    elements: [
      { id: 'd1-e1', name: { uz: 'Qisqa qiya chiziq (buruncha)', ru: 'Короткий носик вверх', en: 'Short upward slant' }, previewPath: 'M10 22 L24 8' },
      { id: 'd1-e2', name: { uz: 'Uzun tik chiziq', ru: 'Длинная наклонная вниз', en: 'Long vertical stem' }, previewPath: 'M22 6 V34' },
    ],
    strokes: [
      { d: 'M64 72 L112 36', start: [64, 72], checkpoints: [[64, 72], [90, 52]] },
      { d: 'M112 36 L112 165', start: [112, 36], checkpoints: [[112, 36], [112, 100], [112, 165]] },
    ],
    wrongElementNames: [
      { uz: 'Yopiq katta oval', ru: 'Замкнутый овал', en: 'Closed oval loop' },
      { uz: 'Ikkita kichik halqa', ru: 'Две петли', en: 'Two stacked loops' },
      { uz: 'Teskari yoy + oyoqcha', ru: 'Дуга + ножка', en: 'Curved bowl + tail' },
    ],
  },
  {
    id: 'd2',
    symbol: '2',
    label: { uz: '2 raqami (Ikki)', ru: 'Цифра 2 (Два)', en: 'Digit 2 (Two)' },
    hint: {
      uz: '1-bosqich: tepada yarim yoy va qiya chiziq. 2-bosqich: pastda toʻgʻri tag chiziq.',
      ru: 'Этап 1: верхний полуовал и наклон вниз. Этап 2: ровная волнистая линия внизу.',
      en: 'Step 1: top curve down to bottom left. Step 2: flat horizontal base.',
    },
    elements: [
      { id: 'd2-e1', name: { uz: 'Yuqori yarim yoy + qiya', ru: 'Верхний крючок + наклон', en: 'Top arch + diagonal' }, previewPath: 'M8 14 C10 6 30 6 30 16 C30 24 12 30 8 34' },
      { id: 'd2-e2', name: { uz: 'Gorizontal tag chiziq', ru: 'Нижняя прямая линия', en: 'Horizontal base stroke' }, previewPath: 'M8 26 H32' },
    ],
    strokes: [
      { d: 'M60 68 C65 30 138 30 138 70 C138 105 68 135 58 165', start: [60, 68], checkpoints: [[68, 45], [134, 68], [86, 130], [58, 165]] },
      { d: 'M58 165 H142', start: [58, 165], checkpoints: [[100, 165], [142, 165]] },
    ],
    wrongElementNames: [
      { uz: 'Yopiq katta oval', ru: 'Замкнутый овал', en: 'Closed oval' },
      { uz: 'Ikkita tik tayoqcha', ru: 'Две прямые палочки', en: 'Two vertical stems' },
      { uz: 'Yopiq aylana + dumcha', ru: 'Круг + хвостик', en: 'Circle + descender' },
    ],
  },
  {
    id: 'd3',
    symbol: '3',
    label: { uz: '3 raqami (Uch)', ru: 'Цифра 3 (Три)', en: 'Digit 3 (Three)' },
    hint: {
      uz: 'Oʻngga qaragan ikkita yarim ovaldan iborat: kichik yuqori yoy va kattaroq pastki yoy.',
      ru: 'Состоит из двух полуовалов вправо: верхнего и нижнего.',
      en: 'Made of two right-facing semi-ovals: upper arch and lower belly.',
    },
    elements: [
      { id: 'd3-e1', name: { uz: 'Yuqori yarim oval', ru: 'Верхний полуовал', en: 'Upper semi-oval' }, previewPath: 'M10 10 C28 6 28 20 14 20' },
      { id: 'd3-e2', name: { uz: 'Pastki yarim oval', ru: 'Нижний полуовал', en: 'Lower semi-oval' }, previewPath: 'M14 20 C30 20 30 34 10 30' },
    ],
    strokes: [
      { d: 'M62 56 C85 32 136 38 132 68 C129 90 102 98 86 98', start: [62, 56], checkpoints: [[98, 40], [132, 68], [90, 98]] },
      { d: 'M86 98 C126 98 144 126 134 148 C124 168 82 168 58 146', start: [86, 98], checkpoints: [[134, 126], [110, 164], [60, 148]] },
    ],
    wrongElementNames: [
      { uz: 'Qisqa buruncha + tik chiziq', ru: 'Носик + длинная прямая', en: 'Slant tick + vertical stem' },
      { uz: 'Gorizontal qalpoq + burchak', ru: 'Крышка + угол', en: 'Flat roof + sharp corner' },
      { uz: 'Bitta yopiq aylana', ru: 'Один замкнутый круг', en: 'Single closed loop' },
    ],
  },
  {
    id: 'd4',
    symbol: '4',
    label: { uz: '4 raqami (Toʻrt)', ru: 'Цифра 4 (Четыре)', en: 'Digit 4 (Four)' },
    hint: {
      uz: '1-bosqich: burchakli "L" shakli (pastga va oʻngga). 2-bosqich: oʻngdan uzun tik chiziq.',
      ru: 'Этап 1: ломаный уголок вниз и вправо. Этап 2: длинная вертикальная черта.',
      en: 'Step 1: downward slant + flat bar. Step 2: tall vertical stem cutting across.',
    },
    elements: [
      { id: 'd4-e1', name: { uz: 'Qiya va gorizontal burchak', ru: 'Уголок (наклон + вправо)', en: 'L-shaped corner' }, previewPath: 'M16 8 L8 24 H30' },
      { id: 'd4-e2', name: { uz: 'Kesuvchi uzun tik chiziq', ru: 'Длинная вертикальная черта', en: 'Vertical crossing line' }, previewPath: 'M24 8 V34' },
    ],
    strokes: [
      { d: 'M108 38 L54 118 H148', start: [108, 38], checkpoints: [[84, 78], [54, 118], [136, 118]] },
      { d: 'M122 38 V165', start: [122, 38], checkpoints: [[122, 70], [122, 120], [122, 165]] },
    ],
    wrongElementNames: [
      { uz: 'Ikkita yarim doira', ru: 'Два полукруга', en: 'Two curves' },
      { uz: 'Katakcha ilmoq', ru: 'Круглая петелька', en: 'Circular loop' },
      { uz: 'Toʻlqinli qalpoq', ru: 'Волнистая шапка', en: 'Wavy cap' },
    ],
  },
  {
    id: 'd5',
    symbol: '5',
    label: { uz: '5 raqami (Besh)', ru: 'Цифра 5 (Пять)', en: 'Digit 5 (Five)' },
    hint: {
      uz: '1-bosqich: qisqa tik chiziq + dumaloq qorincha. 2-bosqich: tepaga gorizontal qalpoqcha.',
      ru: 'Этап 1: короткая ножка и нижний полуовал. Этап 2: верхний горизонтальный хвостик.',
      en: 'Step 1: short vertical neck + round belly. Step 2: top horizontal cap.',
    },
    elements: [
      { id: 'd5-e1', name: { uz: 'Kalta tik + pastki yoy', ru: 'Палочка + нижний полуовал', en: 'Short stem + lower curve' }, previewPath: 'M14 8 L12 20 C24 17 30 25 26 31 C22 36 12 35 10 31' },
      { id: 'd5-e2', name: { uz: 'Tepaki gorizontal qalpoq', ru: 'Верхняя горизонтальная черта', en: 'Top horizontal bar' }, previewPath: 'M12 10 H30' },
    ],
    strokes: [
      { d: 'M74 36 L68 96 C106 86 142 104 138 134 C134 165 86 168 62 148', start: [74, 36], checkpoints: [[68, 92], [124, 108], [126, 150], [66, 150]] },
      { d: 'M74 36 H138', start: [74, 36], checkpoints: [[105, 36], [138, 36]] },
    ],
    wrongElementNames: [
      { uz: 'Yopiq oval', ru: 'Замкнутый овал', en: 'Closed oval' },
      { uz: 'Toʻgʻri burchakli uchburchak', ru: 'Прямой треугольник', en: 'Right triangle' },
      { uz: 'Ikkita nuqta', ru: 'Две точки', en: 'Two dots' },
    ],
  },
  {
    id: 'd7',
    symbol: '7',
    label: { uz: '7 raqami (Yetti)', ru: 'Цифра 7 (Семь)', en: 'Digit 7 (Seven)' },
    hint: {
      uz: '1-bosqich: tepadagi qalpoq va pastga qiya chiziq. 2-bosqich: oʻrtada qisqa kesuvchi chiziq.',
      ru: 'Этап 1: верхняя линия и длинный наклон вниз. Этап 2: короткая перекладина.',
      en: 'Step 1: top bar and long diagonal stroke. Step 2: middle crossbar.',
    },
    elements: [
      { id: 'd7-e1', name: { uz: 'Tepa chiziq + qiya ustun', ru: 'Верх + длинный наклон', en: 'Top bar + diagonal' }, previewPath: 'M8 10 H32 L14 34' },
      { id: 'd7-e2', name: { uz: 'Oʻrta belbogʻ chizigʻi', ru: 'Средняя перекладина', en: 'Middle crossbar' }, previewPath: 'M11 22 H27' },
    ],
    strokes: [
      { d: 'M56 38 H142 L82 165', start: [56, 38], checkpoints: [[100, 38], [142, 38], [108, 106], [82, 165]] },
      { d: 'M74 102 H130', start: [74, 102], checkpoints: [[102, 102], [128, 102]] },
    ],
    wrongElementNames: [
      { uz: 'Pastki katta aylana', ru: 'Нижний круг', en: 'Bottom circle' },
      { uz: 'Ikkita yonma-yon tayoq', ru: 'Две вертикали', en: 'Two vertical bars' },
      { uz: 'Uchta yoy', ru: 'Три дуги', en: 'Three arcs' },
    ],
  },
  {
    id: 'd8',
    symbol: '8',
    label: { uz: '8 raqami (Sakkiz)', ru: 'Цифра 8 (Восемь)', en: 'Digit 8 (Eight)' },
    hint: {
      uz: 'Yuqoridan S-shaklda boshlanib, oʻrtada kesishib ikkita halqa hosil qiladi.',
      ru: 'Начинается сверху как S, пересекает середину и замыкает два кольца.',
      en: 'Starts like an S from the top and loops back smoothly to form two stacked circles.',
    },
    elements: [
      { id: 'd8-e1', name: { uz: 'Yuqori va pastki S-ilmoq', ru: 'Верхняя и нижняя петли', en: 'Figure-eight double loop' }, previewPath: 'M20 20 C8 16 10 6 20 6 C30 6 32 16 20 20 C8 24 8 34 20 34 C32 34 32 24 20 20' },
    ],
    strokes: [
      {
        d: 'M100 96 C62 84 62 36 100 36 C138 36 138 84 100 96 C58 110 58 164 100 164 C142 164 142 110 100 96',
        start: [100, 96],
        checkpoints: [[74, 58], [126, 58], [72, 136], [128, 136]],
      },
    ],
    wrongElementNames: [
      { uz: 'Bitta tik chiziq + burchak', ru: 'Одна палочка + угол', en: 'Single line + corner' },
      { uz: 'Ochiq yoy + qalpoq', ru: 'Открытая дуга + крыша', en: 'Open arc + cap' },
      { uz: 'Uchburchak qirrasi', ru: 'Угол треугольника', en: 'Triangle peak' },
    ],
  },
];

const digitElementQuiz: QuizQuestion[] = [
  {
    id: 'dwq1',
    prompt: { uz: '1 raqamini yozishda nechta asosiy element bor?', ru: 'Сколько основных элементов у цифры 1?', en: 'How many main strokes build the digit 1?' },
    options: [
      { uz: '2 ta (buruncha + tik chiziq)', ru: '2 (носик + наклонная вниз)', en: '2 (slant tick + stem)' },
      { uz: '1 ta yopiq oval', ru: '1 замкнутый овал', en: '1 closed oval' },
      { uz: '4 ta nuqta', ru: '4 точки', en: '4 dots' },
    ],
    correctIndex: 0,
    explanation: { uz: '1 raqami qiya buruncha va uzun tik chiziqdan tuzilgan.', ru: 'Цифра 1 состоит из короткого носика и длинной прямой.', en: 'Digit 1 has a short upward tick and a long vertical stem.' },
  },
  {
    id: 'dwq2',
    prompt: { uz: 'Qaysi raqam ikkita yarim ovaldan (yoydan) tashkil topgan?', ru: 'Какая цифра состоит из двух полуовалов вправо?', en: 'Which digit is made of two right-facing semi-ovals?' },
    options: [
      { uz: '3', ru: '3', en: '3' },
      { uz: '1', ru: '1', en: '1' },
      { uz: '4', ru: '4', en: '4' },
      { uz: '7', ru: '7', en: '7' },
    ],
    correctIndex: 0,
    explanation: { uz: '3 raqami yuqori va pastki yarim ovaldan yoziladi.', ru: 'Цифра 3 пишется двумя полуовалами.', en: 'Digit 3 combines an upper and lower semi-oval.' },
  },
  {
    id: 'dwq3',
    prompt: { uz: '5 raqamining tepasidagi element qanday ataladi?', ru: 'Как называется верхний элемент цифры 5?', en: 'What goes on top of the digit 5?' },
    options: [
      { uz: 'Gorizontal qalpoqcha', ru: 'Верхняя горизонтальная черта', en: 'Top horizontal bar' },
      { uz: 'Yopiq doira', ru: 'Замкнутый круг', en: 'Closed circle' },
      { uz: 'Uchburchak', ru: 'Треугольник', en: 'Triangle' },
    ],
    correctIndex: 0,
    explanation: { uz: 'Avval tik chiziq + qorincha, oxirida tepadagi gorizontal qalpoq yoziladi.', ru: 'Сначала ножка и полуовал, в конце — верхний хвостик.', en: 'The top horizontal bar finishes the digit 5.' },
  },
  {
    id: 'dwq4',
    prompt: { uz: '2 raqamining oxirgi elementi qaysi?', ru: 'Какой последний элемент в написании цифры 2?', en: 'What is the final stroke of the digit 2?' },
    options: [
      { uz: 'Gorizontal tag chiziq', ru: 'Нижняя горизонтальная линия', en: 'Flat horizontal base' },
      { uz: 'Tepaki aylana', ru: 'Верхний круг', en: 'Top circle' },
      { uz: 'Oʻrta belbogʻ', ru: 'Средняя перекладина', en: 'Middle crossbar' },
    ],
    correctIndex: 0,
    explanation: { uz: '2 raqami pastdagi silliq gorizontal tag chiziq bilan tugaydi.', ru: 'Цифра 2 завершается ровным основанием внизу.', en: 'Digit 2 ends with a horizontal base line.' },
  },
  {
    id: 'dwq5',
    prompt: { uz: '7 raqamini 1 dan ajratib turuvchi oʻrtadagi element nima?', ru: 'Что отличает печатную/письменную 7 в середине?', en: 'What optional element crosses the middle of 7?' },
    options: [
      { uz: 'Oʻrta kesuvchi chiziqcha', ru: 'Средняя перекладина', en: 'Middle crossbar' },
      { uz: 'Pastki halqa', ru: 'Нижняя петля', en: 'Bottom loop' },
      { uz: 'Ikki nuqta', ru: 'Две точки', en: 'Two dots' },
    ],
    correctIndex: 0,
    explanation: { uz: '7 ning oʻrtasiga chiroyli qisqa belbogʻ chizigʻi qoʻyiladi.', ru: 'Посередине наклонной 7 проводят перекладину.', en: 'A neat horizontal crossbar sits across the diagonal stem.' },
  },
  {
    id: 'dwq6',
    prompt: { uz: '8 raqamini yozish qaysi harf harakatidan boshlanadi?', ru: 'С какого движения начинается написание цифры 8?', en: 'Which letter shape begins the digit 8?' },
    options: [
      { uz: 'S-simon silliq ilmoq', ru: 'Плавная S-образная волна', en: 'Smooth S-curve' },
      { uz: 'Toʻgʻri burchak', ru: 'Прямой угол', en: 'Square corner' },
      { uz: 'Faqat toʻgʻri chiziq', ru: 'Только прямая палочка', en: 'Just a straight stick' },
    ],
    correctIndex: 0,
    explanation: { uz: '8 raqami S harfi kabi egilib, yuqoriga qaytib tutashadi.', ru: 'Восьмёрка начинается как буква S и образует два кольца.', en: 'Start like an S and loop neatly back to the top.' },
  },
];

export const digitWritingTopic: TopicData = {
  id: 'math-digit-writing',
  subjectId: 'math',
  grades: [0, 1],
  status: 'ready',
  title: {
    uz: 'Raqamlarni yozish elementlari (0–9)',
    ru: 'Элементы написания цифр (0–9)',
    en: 'Digit Writing Elements & Strokes (0–9)',
  },
  subtitle: {
    uz: 'Har bir raqam qanday elementlardan tuzilgan va qaysi bosqichda yoziladi?',
    ru: 'Из каких штрихов состоит каждая цифра и в каком порядке их писать',
    en: 'Learn the building strokes and writing steps for every digit',
  },
  keywords: {
    uz: ['raqam', 'yozish', 'element', 'bosqich', 'husnixat', 'matematika'],
    ru: ['цифры', 'письмо', 'элементы', 'прописи', 'этапы'],
    en: ['digits', 'writing', 'strokes', 'handwriting', 'elements'],
  },
  slides: [
    {
      id: 'dw-s1',
      kind: 'title',
      title: { uz: 'Raqamlarni chiroyli yozish sirlari', ru: 'Секреты красивого написания цифр', en: 'Secrets of Neat Digit Writing' },
      body: {
        uz: 'Har bir raqam oddiy yozuv elementlaridan tuziladi: tik chiziq, qiya chiziq, yarim yoy va halqa.',
        ru: 'Любая цифра строится из простых элементов: палочки, наклона, полуовала и петельки.',
        en: 'Every digit is made of basic stroke parts: stems, slants, curves, and bars.',
      },
      visual: 'digit-strokes',
    },
    {
      id: 'dw-s2',
      kind: 'goal',
      title: { uz: 'Dars maqsadi', ru: 'Цель урока', en: 'Learning goal' },
      body: {
        uz: 'Raqamlarning tarkibiy elementlarini ajratish va ularni toʻgʻri yoʻnalishda bosqichma-bosqich yozish.',
        ru: 'Разбирать цифры на элементы и писать их по пронумерованным этапам.',
        en: 'Identify each digit’s stroke elements and write them in the right order.',
      },
      visual: 'digit-strokes',
    },
    {
      id: 'dw-s3',
      kind: 'explanation',
      title: { uz: '1 va 4 — tik va qiya chiziqlar', ru: '1 и 4 — прямые и наклонные линии', en: '1 and 4 — Straight & Slant Strokes' },
      body: {
        uz: '1 raqami 2 bosqichda (buruncha → tik chiziq), 4 esa 2 bosqichda (burchak → kesuvchi tik chiziq) yoziladi.',
        ru: 'Цифра 1: короткий носик вверх → прямая вниз. Цифра 4: уголок → вертикальная перекладина.',
        en: 'Digit 1 uses tick + stem. Digit 4 uses an L-corner + tall crossing stem.',
      },
      highlight: { uz: '1: ↗ + ↓   |   4: ↙ → + ↓', ru: '1: ↗ + ↓   |   4: ↙ → + ↓', en: '1: ↗ + ↓   |   4: ↙ → + ↓' },
      visual: 'digit-strokes',
    },
    {
      id: 'dw-s4',
      kind: 'example',
      title: { uz: '2, 3 va 5 — yoylar va tag chiziqlar', ru: '2, 3 и 5 — дуги и перекладины', en: '2, 3 & 5 — Curves & Bars' },
      body: {
        uz: '2 ning tepasi yoy, pastki qismi gorizontal. 3 ikkita yarim ovaldan iborat. 5 da esa avval qorincha, keyin tepa qalpoqcha yoziladi.',
        ru: 'У 2 — верхний крючок и основание; 3 — два полуовала; у 5 сначала пишем низ, затем верхнюю крышу.',
        en: '2 curves down to a flat base; 3 pairs two semi-ovals; 5 ends with its top horizontal bar.',
      },
      visual: 'digit-strokes',
    },
    {
      id: 'dw-s5',
      kind: 'mini-question',
      title: { uz: 'Tekshirib koʻraylik!', ru: 'Проверим себя!', en: 'Quick check!' },
      body: { uz: 'Qaysi raqam 1-bosqichda S harfiga oʻxshab buralib ikkita halqa yasaydi?', ru: 'Какая цифра начинается с S-образного движения и образует два кольца?', en: 'Which digit starts like an S and forms two loops?' },
      miniQuestion: {
        question: { uz: 'Javob qaysi raqam?', ru: 'Какая это цифра?', en: 'Which digit is it?' },
        answer: { uz: '8 raqami!', ru: 'Цифра 8!', en: 'Digit 8!' },
      },
      visual: 'digit-strokes',
    },
    {
      id: 'dw-s6',
      kind: 'summary',
      title: { uz: 'Endi doskada yozib koʻramiz!', ru: 'Попробуем написать на доске!', en: 'Time to practice on the board!' },
      body: {
        uz: '«Yozuv elementlari» oʻyinida raqamlarni bosqichma-bosqich chizib koʻring va elementlarini toping.',
        ru: 'В игре «Элементы письма» обводите цифры по шагам и находите их детали.',
        en: 'Trace the strokes step by step and match their elements!',
      },
      visual: 'digit-strokes',
    },
  ],
  games: [
    {
      id: 'dw-stroke',
      type: 'stroke-writing',
      title: { uz: 'Raqam elementlari va yozuvi', ru: 'Элементы и прописи цифр', en: 'Digit strokes & elements' },
      instruction: {
        uz: 'Raqamning yozuv bosqichlarini tomosha qiling, ustidan chizing yoki elementlarini toping!',
        ru: 'Посмотрите этапы написания, обведите цифру или выберите её элементы!',
        en: 'Watch the writing steps, trace the digit, or identify its stroke elements!',
      },
      writingItems: DIGIT_WRITING_ITEMS,
    },
    {
      id: 'dw-quiz',
      type: 'quiz-race',
      title: { uz: 'Elementlar poygasi', ru: 'Гонка элементов', en: 'Elements quiz race' },
      instruction: {
        uz: 'Raqamlarning qaysi elementlardan tuzilganini toping!',
        ru: 'Определите, из каких элементов состоит каждая цифра!',
        en: 'Pick the correct stroke components for each digit!',
      },
      quizQuestions: digitElementQuiz,
    },
    {
      id: 'dw-car',
      type: 'car-race',
      title: { uz: 'Moshina poygasi: Raqamlar', ru: 'Гонка машин: Цифры', en: 'Car race: Digit elements' },
      instruction: {
        uz: 'Savolga birinchi boʻlib javob bergan jamoa mashinasi oldinga intiladi!',
        ru: 'Первая команда, ответившая верно, ускоряет свою машину!',
        en: 'First team color to answer accelerates their car!',
      },
      quizQuestions: digitElementQuiz,
    },
    {
      id: 'dw-pairs',
      type: 'match-pairs',
      title: { uz: 'Raqam va uning elementi', ru: 'Цифра и её элемент', en: 'Match digit & stroke part' },
      instruction: {
        uz: 'Har bir raqamni uning asosiy yozuv elementi bilan juftlang.',
        ru: 'Соедините цифру с её главным элементом письма.',
        en: 'Match each digit with its signature writing component.',
      },
      pairs: [
        { id: 'dwp1', left: { uz: '0', ru: '0', en: '0' }, right: { uz: 'Yopiq katta oval', ru: 'Замкнутый овал', en: 'Closed oval loop' } },
        { id: 'dwp2', left: { uz: '1', ru: '1', en: '1' }, right: { uz: 'Buruncha + tik chiziq', ru: 'Носик + длинная прямая', en: 'Slant tick + stem' } },
        { id: 'dwp3', left: { uz: '3', ru: '3', en: '3' }, right: { uz: 'Ikkita yarim oval', ru: 'Два полуовала', en: 'Two semi-ovals' } },
        { id: 'dwp4', left: { uz: '4', ru: '4', en: '4' }, right: { uz: 'Burchak + kesuvchi ustun', ru: 'Уголок + вертикаль', en: 'L-corner + crossbar' } },
        { id: 'dwp5', left: { uz: '5', ru: '5', en: '5' }, right: { uz: 'Qorincha + tepa qalpoq', ru: 'Нижний полуовал + крыша', en: 'Lower curve + top bar' } },
        { id: 'dwp6', left: { uz: '7', ru: '7', en: '7' }, right: { uz: 'Qalpoq + oʻrta belbogʻ', ru: 'Крыша + перекладина', en: 'Top bar + middle dash' } },
      ],
    },
  ],
};
