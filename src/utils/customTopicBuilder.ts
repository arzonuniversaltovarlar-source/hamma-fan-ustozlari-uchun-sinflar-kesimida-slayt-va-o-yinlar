import {
  CustomTopicData,
  GameConfig,
  LocalizedText,
  PairItem,
  QuizQuestion,
  SlideItem,
  TopicData,
} from '../types/curriculum';
import { shuffleArray } from './shuffle';

function sameText(value: string): LocalizedText {
  return { uz: value, ru: value, en: value };
}

export function buildTopicFromCustom(custom: CustomTopicData): TopicData {
  const qs = custom.questions;
  const allAnswers = Array.from(new Set(qs.map((q) => q.correctAnswer.trim()).filter(Boolean)));

  const quizQuestions: QuizQuestion[] = qs.map((item, idx) => {
    const cleanWrong = item.wrongAnswers.map((w) => w.trim()).filter((w) => w && w !== item.correctAnswer.trim());
    const pool = shuffleArray(allAnswers.filter((a) => a !== item.correctAnswer.trim()));
    while (cleanWrong.length < 3 && pool.length > 0) {
      const next = pool.shift()!;
      if (!cleanWrong.includes(next)) {
        cleanWrong.push(next);
      }
    }
    while (cleanWrong.length < 3) {
      cleanWrong.push(`${item.correctAnswer} (${cleanWrong.length + 1})`);
    }
    const options = [item.correctAnswer, ...cleanWrong.slice(0, 3)].map(sameText);
    return {
      id: `${custom.id}-q-${idx}`,
      prompt: sameText(item.question),
      options,
      correctIndex: 0,
      explanation: sameText(
        item.explanation && item.explanation.trim().length > 0
          ? item.explanation.trim()
          : `${item.question} → ${item.correctAnswer}`
      ),
    };
  });

  const pairs: PairItem[] = qs.map((item, idx) => ({
    id: `${custom.id}-pair-${idx}`,
    left: sameText(item.question),
    right: sameText(item.correctAnswer),
  }));

  const slides: SlideItem[] = [
    {
      id: `${custom.id}-slide-title`,
      kind: 'title',
      title: sameText(custom.title),
      body: {
        uz: `Oʻqituvchi yaratgan dars (${qs.length} ta savol-javob)`,
        ru: `Урок, созданный учителем (${qs.length} вопросов и ответов)`,
        en: `Teacher-created lesson (${qs.length} question-answer pairs)`,
      },
      visual: 'custom-sparkles',
    },
    ...qs.slice(0, 8).map((item, idx): SlideItem => ({
      id: `${custom.id}-slide-q-${idx}`,
      kind: 'mini-question',
      title: sameText(`${idx + 1}. ${item.question}`),
      body: sameText(item.explanation?.trim() || item.question),
      visual: 'custom-sparkles',
      miniQuestion: {
        question: sameText(item.question),
        answer: sameText(item.correctAnswer),
      },
    })),
    {
      id: `${custom.id}-slide-summary`,
      kind: 'summary',
      title: sameText(custom.title),
      body: {
        uz: 'Endi bu savollar asosida tuzilgan 10 xil oʻyinni sinab koʻring!',
        ru: 'Теперь попробуйте 10 интерактивных игр по этим вопросам!',
        en: 'Now try the 10 interactive games built from these questions!',
      },
      visual: 'custom-sparkles',
    },
  ];

  const games: GameConfig[] = [
    {
      id: 'custom-quiz-race',
      type: 'quiz-race',
      title: { uz: 'Viktorina poygasi', ru: 'Космическая гонка', en: 'Quiz race' },
      instruction: {
        uz: 'Toʻgʻri javob berib raketani marraga yetkazing.',
        ru: 'Отвечайте правильно, чтобы привести ракету к финишу.',
        en: 'Answer correctly to race your rocket to the finish line.',
      },
      quizQuestions,
    },
    {
      id: 'custom-match-pairs',
      type: 'match-pairs',
      title: { uz: 'Juftini top', ru: 'Найди пару', en: 'Match pairs' },
      instruction: {
        uz: 'Savol bilan uning toʻgʻri javobini juftlang.',
        ru: 'Соедините каждый вопрос с его правильным ответом.',
        en: 'Match each question with its correct answer.',
      },
      pairs,
    },
    {
      id: 'custom-memory-cards',
      type: 'memory-cards',
      title: { uz: 'Xotira kartochkalari', ru: 'Карточки памяти', en: 'Memory cards' },
      instruction: {
        uz: 'Bir xil maʼnoli savol va javob juftlarini oching.',
        ru: 'Откройте пары из вопроса и ответа.',
        en: 'Flip cards to match questions with their answers.',
      },
      pairs: pairs.slice(0, 6),
    },
    {
      id: 'custom-balloon-pop',
      type: 'balloon-pop',
      title: { uz: 'Sharchani yor', ru: 'Лопни шарик', en: 'Balloon pop' },
      instruction: {
        uz: 'Toʻgʻri javob yozilgan sharchani yoring.',
        ru: 'Лопните шарик с правильным ответом.',
        en: 'Pop the balloon carrying the right answer.',
      },
      quizQuestions,
    },
    {
      id: 'custom-spin-wheel',
      type: 'spin-wheel',
      title: { uz: 'Barabanni aylantir', ru: 'Колесо вопросов', en: 'Spin the wheel' },
      instruction: {
        uz: 'Barabanni aylantiring va tushgan savolga javob bering.',
        ru: 'Крутите колесо и отвечайте на выпавший вопрос.',
        en: 'Spin the wheel and answer the selected question.',
      },
      quizQuestions,
    },
    {
      id: 'custom-team-battle',
      type: 'team-battle',
      title: { uz: 'Jamoaviy bellashuv', ru: 'Командный бой', en: 'Team battle' },
      instruction: {
        uz: 'Ikki jamoa doskada bir vaqtda bellashadi!',
        ru: 'Две команды соревнуются одновременно на одном экране!',
        en: 'Two teams compete side-by-side at the same time!',
      },
      quizQuestions,
    },
    {
      id: 'custom-car-race',
      type: 'car-race',
      title: { uz: 'Mashina poygasi', ru: 'Гонка машин', en: 'Car race' },
      instruction: {
        uz: 'Toʻgʻri javob berib mashinani marraga yetkazing!',
        ru: 'Отвечайте правильно и обгоняйте соперника к финишу!',
        en: 'Answer correctly to speed your car past the finish line!',
      },
      quizQuestions,
    },
    {
      id: 'custom-tug-of-war',
      type: 'tug-of-war',
      title: { uz: 'Arqon tortish', ru: 'Перетягивание каната', en: 'Tug of war' },
      instruction: {
        uz: 'Toʻgʻri javob berib arqonni oʻz tomoningizga torting!',
        ru: 'Отвечайте правильно и тяните канат на свою сторону!',
        en: 'Answer right to pull the rope onto your side!',
      },
      quizQuestions,
    },
    {
      id: 'custom-snake-quiz',
      type: 'snake-quiz',
      title: { uz: 'Iloncha', ru: 'Змейка-викторина', en: 'Snake quiz' },
      instruction: {
        uz: 'Ilonchani boshqaring va toʻgʻri javob olmasini yeng!',
        ru: 'Управляйте змейкой и съешьте яблоко с правильным ответом!',
        en: 'Steer the snake to eat the apple with the right answer!',
      },
      quizQuestions,
    },
    {
      id: 'custom-build-house',
      type: 'build-house',
      title: { uz: 'Uy qurish', ru: 'Построй дом', en: 'Build a house' },
      instruction: {
        uz: 'Har bir toʻgʻri javob bilan uyning yangi qismini quring!',
        ru: 'С каждым правильным ответом стройте новую часть дома!',
        en: 'Build a cozy new part of the house with every right answer!',
      },
      quizQuestions,
    },
  ];

  return {
    id: custom.id,
    subjectId: custom.subjectId,
    grades: [custom.grade],
    status: 'ready',
    title: sameText(custom.title),
    subtitle: {
      uz: `${qs.length} ta savol · Oʻqituvchi mavzusi`,
      ru: `${qs.length} вопросов · Тема учителя`,
      en: `${qs.length} questions · Teacher topic`,
    },
    keywords: {
      uz: [custom.title],
      ru: [custom.title],
      en: [custom.title],
    },
    slides,
    games,
  };
}
