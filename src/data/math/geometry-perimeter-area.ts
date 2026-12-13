import { TopicData } from '../../types/curriculum';

export const geometryPerimeterAreaTopic: TopicData = {
  id: 'math-geometry-upper',
  subjectId: 'math',
  grades: [4, 5, 6, 7, 8, 9],
  status: 'ready',
  title: {
    uz: 'Shakllarning perimetri, yuzasi, xossalari va fazoviy shakllar',
    ru: 'Периметр, площадь, геометрические свойства и объёмные тела',
    en: 'Perimeter, Area, Geometric Properties & 3D Solids',
  },
  subtitle: {
    uz: 'Kvadrat, toʻrtburchak, uchburchak, romb, doira hamda kub, parallelepiped, silindr va piramida',
    ru: 'Формулы периметра, площади, свойства углов и характеристики 3D-фигур',
    en: 'Formulas for P & S, polygon & angle properties, and 3D volume/surface concepts',
  },
  keywords: {
    uz: ['perimetr', 'yuza', 'geometriya', 'xossalar', 'fazoviy', 'kub', 'silindr', 'konus', 'romb'],
    ru: ['периметр', 'площадь', 'свойства', 'геометрия', 'куб', 'цилиндр', 'пирамида'],
    en: ['perimeter', 'area', 'properties', '3d solids', 'cube', 'cylinder', 'pyramid'],
  },
  slides: [
    {
      id: 'gu-s1',
      kind: 'title',
      title: {
        uz: 'Perimetr (P) va Yuza (S) farqi',
        ru: 'Разница между периметром (P) и площадью (S)',
        en: 'Perimeter (P) vs. Area (S)',
      },
      body: {
        uz: 'Perimetr — shaklning tashqi chegarasi (barcha tomonlari yigʻindisi, sm yoki m da). Yuza — shakl ichidagi tekislik oʻlchami (sm² yoki m² da).',
        ru: 'Периметр (P) — это длина всей границы фигуры. Площадь (S) — внутренняя поверхность, измеряемая в квадратных единицах.',
        en: 'Perimeter measures the outer boundary around a shape, while Area measures the flat space inside it in square units.',
      },
      highlight: {
        uz: 'Kvadrat: P = 4a,  S = a²  ·  Toʻgʻri toʻrtburchak: P = 2(a + b),  S = a · b',
        ru: 'Квадрат: P = 4a,  S = a²  ·  Прямоугольник: P = 2(a + b),  S = a · b',
        en: 'Square: P = 4a,  S = a²  ·  Rectangle: P = 2(a + b),  S = a · b',
      },
      visual: 'geometry-perimeter-area',
    },
    {
      id: 'gu-s2',
      kind: 'explanation',
      title: {
        uz: 'Uchburchak, Romb va Doira xossalari',
        ru: 'Свойства треугольника, ромба и круга',
        en: 'Triangle, Rhombus & Circle Formulas',
      },
      body: {
        uz: 'Uchburchak ichki burchaklari yigʻindisi doimo 180° ga teng; yuzasi S = ½ · a · h. Rombning barcha 4 tomoni teng va diagonallari toʻgʻri burchak (90°) ostida kesishadi. Doira: L = 2πr, S = πr².',
        ru: 'Сумма углов треугольника всегда 180°, площадь S = ½·a·h. У ромба все стороны равны, а диагонали перпендикулярны. Круг: C = 2πr, S = πr².',
        en: 'Triangle interior angles always sum to 180° and S = ½ah. Rhombus diagonals bisect at 90°. Circle: C = 2πr and S = πr².',
      },
      highlight: {
        uz: 'S(uchburchak) = ½ · asos · balandlik  |  S(romb) = ½ · d₁ · d₂',
        ru: 'S(треуг.) = ½ · a · h  |  S(ромб) = ½ · d₁ · d₂',
        en: 'S(triangle) = ½ · base · height  |  S(rhombus) = ½ · d₁ · d₂',
      },
      visual: 'geometry-perimeter-area',
    },
    {
      id: 'gu-s3',
      kind: 'example',
      title: {
        uz: 'Fazoviy jismlar: Kub, Parallelepiped, Silindr',
        ru: 'Объёмные тела: Куб, Параллелепипед, Цилиндр',
        en: '3D Spatial Solids: Cubes, Prisms & Cylinders',
      },
      body: {
        uz: 'Toʻgʻri burchakli parallelepiped hajmi V = a · b · c, kub hajmi V = a³, silindr hajmi esa asos yuzasi bilan balandlik koʻpaytmasiga teng: V = πr²h.',
        ru: 'Объём прямоугольного параллелепипеда V = a·b·c, куба V = a³, а цилиндра V = πr²h.',
        en: 'Volume of a rectangular prism is V = abc, cube is V = a³, and cylinder is V = πr²h.',
      },
      visual: 'geometry-shapes-2d-3d',
    },
    {
      id: 'gu-s4',
      kind: 'mini-question',
      title: {
        uz: 'Amaliy masala!',
        ru: 'Практическая задача!',
        en: 'Quick Geometry Challenge!',
      },
      body: {
        uz: 'Tomonlari 7 sm va 5 sm boʻlgan toʻgʻri toʻrtburchakning perimetri va yuzasini hisoblang.',
        ru: 'Найдите периметр и площадь прямоугольника со сторонами 7 см и 5 см.',
        en: 'Calculate both Perimeter and Area of a 7 cm × 5 cm rectangle.',
      },
      miniQuestion: {
        question: {
          uz: 'P = ?   va   S = ?',
          ru: 'P = ?   и   S = ?',
          en: 'P = ?   and   S = ?',
        },
        answer: {
          uz: 'P = 2·(7 + 5) = 24 sm,   S = 7 · 5 = 35 sm².',
          ru: 'P = 2·(7 + 5) = 24 см,   S = 7 · 5 = 35 см².',
          en: 'P = 2·(7 + 5) = 24 cm,   S = 7 · 5 = 35 cm².',
        },
      },
    },
  ],
  games: [
    {
      id: 'gu-quiz',
      type: 'quiz-race',
      title: {
        uz: 'Perimetr va Yuza poygasi',
        ru: 'Гонка: Периметр, площадь и свойства',
        en: 'Perimeter, Area & 3D Quiz Race',
      },
      instruction: {
        uz: 'Geometrik formulalar va xossalardan foydalanib toʻgʻri javobni tanlang!',
        ru: 'Применяйте формулы периметра, площади и объёма для победы!',
        en: 'Use area, perimeter, angle, and 3D solid formulas to race ahead!',
      },
      quizQuestions: [
        {
          id: 'guq1',
          prompt: { uz: 'Tomoni 9 sm boʻlgan kvadratning perimetri va yuzasi qancha?', ru: 'Периметр и площадь квадрата со стороной 9 см:', en: 'Perimeter and area of a square with side 9 cm?' },
          options: [
            { uz: 'P = 36 sm, S = 81 sm²', ru: 'P = 36 см, S = 81 см²', en: 'P = 36 cm, S = 81 cm²' },
            { uz: 'P = 18 sm, S = 81 sm²', ru: 'P = 18 см, S = 81 см²', en: 'P = 18 cm, S = 81 cm²' },
            { uz: 'P = 36 sm, S = 36 sm²', ru: 'P = 36 см, S = 36 см²', en: 'P = 36 cm, S = 36 cm²' },
            { uz: 'P = 81 sm, S = 36 sm²', ru: 'P = 81 см, S = 36 см²', en: 'P = 81 cm, S = 36 cm²' },
          ],
          correctIndex: 0,
          explanation: { uz: 'P = 4 × 9 = 36 sm;  S = 9 × 9 = 81 sm².', ru: 'P = 4 × 9 = 36 см; S = 9² = 81 см².', en: 'P = 4 × 9 = 36 cm; S = 9² = 81 cm².' },
        },
        {
          id: 'guq2',
          prompt: { uz: 'Asosi 10 sm, balandligi 6 sm boʻlgan uchburchak yuzasi nechaga teng?', ru: 'Чему равна площадь треугольника с основанием 10 см и высотой 6 см?', en: 'Area of a triangle with base 10 cm and height 6 cm?' },
          options: [
            { uz: '30 sm²', ru: '30 см²', en: '30 cm²' },
            { uz: '60 sm²', ru: '60 см²', en: '60 cm²' },
            { uz: '16 sm²', ru: '16 см²', en: '16 cm²' },
            { uz: '20 sm²', ru: '20 см²', en: '20 cm²' },
          ],
          correctIndex: 0,
          explanation: { uz: 'S = (10 × 6) ÷ 2 = 30 sm².', ru: 'S = (10 × 6) / 2 = 30 см².', en: 'S = ½ × 10 × 6 = 30 cm².' },
        },
        {
          id: 'guq3',
          prompt: { uz: 'Qirrasi 4 sm boʻlgan kubning hajmi (V) va toʻla sirti (S) nechaga teng?', ru: 'Найдите объём куба с ребром 4 см:', en: 'Volume of a cube with edge 4 cm?' },
          options: [
            { uz: 'V = 64 sm³', ru: 'V = 64 см³', en: 'V = 64 cm³' },
            { uz: 'V = 16 sm³', ru: 'V = 16 см³', en: 'V = 16 cm³' },
            { uz: 'V = 48 sm³', ru: 'V = 48 см³', en: 'V = 48 cm³' },
            { uz: 'V = 12 sm³', ru: 'V = 12 см³', en: 'V = 12 cm³' },
          ],
          correctIndex: 0,
          explanation: { uz: 'Kub hajmi V = a³ = 4 × 4 × 4 = 64 sm³.', ru: 'V = a³ = 4³ = 64 см³.', en: 'V = a³ = 4³ = 64 cm³.' },
        },
        {
          id: 'guq4',
          prompt: { uz: 'Uchburchakning ikki burchagi 55° va 75° boʻlsa, uchinchi burchak necha gradus?', ru: 'Два угла треугольника равны 55° и 75°. Найдите третий угол:', en: 'Two triangle angles are 55° and 75°. Find the third angle:' },
          options: [
            { uz: '50°', ru: '50°', en: '50°' },
            { uz: '60°', ru: '60°', en: '60°' },
            { uz: '130°', ru: '130°', en: '130°' },
            { uz: '40°', ru: '40°', en: '40°' },
          ],
          correctIndex: 0,
          explanation: { uz: '180° − (55° + 75°) = 180° − 130° = 50°.', ru: '180° − (55° + 75°) = 50°.', en: 'Angles sum to 180°: 180 − 130 = 50°.' },
        },
        {
          id: 'guq5',
          prompt: { uz: 'Romb diagonallari 8 sm va 6 sm. Uning yuzasi qancha?', ru: 'Диагонали ромба равны 8 см и 6 см. Найдите площадь ромба:', en: 'A rhombus has diagonals 8 cm and 6 cm. Find its area:' },
          options: [
            { uz: '24 sm²', ru: '24 см²', en: '24 cm²' },
            { uz: '48 sm²', ru: '48 см²', en: '48 cm²' },
            { uz: '14 sm²', ru: '14 см²', en: '14 cm²' },
            { uz: '28 sm²', ru: '28 см²', en: '28 cm²' },
          ],
          correctIndex: 0,
          explanation: { uz: 'S = ½ · d₁ · d₂ = ½ × 8 × 6 = 24 sm².', ru: 'S = ½ · 8 · 6 = 24 см².', en: 'S = ½ × 8 × 6 = 24 cm².' },
        },
        {
          id: 'guq6',
          prompt: { uz: 'Parallelepiped oʻlchamlari 5 sm, 3 sm va 4 sm. Hajmini toping:', ru: 'Измерения параллелепипеда 5 см, 3 см и 4 см. Найдите объём:', en: 'Volume of a 5 cm × 3 cm × 4 cm rectangular prism:' },
          options: [
            { uz: '60 sm³', ru: '60 см³', en: '60 cm³' },
            { uz: '12 sm³', ru: '12 см³', en: '12 cm³' },
            { uz: '24 sm³', ru: '24 см³', en: '24 cm³' },
            { uz: '47 sm³', ru: '47 см³', en: '47 cm³' },
          ],
          correctIndex: 0,
          explanation: { uz: 'V = a · b · c = 5 × 3 × 4 = 60 sm³.', ru: 'V = 5 × 3 × 4 = 60 см³.', en: 'V = 5 × 3 × 4 = 60 cm³.' },
        },
      ],
    },
    {
      id: 'gu-pairs',
      type: 'match-pairs',
      title: {
        uz: 'Shakl va Formula juftligi',
        ru: 'Фигура и её формула',
        en: 'Match Shapes to Formulas',
      },
      instruction: {
        uz: 'Har bir shakl yoki fazoviy jismni oʻz formulasiga bogʻlang!',
        ru: 'Соедините каждую фигуру с правильной формулой!',
        en: 'Connect each 2D shape or 3D solid with its formula!',
      },
      pairs: [
        { id: 'gfp1', left: { uz: 'Kvadrat yuzasi', ru: 'Площадь квадрата', en: 'Square Area' }, right: { uz: 'S = a²', ru: 'S = a²', en: 'S = a²' } },
        { id: 'gfp2', left: { uz: 'Toʻrtburchak perimetri', ru: 'Периметр прямоугольника', en: 'Rectangle Perimeter' }, right: { uz: 'P = 2(a + b)', ru: 'P = 2(a + b)', en: 'P = 2(a + b)' } },
        { id: 'gfp3', left: { uz: 'Uchburchak yuzasi', ru: 'Площадь треугольника', en: 'Triangle Area' }, right: { uz: 'S = ½ · a · h', ru: 'S = ½ · a · h', en: 'S = ½ · a · h' } },
        { id: 'gfp4', left: { uz: 'Doira yuzasi', ru: 'Площадь круга', en: 'Circle Area' }, right: { uz: 'S = πr²', ru: 'S = πr²', en: 'S = πr²' } },
        { id: 'gfp5', left: { uz: 'Kub hajmi', ru: 'Объём куба', en: 'Cube Volume' }, right: { uz: 'V = a³', ru: 'V = a³', en: 'V = a³' } },
        { id: 'gfp6', left: { uz: 'Silindr hajmi', ru: 'Объём цилиндра', en: 'Cylinder Volume' }, right: { uz: 'V = πr²h', ru: 'V = πr²h', en: 'V = πr²h' } },
      ],
    },
    {
      id: 'gu-tf',
      type: 'true-false',
      title: {
        uz: 'Geometrik xossalar: Toʻgʻri yoki Xato?',
        ru: 'Свойства фигур: Правда или Ложь?',
        en: 'Geometric Properties: True or False',
      },
      instruction: {
        uz: 'Geometriya haqidagi qoidani tekshiring!',
        ru: 'Оцените верность геометрического утверждения!',
        en: 'Check whether each geometry rule holds true!',
      },
      trueFalseItems: [
        { id: 'gtf1', statement: { uz: 'Rombning barcha tomonlari teng va qarama-qarshi burchaklari ham teng.', ru: 'У ромба все стороны равны, а противоположные углы равны.', en: 'A rhombus has all four sides equal and equal opposite angles.' }, isTrue: true, explanation: { uz: 'Bu rombning asosiy xossasidir.', ru: 'Верно, это свойство ромба.', en: 'True by definition of a rhombus.' } },
        { id: 'gtf2', statement: { uz: 'Toʻgʻri burchakli uchburchakning barcha burchaklari 90° ga teng.', ru: 'В прямоугольном треугольнике все три угла равны 90°.', en: 'A right triangle has three 90° angles.' }, isTrue: false, explanation: { uz: 'Uchburchakda faqat 1 ta toʻgʻri (90°) burchak boʻlishi mumkin (jami 180°).', ru: 'Нет, прямым может быть только один угол.', en: 'False — angles sum to 180°, so only one can be 90°.' } },
        { id: 'gtf3', statement: { uz: 'Trapetsiyaning faqat ikkita qarama-qarshi tomoni oʻzaro parallel boʻladi.', ru: 'У трапеции две стороны (основания) параллельны.', en: 'A trapezoid has at least one pair of parallel sides.' }, isTrue: true, explanation: { uz: 'Parallel tomonlar trapetsiyaning asoslari deyiladi.', ru: 'Верно, параллельные стороны — основания.', en: 'True — those are its bases.' } },
        { id: 'gtf4', statement: { uz: 'Konusning 2 ta doira asosi bor.', ru: 'У конуса два круглых основания.', en: 'A cone has two circular bases.' }, isTrue: false, explanation: { uz: 'Konusda 1 ta doira asos va 1 ta uch (choʻqqi) bor; 2 ta asos silindrda boʻladi.', ru: 'У конуса 1 основание и 1 вершина; 2 основания у цилиндра.', en: 'False — a cone has 1 circular base; a cylinder has 2.' } },
      ],
    },
  ],
};
