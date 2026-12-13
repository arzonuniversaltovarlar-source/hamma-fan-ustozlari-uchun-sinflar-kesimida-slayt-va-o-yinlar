import { TopicData } from '../../types/curriculum';

export const galaxiesCometsTopic: TopicData = {
  id: 'astro-galaxies-comets',
  subjectId: 'astronomy',
  grades: [2, 3, 4, 5, 6, 7, 8, 9],
  status: 'ready',
  title: {
    uz: 'Galaktika, Somon Yoʻli va Kometalar',
    ru: 'Галактики, Млечный Путь и Кометы',
    en: 'Galaxies, the Milky Way & Comets',
  },
  subtitle: {
    uz: 'Spiral galaktikalar, yulduzlar toʻdasi, kometaning muz yadrosi va ion dumi',
    ru: 'Строение галактик, Млечный Путь, кометы, астероиды и метеоры',
    en: 'Explore spiral galaxies, our Milky Way, comet tails, asteroids, and meteors',
  },
  keywords: {
    uz: ['galaktika', 'gallaktika', 'somon yoli', 'kometa', 'kameta', 'yulduz', 'astranomiya', 'astronomiya'],
    ru: ['галактика', 'млечный путь', 'комета', 'звёзды', 'астрономия'],
    en: ['galaxy', 'milky way', 'comet', 'andromeda', 'astronomy'],
  },
  slides: [
    {
      id: 'as-gal-s1',
      kind: 'title',
      title: {
        uz: 'Galaktika nima? Somon Yoʻli!',
        ru: 'Что такое галактика? Наш Млечный Путь',
        en: 'What Is a Galaxy? Our Milky Way',
      },
      body: {
        uz: 'Galaktika — tortishish kuchi bilan bogʻlangan milliardlab yulduzlar, gaz, chang va sayyora tizimlarining ulkan orolidir. Quyoshimiz Somon Yoʻli spiral galaktikasida joylashgan.',
        ru: 'Галактика — гигантская система из миллиардов звёзд, газа и космической пыли. Солнце находится в спиральной галактике Млечный Путь.',
        en: 'A galaxy is a massive gravitationally bound island of billions of stars, gas, and dust. Our Sun orbits inside the spiral Milky Way galaxy.',
      },
      highlight: {
        uz: 'Somon Yoʻlida 100–400 milliard atrofida yulduz bor!',
        ru: 'В Млечном Пути около 100–400 миллиардов звёзд!',
        en: 'The Milky Way holds roughly 100–400 billion stars!',
      },
      visual: 'astro-galaxy',
    },
    {
      id: 'as-gal-s2',
      kind: 'explanation',
      title: {
        uz: 'Galaktika turlari va Andromeda',
        ru: 'Типы галактик и Андромеда',
        en: 'Galaxy Shapes & Andromeda',
      },
      body: {
        uz: 'Galaktikalar shakliga koʻra 3 asosiy turga boʻlinadi: Spiral (Somon Yoʻli, Andromeda), Elliptik (yumaloq/oval) va Notoʻgʻri shaklli galaktikalar.',
        ru: 'По форме различают спиральные (Млечный Путь, Андромеда), эллиптические и неправильные галактики.',
        en: 'Galaxies come in three main forms: Spiral (Milky Way, Andromeda), Elliptical, and Irregular galaxies.',
      },
      visual: 'astro-galaxy',
    },
    {
      id: 'as-gal-s3',
      kind: 'example',
      title: {
        uz: 'Kometalar: «Muzli sayohatchilar»',
        ru: 'Кометы: ледяные странники',
        en: 'Comets: Icy Wanderers of Space',
      },
      body: {
        uz: 'Kometa muz, chang va toshdan tashkil topgan yadroga ega. Quyoshga yaqinlashganda muz bugʻlanib koma (gaz qobigʻi) va ikki xil dum (koʻk ion dumi + oqish chang dumi) hosil qiladi.',
        ru: 'Ядро кометы состоит изо льда, пыли и камня. При приближении к Солнцу образуются кома и два хвоста (ионный и пылевой), всегда направленные ОТ Солнца!',
        en: 'A comet’s nucleus of ice and dust vaporizes near the Sun, forming a glowing coma and dual tails (blue ion tail + curved dust tail) always pushed AWAY from the Sun!',
      },
      highlight: {
        uz: 'Kometaning dumi har doim Quyoshga QARAMA-QARSHI tomonga yoʻnaladi!',
        ru: 'Хвост кометы всегда направлен в сторону, противоположную Солнцу!',
        en: 'A comet’s tail ALWAYS points away from the Sun due to solar wind!',
      },
      visual: 'astro-comet',
    },
    {
      id: 'as-gal-s4',
      kind: 'mini-question',
      title: {
        uz: 'Tekshirib koʻring!',
        ru: 'Проверьте себя!',
        en: 'Quick Astronomy Check!',
      },
      body: {
        uz: 'Kometa Quyoshdan uzoqlashib qaytayotganda ham dumi qaysi tomonga qaraydi?',
        ru: 'Куда направлен хвост кометы, когда она удаляется от Солнца?',
        en: 'Which way does a comet’s tail point even as it flies away from the Sun?',
      },
      miniQuestion: {
        question: {
          uz: 'Kometa dumi harakat tomongami yoki Quyoshdan qarama-qarshi tomongami?',
          ru: 'По направлению движения или ОТ Солнца?',
          en: 'Along its motion or AWAY from the Sun?',
        },
        answer: {
          uz: 'Quyoshdan qarama-qarshi tomonga! Chunki quyosh shamoli gaz va changni tashqariga itaradi.',
          ru: 'ОТ Солнца — из-за давления солнечного ветра и света!',
          en: 'AWAY from the Sun, pushed outward by solar radiation and solar wind!',
        },
      },
    },
  ],
  games: [
    {
      id: 'gal-meteor',
      type: 'meteor-blast',
      title: {
        uz: 'Galaktika va Kometa: Meteorit hujumi',
        ru: 'Галактики и Кометы: Метеоритная атака',
        en: 'Galaxies & Comets Meteor Blast',
      },
      instruction: {
        uz: 'Astronomiya savoliga toʻgʻri javob beradigan meteoritni nishonga oling!',
        ru: 'Выберите правильный ответ и сбейте метеорит!',
        en: 'Blast the meteor matching the correct galaxy or comet fact!',
      },
      quizQuestions: [
        {
          id: 'gmq1',
          prompt: { uz: 'Bizning Quyosh tizimimiz qaysi galaktikada joylashgan?', ru: 'В какой галактике находится Солнечная система?', en: 'Which galaxy contains our Solar System?' },
          options: [
            { uz: 'Somon Yoʻli', ru: 'Млечный Путь', en: 'Milky Way' },
            { uz: 'Andromeda', ru: 'Андромеда', en: 'Andromeda' },
            { uz: 'Orion tumanligi', ru: 'Туманность Ориона', en: 'Orion Nebula' },
            { uz: 'Halley', ru: 'Комета Галлея', en: 'Halley’s Comet' },
          ],
          correctIndex: 0,
          explanation: { uz: 'Quyoshimiz Somon Yoʻli (Milky Way) spiral galaktikasida joylashgan.', ru: 'Мы находимся в галактике Млечный Путь.', en: 'Our Solar System resides in the Milky Way.' },
        },
        {
          id: 'gmq2',
          prompt: { uz: 'Kometa yadrosi asosan nimadan iborat?', ru: 'Из чего в основном состоит ядро кометы?', en: 'What is a comet’s nucleus primarily made of?' },
          options: [
            { uz: 'Muz, chang va tosh', ru: 'Лёд, пыль и камень', en: 'Ice, frozen gases & dust' },
            { uz: 'Suyuq temir', ru: 'Жидкое железо', en: 'Liquid iron' },
            { uz: 'Faqat plazma', ru: 'Только плазма', en: 'Pure plasma' },
            { uz: 'Okean suvi', ru: 'Океанская вода', en: 'Liquid ocean' },
          ],
          correctIndex: 0,
          explanation: { uz: 'Kometalar koʻpincha «muz va changdan iborat kosmik qorboʻron» deb ataladi.', ru: 'Ядро кометы состоит изо льда, замёрзших газов и пыли.', en: 'Comet nuclei are icy mixtures of frozen gases, rock, and dust.' },
        },
        {
          id: 'gmq3',
          prompt: { uz: 'Kometa dumi doimo qaysi tomonga yoʻnalgan boʻladi?', ru: 'Куда всегда направлен хвост кометы?', en: 'Which direction does a comet’s tail always point?' },
          options: [
            { uz: 'Quyoshdan qarama-qarshi tomonga', ru: 'От Солнца', en: 'Away from the Sun' },
            { uz: 'Faqat shimolga', ru: 'Всегда на север', en: 'Always North' },
            { uz: 'Yer markaziga', ru: 'К центру Земли', en: 'Toward Earth’s core' },
            { uz: 'Quyosh ichiga', ru: 'Прямо к Солнцу', en: 'Directly toward the Sun' },
          ],
          correctIndex: 0,
          explanation: { uz: 'Quyosh shamoli va nurlanish bosimi kometa dumini Quyoshdan tashqariga yoʻnaltiradi.', ru: 'Солнечный ветер отдувает хвост кометы прочь от Солнца.', en: 'Solar wind pushes the comet’s ionized gas and dust away from the Sun.' },
        },
        {
          id: 'gmq4',
          prompt: { uz: 'Somon Yoʻliga eng yaqin yirik spiral galaktika qaysi?', ru: 'Какая крупная спиральная галактика ближайшая к Млечному Пути?', en: 'What is the nearest major spiral galaxy to the Milky Way?' },
          options: [
            { uz: 'Andromeda (M31)', ru: 'Андромеда (M31)', en: 'Andromeda (M31)' },
            { uz: 'Mars', ru: 'Марс', en: 'Mars' },
            { uz: 'Halley', ru: 'Галлея', en: 'Halley' },
            { uz: 'Saturn', ru: 'Сатурн', en: 'Saturn' },
          ],
          correctIndex: 0,
          explanation: { uz: 'Andromeda galaktikasi taxminan 2,5 million yorugʻlik yili uzoqlikda.', ru: 'Галактика Андромеды находится примерно в 2,5 млн световых лет.', en: 'The Andromeda Galaxy (M31) is ~2.5 million light-years away.' },
        },
        {
          id: 'gmq5',
          prompt: { uz: 'Halley kometasi Quyosh atrofida taxminan necha yilda bir marta qaytadi?', ru: 'Раз в сколько лет комета Галлея возвращается к Солнцу?', en: 'Roughly every how many years does Halley’s Comet return?' },
          options: [
            { uz: '76 yil', ru: '76 лет', en: '76 years' },
            { uz: '1 yil', ru: '1 год', en: '1 year' },
            { uz: '5 yil', ru: '5 лет', en: '5 years' },
            { uz: '500 yil', ru: '500 лет', en: '500 years' },
          ],
          correctIndex: 0,
          explanation: { uz: 'Halley kometasi har 75–76 yilda Quyoshga yaqinlashib, Yerdan koʻrinadi.', ru: 'Комета Галлея появляется примерно каждые 75–76 лет.', en: 'Halley’s Comet completes an orbit roughly every 75–76 years.' },
        },
        {
          id: 'gmq6',
          prompt: { uz: 'Yulduzlar, gaz va chang toʻplangan ulkan tizim nima deyiladi?', ru: 'Гигантская гравитационная система из миллиардов звёзд называется:', en: 'A huge gravitational system of billions of stars and gas is a:' },
          options: [
            { uz: 'Galaktika', ru: 'Галактика', en: 'Galaxy' },
            { uz: 'Asteroid', ru: 'Астероид', en: 'Asteroid' },
            { uz: 'Yoʻldosh', ru: 'Спутник', en: 'Moon' },
            { uz: 'Kometa yadrosi', ru: 'Ядро кометы', en: 'Comet nucleus' },
          ],
          correctIndex: 0,
          explanation: { uz: 'Galaktikalar milliardlab yulduzlar va sayyora tizimlarini oʻz ichiga oladi.', ru: 'Галактика объединяет миллиарды звёзд.', en: 'Galaxies unite billions of stars under gravity.' },
        },
      ],
    },
    {
      id: 'gal-tf',
      type: 'true-false',
      title: {
        uz: 'Koinot haqiqatlari: Toʻgʻrimi yoki Xato?',
        ru: 'Космос: Правда или Миф?',
        en: 'Galaxy & Comet Facts: True or False',
      },
      instruction: {
        uz: 'Astronomiya haqidagi har bir fikrni tekshiring!',
        ru: 'Определите, верны ли космические факты!',
        en: 'Check whether each space statement is True or False!',
      },
      trueFalseItems: [
        { id: 'gtf1', statement: { uz: 'Somon Yoʻli spiral shaklga ega galaktikadir.', ru: 'Млечный Путь — спиральная галактика.', en: 'The Milky Way is a spiral galaxy.' }, isTrue: true, explanation: { uz: 'Toʻgʻri, Somon Yoʻlining spiral yenglari mavjud.', ru: 'Верно, у него есть спиральные рукава.', en: 'True, with swirling spiral arms.' } },
        { id: 'gtf2', statement: { uz: 'Kometalarda umuman muz boʻlmaydi, ular faqat metalldan iborat.', ru: 'Кометы состоят исключительно из раскалённого металла без льда.', en: 'Comets contain no ice and are pure molten metal.' }, isTrue: false, explanation: { uz: 'Notoʻgʻri! Kometalar asosan muz va changdan iborat, Quyoshga yaqinlashganda muz bugʻlanadi.', ru: 'Неверно — ядро комет изо льда и пыли.', en: 'False — comet nuclei are icy and sublimate near the Sun.' } },
        { id: 'gtf3', statement: { uz: 'Kosmik chang zarralari Yer atmosferasida yonib ketsa «uchar yulduz» (meteor) koʻrinadi.', ru: 'Сгорающие в атмосфере космические частицы мы видим как метеоры («падающие звёзды»).', en: 'Meteors appear when tiny space debris burns up in Earth’s atmosphere.' }, isTrue: true, explanation: { uz: 'Toʻgʻri! Bular haqiqiy yulduz emas, atmosferada yonayotgan meteor zarralaridir.', ru: 'Верно! Это метеоры, а не настоящие звёзды.', en: 'True — commonly nicknamed shooting stars.' } },
        { id: 'gtf4', statement: { uz: 'Koinotda faqat bitta galaktika bor — u ham boʻlsa Somon Yoʻli.', ru: 'Во Вселенной существует только одна галактика — Млечный Путь.', en: 'The Milky Way is the only galaxy in the entire universe.' }, isTrue: false, explanation: { uz: 'Koinotda yuz milliardlab turli galaktikalar mavjud!', ru: 'Во Вселенной сотни миллиардов галактик!', en: 'False — astronomers observe hundreds of billions of galaxies!' } },
      ],
    },
    {
      id: 'gal-tug',
      type: 'tug-of-war',
      title: {
        uz: 'Koinot bellashuvi: Arqon tortish',
        ru: 'Космическое перетягивание каната',
        en: 'Space Knowledge Tug of War',
      },
      instruction: {
        uz: 'Galaktikalar va kometalar haqidagi savolga tez javob bering!',
        ru: 'Ответьте быстрее соперников и выиграйте раунд!',
        en: 'Buzz in first with the right galaxy or comet answer!',
      },
      quizQuestions: [
        {
          id: 'gtq1',
          prompt: { uz: 'Kometa Quyoshga yaqinlashganda yadro atrofida hosil boʻladigan yorugʻ gaz buluti:', ru: 'Светящаяся газовая оболочка вокруг ядра кометы называется:', en: 'The glowing gas cloud around a comet’s icy nucleus is the:' },
          options: [
            { uz: 'Koma', ru: 'Кома', en: 'Coma' },
            { uz: 'Krater', ru: 'Кратер', en: 'Crater' },
            { uz: 'Halqa', ru: 'Кольцо', en: 'Ring' },
            { uz: 'Qora tuynuk', ru: 'Чёрная дыра', en: 'Black hole' },
          ],
          correctIndex: 0,
          explanation: { uz: 'Bugʻlangan gaz va chang kometa yadrosi atrofida «koma» hosil qiladi.', ru: 'Это кома — газовая оболочка кометы.', en: 'It is called a coma.' },
        },
        {
          id: 'gtq2',
          prompt: { uz: 'Yorugʻlikning bir yilda bosib oʻtadigan masofasi nima deb ataladi?', ru: 'Как называется расстояние, которое свет проходит за 1 год?', en: 'What unit measures how far light travels in one year?' },
          options: [
            { uz: 'Yorugʻlik yili', ru: 'Световой год', en: 'Light-year' },
            { uz: 'Kilogramm', ru: 'Килограмм', en: 'Kilogram' },
            { uz: 'Dekimetr', ru: 'Дециметр', en: 'Decimeter' },
            { uz: 'Soat', ru: 'Час', en: 'Hour' },
          ],
          correctIndex: 0,
          explanation: { uz: 'Yulduz va galaktikalargacha boʻlgan ulkan masofalar yorugʻlik yilida oʻlchanadi.', ru: 'Световой год — единица космических расстояний.', en: 'Light-years measure interstellar and intergalactic distances.' },
        },
        {
          id: 'gtq3',
          prompt: { uz: 'Mars va Yupiter orbitalari orasida nima joylashgan?', ru: 'Что находится между орбитами Марса и Юпитера?', en: 'What lies between the orbits of Mars and Jupiter?' },
          options: [
            { uz: 'Asteroidlar kamarining asosiy qismi', ru: 'Главный пояс астероидов', en: 'The Main Asteroid Belt' },
            { uz: 'Andromeda galaktikasi', ru: 'Галактика Андромеда', en: 'Andromeda Galaxy' },
            { uz: 'Venera sayyorasi', ru: 'Планета Венера', en: 'Planet Venus' },
            { uz: 'Shimoliy qutb', ru: 'Северный полюс', en: 'North Pole' },
          ],
          correctIndex: 0,
          explanation: { uz: 'Mars va Yupiter orasida minglab tosh va metall asteroidlar kamar holida aylanadi.', ru: 'Между Марсом и Юпитером расположен Главный пояс астероидов.', en: 'Thousands of rocky bodies orbit in the Asteroid Belt between Mars and Jupiter.' },
        },
        {
          id: 'gtq4',
          prompt: { uz: 'Oʻzbekistonlik buyuk astronom va Samarqand rasadxonasi asoschisi kim?', ru: 'Великий астроном, построивший знаменитую обсерваторию в Самарканде:', en: 'Who built the famous 15th-century observatory in Samarkand?' },
          options: [
            { uz: 'Mirzo Ulugʻbek', ru: 'Мирзо Улугбек', en: 'Mirzo Ulugbek' },
            { uz: 'Isaak Nyuton', ru: 'Исаак Ньютон', en: 'Isaac Newton' },
            { uz: 'Yuriy Gagarin', ru: 'Юрий Гагарин', en: 'Yuri Gagarin' },
            { uz: 'Galiley', ru: 'Галилей', en: 'Galileo' },
          ],
          correctIndex: 0,
          explanation: { uz: 'Mirzo Ulugʻbek 1018 ta yulduz jadvali — «Ziji jadidi Koʻragoniy»ni tuzgan!', ru: 'Мирзо Улугбек составил звёздный каталог «Зидж Улугбека» с 1018 звёздами!', en: 'Mirzo Ulugbek catalogued 1,018 stars with remarkable precision in Samarkand!' },
        },
      ],
    },
  ],
};
