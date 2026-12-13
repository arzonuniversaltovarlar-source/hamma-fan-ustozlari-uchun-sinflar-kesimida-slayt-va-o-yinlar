import { TopicData } from '../../types/curriculum';

export const compareOperationsTopic: TopicData = {
  id: 'math-compare-ops',
  subjectId: 'math',
  grades: [1, 2, 3, 4, 5, 6, 7, 8, 9],
  status: 'ready',
  title: {
    uz: '4 amalli ifodalarni taqqoslash (<, =, >)',
    ru: 'Сравнение выражений с 4 действиями (<, =, >)',
    en: 'Comparing 4-Operation Expressions (<, =, >)',
  },
  subtitle: {
    uz: 'Qoʻshish, ayirish, koʻpaytirish va boʻlish natijalarini solishtirish',
    ru: 'Сравнение результатов сложения, вычитания, умножения и деления',
    en: 'Compare results across +, −, ×, and ÷ from Grade 1 to 9',
  },
  keywords: {
    uz: ['taqqoslash', 'katta', 'kichik', 'teng', 'qoshish', 'ayirish', 'kopaytirish', 'bolish'],
    ru: ['сравнение', 'больше', 'меньше', 'равно', 'действия', 'выражения'],
    en: ['compare', 'greater', 'less', 'equal', 'four operations', 'expressions'],
  },
  slides: [
    {
      id: 'cmp-s1',
      kind: 'title',
      title: {
        uz: 'Ifodalarni taqqoslash sirlari',
        ru: 'Секрет сравнения выражений',
        en: 'Comparing Math Expressions',
      },
      body: {
        uz: 'Ikki ifodani solishtirish uchun avval chap tomonni, soʻng oʻng tomonni hisoblaymiz. Keyin mos belgi (<, =, >) qoʻyamiz!',
        ru: 'Чтобы сравнить два выражения, сначала вычислите левую часть, затем правую и поставьте знак <, = или >.',
        en: 'To compare two expressions, evaluate the left side first, then the right side, and pick <, =, or >!',
      },
      highlight: {
        uz: '6 × 4 = 24  va  30 − 6 = 24  →  6 × 4 = 30 − 6',
        ru: '6 × 4 = 24  и  30 − 6 = 24  →  6 × 4 = 30 − 6',
        en: '6 × 4 = 24  and  30 − 6 = 24  →  6 × 4 = 30 − 6',
      },
      visual: 'algebra-balance',
    },
    {
      id: 'cmp-s2',
      kind: 'explanation',
      title: {
        uz: '4 amal tartibini unutmang!',
        ru: 'Порядок четырёх действий',
        en: 'Order of Operations Matters',
      },
      body: {
        uz: 'Agar ifodada koʻpaytirish (×) yoki boʻlish (÷) bilan birga qoʻshish (+) yoki ayirish (−) boʻlsa, avval × va ÷ bajariladi.',
        ru: 'Если в выражении есть × или ÷ вместе с + или −, сначала выполняются умножение и деление.',
        en: 'Whenever × or ÷ appears alongside + or −, multiply or divide before adding or subtracting.',
      },
      highlight: {
        uz: '5 × 4 + 3 = 23  >  5 + 4 × 3 = 17',
        ru: '5 × 4 + 3 = 23  >  5 + 4 × 3 = 17',
        en: '5 × 4 + 3 = 23  >  5 + 4 × 3 = 17',
      },
      visual: 'addition-blocks',
    },
    {
      id: 'cmp-s3',
      kind: 'mini-question',
      title: {
        uz: 'Tezkor tekshiruv!',
        ru: 'Быстрая проверка!',
        en: 'Quick Check!',
      },
      body: {
        uz: 'Qaysi belgi toʻgʻri? Quyidagi ikki ifodani taqqoslab koʻring:',
        ru: 'Какой знак подойдёт? Сравните два выражения:',
        en: 'Which comparison sign makes this true?',
      },
      miniQuestion: {
        question: {
          uz: '48 ÷ 6  [ ? ]  3 × 3',
          ru: '48 ÷ 6  [ ? ]  3 × 3',
          en: '48 ÷ 6  [ ? ]  3 × 3',
        },
        answer: {
          uz: '48 ÷ 6 = 8,  3 × 3 = 9  →  8 < 9 (< belgisi toʻgʻri)',
          ru: '48 ÷ 6 = 8,  3 × 3 = 9  →  8 < 9 (знак <)',
          en: '48 ÷ 6 = 8,  3 × 3 = 9  →  8 < 9 (less than)',
        },
      },
    },
  ],
  games: [
    {
      id: 'cmp-duel',
      type: 'compare-ops',
      title: {
        uz: '4 amalli taqqoslash (<, =, >)',
        ru: 'Сравнение выражений (<, =, >)',
        en: '4-Op Comparison Duel (<, =, >)',
      },
      instruction: {
        uz: 'Ikkala tomon qiymatini hisoblab, toʻgʻri <, = yoki > belgisini bosing!',
        ru: 'Вычислите обе стороны и нажмите верный знак <, = или >!',
        en: 'Evaluate both expressions and pick <, =, or >!',
      },
      dynamicCompareOps: true,
    },
    {
      id: 'cmp-balance',
      type: 'scale-balance',
      title: {
        uz: 'Tenglik tarozisi',
        ru: 'Весы равенства',
        en: 'Equality Scale Balance',
      },
      instruction: {
        uz: 'Ikkala pallani tenglashtiradigan sonni toping!',
        ru: 'Найдите число, которое уравновесит обе чаши!',
        en: 'Find the missing value that makes both sides equal!',
      },
      dynamicMathMode: 'grade-arcade',
    },
    {
      id: 'cmp-car',
      type: 'car-race',
      title: {
        uz: '4 amalli poyga',
        ru: 'Гонка 4 действий',
        en: '4-Operation Speed Race',
      },
      instruction: {
        uz: 'Misolni toʻgʻri yechib poygada birinchi boʻling!',
        ru: 'Решайте примеры быстрее соперников и финишируйте первым!',
        en: 'Solve fast across +, −, ×, ÷ to win the race!',
      },
      dynamicMathMode: 'grade-arcade',
    },
  ],
};
