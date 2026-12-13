import { TopicData } from '../../types/curriculum';

export const mathArcadeTopic: TopicData = {
  id: 'math-arcade',
  subjectId: 'math',
  grades: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  status: 'ready',
  title: {
    uz: 'Matematik Arkada (Sinfingiz darajasida)',
    ru: 'Математическая аркада (по классам 0–9)',
    en: 'Math Game Arcade (Grade-Scaled 0–9)',
  },
  subtitle: {
    uz: 'Meteor hujumi, Bingo, Tarozi va poygalar — har bir sinfga mos murakkablik!',
    ru: 'Метеориты, Бинго, Весы и гонки — сложность растёт с каждым классом!',
    en: 'Meteor Blast, Bingo, Scale Balance & Races scaled uniquely from Grade 0 to 9!',
  },
  keywords: {
    uz: ['arkada', 'meteor', 'bingo', 'tarozi', 'oyin', 'matematika', 'sinf'],
    ru: ['аркада', 'метеориты', 'бинго', 'весы', 'математика', 'игры'],
    en: ['arcade', 'meteor', 'bingo', 'scale balance', 'math game'],
  },
  slides: [
    {
      id: 'arc-s1',
      kind: 'title',
      title: {
        uz: 'Sinfingizga mos Matematik Arkada',
        ru: 'Аркада с адаптацией под ваш класс',
        en: 'Progressive Math Game Arcade',
      },
      body: {
        uz: '0-sinfda kichik sonlardan boshlab, 9-sinfda daraja, ildiz, foiz va tenglamalargacha boʻlgan barcha darajalar sinfingizga qarab avtomatik tuziladi.',
        ru: 'От счёта до 10 в 0 классе до степеней, корней и уравнений в 9 классе — все задания точно соответствуют выбранному классу.',
        en: 'From Grade 0 visual sums up to Grade 9 equations, roots, and exponents — every problem adapts automatically to your grade.',
      },
      visual: 'numbers-dots',
    },
    {
      id: 'arc-s2',
      kind: 'explanation',
      title: {
        uz: '3 ta yangi arkada oʻyini',
        ru: '3 новые аркадные игры',
        en: '3 Classic Arcade Challenges',
      },
      body: {
        uz: '1) Meteor hujumi: lazer bilan toʻgʻri javobni urib tushiring. 2) Matematik Bingo: qator, ustun yoki diagonal yigʻing. 3) Tarozi muvozanati: tenglamani tekislang!',
        ru: '1) Метеоритная атака — сбивайте верный ответ лазером. 2) Математическое Бинго — соберите линию. 3) Весы уравнений — уравновесьте чаши!',
        en: '1) Meteor Blast: shoot the right meteor. 2) Math Bingo: complete a row, column, or diagonal. 3) Scale Balance: level the mechanical beam!',
      },
      visual: 'algebra-balance',
    },
    {
      id: 'arc-s3',
      kind: 'summary',
      title: {
        uz: 'Doskada 5 tagacha jamoa bilan oʻynang!',
        ru: 'Играйте до 5 команд одновременно!',
        en: 'Play Solo or Up to 5 Teams Simultaneous!',
      },
      body: {
        uz: 'Har bir oʻyinni yakka tartibda yoki elektron doskada 5 tagacha jamoa bilan bir vaqtda oʻynash mumkin!',
        ru: 'Любую игру можно запустить в одиночку или на интерактивной доске до 5 команд сразу!',
        en: 'Every arcade game works solo or with up to 5 teams buzzing simultaneously on a smartboard!',
      },
      visual: 'addition-blocks',
    },
  ],
  games: [
    {
      id: 'arc-meteor',
      type: 'meteor-blast',
      title: { uz: 'Meteor hujumi', ru: 'Метеоритная атака', en: 'Meteor Blast' },
      instruction: {
        uz: 'Misolni yechib toʻgʻri meteoritni lazer bilan portlating!',
        ru: 'Решите задание и сбейте нужный метеорит лазером!',
        en: 'Solve the challenge and blast the matching meteor!',
      },
      dynamicMathMode: 'grade-arcade',
    },
    {
      id: 'arc-bingo',
      type: 'number-bingo',
      title: { uz: 'Matematik Bingo', ru: 'Математическое Бинго', en: 'Math Bingo' },
      instruction: {
        uz: 'Toʻgʻri katakni egallab BINGO chizigʻini yigʻing!',
        ru: 'Занимайте верные клетки на карточке и соберите БИНГО!',
        en: 'Claim the right answer tiles to complete a BINGO line!',
      },
      dynamicMathMode: 'grade-arcade',
    },
    {
      id: 'arc-scale',
      type: 'scale-balance',
      title: { uz: 'Tarozi muvozanati', ru: 'Баланс весов', en: 'Scale Balance' },
      instruction: {
        uz: 'Tarozining ikki pallasini tenglashtiradigan qiymatni toping!',
        ru: 'Подберите значение, которое уравновесит обе чаши весов!',
        en: 'Find the missing value that balances both pans!',
      },
      dynamicMathMode: 'grade-arcade',
    },
    {
      id: 'arc-car',
      type: 'car-race',
      title: { uz: 'Tezkor Moshina poygasi', ru: 'Скоростная гонка', en: 'Speed Car Race' },
      instruction: {
        uz: 'Sinfingiz darajasidagi misollarni yechib marraga yeting!',
        ru: 'Решайте задачи вашего класса и финишируйте первым!',
        en: 'Solve grade-scaled challenges to win the race!',
      },
      dynamicMathMode: 'grade-arcade',
    },
    {
      id: 'arc-tug',
      type: 'tug-of-war',
      title: { uz: 'Arqon tortish', ru: 'Перетягивание каната', en: 'Tug of War' },
      instruction: {
        uz: 'Birinchi toʻgʻri javob berib arqonni oʻz tomoningizga torting!',
        ru: 'Ответьте быстрее всех и перетяните канат!',
        en: 'Buzz in first with the right answer to pull the rope!',
      },
      dynamicMathMode: 'grade-arcade',
    },
    {
      id: 'arc-compare',
      type: 'compare-ops',
      title: { uz: '4 amalli taqqoslash', ru: 'Сравнение (<, =, >)', en: 'Compare Expressions' },
      instruction: {
        uz: 'Qoʻshish, ayirish, koʻpaytirish va boʻlish ifodalarini taqqoslang!',
        ru: 'Сравнивайте выражения со сложением, вычитанием, умножением и делением!',
        en: 'Compare +, −, ×, and ÷ expressions using <, =, >!',
      },
      dynamicCompareOps: true,
    },
    {
      id: 'arc-snake',
      type: 'snake-quiz',
      title: { uz: 'Matematik Iloncha', ru: 'Математическая змейка', en: 'Math Snake' },
      instruction: {
        uz: 'Ilonchani toʻgʻri javob harfi tomon yoʻnaltiring!',
        ru: 'Направьте змейку к букве правильного ответа!',
        en: 'Steer the snake to eat the apple with the right answer!',
      },
      dynamicMathMode: 'grade-arcade',
    },
  ],
};
