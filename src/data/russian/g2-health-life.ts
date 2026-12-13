import { QuizQuestion, TopicData } from '../../types/curriculum';

const healthLifeQuiz: QuizQuestion[] = [
  {
    id: 'rg2hl1',
    prompt: { uz: '«Чистота — лучшая красота» — yuz-qoʻlni yuvish uchun nimalar kerak?', ru: 'Что нужно, чтобы чисто умываться по утрам?', en: 'What do we need to wash cleanly (Надо, надо умываться)?' },
    options: [
      { uz: 'Мыло, вода и полотенце', ru: 'Мыло, вода и полотенце', en: 'Мыло, вода и полотенце' },
      { uz: 'Тетрадь и линейка', ru: 'Тетрадь и линейка', en: 'Тетрадь и линейка' },
      { uz: 'Мяч и коньки', ru: 'Мяч и коньки', en: 'Мяч и коньки' },
    ],
    correctIndex: 0,
    explanation: { uz: 'Sovun (мыло), suv (вода) va sochiq (полотенце) tozalik doʻstlaridir!', ru: 'Мыло, вода и полотенце помогают быть чистыми и здоровыми.', en: 'Soap, water, and towel keep us clean!' },
  },
  {
    id: 'rg2hl2',
    prompt: { uz: 'Qaysi soʻz tana qismini («Части тела») bildiradi?', ru: 'Какое слово относится к разделу «Части тела»?', en: 'Which Russian word is a body part (Части тела)?' },
    options: [
      { uz: 'Голова (bosh)', ru: 'Голова', en: 'Голова (head)' },
      { uz: 'Шапка (shapka)', ru: 'Шапка', en: 'Шапка (hat)' },
      { uz: 'Огурец (bodring)', ru: 'Огурец', en: 'Огурец (cucumber)' },
    ],
    correctIndex: 0,
    explanation: { uz: 'Части тела: голова, глаза, уши, нос, руки, ноги.', ru: 'Голова, глаза, руки и ноги — части тела.', en: 'Голова (head) is a body part.' },
  },
  {
    id: 'rg2hl3',
    prompt: { uz: '«Зубная щётка» nima uchun kerak?', ru: 'Для чего нужна зубная щётка?', en: 'What is «зубная щётка» used for?' },
    options: [
      { uz: 'Чистить зубы (tish tozalash uchun)', ru: 'Чистить зубы утром и вечером', en: 'To brush teeth' },
      { uz: 'Рисовать красками', ru: 'Рисовать в альбоме', en: 'To paint' },
      { uz: 'Гладить рубашку', ru: 'Гладить одежду', en: 'To iron clothes' },
    ],
    correctIndex: 0,
    explanation: { uz: 'Ertalab va kechqurun зубная щётка bilan tish tozalaymiz!', ru: 'Зубной щёткой чистят зубы.', en: 'A toothbrush is for brushing teeth!' },
  },
  {
    id: 'rg2hl4',
    prompt: { uz: 'Qaysi rang — «Зелёный»?', ru: 'Какой предмет обычно зелёный (зелёного цвета)?', en: 'Which item matches the color «Зелёный»?' },
    options: [
      { uz: '🥒 Огурец (yashil bodring)', ru: '🥒 Огурец', en: '🥒 Огурец (green cucumber)' },
      { uz: '🍅 Помидор (qizil)', ru: '🍅 Помидор', en: '🍅 Помидор' },
      { uz: '🍋 Лимон (sariq)', ru: '🍋 Лимон', en: '🍋 Лимон' },
    ],
    correctIndex: 0,
    explanation: { uz: 'Зелёный = yashil; красный = qizil; жёлтый = sariq.', ru: 'Огурец зелёного цвета!', en: 'Зелёный means green!' },
  },
  {
    id: 'rg2hl5',
    prompt: { uz: '«Одежда и обувь» mavzusidan qaysi juftlik oyoq kiyim («обувь»)?', ru: 'Что относится к обуви (раздел «Одежда и обувь»)?', en: 'Which item belongs to footwear («обувь»)?' },
    options: [
      { uz: 'Ботинки и туфли', ru: 'Ботинки и туфли', en: 'Ботинки и туфли' },
      { uz: 'Шапка и шарф', ru: 'Шапка и шарф', en: 'Шапка и шарф' },
      { uz: 'Пальто и платье', ru: 'Пальто и платье', en: 'Пальто и платье' },
    ],
    correctIndex: 0,
    explanation: { uz: 'Ботинки (etik/botinka) va туфли (tufli) — обувь (oyoq kiyim).', ru: 'Ботинки и туфли — это обувь.', en: 'Boots and shoes are footwear!' },
  },
  {
    id: 'rg2hl6',
    prompt: { uz: '«Морковь, помидор, огурец, картофель» bular nimalar?', ru: 'Одним словом: морковь, помидор, огурец, картофель — это...', en: 'What group do морковь, помидор, огурец, картофель belong to?' },
    options: [
      { uz: 'Овощи (sabzavotlar)', ru: 'Овощи', en: 'Овощи (vegetables)' },
      { uz: 'Фрукты (mevalar)', ru: 'Фрукты', en: 'Фрукты (fruits)' },
      { uz: 'Одежда (kiyimlar)', ru: 'Одежда', en: 'Одежда (clothes)' },
    ],
    correctIndex: 0,
    explanation: { uz: 'Sabzavotlar rus tilida «Овощи», mevalar esa «Фрукты» deyiladi.', ru: 'Это полезные овощи!', en: 'They are vegetables (овощи)!' },
  },
  {
    id: 'rg2hl7',
    prompt: { uz: '«Режим дня»ga koʻra ertalab uygʻongach birinchi nima qilamiz?', ru: 'Что полезно делать утром по режиму дня после пробуждения?', en: 'What comes right after waking up in a healthy «Режим дня»?' },
    options: [
      { uz: 'Делать зарядку и умываться', ru: 'Делать зарядку и умываться', en: 'Do morning exercises and wash' },
      { uz: 'Ложиться спать', ru: 'Ложиться спать', en: 'Go back to sleep' },
      { uz: 'Надеть зимнее пальто дома', ru: 'Надеть пальто в кровати', en: 'Wear a coat indoors' },
    ],
    correctIndex: 0,
    explanation: { uz: 'Ertalab зарядка (badantarbiya) va умываться (yuvinish) kuch beradi!', ru: 'Утренняя зарядка и умывание — основа режима дня!', en: 'Exercise and washing up start the day right!' },
  },
];

export const russianG2HealthLifeTopic: TopicData = {
  id: 'ru-g2-health-life',
  subjectId: 'russian',
  grades: [2],
  status: 'ready',
  title: {
    uz: '2-sinf: Tozalik, Kun tartibi, Kiyimlar va Sabzavotlar (Чистота — лучшая красота)',
    ru: '2 класс: Чистота — лучшая красота, Одежда и Овощи',
    en: 'Grade 2 Russian: Health, Body, Routine, Colors & Food',
  },
  subtitle: {
    uz: 'Части тела, Режим дня, Надо умываться, Цвета, Одежда и обувь, Овощи и фрукты',
    ru: 'Части тела, Режим дня, Умываться, Цвета, Одежда и обувь, Овощи и фрукты',
    en: 'Body parts, daily routine, colors, clothes & footwear, vegetables & fruits',
  },
  keywords: {
    uz: ['2-sinf', 'rus tili', 'чистота', 'части тела', 'режим дня', 'цвета', 'одежда', 'овощи', 'фрукты'],
    ru: ['2 класс', 'чистота', 'части тела', 'режим дня', 'умываться', 'цвета', 'одежда и обувь', 'овощи и фрукты'],
    en: ['grade 2 russian', 'body parts', 'daily routine', 'colors', 'clothes', 'fruits vegetables'],
  },
  slides: [
    {
      id: 'rg2hl-s1',
      kind: 'title',
      title: { uz: 'Чистота — лучшая красота! (Части тела)', ru: 'Чистота — лучшая красота! Части тела', en: 'Cleanliness & Body Parts (Части тела)' },
      body: {
        uz: 'Tana aʼzolari: голова (bosh), глаза (koʻzlar), уши (quloqlar), нос (burun), руки (qoʻllar), ноги (oyoqlar). Toza boʻlish — eng chiroyli fazilat!',
        ru: 'Повторяем части тела: голова, глаза, уши, нос, рот, руки, ноги. Мы всегда следим за чистотой!',
        en: 'Body parts: голова (head), глаза (eyes), уши (ears), нос (nose), руки (hands), ноги (legs).',
      },
      visual: 'ru-health-routine',
    },
    {
      id: 'rg2hl-s2',
      kind: 'explanation',
      title: { uz: 'Режим дня va Надо, надо умываться!', ru: 'Режим дня и Надо, надо умываться!', en: 'Daily Routine & Morning Hygiene' },
      body: {
        uz: '1) Просыпаюсь (uygʻonaman) → 2) Делаю зарядку (badantarbiya) → 3) Умываюсь с мылом и чищу зубы → 4) Завтракаю (nonushta) → 5) Иду в школу!',
        ru: 'Наш режим дня: проснуться → сделать зарядку → умыться водой с мылом и почистить зубы → позавтракать → пойти в школу!',
        en: 'Routine: wake up → exercise → wash with soap & brush teeth → eat breakfast → go to school!',
      },
      visual: 'ru-health-routine',
    },
    {
      id: 'rg2hl-s3',
      kind: 'example',
      title: { uz: 'Цвета (Ranglar)', ru: 'Цвета вокруг нас', en: 'Colors in Russian (Цвета)' },
      body: {
        uz: '🔴 Красный (qizil), 🔵 Синий (koʻk), 🟢 Зелёный (yashil), 🟡 Жёлтый (sariq), ⚪ Белый (oq), ⚫ Чёрный (qora).',
        ru: 'Красный помидор, синее небо, зелёный огурец, жёлтое солнце, белый снег, чёрная тучка!',
        en: 'Красный (red), синий (blue), зелёный (green), жёлтый (yellow), белый (white), чёрный (black).',
      },
      highlight: { uz: '🔴 Красный · 🔵 Синий · 🟢 Зелёный · 🟡 Жёлтый', ru: '🔴 Красный · 🔵 Синий · 🟢 Зелёный · 🟡 Жёлтый', en: '🔴 Красный · 🔵 Синий · 🟢 Зелёный · 🟡 Жёлтый' },
      visual: 'ru-health-routine',
    },
    {
      id: 'rg2hl-s4',
      kind: 'explanation',
      title: { uz: 'Одежда и обувь (Kiyimlar va oyoq kiyimlar)', ru: 'Одежда и обувь', en: 'Clothes and Footwear' },
      body: {
        uz: 'Одежда: пальто (palto), куртка (kurtka), шапка (qalpoq), рубашка (koʻylak), платье. Обувь: ботинки (botinka), туфли (tufli), кроссовки.',
        ru: 'Одежда — пальто, шапка, рубашка, платье. Обувь — ботинки, туфли, сапоги.',
        en: 'Clothes: пальто, шапка, рубашка, платье. Footwear: ботинки, туфли.',
      },
      visual: 'ru-health-routine',
    },
    {
      id: 'rg2hl-s5',
      kind: 'example',
      title: { uz: 'Овощи и фрукты (Sabzavotlar va mevalar)', ru: 'Овощи и фрукты', en: 'Vegetables and Fruits' },
      body: {
        uz: 'Овощи (sabzavot): морковь (sabzi), помидор (pomidor), огурец (bodring), картофель (kartoshka). Фрукты (meva): яблоко (olma), груша (nok), виноград (uzum).',
        ru: 'Овощи растут на грядке (морковь, огурец, помидор), а фрукты — на деревьях в саду (яблоко, груша)!',
        en: 'Vegetables (овощи): морковь, помидор, огурец. Fruits (фрукты): яблоко, груша, виноград.',
      },
      visual: 'ru-health-routine',
    },
    {
      id: 'rg2hl-s6',
      kind: 'summary',
      title: { uz: 'Endi tozalik va vitamin oʻyinlariga!', ru: 'Закрепим темы в играх!', en: 'Time for games!' },
      body: {
        uz: 'Sabzavot, meva va kiyimlarni ajrating, kun tartibini tuzing va jamoaviy oʻyinlarda gʻolib boʻling!',
        ru: 'Рассортируйте овощи, фрукты и одежду, соберите режим дня и побеждайте в викторинах!',
        en: 'Sort foods and clothes, order the daily routine, and win team challenges!',
      },
      visual: 'ru-health-routine',
    },
  ],
  games: [
    {
      id: 'rg2hl-sort',
      type: 'drag-sort',
      title: { uz: 'Ajratib joyla: Овощи, Фрукты, Одежда', ru: 'Сортировка: Овощи, Фрукты и Одежда', en: 'Sort Vegetables, Fruits & Clothes' },
      instruction: {
        uz: 'Soʻzlarni toʻgʻri savatchalarga joylashtiring!',
        ru: 'Разложите слова по трём корзинам: овощи, фрукты и одежда/обувь!',
        en: 'Drag or tap each item into the right category!',
      },
      baskets: [
        { id: 'veg', label: { uz: '🥕 Овощи', ru: '🥕 Овощи', en: '🥕 Овощи' }, color: '#16A34A' },
        { id: 'fruit', label: { uz: '🍎 Фрукты', ru: '🍎 Фрукты', en: '🍎 Фрукты' }, color: '#EF4444' },
        { id: 'cloth', label: { uz: '🧥 Одежда и обувь', ru: '🧥 Одежда и обувь', en: '🧥 Clothes/Shoes' }, color: '#4F5DFF' },
      ],
      sortCards: [
        { id: 'hlc1', label: { uz: '🥕 Морковь', ru: '🥕 Морковь', en: '🥕 Морковь' }, basketId: 'veg', explanation: { uz: 'Морковь (sabzi) — овощ.', ru: 'Морковь — овощ.', en: 'Carrot is a vegetable.' } },
        { id: 'hlc2', label: { uz: '🥒 Огурец', ru: '🥒 Огурец', en: '🥒 Огурец' }, basketId: 'veg', explanation: { uz: 'Огурец (bodring) — овощ.', ru: 'Огурец — зелёный овощ.', en: 'Cucumber is a vegetable.' } },
        { id: 'hlc3', label: { uz: '🍅 Помидор', ru: '🍅 Помидор', en: '🍅 Помидор' }, basketId: 'veg', explanation: { uz: 'Помидор — овощ.', ru: 'Помидор — овощ.', en: 'Tomato.' } },
        { id: 'hlc4', label: { uz: '🍎 Яблоко', ru: '🍎 Яблоко', en: '🍎 Яблоко' }, basketId: 'fruit', explanation: { uz: 'Яблоко (olma) — фрукт.', ru: 'Яблоко — вкусный фрукт.', en: 'Apple is a fruit.' } },
        { id: 'hlc5', label: { uz: '🍐 Груша', ru: '🍐 Груша', en: '🍐 Груша' }, basketId: 'fruit', explanation: { uz: 'Груша (nok) — фрукт.', ru: 'Груша — сладкий фрукт.', en: 'Pear is a fruit.' } },
        { id: 'hlc6', label: { uz: '🍇 Виноград', ru: '🍇 Виноград', en: '🍇 Виноград' }, basketId: 'fruit', explanation: { uz: 'Виноград (uzum) — меva.', ru: 'Виноград — полезный плод.', en: 'Grapes.' } },
        { id: 'hlc7', label: { uz: '🧥 Пальто', ru: '🧥 Пальто', en: '🧥 Пальто' }, basketId: 'cloth', explanation: { uz: 'Пальто — одежда.', ru: 'Пальто — тёплая одежда.', en: 'Coat is clothing.' } },
        { id: 'hlc8', label: { uz: '🥾 Ботинки', ru: '🥾 Ботинки', en: '🥾 Ботинки' }, basketId: 'cloth', explanation: { uz: 'Ботинки — обувь.', ru: 'Ботинки — тёплая обувь.', en: 'Boots are footwear.' } },
        { id: 'hlc9', label: { uz: '🧢 Шапка', ru: '🧢 Шапка', en: '🧢 Шапка' }, basketId: 'cloth', explanation: { uz: 'Шапка — головной убор.', ru: 'Шапка — одежда для головы.', en: 'Hat.' } },
      ],
    },
    {
      id: 'rg2hl-order',
      type: 'put-in-order',
      title: { uz: 'Режим дня — tartibni tuz!', ru: 'Режим дня — расставь по порядку!', en: 'Order the Daily Routine' },
      instruction: {
        uz: '2-sinf oʻquvchisining kun tartibini tongdan kechgacha tartiblang!',
        ru: 'Расставьте дела школьника от утра до вечера!',
        en: 'Order a student’s daily routine from morning to night!',
      },
      orderPuzzles: [
        {
          id: 'hlo1',
          prompt: { uz: 'Ertalabki kun tartibi (Режим дня):', ru: 'Утренний режим дня:', en: 'Morning routine:' },
          items: [
            { id: 'hl1', label: { uz: '1. Проснуться и сделать зарядку 🤸', ru: '1. Проснуться и сделать зарядку 🤸', en: '1. Wake up & exercise 🤸' } },
            { id: 'hl2', label: { uz: '2. Умыться мылом и почистить зубы 🧼', ru: '2. Умыться мылом и почистить зубы 🧼', en: '2. Wash & brush teeth 🧼' } },
            { id: 'hl3', label: { uz: '3. Позавтракать и пойти в школу 🎒', ru: '3. Позавтракать и пойти в школу 🎒', en: '3. Eat breakfast & go to school 🎒' } },
            { id: 'hl4', label: { uz: '4. Сделать уроки и лечь спать 🌙', ru: '4. Сделать уроки и лечь спать 🌙', en: '4. Do homework & sleep 🌙' } },
          ],
          explanation: { uz: 'Barakalla! Toʻgʻri kun tartibi sogʻliq garovidir!', ru: 'Отлично! Соблюдение режима дня дарит здоровье и бодрость!', en: 'Healthy daily schedule!' },
        },
        {
          id: 'hlo2',
          prompt: { uz: 'Toʻgʻri yuvinish bosqichlari (Умываться):', ru: 'Как правильно умываться:', en: 'Clean washing steps:' },
          items: [
            { id: 'hw1', label: { uz: '1. Открыть воду и намочить руки 💧', ru: '1. Открыть воду и намочить руки 💧', en: '1. Turn on water & wet hands 💧' } },
            { id: 'hw2', label: { uz: '2. Намылить руки мылом 🧼', ru: '2. Намылить руки мылом 🧼', en: '2. Lather with soap 🧼' } },
            { id: 'hw3', label: { uz: '3. Смыть пену и вытереться полотенцем 🧻', ru: '3. Смыть пену и вытереться полотенцем 🧻', en: '3. Rinse & dry with towel 🧻' } },
          ],
          explanation: { uz: 'Чистота — лучшая красота!', ru: 'Чистота — лучшая красота!', en: 'Cleanliness is health!' },
        },
      ],
    },
    {
      id: 'rg2hl-balloon',
      type: 'balloon-pop',
      title: { uz: 'Sharchani yor: Tana aʼzolari va Ranglar', ru: 'Лопни шарик: Здоровье и Цвета', en: 'Balloon pop: Body, Colors & Food' },
      instruction: {
        uz: 'Toʻgʻri javob yozilgan tabiiy sharchani yoring!',
        ru: 'Нажмите на шарик с верным ответом!',
        en: 'Pop the balloon with the matching Russian word!',
      },
      quizQuestions: healthLifeQuiz,
    },
    {
      id: 'rg2hl-tug',
      type: 'tug-of-war',
      title: { uz: 'Arqon tortish: Vitaminlar va Kiyimlar', ru: 'Перетягивание каната: Здоровье', en: 'Tug of war: Health & Routine' },
      instruction: {
        uz: 'Birinchi toʻgʻri javob bergan jamoa arqonni tortadi!',
        ru: 'Кто первый ответит правильно — тянет канат к победе!',
        en: 'First team to tap the right answer pulls the rope!',
      },
      quizQuestions: healthLifeQuiz,
    },
  ],
};
