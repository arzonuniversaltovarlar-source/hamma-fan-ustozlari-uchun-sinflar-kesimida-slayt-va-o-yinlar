import { TopicData } from '../../types/curriculum';

export const solarSystemPlanetsTopic: TopicData = {
  id: 'astro-solar-system',
  subjectId: 'astronomy',
  grades: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  status: 'ready',
  title: {
    uz: 'Quyosh tizimi va sayyoralar tartibi',
    ru: 'Солнечная система и порядок планет',
    en: 'The Solar System & Planetary Order',
  },
  subtitle: {
    uz: 'Merkuriy, Venera, Yer, Mars, Yupiter, Saturn, Uran va Neptunni ketma-ketlikda joylashtirish',
    ru: 'Расположение 8 планет от Солнца, планеты земной группы и газовые гиганты',
    en: 'Order all 8 planets from the Sun and compare rocky worlds with gas & ice giants',
  },
  keywords: {
    uz: ['sayyora', 'quyosh tizimi', 'merkuriy', 'venera', 'yer', 'mars', 'yupiter', 'saturn', 'uran', 'neptun', 'astranomiya', 'astronomiya'],
    ru: ['планеты', 'солнечная система', 'меркурий', 'венера', 'земля', 'марс', 'юпитер', 'сатурн', 'уран', 'нептун'],
    en: ['solar system', 'planets', 'mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune'],
  },
  slides: [
    {
      id: 'as-sol-s1',
      kind: 'title',
      title: {
        uz: 'Quyosh tizimiga sayohat',
        ru: 'Путешествие по Солнечной системе',
        en: 'Journey Through Our Solar System',
      },
      body: {
        uz: 'Quyosh — tizimimiz markazidagi ulkan yulduz. Uning atrofida 8 ta sayyora oʻz orbitalarida aylanadi: 4 ta tosh sayyora va 4 ta gigant sayyora.',
        ru: 'Солнце — звезда в центре нашей системы. Вокруг него по орбитам вращаются 8 планет: 4 каменистые внутренние и 4 внешние планеты-гиганты.',
        en: 'The Sun sits at the center of our solar system, orbited by 8 planets: 4 rocky terrestrial worlds and 4 outer giants.',
      },
      visual: 'astro-solar-system',
    },
    {
      id: 'as-sol-s2',
      kind: 'explanation',
      title: {
        uz: 'Ichki tosh sayyoralar (1–4)',
        ru: 'Внутренние каменистые планеты (1–4)',
        en: 'Inner Terrestrial Planets (1–4)',
      },
      body: {
        uz: '1) Merkuriy — Quyoshga eng yaqin va eng kichik sayyora. 2) Venera — eng issiq sayyora. 3) Yer — hayot va suv mavjud sayyora. 4) Mars — temir oksidli «Qizil sayyora».',
        ru: '1) Меркурий — ближайшая к Солнцу. 2) Венера — самая горячая. 3) Земля — наш дом с водой и атмосферой. 4) Марс — Красная планета.',
        en: '1) Mercury (closest & smallest), 2) Venus (hottest dense atmosphere), 3) Earth (liquid water & life), 4) Mars (iron-oxide Red Planet).',
      },
      highlight: {
        uz: 'Merkuriy → Venera → Yer → Mars',
        ru: 'Меркурий → Венера → Земля → Марс',
        en: 'Mercury → Venus → Earth → Mars',
      },
      visual: 'astro-solar-system',
    },
    {
      id: 'as-sol-s3',
      kind: 'example',
      title: {
        uz: 'Tashqi gigant sayyoralar (5–8)',
        ru: 'Внешние планеты-гиганты (5–8)',
        en: 'Outer Gas & Ice Giants (5–8)',
      },
      body: {
        uz: '5) Yupiter — eng ulkan gaz giganti (Buyuk Qizil Dogʻ). 6) Saturn — muz va toshlardan iborat halqalari bilan mashhur. 7) Uran — yonboshlab aylanadigan muz giganti. 8) Neptun — eng uzoq koʻk sayyora.',
        ru: '5) Юпитер — крупнейшая планета. 6) Сатурн — со знаменитой системой колец. 7) Уран и 8) Нептун — ледяные гиганты на окраине системы.',
        en: '5) Jupiter (largest planet), 6) Saturn (iconic icy ring system), 7) Uranus (tilted ice giant), 8) Neptune (outermost deep-blue wind giant).',
      },
      highlight: {
        uz: 'Yupiter → Saturn → Uran → Neptun',
        ru: 'Юпитер → Сатурн → Уран → Нептун',
        en: 'Jupiter → Saturn → Uranus → Neptune',
      },
      visual: 'astro-solar-system',
    },
    {
      id: 'as-sol-s4',
      kind: 'mini-question',
      title: {
        uz: 'Koinot savoli!',
        ru: 'Космический вопрос!',
        en: 'Space Check!',
      },
      body: {
        uz: 'Mars va Saturn sayyoralari orasida qaysi eng katta sayyora joylashgan?',
        ru: 'Какая самая большая планета находится между Марсом и Сатурном?',
        en: 'Which largest planet orbits between Mars and Saturn?',
      },
      miniQuestion: {
        question: {
          uz: 'Quyoshdan 5-sayyora va Quyosh tizimidagi eng ulkan sayyora qaysi?',
          ru: 'Назовите 5-ю и крупнейшую планету Солнечной системы:',
          en: 'Name the 5th and largest planet from the Sun:',
        },
        answer: {
          uz: 'Yupiter! U Yerdan diametri boʻyicha taxminan 11 marta katta.',
          ru: 'Юпитер! Его диаметр примерно в 11 раз больше земного.',
          en: 'Jupiter! Its diameter is roughly 11 times wider than Earth.',
        },
      },
    },
  ],
  games: [
    {
      id: 'sol-planet-order',
      type: 'planet-order',
      title: {
        uz: 'Sayyoralarni ketma-ket joylashtiring',
        ru: 'Расставьте планеты по порядку',
        en: 'Arrange the Planets in Sequence',
      },
      instruction: {
        uz: 'Sayyoralarni Quyoshdan uzoqlashish tartibi (va oʻlchami) boʻyicha orbitalarga joylashtiring!',
        ru: 'Разместите планеты по орбитам от Солнца в правильной последовательности!',
        en: 'Tap celestial bodies to arrange them in true astronomical sequence!',
      },
      planetOrderPuzzles: [
        {
          id: 'po-all-8',
          prompt: {
            uz: 'Quyoshdan boshlab 8 ta sayyorani ketma-ket joylashtiring (1 → 8):',
            ru: 'Расположите все 8 планет от Солнца по порядку (1 → 8):',
            en: 'Order all 8 planets starting closest to the Sun (1 → 8):',
          },
          items: [
            { id: 'mer', name: { uz: 'Merkuriy', ru: 'Меркурий', en: 'Mercury' }, subtitle: { uz: '1-sayyora', ru: '1-я от Солнца', en: '1st planet' }, diameterKm: '4 879 km', distanceLabel: '0.39 AU', kind: 'rocky', visualId: 'mercury' },
            { id: 'ven', name: { uz: 'Venera', ru: 'Венера', en: 'Venus' }, subtitle: { uz: 'Eng issiq', ru: 'Самая горячая', en: 'Hottest world' }, diameterKm: '12 104 km', distanceLabel: '0.72 AU', kind: 'rocky', visualId: 'venus' },
            { id: 'ear', name: { uz: 'Yer', ru: 'Земля', en: 'Earth' }, subtitle: { uz: 'Hayot sayyorasi', ru: 'Наш дом', en: 'Our home' }, diameterKm: '12 742 km', distanceLabel: '1.00 AU', kind: 'rocky', visualId: 'earth' },
            { id: 'mar', name: { uz: 'Mars', ru: 'Марс', en: 'Mars' }, subtitle: { uz: 'Qizil sayyora', ru: 'Красная планета', en: 'Red planet' }, diameterKm: '6 779 km', distanceLabel: '1.52 AU', kind: 'rocky', visualId: 'mars' },
            { id: 'jup', name: { uz: 'Yupiter', ru: 'Юпитер', en: 'Jupiter' }, subtitle: { uz: 'Eng katta gigant', ru: 'Крупнейшая', en: 'Largest giant' }, diameterKm: '139 820 km', distanceLabel: '5.20 AU', kind: 'gas', visualId: 'jupiter' },
            { id: 'sat', name: { uz: 'Saturn', ru: 'Сатурн', en: 'Saturn' }, subtitle: { uz: 'Halqali gigant', ru: 'Кольца изо льда', en: 'Ringed giant' }, diameterKm: '116 460 km', distanceLabel: '9.54 AU', kind: 'gas', visualId: 'saturn' },
            { id: 'ura', name: { uz: 'Uran', ru: 'Уран', en: 'Uranus' }, subtitle: { uz: 'Muz giganti', ru: 'Ледяной гигант', en: 'Ice giant' }, diameterKm: '50 724 km', distanceLabel: '19.2 AU', kind: 'ice', visualId: 'uranus' },
            { id: 'nep', name: { uz: 'Neptun', ru: 'Нептун', en: 'Neptune' }, subtitle: { uz: 'Eng uzoq sayyora', ru: 'Самая далёкая', en: 'Outermost world' }, diameterKm: '49 244 km', distanceLabel: '30.1 AU', kind: 'ice', visualId: 'neptune' },
          ],
          explanation: {
            uz: 'Toʻgʻri tartib: Merkuriy, Venera, Yer, Mars, Yupiter, Saturn, Uran, Neptun!',
            ru: 'Верно: Меркурий, Венера, Земля, Марс, Юпитер, Сатурн, Уран, Нептун!',
            en: 'Exact sequence: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune!',
          },
          hint: {
            uz: 'Avval 4 ta tosh sayyora (Merkuriy→Mars), soʻng 4 ta gigant (Yupiter→Neptun).',
            ru: 'Сначала 4 каменистые (Меркурий→Марс), затем 4 гиганта (Юпитер→Нептун).',
            en: 'First the 4 rocky planets (Mercury–Mars), then the 4 outer giants (Jupiter–Neptune).',
          },
        },
        {
          id: 'po-size',
          prompt: {
            uz: 'Sayyoralarni oʻlchami boʻyicha KICHIKDAN KATTAGA tartiblang:',
            ru: 'Расположите планеты от МЕНЬШЕЙ к БОЛЬШЕЙ по размеру:',
            en: 'Order these celestial bodies from SMALLEST to LARGEST diameter:',
          },
          items: [
            { id: 'sz-mer', name: { uz: 'Merkuriy', ru: 'Меркурий', en: 'Mercury' }, subtitle: { uz: '4 879 km', ru: '4 879 км', en: '4,879 km' }, diameterKm: '4 879 km', distanceLabel: 'Ø 4.9k km', kind: 'rocky', visualId: 'mercury' },
            { id: 'sz-mar', name: { uz: 'Mars', ru: 'Марс', en: 'Mars' }, subtitle: { uz: '6 779 km', ru: '6 779 км', en: '6,779 km' }, diameterKm: '6 779 km', distanceLabel: 'Ø 6.8k km', kind: 'rocky', visualId: 'mars' },
            { id: 'sz-ear', name: { uz: 'Yer', ru: 'Земля', en: 'Earth' }, subtitle: { uz: '12 742 km', ru: '12 742 км', en: '12,742 km' }, diameterKm: '12 742 km', distanceLabel: 'Ø 12.7k km', kind: 'rocky', visualId: 'earth' },
            { id: 'sz-nep', name: { uz: 'Neptun', ru: 'Нептун', en: 'Neptune' }, subtitle: { uz: '49 244 km', ru: '49 244 км', en: '49,244 km' }, diameterKm: '49 244 km', distanceLabel: 'Ø 49k km', kind: 'ice', visualId: 'neptune' },
            { id: 'sz-sat', name: { uz: 'Saturn', ru: 'Сатурн', en: 'Saturn' }, subtitle: { uz: '116 460 km', ru: '116 460 км', en: '116,460 km' }, diameterKm: '116 460 km', distanceLabel: 'Ø 116k km', kind: 'gas', visualId: 'saturn' },
            { id: 'sz-jup', name: { uz: 'Yupiter', ru: 'Юпитер', en: 'Jupiter' }, subtitle: { uz: '139 820 km', ru: '139 820 км', en: '139,820 km' }, diameterKm: '139 820 km', distanceLabel: 'Ø 140k km', kind: 'gas', visualId: 'jupiter' },
          ],
          explanation: {
            uz: 'Merkuriy (eng kichik) < Mars < Yer < Neptun < Saturn < Yupiter (eng katta)!',
            ru: 'Меркурий < Марс < Земля < Нептун < Сатурн < Юпитер!',
            en: 'Mercury < Mars < Earth < Neptune < Saturn < Jupiter!',
          },
          hint: {
            uz: 'Merkuriy eng kichigi, Mars Yerdan kichik, Yupiter esa barchasidan katta!',
            ru: 'Меркурий меньше Марса, Марс меньше Земли, а Юпитер больше всех!',
            en: 'Mercury is smallest, Mars is about half of Earth, and Jupiter tops them all!',
          },
        },
        {
          id: 'po-outer-comet',
          prompt: {
            uz: 'Quyoshdan tashqi fazoga qarab joylashtiring (Quyosh → Yer → Oy → Yupiter → Halley kometasi):',
            ru: 'От Солнца к дальним окраинам: Солнце → Земля → Сатурн → Нептун → Комета:',
            en: 'Arrange from our star outward (Sun → Earth → Mars → Saturn → Outer Comet):',
          },
          items: [
            { id: 'oc-sun', name: { uz: 'Quyosh', ru: 'Солнце', en: 'Sun' }, subtitle: { uz: 'Markaziy yulduz', ru: 'Звезда', en: 'Star center' }, diameterKm: '1.39M km', distanceLabel: '0 AU', kind: 'rocky', visualId: 'sun' },
            { id: 'oc-ear', name: { uz: 'Yer', ru: 'Земля', en: 'Earth' }, subtitle: { uz: '3-sayyora', ru: '3-я орбита', en: '1 AU orbit' }, diameterKm: '12 742 km', distanceLabel: '1.0 AU', kind: 'rocky', visualId: 'earth' },
            { id: 'oc-mar', name: { uz: 'Mars', ru: 'Марс', en: 'Mars' }, subtitle: { uz: '4-sayyora', ru: '4-я орбита', en: '1.5 AU orbit' }, diameterKm: '6 779 km', distanceLabel: '1.5 AU', kind: 'rocky', visualId: 'mars' },
            { id: 'oc-sat', name: { uz: 'Saturn', ru: 'Сатурн', en: 'Saturn' }, subtitle: { uz: '6-sayyora', ru: '6-я орбита', en: '9.5 AU orbit' }, diameterKm: '116 460 km', distanceLabel: '9.5 AU', kind: 'gas', visualId: 'saturn' },
            { id: 'oc-com', name: { uz: 'Halley kometasi', ru: 'Комета Галлея', en: 'Halley’s Comet' }, subtitle: { uz: 'Uzoq choʻziq orbita', ru: 'Вытянутая орбита', en: 'Eccentric orbit' }, diameterKm: '11 km', distanceLabel: '35 AU max', kind: 'comet', visualId: 'comet' },
          ],
          explanation: {
            uz: 'Kometalar quyosh tizimining chekkasidan (35 AU gacha) choʻziq orbita boʻylab Quyoshga yaqinlashadi.',
            ru: 'Кометы прилетают с далёких окраин Солнечной системы по вытянутым орбитам.',
            en: 'Comets travel on elongated orbits stretching out past the outer giant planets!',
          },
          hint: {
            uz: 'Quyosh markazda, Yer 1 AU da, Mars 1.5 AU da, Saturn 9.5 AU da, kometa esa uzoq chekkagacha boradi.',
            ru: 'Солнце в центре → Земля → Марс → Сатурн → далёкая орбита кометы.',
            en: 'Sun at center, then Earth, Mars, Saturn, and the elongated outer comet orbit.',
          },
        },
      ],
    },
    {
      id: 'sol-sort',
      type: 'drag-sort',
      title: {
        uz: 'Tosh sayyorami yoki Gigant sayyora?',
        ru: 'Каменистая планета или Гигант?',
        en: 'Sort Rocky vs. Giant Planets',
      },
      instruction: {
        uz: 'Sayyoralarni tarkibiga koʻra ikkita savatchaga ajrating!',
        ru: 'Разделите планеты на земную группу и планеты-гиганты!',
        en: 'Classify planets into Rocky Inner Worlds or Gas/Ice Giants!',
      },
      baskets: [
        { id: 'rocky', label: { uz: 'Tosh sayyoralar (1–4)', ru: 'Земная группа (1–4)', en: 'Rocky Planets (1–4)' }, color: '#D97706' },
        { id: 'giant', label: { uz: 'Gigant sayyoralar (5–8)', ru: 'Планеты-гиганты (5–8)', en: 'Gas & Ice Giants (5–8)' }, color: '#2563EB' },
      ],
      sortCards: [
        { id: 'ps1', label: { uz: 'Merkuriy', ru: 'Меркурий', en: 'Mercury' }, basketId: 'rocky', explanation: { uz: 'Qattiq tosh va temir yadroli 1-sayyora.', ru: 'Каменистая внутренняя планета.', en: 'Innermost rocky planet.' } },
        { id: 'ps2', label: { uz: 'Venera', ru: 'Венера', en: 'Venus' }, basketId: 'rocky', explanation: { uz: 'Qattiq vulqonli sirtga ega 2-sayyora.', ru: 'Планета земной группы.', en: 'Rocky terrestrial planet.' } },
        { id: 'ps3', label: { uz: 'Yer', ru: 'Земля', en: 'Earth' }, basketId: 'rocky', explanation: { uz: 'Tosh qobiqli va suvli 3-sayyora.', ru: 'Планета земной группы.', en: 'Rocky terrestrial planet.' } },
        { id: 'ps4', label: { uz: 'Mars', ru: 'Марс', en: 'Mars' }, basketId: 'rocky', explanation: { uz: 'Temir oksidli tosh sirtga ega 4-sayyora.', ru: 'Каменистая Красная планета.', en: 'Rocky Red Planet.' } },
        { id: 'ps5', label: { uz: 'Yupiter', ru: 'Юпитер', en: 'Jupiter' }, basketId: 'giant', explanation: { uz: 'Vodorod va geliydan iborat eng katta gaz giganti.', ru: 'Крупнейший газовый гигант.', en: 'Largest gas giant.' } },
        { id: 'ps6', label: { uz: 'Saturn', ru: 'Сатурн', en: 'Saturn' }, basketId: 'giant', explanation: { uz: 'Muz halqali gaz giganti.', ru: 'Газовый гигант с кольцами.', en: 'Ringed gas giant.' } },
        { id: 'ps7', label: { uz: 'Uran', ru: 'Уран', en: 'Uranus' }, basketId: 'giant', explanation: { uz: 'Yonboshlab aylanadigan muz giganti.', ru: 'Ледяной гигант.', en: 'Tilted ice giant.' } },
        { id: 'ps8', label: { uz: 'Neptun', ru: 'Нептун', en: 'Neptune' }, basketId: 'giant', explanation: { uz: 'Kuchli shamolli uzoq muz giganti.', ru: 'Дальний ледяной гигант.', en: 'Outermost ice giant.' } },
      ],
    },
    {
      id: 'sol-pairs',
      type: 'match-pairs',
      title: {
        uz: 'Sayyora va uning xususiyati',
        ru: 'Планета и её особенность',
        en: 'Match Planet to Key Feature',
      },
      instruction: {
        uz: 'Har bir sayyorani oʻzining noyob xususiyati bilan bogʻlang!',
        ru: 'Соедините планету с её главным признаком!',
        en: 'Match each planet with its defining characteristic!',
      },
      pairs: [
        { id: 'sp1', left: { uz: 'Merkuriy', ru: 'Меркурий', en: 'Mercury' }, right: { uz: 'Quyoshga eng yaqin sayyora', ru: 'Ближайшая к Солнцу', en: 'Closest to the Sun' } },
        { id: 'sp2', left: { uz: 'Venera', ru: 'Венера', en: 'Venus' }, right: { uz: 'Eng issiq atmosfera (+465 °C)', ru: 'Самая горячая атмосфера', en: 'Hottest atmosphere' } },
        { id: 'sp3', left: { uz: 'Mars', ru: 'Марс', en: 'Mars' }, right: { uz: 'Olimp togʻi va qizil qum', ru: 'Гора Олимп и красный грунт', en: 'Red soil & Olympus Mons' } },
        { id: 'sp4', left: { uz: 'Yupiter', ru: 'Юпитер', en: 'Jupiter' }, right: { uz: 'Buyuk Qizil Dogʻ va eng katta', ru: 'Большое Красное Пятно', en: 'Largest planet & Red Spot' } },
        { id: 'sp5', left: { uz: 'Saturn', ru: 'Сатурн', en: 'Saturn' }, right: { uz: 'Yorqin muz va tosh halqalari', ru: 'Яркие ледяные кольца', en: 'Spectacular ice rings' } },
        { id: 'sp6', left: { uz: 'Neptun', ru: 'Нептун', en: 'Neptune' }, right: { uz: 'Quyoshdan 8-sayyora', ru: '8-я планета от Солнца', en: '8th & farthest planet' } },
      ],
    },
  ],
};
