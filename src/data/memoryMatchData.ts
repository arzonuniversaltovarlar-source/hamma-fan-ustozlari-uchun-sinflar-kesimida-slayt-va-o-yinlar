import { MathTermVisualId, ShapeVisualId } from '../components/MemoryCardVisuals';
import { PhotoCropKey } from '../components/NaturalVisual';
import { Difficulty, LocalizedText } from '../types/curriculum';

export type MemoryMatchMode =
  | 'same-photo'
  | 'photo-word'
  | 'uz-ru'
  | 'uz-en'
  | 'colors'
  | 'multiplication'
  | 'shapes'
  | 'math-terms'
  | 'fractions'
  | 'clocks'
  | 'num-word'
  | 'num-expanded';

export interface MemoryMatchCard {
  id: string;
  pairId: string;
  kind: 'photo' | 'text' | 'number' | 'shape' | 'math-term' | 'swatch' | 'fraction' | 'clock';
  badge?: string;
  photoKey?: PhotoCropKey;
  shapeId?: ShapeVisualId;
  termId?: MathTermVisualId;
  swatchHex?: string;
  num?: number;
  den?: number;
  hour?: number;
  minute?: number;
  text?: string;
  label?: string;
}

export interface MemoryPhotoEntry {
  id: string;
  photoKey: PhotoCropKey;
  uz: string;
  ru: string;
  en: string;
}

export const MEMORY_PHOTO_POOL: MemoryPhotoEntry[] = [
  { id: 'apple', photoKey: 'apple', uz: 'Olma', ru: 'Яблоко', en: 'Apple' },
  { id: 'banana', photoKey: 'banana', uz: 'Banan', ru: 'Банан', en: 'Banana' },
  { id: 'orange', photoKey: 'orange', uz: 'Apelsin', ru: 'Апельсин', en: 'Orange' },
  { id: 'strawberry', photoKey: 'strawberry', uz: 'Qulupnay', ru: 'Клубника', en: 'Strawberry' },
  { id: 'butterfly', photoKey: 'butterfly', uz: 'Kapalak', ru: 'Бабочка', en: 'Butterfly' },
  { id: 'flower', photoKey: 'flower', uz: 'Lola gul', ru: 'Тюльпан', en: 'Tulip' },
  { id: 'car', photoKey: 'car', uz: 'Mashina', ru: 'Машина', en: 'Car' },
  { id: 'bicycle', photoKey: 'bicycle', uz: 'Velosiped', ru: 'Велосипед', en: 'Bicycle' },
  { id: 'soccer-ball', photoKey: 'soccer-ball', uz: 'To‘p', ru: 'Мяч', en: 'Soccer ball' },
  { id: 'pizza', photoKey: 'pizza', uz: 'Pitsa', ru: 'Пицца', en: 'Pizza' },
  { id: 'cat', photoKey: 'cat', uz: 'Mushuk', ru: 'Кошка', en: 'Cat' },
  { id: 'dog', photoKey: 'dog', uz: 'Kuchuk', ru: 'Собака', en: 'Dog' },
  { id: 'lion', photoKey: 'lion', uz: 'Sher', ru: 'Лев', en: 'Lion' },
  { id: 'fox', photoKey: 'fox', uz: 'Tulki', ru: 'Лиса', en: 'Fox' },
  { id: 'sun', photoKey: 'sun', uz: 'Quyosh', ru: 'Солнце', en: 'Sun' },
  { id: 'star', photoKey: 'star', uz: 'Yulduz', ru: 'Звезда', en: 'Star' },
  { id: 'tree', photoKey: 'tree', uz: 'Daraxt', ru: 'Дерево', en: 'Tree' },
  { id: 'ocean', photoKey: 'ocean', uz: 'Dengiz', ru: 'Море', en: 'Ocean' },
  { id: 'carrot', photoKey: 'carrot', uz: 'Sabzi', ru: 'Морковь', en: 'Carrot' },
  { id: 'chair', photoKey: 'chair', uz: 'Stul', ru: 'Стул', en: 'Chair' },
];

export const MEMORY_VOCAB_POOL: { id: string; uz: string; ru: string; en: string }[] = [
  ...MEMORY_PHOTO_POOL.map(({ id, uz, ru, en }) => ({ id, uz, ru, en })),
  { id: 'house', uz: 'Uy', ru: 'Дом', en: 'House' },
  { id: 'book', uz: 'Kitob', ru: 'Книга', en: 'Book' },
  { id: 'school', uz: 'Maktab', ru: 'Школа', en: 'School' },
  { id: 'pencil', uz: 'Qalam', ru: 'Карандаш', en: 'Pencil' },
  { id: 'apricot', uz: 'O‘rik', ru: 'Абрикос', en: 'Apricot' },
  { id: 'bread', uz: 'Non', ru: 'Хлеб', en: 'Bread' },
  { id: 'water', uz: 'Suv', ru: 'Вода', en: 'Water' },
  { id: 'moon', uz: 'Oy', ru: 'Луна', en: 'Moon' },
  { id: 'mountain', uz: 'Tog‘', ru: 'Гора', en: 'Mountain' },
  { id: 'friend', uz: 'Do‘st', ru: 'Друг', en: 'Friend' },
];

const MEMORY_COLORS_POOL: { id: string; hex: string; uz: string; ru: string; en: string }[] = [
  { id: 'red', hex: '#dc2626', uz: 'Qizil', ru: 'Красный', en: 'Red' },
  { id: 'blue', hex: '#2563eb', uz: 'Ko‘k', ru: 'Синий', en: 'Blue' },
  { id: 'green', hex: '#16a34a', uz: 'Yashil', ru: 'Зелёный', en: 'Green' },
  { id: 'yellow', hex: '#facc15', uz: 'Sariq', ru: 'Жёлтый', en: 'Yellow' },
  { id: 'orange', hex: '#f97316', uz: 'To‘q sariq', ru: 'Оранжевый', en: 'Orange' },
  { id: 'purple', hex: '#7c3aed', uz: 'Binafsha', ru: 'Фиолетовый', en: 'Purple' },
  { id: 'pink', hex: '#ec4899', uz: 'Pushti', ru: 'Розовый', en: 'Pink' },
  { id: 'brown', hex: '#92400e', uz: 'Jigarrang', ru: 'Коричневый', en: 'Brown' },
  { id: 'black', hex: '#0f172a', uz: 'Qora', ru: 'Чёрный', en: 'Black' },
  { id: 'white', hex: '#ffffff', uz: 'Oq', ru: 'Белый', en: 'White' },
  { id: 'gray', hex: '#64748b', uz: 'Kulrang', ru: 'Серый', en: 'Gray' },
  { id: 'sky', hex: '#38bdf8', uz: 'Havorang', ru: 'Голубой', en: 'Sky blue' },
  { id: 'emerald', hex: '#059669', uz: 'Zumrad', ru: 'Изумрудный', en: 'Emerald' },
  { id: 'gold', hex: '#eab308', uz: 'Oltin', ru: 'Золотой', en: 'Gold' },
  { id: 'maroon', hex: '#881337', uz: 'To‘q qizil', ru: 'Бордовый', en: 'Maroon' },
  { id: 'navy', hex: '#1e3a8a', uz: 'To‘q ko‘k', ru: 'Тёмно-синий', en: 'Navy' },
  { id: 'lime', hex: '#84cc16', uz: 'Och yashil', ru: 'Салатовый', en: 'Lime' },
  { id: 'indigo', hex: '#4338ca', uz: 'Siyohrang', ru: 'Индиго', en: 'Indigo' },
  { id: 'teal', hex: '#0d9488', uz: 'Moviy-yashil', ru: 'Бирюзовый', en: 'Teal' },
  { id: 'coral', hex: '#fb7185', uz: 'Marjon', ru: 'Коралловый', en: 'Coral' },
];

const MEMORY_SHAPES_POOL: { id: ShapeVisualId; uz: string; ru: string; en: string }[] = [
  { id: 'square', uz: 'Kvadrat', ru: 'Квадрат', en: 'Square' },
  { id: 'circle', uz: 'Doira', ru: 'Круг', en: 'Circle' },
  { id: 'triangle', uz: 'Uchburchak', ru: 'Треугольник', en: 'Triangle' },
  { id: 'rectangle', uz: 'To‘rtburchak', ru: 'Прямоугольник', en: 'Rectangle' },
  { id: 'rhombus', uz: 'Romb', ru: 'Ромб', en: 'Rhombus' },
  { id: 'trapezoid', uz: 'Trapetsiya', ru: 'Трапеция', en: 'Trapezoid' },
  { id: 'parallelogram', uz: 'Parallelogramm', ru: 'Параллелограмм', en: 'Parallelogram' },
  { id: 'oval', uz: 'Oval', ru: 'Овал', en: 'Oval' },
  { id: 'pentagon', uz: 'Beshburchak', ru: 'Пятиугольник', en: 'Pentagon' },
  { id: 'hexagon', uz: 'Oltiburchak', ru: 'Шестиугольник', en: 'Hexagon' },
  { id: 'octagon', uz: 'Sakkizburchak', ru: 'Восьмиугольник', en: 'Octagon' },
  { id: 'semicircle', uz: 'Yarim doira', ru: 'Полукруг', en: 'Semicircle' },
  { id: 'right-triangle', uz: 'To‘g‘ri uchburchak', ru: 'Прямоуг. треуг.', en: 'Right triangle' },
  { id: 'star', uz: 'Yulduzcha', ru: 'Звезда', en: 'Star' },
  { id: 'cube', uz: 'Kub', ru: 'Куб', en: 'Cube' },
  { id: 'sphere', uz: 'Shar', ru: 'Шар', en: 'Sphere' },
  { id: 'cylinder', uz: 'Silindr', ru: 'Цилиндр', en: 'Cylinder' },
  { id: 'cone', uz: 'Konus', ru: 'Конус', en: 'Cone' },
  { id: 'pyramid', uz: 'Piramida', ru: 'Пирамида', en: 'Pyramid' },
  { id: 'prism', uz: 'Prizma', ru: 'Призма', en: 'Prism' },
];

const MEMORY_MATH_TERMS_POOL: { id: MathTermVisualId; uz: string; ru: string; en: string }[] = [
  { id: 'segment', uz: 'Kesma', ru: 'Отрезок', en: 'Line segment' },
  { id: 'ray', uz: 'Nur', ru: 'Луч', en: 'Ray' },
  { id: 'line', uz: 'To‘g‘ri chiziq', ru: 'Прямая', en: 'Straight line' },
  { id: 'right-angle', uz: 'To‘g‘ri burchak', ru: 'Прямой угол', en: 'Right angle' },
  { id: 'acute-angle', uz: 'O‘tkir burchak', ru: 'Острый угол', en: 'Acute angle' },
  { id: 'obtuse-angle', uz: 'O‘tmas burchak', ru: 'Тупой угол', en: 'Obtuse angle' },
  { id: 'parallel', uz: 'Parallel', ru: 'Параллельные', en: 'Parallel lines' },
  { id: 'perpendicular', uz: 'Perpendikulyar', ru: 'Перпендикуляр', en: 'Perpendicular' },
  { id: 'radius', uz: 'Radius', ru: 'Радиус', en: 'Radius' },
  { id: 'diameter', uz: 'Diametr', ru: 'Диаметр', en: 'Diameter' },
  { id: 'chord', uz: 'Vatar', ru: 'Хорда', en: 'Chord' },
  { id: 'arc', uz: 'Yoy', ru: 'Дуга', en: 'Arc' },
  { id: 'sector', uz: 'Sektor', ru: 'Сектор', en: 'Sector' },
  { id: 'diagonal', uz: 'Diagonal', ru: 'Диагональ', en: 'Diagonal' },
  { id: 'perimeter', uz: 'Perimetr', ru: 'Периметр', en: 'Perimeter' },
  { id: 'area', uz: 'Yuza', ru: 'Площадь', en: 'Area' },
  { id: 'altitude', uz: 'Balandlik', ru: 'Высота', en: 'Altitude' },
  { id: 'median', uz: 'Mediana', ru: 'Медиана', en: 'Median' },
  { id: 'symmetry', uz: 'Simmetriya o‘qi', ru: 'Ось симметрии', en: 'Symmetry axis' },
  { id: 'center', uz: 'Markaz', ru: 'Центр', en: 'Center' },
];

const MEMORY_FRACTIONS_POOL: { num: number; den: number }[] = [
  { num: 1, den: 2 },
  { num: 1, den: 3 },
  { num: 2, den: 3 },
  { num: 1, den: 4 },
  { num: 3, den: 4 },
  { num: 1, den: 5 },
  { num: 2, den: 5 },
  { num: 3, den: 5 },
  { num: 4, den: 5 },
  { num: 1, den: 6 },
  { num: 5, den: 6 },
  { num: 1, den: 8 },
  { num: 3, den: 8 },
  { num: 5, den: 8 },
  { num: 7, den: 8 },
  { num: 2, den: 7 },
  { num: 4, den: 7 },
  { num: 3, den: 10 },
  { num: 7, den: 10 },
  { num: 9, den: 10 },
];

const MEMORY_CLOCKS_POOL: { hour: number; minute: number }[] = [
  { hour: 1, minute: 0 },
  { hour: 2, minute: 0 },
  { hour: 3, minute: 0 },
  { hour: 4, minute: 0 },
  { hour: 5, minute: 0 },
  { hour: 6, minute: 0 },
  { hour: 7, minute: 0 },
  { hour: 8, minute: 0 },
  { hour: 9, minute: 0 },
  { hour: 10, minute: 0 },
  { hour: 11, minute: 0 },
  { hour: 12, minute: 0 },
  { hour: 1, minute: 30 },
  { hour: 3, minute: 30 },
  { hour: 6, minute: 30 },
  { hour: 9, minute: 30 },
  { hour: 2, minute: 15 },
  { hour: 4, minute: 45 },
  { hour: 7, minute: 15 },
  { hour: 10, minute: 45 },
];

const MEMORY_NUMBERS_POOL: { n: number; uz: string; ru: string; en: string }[] = [
  { n: 1, uz: 'bir', ru: 'один', en: 'one' },
  { n: 2, uz: 'ikki', ru: 'два', en: 'two' },
  { n: 3, uz: 'uch', ru: 'три', en: 'three' },
  { n: 4, uz: 'to‘rt', ru: 'четыре', en: 'four' },
  { n: 5, uz: 'besh', ru: 'пять', en: 'five' },
  { n: 6, uz: 'olti', ru: 'шесть', en: 'six' },
  { n: 7, uz: 'yetti', ru: 'семь', en: 'seven' },
  { n: 8, uz: 'sakkiz', ru: 'восемь', en: 'eight' },
  { n: 9, uz: 'to‘qqiz', ru: 'девять', en: 'nine' },
  { n: 10, uz: 'o‘n', ru: 'десять', en: 'ten' },
  { n: 12, uz: 'o‘n ikki', ru: 'двенадцать', en: 'twelve' },
  { n: 15, uz: 'o‘n besh', ru: 'пятнадцать', en: 'fifteen' },
  { n: 18, uz: 'o‘n sakkiz', ru: 'восемнадцать', en: 'eighteen' },
  { n: 20, uz: 'yigirma', ru: 'двадцать', en: 'twenty' },
  { n: 25, uz: 'yigirma besh', ru: 'двадцать пять', en: 'twenty-five' },
  { n: 30, uz: 'o‘ttiz', ru: 'тридцать', en: 'thirty' },
  { n: 40, uz: 'qirq', ru: 'сорок', en: 'forty' },
  { n: 50, uz: 'ellik', ru: 'пятьдесят', en: 'fifty' },
  { n: 75, uz: 'yetmish besh', ru: 'семьдесят пять', en: 'seventy-five' },
  { n: 100, uz: 'yuz', ru: 'сто', en: 'one hundred' },
];

export const PAIR_COUNTS: Record<Difficulty, number> = {
  easy: 10, // 20 cards
  medium: 15, // 30 cards
  hard: 20, // 40 cards
};

export const MEMORY_MODE_LABELS: Record<MemoryMatchMode, LocalizedText> = {
  'same-photo': { uz: 'Bir xil rasmlar', ru: 'Одинаковые фото', en: 'Identical photos' },
  'photo-word': { uz: 'Rasm va nomi', ru: 'Фото и название', en: 'Photo & word' },
  colors: { uz: 'Ranglar', ru: 'Цвета', en: 'Colors' },
  'uz-ru': { uz: 'O‘Z ↔ RU', ru: 'O‘Z ↔ RU', en: 'UZ ↔ RU' },
  'uz-en': { uz: 'O‘Z ↔ EN', ru: 'O‘Z ↔ EN', en: 'UZ ↔ EN' },
  multiplication: { uz: 'Ko‘paytirish jadvali', ru: 'Таблица умножения', en: 'Multiplication' },
  shapes: { uz: 'Shakllar', ru: 'Фигуры', en: 'Shapes' },
  'math-terms': { uz: 'Matematik atamalar', ru: 'Матем. термины', en: 'Math terms' },
  fractions: { uz: 'Kasrlar', ru: 'Дроби', en: 'Fractions' },
  clocks: { uz: 'Soat va vaqt', ru: 'Часы и время', en: 'Clocks & time' },
  'num-word': { uz: 'Raqam ↔ so‘z', ru: 'Число ↔ слово', en: 'Number ↔ word' },
  'num-expanded': { uz: 'Son ↔ xona qo‘shiluvchilari', ru: 'Число ↔ разряды', en: 'Expanded form' },
};

function shuffle<T>(arr: T[]): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function buildMemoryDeck(
  mode: MemoryMatchMode,
  difficulty: Difficulty,
  lang: 'uz' | 'ru' | 'en'
): { cards: MemoryMatchCard[]; totalPairs: number } {
  const pairCount = PAIR_COUNTS[difficulty];
  const cards: MemoryMatchCard[] = [];

  if (mode === 'same-photo') {
    const chosen = shuffle(MEMORY_PHOTO_POOL).slice(0, pairCount);
    for (const item of chosen) {
      const label = item[lang];
      cards.push({ id: `${item.id}-a`, pairId: item.id, kind: 'photo', photoKey: item.photoKey, label });
      cards.push({ id: `${item.id}-b`, pairId: item.id, kind: 'photo', photoKey: item.photoKey, label });
    }
    return { cards: shuffle(cards), totalPairs: chosen.length };
  }

  if (mode === 'photo-word') {
    const chosen = shuffle(MEMORY_PHOTO_POOL).slice(0, pairCount);
    for (const item of chosen) {
      const label = item[lang];
      cards.push({ id: `${item.id}-p`, pairId: item.id, kind: 'photo', photoKey: item.photoKey, label });
      cards.push({ id: `${item.id}-w`, pairId: item.id, kind: 'text', badge: lang.toUpperCase(), text: label });
    }
    return { cards: shuffle(cards), totalPairs: chosen.length };
  }

  if (mode === 'colors') {
    const chosen = shuffle(MEMORY_COLORS_POOL).slice(0, pairCount);
    const badge = lang === 'uz' ? 'RANG' : lang === 'ru' ? 'ЦВЕТ' : 'COLOR';
    for (const item of chosen) {
      const label = item[lang];
      cards.push({ id: `${item.id}-sw`, pairId: item.id, kind: 'swatch', swatchHex: item.hex, label });
      cards.push({ id: `${item.id}-txt`, pairId: item.id, kind: 'text', badge, text: label });
    }
    return { cards: shuffle(cards), totalPairs: chosen.length };
  }

  if (mode === 'shapes') {
    const chosen = shuffle(MEMORY_SHAPES_POOL).slice(0, pairCount);
    const badge = lang === 'uz' ? 'SHAKL' : lang === 'ru' ? 'ФИГУРА' : 'SHAPE';
    for (const item of chosen) {
      const label = item[lang];
      cards.push({ id: `${item.id}-sh`, pairId: item.id, kind: 'shape', shapeId: item.id, label });
      cards.push({ id: `${item.id}-txt`, pairId: item.id, kind: 'text', badge, text: label });
    }
    return { cards: shuffle(cards), totalPairs: chosen.length };
  }

  if (mode === 'math-terms') {
    const chosen = shuffle(MEMORY_MATH_TERMS_POOL).slice(0, pairCount);
    const badge = lang === 'uz' ? 'ATAMA' : lang === 'ru' ? 'ТЕРМИН' : 'TERM';
    for (const item of chosen) {
      const label = item[lang];
      cards.push({ id: `${item.id}-mt`, pairId: item.id, kind: 'math-term', termId: item.id, label });
      cards.push({ id: `${item.id}-txt`, pairId: item.id, kind: 'text', badge, text: label });
    }
    return { cards: shuffle(cards), totalPairs: chosen.length };
  }

  if (mode === 'fractions') {
    const chosen = shuffle(MEMORY_FRACTIONS_POOL).slice(0, pairCount);
    for (const f of chosen) {
      const pid = `fr-${f.num}-${f.den}`;
      cards.push({ id: `${pid}-d`, pairId: pid, kind: 'fraction', num: f.num, den: f.den, label: `${f.num}/${f.den}` });
      cards.push({ id: `${pid}-t`, pairId: pid, kind: 'number', badge: lang === 'uz' ? 'KASR' : lang === 'ru' ? 'ДРОБЬ' : 'FRAC', text: `${f.num}/${f.den}` });
    }
    return { cards: shuffle(cards), totalPairs: chosen.length };
  }

  if (mode === 'clocks') {
    const chosen = shuffle(MEMORY_CLOCKS_POOL).slice(0, pairCount);
    for (const c of chosen) {
      const formatted = `${String(c.hour).padStart(2, '0')}:${String(c.minute).padStart(2, '0')}`;
      const pid = `cl-${c.hour}-${c.minute}`;
      cards.push({ id: `${pid}-c`, pairId: pid, kind: 'clock', hour: c.hour, minute: c.minute, label: formatted });
      cards.push({ id: `${pid}-t`, pairId: pid, kind: 'number', badge: lang === 'uz' ? 'SOAT' : lang === 'ru' ? 'ВРЕМЯ' : 'TIME', text: formatted });
    }
    return { cards: shuffle(cards), totalPairs: chosen.length };
  }

  if (mode === 'multiplication') {
    // Generate guaranteed unique products so NO two expressions ever share the same answer!
    const maxA = difficulty === 'easy' ? 7 : difficulty === 'medium' ? 10 : 12;
    const minA = difficulty === 'easy' ? 2 : difficulty === 'medium' ? 2 : 3;
    const candidates: { a: number; b: number; prod: number }[] = [];
    for (let a = minA; a <= maxA; a++) {
      for (let b = a; b <= maxA; b++) {
        candidates.push({ a, b, prod: a * b });
      }
    }
    const shuffledCands = shuffle(candidates);
    const usedProducts = new Set<number>();
    const picked: { a: number; b: number; prod: number }[] = [];
    for (const c of shuffledCands) {
      if (picked.length >= pairCount) break;
      if (usedProducts.has(c.prod)) continue;
      usedProducts.add(c.prod);
      picked.push(c);
    }

    const exprBadge = lang === 'uz' ? 'MISOL' : lang === 'ru' ? 'ПРИМЕР' : 'EXPR';
    const ansBadge = lang === 'uz' ? 'JAVOB' : lang === 'ru' ? 'ОТВЕТ' : 'ANS';
    for (const item of picked) {
      const pid = `mul-${item.a}-${item.b}`;
      cards.push({ id: `${pid}-q`, pairId: pid, kind: 'number', badge: exprBadge, text: `${item.a} × ${item.b}` });
      cards.push({ id: `${pid}-a`, pairId: pid, kind: 'number', badge: ansBadge, text: String(item.prod) });
    }
    return { cards: shuffle(cards), totalPairs: picked.length };
  }

  if (mode === 'uz-ru' || mode === 'uz-en') {
    const targetLang = mode === 'uz-ru' ? 'ru' : 'en';
    const targetBadge = mode === 'uz-ru' ? 'RU' : 'EN';
    const chosen = shuffle(MEMORY_VOCAB_POOL).slice(0, pairCount);
    for (const item of chosen) {
      cards.push({ id: `${item.id}-uz`, pairId: item.id, kind: 'text', badge: 'O‘Z', text: item.uz });
      cards.push({ id: `${item.id}-${targetLang}`, pairId: item.id, kind: 'text', badge: targetBadge, text: item[targetLang] });
    }
    return { cards: shuffle(cards), totalPairs: chosen.length };
  }

  if (mode === 'num-word') {
    const chosen = shuffle(MEMORY_NUMBERS_POOL).slice(0, pairCount);
    for (const entry of chosen) {
      const pid = `nw-${entry.n}`;
      cards.push({ id: `${pid}-d`, pairId: pid, kind: 'number', badge: 'SON', text: String(entry.n) });
      cards.push({ id: `${pid}-w`, pairId: pid, kind: 'text', badge: lang.toUpperCase(), text: entry[lang] });
    }
    return { cards: shuffle(cards), totalPairs: chosen.length };
  }

  // num-expanded (e.g. 347 <-> 300 + 40 + 7)
  const used = new Set<number>();
  while (used.size < pairCount) {
    let n: number;
    if (difficulty === 'easy') {
      n = (Math.floor(Math.random() * 8) + 1) * 10 + (Math.floor(Math.random() * 9) + 1);
    } else if (difficulty === 'medium') {
      const h = Math.floor(Math.random() * 9) + 1;
      const t = Math.floor(Math.random() * 9) + 1;
      const o = Math.floor(Math.random() * 9) + 1;
      n = h * 100 + t * 10 + o;
    } else {
      const th = Math.floor(Math.random() * 8) + 1;
      const h = Math.floor(Math.random() * 9) + 1;
      const t = Math.floor(Math.random() * 9) + 1;
      const o = Math.floor(Math.random() * 9) + 1;
      n = th * 1000 + h * 100 + t * 10 + o;
    }
    used.add(n);
  }

  const badge = lang === 'uz' ? 'YIG‘INDI' : lang === 'ru' ? 'СУММА' : 'SUM';
  for (const n of used) {
    const pid = `ex-${n}`;
    const parts: number[] = [];
    let rem = n;
    let place = 1;
    while (rem > 0) {
      const d = rem % 10;
      if (d > 0) parts.unshift(d * place);
      rem = Math.floor(rem / 10);
      place *= 10;
    }
    cards.push({ id: `${pid}-n`, pairId: pid, kind: 'number', badge: 'SON', text: String(n) });
    cards.push({ id: `${pid}-s`, pairId: pid, kind: 'text', badge, text: parts.join(' + ') });
  }
  return { cards: shuffle(cards), totalPairs: used.size };
}
