import { TopicData } from '../../types/curriculum';

export const multiplicationDivisionTopic: TopicData = {
  id: 'math-multiplication',
  subjectId: 'math',
  grades: [2, 3, 4, 5, 6],
  status: 'ready',
  title: {
    uz: 'Koʻpaytirish va boʻlish jadvali',
    ru: 'Таблица умножения и деления',
    en: 'Multiplication & Division Tables',
  },
  subtitle: {
    uz: '2–6-sinf darajasiga mos koʻpaytirish, boʻlish va tezkor arkada oʻyinlari',
    ru: 'Умножение и деление с ростом сложности от 2 до 6 класса',
    en: 'Times tables, division, and multi-digit scaling across grades 2–6',
  },
  keywords: {
    uz: ['kopaytirish', 'koʻpaytirish', 'jadval', 'bolish', 'boʻlish', 'matematika'],
    ru: ['умножение', 'таблица', 'деление', 'математика'],
    en: ['multiplication', 'division', 'times table', 'math'],
  },
  slides: [
    {
      id: 'mul-s1',
      kind: 'title',
      title: {
        uz: 'Koʻpaytirish — bir xil qoʻshishning qisqa yoʻli',
        ru: 'Умножение — быстрое сложение',
        en: 'Multiplication Is Fast Repeated Addition',
      },
      body: {
        uz: '3 + 3 + 3 + 3 yozish oʻrniga qisqacha 4 × 3 = 12 deb yozamiz. Har bir sinfda sonlar yanada qiziqarliroq boʻladi!',
        ru: 'Вместо 3 + 3 + 3 + 3 пишем 4 × 3 = 12. С каждым классом задания становятся сложнее!',
        en: 'Instead of 3 + 3 + 3 + 3, write 4 × 3 = 12. Problems grow automatically with each grade!',
      },
      highlight: { uz: '4 × 3 = 12  ↔  12 ÷ 4 = 3', ru: '4 × 3 = 12  ↔  12 ÷ 4 = 3', en: '4 × 3 = 12  ↔  12 ÷ 4 = 3' },
      visual: 'addition-blocks',
    },
    {
      id: 'mul-s2',
      kind: 'explanation',
      title: {
        uz: 'Boʻlish — koʻpaytirishning teskari amali',
        ru: 'Деление — обратное действие умножению',
        en: 'Division Undoes Multiplication',
      },
      body: {
        uz: 'Agar 7 × 8 = 56 boʻlsa, demak 56 ÷ 7 = 8 va 56 ÷ 8 = 7. Bitta jadvalni bilsangiz, ikkala amalni ham yechasiz!',
        ru: 'Если 7 × 8 = 56, то сразу знаем: 56 ÷ 7 = 8 и 56 ÷ 8 = 7!',
        en: 'If 7 × 8 = 56, then automatically 56 ÷ 7 = 8 and 56 ÷ 8 = 7!',
      },
      visual: 'addition-blocks',
    },
    {
      id: 'mul-s3',
      kind: 'example',
      title: {
        uz: 'Sinfdan-sinfga oʻsish',
        ru: 'Уровни по классам',
        en: 'Grade-by-Grade Progression',
      },
      body: {
        uz: '2-sinfda 2–5 jadvali, 3–4-sinfda toʻliq 2–9 jadvali va ikki xonali koʻpaytirish, 5–6-sinfda esa qoldiqsiz murakkab amallar beriladi.',
        ru: '2 класс — таблицы 2–5, 3–4 класс — вся таблица и двузначные примеры, 5–6 класс — умножение и деление многозначных чисел.',
        en: 'Grade 2 focuses on 2–5 tables, Grades 3–4 cover 2–12 and 2-digit products, Grades 5–6 advance to large mental multiplication.',
      },
      visual: 'numbers-dots',
    },
    {
      id: 'mul-s4',
      kind: 'summary',
      title: {
        uz: 'Arkada oʻyinlariga tayyormisiz?',
        ru: 'Готовы к аркадным играм?',
        en: 'Ready for the Arcade?',
      },
      body: {
        uz: 'Meteor hujumi, Bingo, Tarozi va Moshina poygasida tezkor hisoblang!',
        ru: 'Проверьте скорость в Метеоритной атаке, Бинго, Весах и Гонке машин!',
        en: 'Blast meteors, claim Bingo lines, balance scales, and win the race!',
      },
      visual: 'addition-blocks',
    },
  ],
  games: [
    {
      id: 'mul-meteor',
      type: 'meteor-blast',
      title: { uz: 'Meteor hujumi: Koʻpaytirish', ru: 'Метеоритная атака: Умножение', en: 'Meteor blast: Multiplication' },
      instruction: {
        uz: 'Toʻgʻri javob yozilgan meteorni yerga tushmasdan urib tushiring!',
        ru: 'Сбейте метеорит с верным ответом до столкновения!',
        en: 'Blast the meteor carrying the right product before it hits!',
      },
      dynamicMathMode: 'mult-div',
    },
    {
      id: 'mul-bingo',
      type: 'number-bingo',
      title: { uz: 'Matematik Bingo: Jadval', ru: 'Математическое Бинго', en: 'Math Bingo: Tables' },
      instruction: {
        uz: 'Kataklarni toʻgʻri javob bilan belgilab BINGO chizigʻini yigʻing!',
        ru: 'Отмечайте ответы на поле и соберите линию БИНГО!',
        en: 'Claim matching tiles on the grid to score a BINGO line!',
      },
      dynamicMathMode: 'mult-div',
    },
    {
      id: 'mul-scale',
      type: 'scale-balance',
      title: { uz: 'Tenglama tarozisi', ru: 'Весы уравнений', en: 'Scale balance' },
      instruction: {
        uz: 'Tarozini muvozanatga keltiradigan sonni tanlang!',
        ru: 'Подберите число, чтобы чаши весов уравновесились!',
        en: 'Pick the missing weight to level the balance beam!',
      },
      dynamicMathMode: 'mult-div',
    },
    {
      id: 'mul-car',
      type: 'car-race',
      title: { uz: 'Moshina poygasi: Koʻpaytirish', ru: 'Гонка машин: Умножение', en: 'Car race: Multiplication' },
      instruction: {
        uz: 'Birinchi toʻgʻri javob bergan jamoa mashinasi oldinga chiqadi!',
        ru: 'Первая команда с верным ответом вырывается вперёд!',
        en: 'First team color to answer speeds ahead!',
      },
      dynamicMathMode: 'mult-div',
    },
    {
      id: 'mul-tug',
      type: 'tug-of-war',
      title: { uz: 'Arqon tortish: Boʻlish va koʻpaytirish', ru: 'Перетягивание каната', en: 'Tug of war: Mult & Div' },
      instruction: {
        uz: 'Toʻgʻri javob berib arqonni oʻz tomoningizga torting!',
        ru: 'Отвечайте верно и перетяните канат на свою сторону!',
        en: 'Solve accurately to pull the rope to victory!',
      },
      dynamicMathMode: 'mult-div',
    },
  ],
};
