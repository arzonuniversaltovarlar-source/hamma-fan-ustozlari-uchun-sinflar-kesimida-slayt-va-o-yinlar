import { GradeLevel, LocalizedText, SubjectId, TopicData } from '../types/curriculum';

function soon(
  id: string,
  subjectId: SubjectId,
  grades: GradeLevel[],
  title: LocalizedText,
  subtitle: LocalizedText,
  keywords: { uz: string[]; ru: string[]; en: string[] },
  isDiscovery = false
): TopicData {
  return {
    id,
    subjectId,
    grades,
    status: 'coming-soon',
    title,
    subtitle,
    keywords,
    slides: [],
    games: [],
    isDiscovery,
  };
}

export const COMING_SOON_TOPICS: TopicData[] = [
  // MATHEMATICS
  soon(
    'math-shapes-0',
    'math',
    [0, 1, 2],
    { uz: 'Geometrik shakllar (doira, kvadrat, uchburchak)', ru: 'Геометрические фигуры (круг, квадрат, треугольник)', en: 'Geometric shapes (circle, square, triangle)' },
    { uz: 'Shakllarni rang va burchaklariga koʻra ajratish', ru: 'Учимся различать фигуры по форме', en: 'Recognize everyday shapes' },
    { uz: ['shakllar', 'geometriya', 'doira', 'kvadrat', 'uchburchak'], ru: ['фигуры', 'геометрия', 'круг', 'квадрат'], en: ['shapes', 'geometry', 'circle', 'square'] }
  ),
  soon(
    'math-compare-0',
    'math',
    [0],
    { uz: 'Katta va kichik, koʻp va kam', ru: 'Больше, меньше, столько же', en: 'Big & small, more & fewer' },
    { uz: 'Predmetlarni oʻlchami va soni boʻyicha solishtirish', ru: 'Сравниваем предметы по размеру и количеству', en: 'Compare sizes and quantities' },
    { uz: ['katta', 'kichik', 'taqqoslash', 'tayyorlov'], ru: ['больше', 'меньше', 'сравнение'], en: ['compare', 'bigger', 'smaller'] }
  ),
  soon(
    'math-geometry-upper',
    'math',
    [5, 6, 7, 8, 9],
    { uz: 'Perimetr, yuza va burchaklar', ru: 'Периметр, площадь и углы', en: 'Perimeter, area, and angles' },
    { uz: 'Uchburchak, toʻrtburchak va doira yuzasi', ru: 'Формулы периметра и площади фигур', en: 'Calculating perimeter and area' },
    { uz: ['perimetr', 'yuza', 'burchak', 'geometriya'], ru: ['периметр', 'площадь', 'углы'], en: ['perimeter', 'area', 'angles'] }
  ),

  // ONA TILI
  soon(
    'ot-parts-of-speech',
    'ona-tili',
    [2, 3, 4, 5],
    { uz: 'Soʻz turkumlari (Ot, Sifat, Feʼl)', ru: 'Части речи (Имя, Прилагательное, Глагол)', en: 'Parts of speech (Noun, Adjective, Verb)' },
    { uz: 'Kim? Nima? Qanday? Nima qildi? savollari', ru: 'Вопросы к частям речи в узбекском языке', en: 'Questions for nouns, adjectives, and verbs' },
    { uz: ['soʻz turkumlari', 'ot', 'sifat', 'fel'], ru: ['части речи', 'существительное', 'глагол'], en: ['parts of speech', 'noun', 'verb'] }
  ),

  // READING
  soon(
    'read-riddles-0',
    'reading',
    [0, 1, 2],
    { uz: 'Quvnoq topishmoqlar', ru: 'Весёлые загадки', en: 'Fun picture riddles' },
    { uz: 'Tabiat va hayvonlar haqidagi topishmoqlar', ru: 'Загадки о животных и природе', en: 'Guess animals and nature riddles' },
    { uz: ['topishmoq', 'topishmoqlar', 'oyin'], ru: ['загадки', 'животные'], en: ['riddles', 'guessing'] }
  ),
  soon(
    'read-proverbs',
    'reading',
    [1, 2, 3, 4, 5, 6, 7, 8, 9],
    { uz: 'Xalq maqollari', ru: 'Народные пословицы', en: 'Proverbs and sayings' },
    { uz: 'Ilm, mehnat va doʻstlik haqidagi maqollar', ru: 'Пословицы о знаниях, труде и дружбе', en: 'Wisdom about learning and friendship' },
    { uz: ['maqol', 'maqollar', 'hikmat'], ru: ['пословицы', 'поговорки'], en: ['proverbs', 'wisdom'] }
  ),
  soon(
    'read-comprehension',
    'reading',
    [3, 4, 5, 6, 7, 8, 9],
    { uz: 'Matnni tushunib oʻqish', ru: 'Осмысленное чтение текста', en: 'Reading comprehension' },
    { uz: 'Qisqa hikoyalar va asosiy gʻoyani topish', ru: 'Короткие рассказы и главная мысль', en: 'Short stories and main ideas' },
    { uz: ['matn', 'oqish', 'hikoya'], ru: ['текст', 'чтение', 'рассказ'], en: ['comprehension', 'reading', 'story'] }
  ),

  // INFORMATICS
  soon(
    'inf-files-folders',
    'informatics',
    [5, 6],
    { uz: 'Fayllar va papkalar', ru: 'Файлы и папки', en: 'Files and folders' },
    { uz: 'Fayl turlari va tartibli saqlash', ru: 'Типы файлов и порядок на компьютере', en: 'File types and organizing folders' },
    { uz: ['fayl', 'papka', 'hujjat'], ru: ['файл', 'папка'], en: ['files', 'folders'] }
  ),

  // ENGLISH
  soon(
    'en-colors-numbers-0',
    'english',
    [0, 1, 2, 3],
    { uz: 'Ranglar va sonlar (Colors & Numbers)', ru: 'Цвета и числа (Colors & Numbers)', en: 'Colors and Numbers' },
    { uz: 'Red, Blue, Green va One–Ten', ru: 'Учим цвета и счёт по-английски', en: 'Colors and counting 1–10' },
    { uz: ['ranglar', 'colors', 'numbers', 'ingliz'], ru: ['цвета', 'числа', 'английский'], en: ['colors', 'numbers'] }
  ),
  soon(
    'en-animals',
    'english',
    [0, 1, 2, 3, 4, 5, 6],
    { uz: 'Hayvonlar (Animals)', ru: 'Животные (Animals)', en: 'Animals' },
    { uz: 'Lion, Elephant, Fox, Bird soʻzlari', ru: 'Названия домашних и диких животных', en: 'Wild and farm animal vocabulary' },
    { uz: ['animals', 'hayvonlar', 'ingliz'], ru: ['животные', 'animals'], en: ['animals', 'zoo'] }
  ),

  // NATURAL SCIENCE
  soon(
    'sci-seasons-0',
    'science',
    [0, 1, 2],
    { uz: 'Yil fasllari va ob-havo', ru: 'Времена года и погода', en: 'Seasons and Weather' },
    { uz: 'Bahor, yoz, kuz, qish belgilari', ru: 'Признаки весны, лета, осени и зимы', en: 'Spring, summer, autumn, and winter' },
    { uz: ['fasllar', 'ob-havo', 'qish', 'bahor'], ru: ['времена года', 'погода'], en: ['seasons', 'weather'] }
  ),

  // PHYSICS (grades 6-7)
  soon(
    'phys-forces',
    'physics',
    [6, 7],
    { uz: 'Kuchlar va ogʻirlik', ru: 'Силы и тяжесть', en: 'Forces and Gravity' },
    { uz: 'Itarish, tortish va ishqalanish kuchi', ru: 'Трение, тяготение и взаимодействие тел', en: 'Push, pull, friction, and gravity' },
    { uz: ['kuch', 'ogirlik', 'ishqalanish'], ru: ['сила', 'трение', 'тяжесть'], en: ['forces', 'gravity', 'friction'] }
  ),
];
