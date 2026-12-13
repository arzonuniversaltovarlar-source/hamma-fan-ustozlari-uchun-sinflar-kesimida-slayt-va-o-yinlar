import {
  BalancePuzzle,
  CompareOpsItem,
  Difficulty,
  GradeLevel,
  LocalizedText,
  QuizQuestion,
} from '../types/curriculum';
import { shuffleArray } from './shuffle';

type DynamicMode = 'add-sub' | 'mult-div' | 'fractions-pct' | 'algebra-upper' | 'grade-arcade';

function textAll(val: string): LocalizedText {
  return { uz: val, ru: val, en: val };
}

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function makeNumericOptions(answer: number, allowNegative = false, stepPool = [-10, -5, -3, -2, -1, 1, 2, 3, 5, 10, 12, -12]): LocalizedText[] {
  const distractors = new Set<number>();
  for (const off of shuffleArray(stepPool)) {
    if (distractors.size >= 3) break;
    const cand = answer + off;
    if (cand !== answer && (allowNegative || cand >= 0)) {
      distractors.add(cand);
    }
  }
  while (distractors.size < 3) {
    const fb = answer + distractors.size + 1;
    if (fb !== answer) distractors.add(fb);
  }
  return [answer, ...Array.from(distractors)].map((n) => textAll(String(n)));
}

function makeStringOptions(correct: string, candidates: string[]): LocalizedText[] {
  const uniq = Array.from(new Set(candidates.filter((c) => c !== correct))).slice(0, 3);
  while (uniq.length < 3) {
    uniq.push(`${uniq.length + 7}`);
  }
  return [correct, ...uniq].map((s) => textAll(s));
}

function getRangeForGrade(grade: GradeLevel, difficulty: Difficulty): { max: number; allowNegative: boolean; twoStep: boolean } {
  const diffMult = difficulty === 'easy' ? 0.7 : difficulty === 'hard' ? 1.45 : 1;
  switch (grade) {
    case 0:
      return { max: 10, allowNegative: false, twoStep: false };
    case 1:
      return { max: Math.round(20 * diffMult), allowNegative: false, twoStep: false };
    case 2:
      return { max: Math.round(90 * diffMult), allowNegative: false, twoStep: difficulty === 'hard' };
    case 3:
      return { max: Math.round(250 * diffMult), allowNegative: false, twoStep: difficulty !== 'easy' };
    case 4:
      return { max: Math.round(500 * diffMult), allowNegative: false, twoStep: true };
    case 5:
      return { max: Math.round(900 * diffMult), allowNegative: false, twoStep: true };
    case 6:
      return { max: Math.round(120 * diffMult), allowNegative: true, twoStep: true };
    case 7:
      return { max: Math.round(300 * diffMult), allowNegative: true, twoStep: true };
    case 8:
      return { max: Math.round(600 * diffMult), allowNegative: true, twoStep: true };
    default:
      return { max: Math.round(1200 * diffMult), allowNegative: true, twoStep: true };
  }
}

export function generateAddSubQuestions(
  grade: GradeLevel,
  difficulty: Difficulty,
  count = 8
): QuizQuestion[] {
  const { max, allowNegative, twoStep } = getRangeForGrade(grade, difficulty);
  const questions: QuizQuestion[] = [];

  for (let i = 0; i < count; i++) {
    let expr = '';
    let answer = 0;
    let explanation: LocalizedText;
    let hint: LocalizedText;

    if (twoStep && i % 2 === 1) {
      const a = randInt(Math.max(4, Math.floor(max * 0.18)), Math.max(10, Math.floor(max * 0.55)));
      const b = randInt(2, Math.max(5, Math.floor(max * 0.32)));
      const c = randInt(2, Math.max(4, Math.floor(max * 0.28)));
      const op1 = Math.random() > 0.45 ? '+' : '-';
      const aAdj = op1 === '-' && !allowNegative ? Math.max(a, b) : a;
      const bAdj = op1 === '-' && !allowNegative ? Math.min(a, b) : b;
      const first = op1 === '+' ? aAdj + bAdj : aAdj - bAdj;
      const op2 = first > c || allowNegative ? (Math.random() > 0.5 ? '+' : '-') : '+';
      answer = op2 === '+' ? first + c : first - c;
      expr = `${aAdj} ${op1} ${bAdj} ${op2} ${c} = ?`;
      explanation = {
        uz: `Avval ${aAdj} ${op1} ${bAdj} = ${first}, soʻng ${first} ${op2} ${c} = ${answer}.`,
        ru: `Сначала ${aAdj} ${op1} ${bAdj} = ${first}, затем ${first} ${op2} ${c} = ${answer}.`,
        en: `First ${aAdj} ${op1} ${bAdj} = ${first}, then ${first} ${op2} ${c} = ${answer}.`,
      };
      hint = {
        uz: `Chapdan oʻngga bajaring: avval ${aAdj} ${op1} ${bAdj}.`,
        ru: `Считайте слева направо: сначала ${aAdj} ${op1} ${bAdj}.`,
        en: `Go left to right: start with ${aAdj} ${op1} ${bAdj}.`,
      };
    } else {
      const isAdd = Math.random() > 0.45;
      let a = randInt(grade === 0 ? 1 : 2, Math.max(6, Math.floor(max * 0.65)));
      let b = randInt(1, Math.max(4, Math.floor(max * 0.45)));
      if (!isAdd && !allowNegative && a < b) [a, b] = [b, a];
      if (allowNegative && grade >= 6) {
        a = Math.random() > 0.5 ? -randInt(4, 35) : randInt(4, 35);
        b = randInt(3, 28);
      }
      answer = isAdd ? a + b : a - b;
      const op = isAdd ? '+' : '-';
      const bText = b < 0 ? `(${b})` : `${b}`;
      expr = `${a} ${op} ${bText} = ?`;
      explanation = textAll(`${a} ${op} ${bText} = ${answer}`);
      hint = isAdd
        ? { uz: `${a} ga ${bText} ni qoʻshing.`, ru: `Прибавьте ${bText} к ${a}.`, en: `Add ${bText} to ${a}.` }
        : { uz: `${a} dan ${bText} ni ayiring.`, ru: `Вычтите ${bText} из ${a}.`, en: `Subtract ${bText} from ${a}.` };
    }

    questions.push({
      id: `dyn-as-${grade}-${difficulty}-${i}-${Math.random().toString(36).slice(2, 6)}`,
      prompt: textAll(expr),
      options: makeNumericOptions(answer, allowNegative || answer < 0),
      correctIndex: 0,
      explanation,
      hint,
    });
  }
  return questions;
}

function generateMultDivQuestions(grade: GradeLevel, difficulty: Difficulty, count: number): QuizQuestion[] {
  const questions: QuizQuestion[] = [];
  const maxFactor =
    grade <= 2 ? (difficulty === 'hard' ? 6 : 5) :
    grade === 3 ? (difficulty === 'easy' ? 7 : 9) :
    grade === 4 ? (difficulty === 'hard' ? 15 : 12) :
    grade <= 6 ? (difficulty === 'hard' ? 24 : 16) : 32;

  for (let i = 0; i < count; i++) {
    const isDiv = i % 3 === 1 && grade >= 2;
    const isTwoStep = grade >= 4 && i % 4 === 3;

    if (isTwoStep) {
      const a = randInt(2, Math.min(12, maxFactor));
      const b = randInt(3, Math.min(12, maxFactor));
      const c = randInt(2, grade >= 6 ? 25 : 14);
      const ans = a * b + c;
      questions.push({
        id: `dyn-md2-${grade}-${i}-${Math.random().toString(36).slice(2, 5)}`,
        prompt: textAll(`${a} × ${b} + ${c} = ?`),
        options: makeNumericOptions(ans, false),
        correctIndex: 0,
        explanation: {
          uz: `Avval koʻpaytirish: ${a} × ${b} = ${a * b}, soʻng + ${c} = ${ans}.`,
          ru: `Сначала умножение: ${a} × ${b} = ${a * b}, затем + ${c} = ${ans}.`,
          en: `Multiply first: ${a} × ${b} = ${a * b}, then + ${c} = ${ans}.`,
        },
        hint: {
          uz: `Koʻpaytirish amali qoʻshishdan oldin bajariladi!`,
          ru: `Умножение выполняется раньше сложения!`,
          en: `Do multiplication before addition!`,
        },
      });
      continue;
    }

    const a = randInt(2, maxFactor);
    const b = randInt(2, grade <= 3 ? 9 : Math.min(14, maxFactor));
    const prod = a * b;
    if (isDiv) {
      questions.push({
        id: `dyn-div-${grade}-${i}-${Math.random().toString(36).slice(2, 5)}`,
        prompt: textAll(`${prod} ÷ ${a} = ?`),
        options: makeNumericOptions(b, false, [-4, -3, -2, -1, 1, 2, 3, 4]),
        correctIndex: 0,
        explanation: textAll(`${a} × ${b} = ${prod} → ${prod} ÷ ${a} = ${b}`),
        hint: { uz: `${a} ni nechaga koʻpaytirsak ${prod} chiqadi?`, ru: `Сколько раз ${a} помещается в ${prod}?`, en: `What times ${a} equals ${prod}?` },
      });
    } else {
      questions.push({
        id: `dyn-mul-${grade}-${i}-${Math.random().toString(36).slice(2, 5)}`,
        prompt: textAll(`${a} × ${b} = ?`),
        options: makeNumericOptions(prod, false, [-a, a, -b, b, -4, 4, -2, 2]),
        correctIndex: 0,
        explanation: textAll(`${a} × ${b} = ${prod}`),
        hint: { uz: `${a} ta ${b} ni qoʻshib koʻring.`, ru: `Сложите ${b} ровно ${a} раз(а).`, en: `Add ${b} together ${a} times.` },
      });
    }
  }
  return questions;
}

function generateFractionsPctQuestions(grade: GradeLevel, difficulty: Difficulty, count: number): QuizQuestion[] {
  const questions: QuizQuestion[] = [];
  for (let i = 0; i < count; i++) {
    if (grade >= 6 && i % 2 === 1) {
      // Percentages scaled by grade 6..9
      const pcts = difficulty === 'easy' ? [10, 25, 50] : grade >= 8 ? [15, 20, 35, 75] : [10, 20, 25, 40, 50];
      const p = pcts[randInt(0, pcts.length - 1)];
      const base = randInt(2, grade >= 8 ? 16 : 8) * 20;
      const ans = Math.round((p * base) / 100);
      questions.push({
        id: `dyn-pct-${grade}-${i}-${Math.random().toString(36).slice(2, 5)}`,
        prompt: {
          uz: `${base} sonining ${p}% i nechaga teng?`,
          ru: `Сколько составляет ${p}% от числа ${base}?`,
          en: `What is ${p}% of ${base}?`,
        },
        options: makeNumericOptions(ans, false),
        correctIndex: 0,
        explanation: textAll(`${base} × ${p} ÷ 100 = ${ans}`),
        hint: { uz: `${p}% = ${p}/100 demakdir.`, ru: `${p}% — это ${p}/100 от числа.`, en: `${p}% means ${p} out of 100.` },
      });
    } else if (grade === 5 && i % 2 === 1) {
      // Decimals for Grade 5
      const a = randInt(11, 65) / 10;
      const b = randInt(12, 48) / 10;
      const sum = Math.round((a + b) * 10) / 10;
      const correctStr = sum.toFixed(1);
      questions.push({
        id: `dyn-dec-${grade}-${i}-${Math.random().toString(36).slice(2, 5)}`,
        prompt: textAll(`${a.toFixed(1)} + ${b.toFixed(1)} = ?`),
        options: makeStringOptions(correctStr, [
          (sum + 1).toFixed(1),
          Math.max(0.2, sum - 0.8).toFixed(1),
          (sum + 0.5).toFixed(1),
        ]),
        correctIndex: 0,
        explanation: textAll(`${a.toFixed(1)} + ${b.toFixed(1)} = ${correctStr}`),
        hint: { uz: `Vergul ostidan vergul qoʻyib qoʻshing!`, ru: `Складывайте десятичные доли с долями!`, en: `Align decimal points before adding!` },
      });
    } else {
      // Clean fractions
      const den = [3, 4, 5, 6, 8][randInt(0, 4)];
      const n1 = randInt(1, Math.max(1, den - 2));
      const n2 = randInt(1, den - n1);
      const ansStr = `${n1 + n2}/${den}`;
      questions.push({
        id: `dyn-frac-${grade}-${i}-${Math.random().toString(36).slice(2, 5)}`,
        prompt: textAll(`${n1}/${den} + ${n2}/${den} = ?`),
        options: makeStringOptions(ansStr, [
          `${n1 + n2}/${den * 2}`,
          `${Math.max(1, n1 + n2 - 1)}/${den}`,
          `${n1 + n2 + 1}/${den + 1}`,
        ]),
        correctIndex: 0,
        explanation: {
          uz: `Maxraj oʻzgarmaydi (${den}), suratlar qoʻshiladi: ${n1}+${n2}=${n1 + n2}.`,
          ru: `Знаменатель ${den} остаётся, числители складываем: ${n1}+${n2}=${n1 + n2}.`,
          en: `Keep denominator ${den} and add tops: ${n1}+${n2}=${n1 + n2}.`,
        },
        hint: { uz: `Maxrajlarni qoʻshmang — faqat suratlarni qoʻshing!`, ru: `Складывайте только верхние числа!`, en: `Add only the numerators!` },
      });
    }
  }
  return questions;
}

function generateAlgebraUpperQuestions(grade: GradeLevel, difficulty: Difficulty, count: number): QuizQuestion[] {
  const questions: QuizQuestion[] = [];
  for (let i = 0; i < count; i++) {
    const mod = i % 3;
    if (grade >= 9 && mod === 2) {
      // Grade 9: quadratic/progression/trig/function value
      if (i % 2 === 0) {
        const a1 = randInt(2, 8);
        const d = randInt(2, difficulty === 'hard' ? 7 : 5);
        const n = randInt(4, 7);
        const an = a1 + (n - 1) * d;
        questions.push({
          id: `dyn-g9prog-${i}-${Math.random().toString(36).slice(2, 5)}`,
          prompt: {
            uz: `Arifmetik progressiya: a₁ = ${a1}, d = ${d}. a${n} ni toping:`,
            ru: `Арифм. прогрессия: a₁ = ${a1}, d = ${d}. Найдите a${n}:`,
            en: `Arithmetic sequence: a₁ = ${a1}, d = ${d}. Find term a${n}:`,
          },
          options: makeNumericOptions(an, false, [-d, d, -2, 2, 4]),
          correctIndex: 0,
          explanation: textAll(`a${n} = ${a1} + (${n}−1)×${d} = ${an}`),
          hint: { uz: `Formula: aₙ = a₁ + (n − 1)d.`, ru: `Формула: aₙ = a₁ + (n − 1)d.`, en: `Use aₙ = a₁ + (n − 1)d.` },
        });
      } else {
        const k = randInt(2, 4);
        const x = randInt(2, 5);
        const b = randInt(1, 9);
        const fx = k * x * x - b;
        questions.push({
          id: `dyn-g9fn-${i}-${Math.random().toString(36).slice(2, 5)}`,
          prompt: {
            uz: `Agar f(x) = ${k}x² − ${b} boʻlsa, f(${x}) = ?`,
            ru: `Если f(x) = ${k}x² − ${b}, то f(${x}) = ?`,
            en: `If f(x) = ${k}x² − ${b}, evaluate f(${x}):`,
          },
          options: makeNumericOptions(fx, false),
          correctIndex: 0,
          explanation: textAll(`${k} × ${x}² − ${b} = ${k * x * x} − ${b} = ${fx}`),
          hint: { uz: `Avval x² ni hisoblang: ${x}² = ${x * x}.`, ru: `Сначала возведите ${x} в квадрат.`, en: `Square ${x} first, then multiply by ${k}.` },
        });
      }
    } else if (grade >= 8 && mod === 1) {
      // Grade 8: square roots & Pythagorean triples
      const roots = [4, 5, 6, 7, 8, 9, 10, 11, 12, 13];
      const r1 = roots[randInt(0, roots.length - 1)];
      const r2 = roots[randInt(0, 6)];
      const ans = r1 + r2;
      questions.push({
        id: `dyn-g8sqrt-${i}-${Math.random().toString(36).slice(2, 5)}`,
        prompt: textAll(`√${r1 * r1} + √${r2 * r2} = ?`),
        options: makeNumericOptions(ans, false, [-3, -2, -1, 1, 2, 3, 4]),
        correctIndex: 0,
        explanation: textAll(`√${r1 * r1} = ${r1}, √${r2 * r2} = ${r2} → ${r1} + ${r2} = ${ans}`),
        hint: { uz: `Har bir son qaysi sonning kvadrati ekanini toping!`, ru: `Извлеките квадратный корень из каждого числа.`, en: `Find the square root of each term first.` },
      });
    } else {
      // Grade 6-9 Linear equations & powers
      const a = randInt(2, grade >= 8 ? 7 : 5);
      const x = randInt(2, grade >= 8 ? 14 : 9);
      const b = randInt(2, 16);
      const isMinus = i % 2 === 1;
      const rhs = isMinus ? a * x - b : a * x + b;
      const sign = isMinus ? '−' : '+';
      questions.push({
        id: `dyn-alg-${grade}-${i}-${Math.random().toString(36).slice(2, 5)}`,
        prompt: {
          uz: `${a}x ${sign} ${b} = ${rhs} → x = ?`,
          ru: `${a}x ${sign} ${b} = ${rhs} → x = ?`,
          en: `${a}x ${sign} ${b} = ${rhs} → x = ?`,
        },
        options: makeNumericOptions(x, false, [-3, -2, -1, 1, 2, 3, 4]),
        correctIndex: 0,
        explanation: textAll(`${a}x = ${rhs} ${isMinus ? '+' : '−'} ${b} = ${a * x} → x = ${x}`),
        hint: { uz: `${b} ni qarama-qarshi ishora bilan oʻng tomonga oʻtkazing.`, ru: `Перенесите ${b} в правую часть с обратным знаком.`, en: `Isolate ${a}x first, then divide by ${a}.` },
      });
    }
  }
  return questions;
}

/**
 * Generates progressive grade-scaled questions across Grades 0..9!
 */
export function generateDynamicMathQuestions(
  mode: DynamicMode,
  grade: GradeLevel,
  difficulty: Difficulty,
  count = 8
): QuizQuestion[] {
  if (mode === 'add-sub') return generateAddSubQuestions(grade, difficulty, count);
  if (mode === 'mult-div') return generateMultDivQuestions(grade, difficulty, count);
  if (mode === 'fractions-pct') return generateFractionsPctQuestions(grade, difficulty, count);
  if (mode === 'algebra-upper') return generateAlgebraUpperQuestions(grade, difficulty, count);

  // 'grade-arcade': progressive blend tuned to exact grade 0..9!
  if (grade <= 1) {
    return generateAddSubQuestions(grade, difficulty, count);
  }
  if (grade === 2) {
    return shuffleArray([
      ...generateAddSubQuestions(grade, difficulty, Math.ceil(count / 2)),
      ...generateMultDivQuestions(grade, difficulty, Math.floor(count / 2)),
    ]).slice(0, count);
  }
  if (grade === 3) {
    return shuffleArray([
      ...generateMultDivQuestions(grade, difficulty, Math.ceil(count * 0.65)),
      ...generateAddSubQuestions(grade, difficulty, Math.floor(count * 0.35)),
    ]).slice(0, count);
  }
  if (grade === 4 || grade === 5) {
    return shuffleArray([
      ...generateMultDivQuestions(grade, difficulty, Math.ceil(count / 2)),
      ...generateFractionsPctQuestions(grade, difficulty, Math.floor(count / 2)),
    ]).slice(0, count);
  }
  if (grade === 6) {
    return shuffleArray([
      ...generateFractionsPctQuestions(grade, difficulty, Math.ceil(count / 2)),
      ...generateAlgebraUpperQuestions(grade, difficulty, Math.floor(count / 2)),
    ]).slice(0, count);
  }
  // Grades 7, 8, 9: full algebra + roots + progressions + percentages
  return shuffleArray([
    ...generateAlgebraUpperQuestions(grade, difficulty, Math.ceil(count * 0.7)),
    ...generateFractionsPctQuestions(grade, difficulty, Math.floor(count * 0.3)),
  ]).slice(0, count);
}

/**
 * Generates grade-scaled Balance Scale puzzles from Grade 0 sums up to Grade 9 equations!
 */
export function generateBalancePuzzles(
  grade: GradeLevel,
  difficulty: Difficulty,
  count = 6
): BalancePuzzle[] {
  const puzzles: BalancePuzzle[] = [];

  for (let i = 0; i < count; i++) {
    let leftExpr = '';
    let leftTotal = 0;
    let rightTemplate = '';
    let coeff = 1;
    let offset = 0;
    let correctValue = 0;
    let hint: LocalizedText;
    let explanation: LocalizedText;

    if (grade === 0) {
      const a = randInt(2, 5);
      const b = randInt(1, 4);
      leftTotal = a + b;
      offset = randInt(1, Math.max(1, leftTotal - 1));
      correctValue = leftTotal - offset;
      leftExpr = `${a} + ${b}`;
      rightTemplate = `{?} + ${offset}`;
      hint = { uz: `Chap tomon jami ${leftTotal}. ${offset} ga nechchi qoʻshsak ${leftTotal} boʻladi?`, ru: `Слева всего ${leftTotal}. Сколько нужно добавить к ${offset}?`, en: `Left side totals ${leftTotal}. What + ${offset} = ${leftTotal}?` };
      explanation = textAll(`${a} + ${b} = ${leftTotal}, ${correctValue} + ${offset} = ${leftTotal}`);
    } else if (grade <= 2) {
      const top = grade === 1 ? 18 : difficulty === 'hard' ? 70 : 45;
      const a = randInt(6, top);
      const b = randInt(3, Math.floor(top / 2));
      leftTotal = a + b;
      offset = randInt(2, a);
      correctValue = leftTotal - offset;
      leftExpr = `${a} + ${b}`;
      rightTemplate = `{?} + ${offset}`;
      hint = { uz: `${leftTotal} − ${offset} ni hisoblang.`, ru: `Вычтите ${offset} из ${leftTotal}.`, en: `Subtract ${offset} from ${leftTotal}.` };
      explanation = textAll(`${leftExpr} = ${leftTotal} = ${correctValue} + ${offset}`);
    } else if (grade <= 4) {
      const f1 = randInt(3, 9);
      const f2 = randInt(2, 8);
      leftTotal = f1 * f2;
      if (i % 2 === 0) {
        coeff = randInt(2, 6);
        correctValue = randInt(2, 12);
        leftTotal = coeff * correctValue;
        offset = randInt(2, Math.max(3, Math.floor(leftTotal / 2)));
        const rem = leftTotal - offset;
        leftExpr = `${rem} + ${offset}`;
        offset = 0;
        rightTemplate = `${coeff} × {?}`;
        explanation = textAll(`${rem} + ${offset === 0 ? leftTotal - rem : offset} = ${leftTotal} = ${coeff} × ${correctValue}`);
      } else {
        offset = randInt(3, Math.max(4, leftTotal - 3));
        correctValue = leftTotal - offset;
        leftExpr = `${f1} × ${f2}`;
        rightTemplate = `{?} + ${offset}`;
        explanation = textAll(`${f1} × ${f2} = ${leftTotal} = ${correctValue} + ${offset}`);
      }
      hint = { uz: `Avval chap palladagi umumiy qiymatni toping.`, ru: `Сначала вычислите вес на левой чаше.`, en: `Find the left side total first.` };
    } else if (grade <= 6) {
      coeff = randInt(2, 5);
      correctValue = randInt(3, 12);
      offset = randInt(2, 15);
      leftTotal = coeff * correctValue + offset;
      const split = randInt(2, Math.floor(leftTotal / 2));
      leftExpr = `${split} + ${leftTotal - split}`;
      rightTemplate = `${coeff}·({?}) + ${offset}`;
      hint = { uz: `${leftTotal} dan ${offset} ni ayirib, ${coeff} ga boʻling.`, ru: `Вычтите ${offset} из ${leftTotal} и разделите на ${coeff}.`, en: `Subtract ${offset} from ${leftTotal}, then divide by ${coeff}.` };
      explanation = textAll(`${coeff} × ${correctValue} + ${offset} = ${leftTotal}`);
    } else {
      // Grades 7-9: algebraic & root equations
      coeff = randInt(2, grade >= 8 ? 6 : 4);
      correctValue = randInt(3, grade === 9 ? 16 : 12);
      offset = randInt(3, 18);
      const isMinus = i % 2 === 1;
      if (isMinus) {
        leftTotal = coeff * correctValue - offset;
        offset = -offset;
        rightTemplate = `${coeff}x − ${Math.abs(offset)} (x={?})`;
      } else {
        leftTotal = coeff * correctValue + offset;
        rightTemplate = `${coeff}x + ${offset} (x={?})`;
      }
      if (grade >= 8 && i % 3 === 1) {
        const sq = randInt(5, 11);
        const sqVal = sq * sq;
        const diff = leftTotal - sqVal;
        leftExpr = diff >= 0 ? `√${sqVal} + ${diff}` : `${leftTotal + sq} − √${sqVal}`;
      } else {
        leftExpr = `${leftTotal}`;
      }
      hint = {
        uz: `Tenglik oʻng va chap tomonini tenglashtiring (x = ?).`,
        ru: `Уравняйте левую и правую чаши, найдя x.`,
        en: `Solve for x so both pans weigh the same!`,
      };
      explanation = textAll(`x = ${correctValue} → ${coeff}×${correctValue} ${offset >= 0 ? `+ ${offset}` : `− ${Math.abs(offset)}`} = ${leftTotal}`);
    }

    const optSet = new Set<number>([correctValue]);
    for (const off of shuffleArray([-4, -3, -2, -1, 1, 2, 3, 4, 5, -5])) {
      if (optSet.size >= 4) break;
      const cand = correctValue + off;
      if (cand > 0 || (grade >= 6 && cand !== correctValue)) optSet.add(cand);
    }
    while (optSet.size < 4) optSet.add(correctValue + optSet.size + 1);

    puzzles.push({
      id: `bal-${grade}-${i}-${Math.random().toString(36).slice(2, 5)}`,
      leftExpr,
      leftTotal,
      rightTemplate,
      coeff,
      offset,
      correctValue,
      options: shuffleArray(Array.from(optSet)),
      hint,
      explanation,
    });
  }

  return puzzles;
}

/**
 * Generates grade-scaled 4-operation expression comparisons (+, −, ×, ÷) with <, =, >.
 */
export function generateCompareOpsItems(
  grade: GradeLevel,
  difficulty: Difficulty,
  count = 8
): CompareOpsItem[] {
  const items: CompareOpsItem[] = [];
  const makeSide = (mode: 'add' | 'sub' | 'mul' | 'div' | 'mix'): { expr: string; val: number } => {
    const scale = difficulty === 'easy' ? 1 : difficulty === 'hard' ? 2 : 1.4;
    if (mode === 'add') {
      const cap = grade <= 1 ? 15 : grade <= 3 ? Math.round(45 * scale) : Math.round(120 * scale);
      const a = randInt(2, Math.max(5, cap));
      const b = randInt(2, Math.max(4, Math.floor(cap * 0.7)));
      return { expr: `${a} + ${b}`, val: a + b };
    }
    if (mode === 'sub') {
      const cap = grade <= 1 ? 18 : grade <= 3 ? Math.round(60 * scale) : Math.round(160 * scale);
      const b = randInt(2, Math.max(4, Math.floor(cap * 0.45)));
      const a = b + randInt(2, Math.max(5, Math.floor(cap * 0.6)));
      return { expr: `${a} − ${b}`, val: a - b };
    }
    if (mode === 'mul') {
      const maxF = grade <= 2 ? 6 : grade <= 4 ? 11 : Math.min(20, Math.round(12 * scale));
      const a = randInt(2, maxF);
      const b = randInt(2, grade <= 3 ? 9 : 12);
      return { expr: `${a} × ${b}`, val: a * b };
    }
    if (mode === 'div') {
      const maxQ = grade <= 3 ? 9 : grade <= 5 ? 14 : Math.round(18 * scale);
      const divisor = randInt(2, grade <= 3 ? 8 : 12);
      const q = randInt(2, maxQ);
      return { expr: `${divisor * q} ÷ ${divisor}`, val: q };
    }
    // 'mix' for Grade 4+ (two operations respecting precedence)
    const a = randInt(2, 9);
    const b = randInt(2, 9);
    const c = randInt(3, 24);
    const isPlus = Math.random() > 0.4;
    if (isPlus) {
      return { expr: `${a} × ${b} + ${c}`, val: a * b + c };
    }
    const base = a * b;
    if (base > c) {
      return { expr: `${a} × ${b} − ${c}`, val: base - c };
    }
    return { expr: `${a} × ${b} + ${c}`, val: base + c };
  };

  for (let i = 0; i < count; i++) {
    const allowedModes: ('add' | 'sub' | 'mul' | 'div' | 'mix')[] =
      grade <= 1
        ? ['add', 'sub']
        : grade === 2
        ? ['add', 'sub', 'mul']
        : grade === 3
        ? ['add', 'sub', 'mul', 'div']
        : ['add', 'sub', 'mul', 'div', 'mix'];

    const leftMode = allowedModes[i % allowedModes.length];
    const rightMode = allowedModes[(i + 1) % allowedModes.length];

    const left = makeSide(leftMode);
    let right = makeSide(rightMode);

    // Ensure ~25-30% equal rounds across all 4 operations
    const wantEqual = i % 4 === 2;
    if (wantEqual) {
      const target = left.val;
      if (grade >= 2 && target % 2 === 0 && target >= 6 && target <= 144 && i % 2 === 0) {
        const div = [2, 3, 4, 5, 6].find((d) => target % d === 0) ?? 2;
        right = { expr: `${target / div} × ${div}`, val: target };
      } else if (grade >= 2 && target >= 3 && target <= 24) {
        const div = randInt(2, 6);
        right = { expr: `${target * div} ÷ ${div}`, val: target };
      } else {
        const delta = randInt(2, Math.max(3, Math.floor(target * 0.45)));
        right =
          Math.random() > 0.5
            ? { expr: `${target + delta} − ${delta}`, val: target }
            : { expr: `${Math.max(0, target - delta)} + ${target - Math.max(0, target - delta)}`, val: target };
      }
    } else if (left.val === right.val) {
      // Shift right slightly if unintended equality when not an equal round
      right = makeSide(allowedModes[(i + 2) % allowedModes.length]);
      if (left.val === right.val) {
        right = { expr: `${left.val + 3} + 1`, val: left.val + 4 };
      }
    }

    const correctSign: '<' | '=' | '>' =
      left.val < right.val ? '<' : left.val > right.val ? '>' : '=';

    items.push({
      id: `cmp-${grade}-${i}-${Math.random().toString(36).slice(2, 5)}`,
      leftExpr: left.expr,
      leftValue: left.val,
      rightExpr: right.expr,
      rightValue: right.val,
      correctSign,
      explanation: textAll(`${left.expr} = ${left.val}  ${correctSign}  ${right.expr} = ${right.val}`),
      hint: {
        uz: `Avval chap tomon (${left.expr}), soʻng oʻng tomon (${right.expr}) qiymatini hisoblang.`,
        ru: `Сначала вычислите левую часть (${left.expr}), затем правую (${right.expr}).`,
        en: `Evaluate ${left.expr} on the left and ${right.expr} on the right first.`,
      },
    });
  }

  return items;
}

