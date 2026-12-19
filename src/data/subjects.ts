import { SubjectMeta } from '../types/curriculum';

export const SUBJECTS: SubjectMeta[] = [
  {
    id: 'math',
    availableGrades: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
    title: { uz: 'Matematika', ru: 'Математика', en: 'Mathematics' },
    tagline: {
      uz: 'Sonlar, amallar va mantiqiy shakllar',
      ru: 'Числа, вычисления и геометрия',
      en: 'Numbers, arithmetic, and shapes',
    },
    coverColor: '#DCE6FF',
    spineColor: '#4F5DFF',
    accentColor: '#FFB020',
    textOnCover: '#1C2350',
  },
  {
    id: 'ona-tili',
    availableGrades: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
    title: { uz: 'Ona tili', ru: 'Родной язык (Узбекский)', en: 'Uzbek Mother Tongue' },
    tagline: {
      uz: 'Tovushlar, soʻz turkumlari va imlo',
      ru: 'Звуки, части речи и правописание',
      en: 'Sounds, parts of speech, and spelling',
    },
    coverColor: '#D6F2FE',
    spineColor: '#0284C7',
    accentColor: '#FFB020',
    textOnCover: '#152A47',
  },
  {
    id: 'reading',
    availableGrades: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
    title: { uz: 'Oʻqish', ru: 'Чтение', en: 'Reading' },
    tagline: {
      uz: 'Ertaklar, maqollar va topishmoqlar',
      ru: 'Сказки, пословицы и загадки',
      en: 'Fairy tales, proverbs, and riddles',
    },
    coverColor: '#FEF0C7',
    spineColor: '#D97706',
    accentColor: '#4F5DFF',
    textOnCover: '#3A2306',
  },
  {
    id: 'informatics',
    availableGrades: [5, 6, 7, 8, 9],
    title: { uz: 'Informatika', ru: 'Информатика', en: 'Informatics' },
    tagline: {
      uz: 'Kompyuter, algoritmlar va robotlar',
      ru: 'Компьютер, алгоритмы и роботы',
      en: 'Computers, algorithms, and robots',
    },
    coverColor: '#D7F5EA',
    spineColor: '#059669',
    accentColor: '#FFB020',
    textOnCover: '#123328',
  },
  {
    id: 'russian',
    availableGrades: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
    title: { uz: 'Rus tili', ru: 'Русский язык', en: 'Russian Language' },
    tagline: {
      uz: 'Alifbo, salomlashish va yangi soʻzlar',
      ru: 'Алфавит, приветствия и лексика',
      en: 'Alphabet, greetings, and vocabulary',
    },
    coverColor: '#FFE1E6',
    spineColor: '#E11D48',
    accentColor: '#4F5DFF',
    textOnCover: '#44121F',
  },
  {
    id: 'english',
    availableGrades: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
    title: { uz: 'Ingliz tili', ru: 'Английский язык', en: 'English Language' },
    tagline: {
      uz: 'Alphabet, ranglar va jonivorlar',
      ru: 'Алфавит, цвета и животные',
      en: 'Alphabet, colors, and animals',
    },
    coverColor: '#E7E0FF',
    spineColor: '#7C3AED',
    accentColor: '#FFB020',
    textOnCover: '#28164F',
  },
  {
    id: 'science',
    availableGrades: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
    title: { uz: 'Tabiiy fan', ru: 'Естествознание', en: 'Natural Science' },
    tagline: {
      uz: 'Tirik tabiat, suv va koinot sirlari',
      ru: 'Живая природа, вода и космос',
      en: 'Living nature, water, and space',
    },
    coverColor: '#DCFCE7',
    spineColor: '#16A34A',
    accentColor: '#E8933A',
    textOnCover: '#143622',
  },
  {
    id: 'chemistry',
    availableGrades: [7, 8, 9],
    title: { uz: 'Kimyo', ru: 'Химия', en: 'Chemistry' },
    tagline: {
      uz: 'Moddalar, atomlar va tajribalar',
      ru: 'Вещества, атомы и наблюдения',
      en: 'Substances, atoms, and discoveries',
    },
    coverColor: '#F6E0FF',
    spineColor: '#9333EA',
    accentColor: '#FFB020',
    textOnCover: '#34134D',
  },
  {
    id: 'physics',
    availableGrades: [6, 7, 8, 9],
    title: { uz: 'Fizika', ru: 'Физика', en: 'Physics' },
    tagline: {
      uz: 'Harakat, kuchlar, yorugʻlik va elektr',
      ru: 'Движение, силы, свет и электричество',
      en: 'Motion, forces, light, and circuits',
    },
    coverColor: '#FFE8D4',
    spineColor: '#EA580C',
    accentColor: '#4F5DFF',
    textOnCover: '#3F1D0A',
  },
];

export function getSubjectMeta(id: string): SubjectMeta | undefined {
  return SUBJECTS.find((s) => s.id === id);
}
