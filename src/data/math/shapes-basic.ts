import { TopicData } from '../../types/curriculum';

export const shapesBasicTopic: TopicData = {
  id: 'math-shapes-0',
  subjectId: 'math',
  grades: [0, 1, 2, 3, 4],
  status: 'ready',
  title: {
    uz: 'Geometrik shakllar va fazoviy jismlar',
    ru: 'Геометрические фигуры и объёмные тела',
    en: '2D Shapes & 3D Spatial Solids',
  },
  subtitle: {
    uz: 'Doira, kvadrat, uchburchak, kub, shar, silindr va konus nomlari hamda xossalari',
    ru: 'Названия и свойства плоских фигур и объёмных тел (куб, шар, цилиндр, конус)',
    en: 'Names and properties of 2D shapes and 3D solids (cube, sphere, cylinder, cone)',
  },
  keywords: {
    uz: ['shakllar', 'geometriya', 'doira', 'kvadrat', 'uchburchak', 'kub', 'shar', 'fazoviy'],
    ru: ['фигуры', 'геометрия', 'круг', 'квадрат', 'треугольник', 'куб', 'шар', 'конус'],
    en: ['shapes', 'geometry', 'circle', 'square', 'triangle', 'cube', 'sphere', '3d'],
  },
  slides: [
    {
      id: 'sh0-s1',
      kind: 'title',
      title: {
        uz: 'Tekislik va fazoviy shakllar dunyosi',
        ru: 'Мир плоских фигур и объёмных тел',
        en: 'World of 2D Shapes & 3D Solids',
      },
      body: {
        uz: 'Atrofimizdagi har bir buyum shaklga ega: daftar — toʻgʻri toʻrtburchak, kubik — kub, koptok — shar, muzqaymoq konusi esa — konus!',
        ru: 'Каждый предмет имеет форму: тетрадь — прямоугольник, кубик — куб, мяч — шар, рожок — конус.',
        en: 'Everything around us has geometry: notebooks are rectangles, dice are cubes, balls are spheres, and traffic cones are cones!',
      },
      visual: 'geometry-shapes-2d-3d',
    },
    {
      id: 'sh0-s2',
      kind: 'explanation',
      title: {
        uz: 'Tekis (2D) shakllar va ularning xossalari',
        ru: 'Плоские (2D) фигуры и их свойства',
        en: 'Flat 2D Shapes & Properties',
      },
      body: {
        uz: 'Uchburchakning 3 ta tomoni va 3 ta uchi bor. Kvadratning 4 ta tomoni oʻzaro teng. Toʻgʻri toʻrtburchakning qarama-qarshi tomonlari teng. Doiraning burchagi yoʻq!',
        ru: 'У треугольника 3 стороны и 3 угла. У квадрата все 4 стороны равны. У прямоугольника противоположные стороны равны, а у круга углов нет!',
        en: 'Triangles have 3 sides and 3 corners. Squares have 4 equal sides. Rectangles have equal opposite sides. Circles have 0 corners!',
      },
      highlight: {
        uz: 'Doira (0 burchak) · Uchburchak (3) · Kvadrat (4 teng tomon) · Romb (4 teng tomon)',
        ru: 'Круг (0 углов) · Треугольник (3) · Квадрат (4 равные стороны) · Ромб',
        en: 'Circle (0 corners) · Triangle (3) · Square (4 equal sides) · Rhombus',
      },
      visual: 'geometry-shapes-2d-3d',
    },
    {
      id: 'sh0-s3',
      kind: 'example',
      title: {
        uz: 'Fazoviy (3D) jismlar',
        ru: 'Пространственные (3D) тела',
        en: '3D Spatial Solids',
      },
      body: {
        uz: 'Kub — 6 ta kvadrat yoq, 12 qirra, 8 uchdan iborat. Silindr ikki doira asosga ega. Konusning bitta doira asosi va bitta uchli choʻqqisi bor. Shar hamma tomondan yumaloq.',
        ru: 'Куб имеет 6 квадратных граней, 12 рёбер и 8 вершин. Цилиндр ограничен двумя кругами, а конус имеет одно основание и вершину.',
        en: 'A cube has 6 square faces, 12 edges, and 8 vertices. A cylinder has 2 circular bases, a cone narrows to 1 apex, and a sphere is perfectly round.',
      },
      visual: 'geometry-shapes-2d-3d',
    },
    {
      id: 'sh0-s4',
      kind: 'mini-question',
      title: {
        uz: 'Topib koʻring!',
        ru: 'Угадайте фигуру!',
        en: 'Guess the Shape!',
      },
      body: {
        uz: 'Qaysi fazoviy jismning 6 ta bir xil kvadrat yogʻi va 8 ta uchi bor?',
        ru: 'У какого объёмного тела 6 одинаковых квадратных граней и 8 вершин?',
        en: 'Which 3D solid has 6 identical square faces and 8 vertices?',
      },
      miniQuestion: {
        question: {
          uz: '6 ta teng kvadrat yoqli fazoviy jism nomi nima?',
          ru: 'Как называется это 3D тело?',
          en: 'Name this 3D solid:',
        },
        answer: {
          uz: 'Kub! (Masalan, oʻyin kubigi yoki Rubik kubi).',
          ru: 'Куб! (Например, игральный кубик или кубик Рубика).',
          en: 'A Cube! (Like a die or Rubik’s cube).',
        },
      },
    },
  ],
  games: [
    {
      id: 'sh0-sort',
      type: 'drag-sort',
      title: {
        uz: 'Tekis shaklmi yoki Fazoviy jism?',
        ru: 'Плоская фигура или Объёмное тело?',
        en: 'Sort 2D Flat Shapes vs 3D Solids',
      },
      instruction: {
        uz: 'Har bir geometrik shaklni toʻgʻri savatchaga ajrating!',
        ru: 'Распределите фигуры на плоские (2D) и объёмные (3D)!',
        en: 'Drag each geometry card into 2D Shapes or 3D Solids!',
      },
      baskets: [
        { id: '2d', label: { uz: 'Tekis shakllar (2D)', ru: 'Плоские (2D)', en: '2D Flat Shapes' }, color: '#2563EB' },
        { id: '3d', label: { uz: 'Fazoviy jismlar (3D)', ru: 'Объёмные (3D)', en: '3D Spatial Solids' }, color: '#D97706' },
      ],
      sortCards: [
        { id: 'gs1', label: { uz: 'Kvadrat', ru: 'Квадрат', en: 'Square' }, basketId: '2d', explanation: { uz: 'Kvadrat — 4 teng tomonli tekis shakl.', ru: 'Квадрат — плоская фигура.', en: 'Square is a flat 2D shape.' } },
        { id: 'gs2', label: { uz: 'Kub', ru: 'Куб', en: 'Cube' }, basketId: '3d', explanation: { uz: 'Kub — hajmli (fazoviy) 3D jism.', ru: 'Куб — объёмное тело (3D).', en: 'Cube is a 3D solid.' } },
        { id: 'gs3', label: { uz: 'Uchburchak', ru: 'Треугольник', en: 'Triangle' }, basketId: '2d', explanation: { uz: 'Uchburchak — 3 burchakli tekis shakl.', ru: 'Треугольник — плоская фигура.', en: 'Triangle is 2D.' } },
        { id: 'gs4', label: { uz: 'Shar', ru: 'Шар (Сфера)', en: 'Sphere' }, basketId: '3d', explanation: { uz: 'Shar — fazoviy dumaloq jism.', ru: 'Шар — объёмное 3D тело.', en: 'Sphere is 3D.' } },
        { id: 'gs5', label: { uz: 'Doira', ru: 'Круг', en: 'Circle' }, basketId: '2d', explanation: { uz: 'Doira — tekislikdagi yumaloq shakl.', ru: 'Круг — плоская фигура.', en: 'Circle is 2D.' } },
        { id: 'gs6', label: { uz: 'Silindr', ru: 'Цилиндр', en: 'Cylinder' }, basketId: '3d', explanation: { uz: 'Silindr — stakan va quvur shaklidagi 3D jism.', ru: 'Цилиндр — объёмное тело.', en: 'Cylinder is a 3D solid.' } },
        { id: 'gs7', label: { uz: 'Konus', ru: 'Конус', en: 'Cone' }, basketId: '3d', explanation: { uz: 'Konus — uchli fazoviy jism.', ru: 'Конус — объёмное 3D тело.', en: 'Cone is a 3D solid.' } },
        { id: 'gs8', label: { uz: 'Toʻgʻri toʻrtburchak', ru: 'Прямоугольник', en: 'Rectangle' }, basketId: '2d', explanation: { uz: 'Toʻgʻri toʻrtburchak — tekis shakl.', ru: 'Прямоугольник — плоская фигура.', en: 'Rectangle is 2D.' } },
      ],
    },
    {
      id: 'sh0-pairs',
      type: 'match-pairs',
      title: {
        uz: 'Shakl va uning xossasini bogʻla',
        ru: 'Соедини фигуру и её свойство',
        en: 'Match Shape Names & Properties',
      },
      instruction: {
        uz: 'Har bir shakl nomini oʻz xossasi bilan juftlang!',
        ru: 'Соедините название фигуры с правильным описанием!',
        en: 'Connect each shape with its exact geometric property!',
      },
      pairs: [
        { id: 'gp1', left: { uz: 'Uchburchak', ru: 'Треугольник', en: 'Triangle' }, right: { uz: '3 ta tomon, 3 ta burchak', ru: '3 стороны и 3 угла', en: '3 sides and 3 corners' } },
        { id: 'gp2', left: { uz: 'Kvadrat', ru: 'Квадрат', en: 'Square' }, right: { uz: '4 ta teng tomon, 4 toʻgʻri burchak', ru: '4 равные стороны и 4 прямых угла', en: '4 equal sides, 4 right angles' } },
        { id: 'gp3', left: { uz: 'Doira', ru: 'Круг', en: 'Circle' }, right: { uz: 'Burchagi yoʻq tekis shakl', ru: 'Плоская фигура без углов', en: 'Flat curve with 0 corners' } },
        { id: 'gp4', left: { uz: 'Kub', ru: 'Куб', en: 'Cube' }, right: { uz: '6 ta kvadrat yoqli 3D jism', ru: '6 квадратных граней (3D)', en: '3D solid with 6 square faces' } },
        { id: 'gp5', left: { uz: 'Silindr', ru: 'Цилиндр', en: 'Cylinder' }, right: { uz: '2 ta doira asosli 3D jism', ru: '2 круглых основания (3D)', en: '3D solid with 2 circular bases' } },
        { id: 'gp6', left: { uz: 'Konus', ru: 'Конус', en: 'Cone' }, right: { uz: '1 doira asos va 1 choʻqqi', ru: '1 круглое основание и вершина', en: '1 circular base and 1 apex' } },
      ],
    },
    {
      id: 'sh0-quiz',
      type: 'quiz-race',
      title: {
        uz: 'Shakllar poygasi',
        ru: 'Гонка по геометрии',
        en: 'Shapes & Solids Quiz Race',
      },
      instruction: {
        uz: 'Geometrik shakllar haqidagi savollarga tez va toʻgʻri javob bering!',
        ru: 'Быстро отвечайте на вопросы о геометрических фигурах!',
        en: 'Answer geometry shape and property questions quickly!',
      },
      quizQuestions: [
        {
          id: 'gsq1',
          prompt: { uz: 'Oltiburchakning nechta tomoni va uchi bor?', ru: 'Сколько сторон и вершин у шестиугольника?', en: 'How many sides and corners does a hexagon have?' },
          options: [
            { uz: '6 ta', ru: '6', en: '6' },
            { uz: '4 ta', ru: '4', en: '4' },
            { uz: '5 ta', ru: '5', en: '5' },
            { uz: '8 ta', ru: '8', en: '8' },
          ],
          correctIndex: 0,
          explanation: { uz: 'Oltiburchak nomi ham 6 ta burchakdan kelib chiqqan.', ru: 'У шестиугольника 6 сторон и 6 углов.', en: 'A hexagon has 6 sides and 6 angles.' },
        },
        {
          id: 'gsq2',
          prompt: { uz: 'Koptok qaysi fazoviy jismga misol boʻladi?', ru: 'Какое объёмное тело напоминает футбольный мяч?', en: 'Which 3D solid is shaped like a ball?' },
          options: [
            { uz: 'Shar', ru: 'Шар (Сфера)', en: 'Sphere' },
            { uz: 'Kub', ru: 'Куб', en: 'Cube' },
            { uz: 'Konus', ru: 'Конус', en: 'Cone' },
            { uz: 'Piramida', ru: 'Пирамида', en: 'Pyramid' },
          ],
          correctIndex: 0,
          explanation: { uz: 'Barcha nuqtalari markazdan teng uzoqlikda joylashgan jism — shar.', ru: 'Мяч имеет форму шара (сферы).', en: 'A ball is a 3D sphere.' },
        },
        {
          id: 'gsq3',
          prompt: { uz: 'Qaysi shaklning barcha tomonlari doimo teng boʻladi?', ru: 'У какой фигуры все стороны всегда равны?', en: 'Which 4-sided shape ALWAYS has all 4 sides equal and 4 right angles?' },
          options: [
            { uz: 'Kvadrat', ru: 'Квадрат', en: 'Square' },
            { uz: 'Trapetsiya', ru: 'Трапеция', en: 'Trapezoid' },
            { uz: 'Ixtiyoriy uchburchak', ru: 'Любой треугольник', en: 'Any triangle' },
            { uz: 'Doira', ru: 'Круг', en: 'Circle' },
          ],
          correctIndex: 0,
          explanation: { uz: 'Kvadratda 4 ta tomon teng va barcha burchaklari 90°.', ru: 'У квадрата все 4 стороны равны и все углы 90°.', en: 'A square has 4 equal sides and four 90° angles.' },
        },
        {
          id: 'gsq4',
          prompt: { uz: 'Misr ehromlari qaysi fazoviy jism koʻrinishida qurilgan?', ru: 'Форму какого 3D тела имеют египетские пирамиды?', en: 'What 3D solid shape are the Egyptian monuments?' },
          options: [
            { uz: 'Piramida', ru: 'Пирамида', en: 'Pyramid' },
            { uz: 'Silindr', ru: 'Цилиндр', en: 'Cylinder' },
            { uz: 'Shar', ru: 'Шар', en: 'Sphere' },
            { uz: 'Doira', ru: 'Круг', en: 'Circle' },
          ],
          correctIndex: 0,
          explanation: { uz: 'Asosi koʻpburchak, yon yoqlari esa uchburchak boʻlgan jism — piramida.', ru: 'У пирамиды боковые грани сходятся в одной вершине.', en: 'Pyramids have polygonal bases and triangular faces meeting at an apex.' },
        },
        {
          id: 'gsq5',
          prompt: { uz: 'Kubning nechta uchi (choʻqqisi) bor?', ru: 'Сколько вершин у куба?', en: 'How many vertices (corners) does a cube have?' },
          options: [
            { uz: '8 ta', ru: '8', en: '8' },
            { uz: '6 ta', ru: '6', en: '6' },
            { uz: '4 ta', ru: '4', en: '4' },
            { uz: '12 ta', ru: '12', en: '12' },
          ],
          correctIndex: 0,
          explanation: { uz: 'Kubda 4 ta tepada va 4 ta pastda — jami 8 ta uch bor.', ru: 'У куба 8 вершин, 12 рёбер и 6 граней.', en: 'A cube has 8 vertices, 12 edges, and 6 faces.' },
        },
      ],
    },
  ],
};
