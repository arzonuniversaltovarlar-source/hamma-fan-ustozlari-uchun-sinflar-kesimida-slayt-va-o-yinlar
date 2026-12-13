import { QuizQuestion, TopicData } from '../../types/curriculum';

const fairyTalesQuizQuestions: QuizQuestion[] = [
  {
    id: 'ftq1',
    prompt: { uz: 'Zumrad kampirning uyida qanday ish qildi?', ru: 'Как вела себя Зумрад у бабушки?', en: 'How did Zumrad behave at the old woman’s cottage?' },
    options: [{ uz: 'Mehnat qilib uyni tozaladi', ru: 'Трудилась и наводила порядок', en: 'She worked kindly and cleaned' }, { uz: 'Hech narsa qilmadi', ru: 'Ничего не делала', en: 'She did nothing' }, { uz: 'Qochib ketdi', ru: 'Убежала сразу', en: 'She ran away' }, { uz: 'Uxlab qoldi', ru: 'Только спала', en: 'She only slept' }],
    correctIndex: 0,
    explanation: { uz: 'Zumrad har bir ishni mehr bilan bajargan.', ru: 'Зумрад была трудолюбивой и доброй.', en: 'Zumrad worked hard and helped warmly.' },
  },
  {
    id: 'ftq2',
    prompt: { uz: '«Sholgʻom» ertagida oxirgi boʻlib kim yordamga keldi?', ru: 'Кто пришёл последним на помощь в сказке «Репка»?', en: 'Who came last to help pull the giant turnip?' },
    options: [{ uz: 'Sichqoncha', ru: 'Мышка', en: 'The mouse' }, { uz: 'Fil', ru: 'Слон', en: 'An elephant' }, { uz: 'Sher', ru: 'Лев', en: 'A lion' }, { uz: 'Tulki', ru: 'Лиса', en: 'A fox' }],
    correctIndex: 0,
    explanation: { uz: 'Eng kichik sichqoncha birlashganda katta kuchga aylandi!', ru: 'Маленькая мышка помогла вытянуть репку.', en: 'The tiny mouse added the final pull!' },
  },
  {
    id: 'ftq3',
    prompt: { uz: '«Ur toʻqmoq» ertagida bobo nechta sehrli narsa oladi?', ru: 'Сколько волшебных предметов получил дед в «Ур токмок»?', en: 'How many magic items does the grandfather receive in "Ur toʻqmoq"?' },
    options: [{ uz: '3 ta (dasturxon, qoʻy, toʻqmoq)', ru: '3 (скатерть, баран, дубинка)', en: '3 (tablecloth, ram, stick)' }, { uz: '1 ta', ru: '1', en: '1' }, { uz: '10 ta', ru: '10', en: '10' }, { uz: 'Hech qancha', ru: 'Ни одного', en: 'None' }],
    correctIndex: 0,
    explanation: { uz: 'Ochil dasturxon, oltin beruvchi qoʻy va ur toʻqmoq!', ru: 'Скатерть-самобранка, золотой баран и волшебная дубинка.', en: 'Magic tablecloth, golden ram, and magic stick.' },
  },
  {
    id: 'ftq4',
    prompt: { uz: 'Ertaklar odatda qanday soʻzlar bilan boshlanadi?', ru: 'С каких слов обычно начинаются сказки?', en: 'How do fairy tales usually begin?' },
    options: [{ uz: 'Bir bor ekan, bir yoʻq ekan...', ru: 'Жили-были...', en: 'Once upon a time...' }, { uz: 'Diqqat, yangiliklar...', ru: 'Внимание, новости...', en: 'Breaking news...' }, { uz: 'Bugun darsimiz...', ru: 'Сегодняшний урок...', en: 'Today in class...' }, { uz: 'Xayr, salomat boʻling', ru: 'До свидания', en: 'Goodbye everyone' }],
    correctIndex: 0,
    explanation: { uz: '«Bir bor ekan, bir yoʻq ekan» — ertak boshlanmasi.', ru: '«Жили-были...» — традиционный зачин сказок.', en: '"Once upon a time" is the classic opening.' },
  },
  {
    id: 'ftq5',
    prompt: { uz: 'Qaysi ertakda qizaloq oʻz tuflisini ballda unutib qoldiradi?', ru: 'В какой сказке девушка потеряла туфельку на балу?', en: 'In which story does the heroine lose her slipper at the ball?' },
    options: [{ uz: 'Zolushka', ru: 'Золушка', en: 'Cinderella' }, { uz: 'Boʻgʻirsoq', ru: 'Колобок', en: 'Kolobok' }, { uz: 'Sholgʻom', ru: 'Репка', en: 'The Turnip' }, { uz: 'Uch choʻchqacha', ru: 'Три поросёнка', en: 'Three Little Pigs' }],
    correctIndex: 0,
    explanation: { uz: 'Zolushka shisha tuflisini saroy zinapoyasida qoldiradi.', ru: 'Золушка потеряла хрустальную туфельку.', en: 'Cinderella left her glass slipper on the stairs.' },
  },
  {
    id: 'ftq6',
    prompt: { uz: '«Uch choʻchqacha» ertagida qaysi uy eng mustahkam edi?', ru: 'Какой домик был самым прочным в сказке «Три поросёнка»?', en: 'Which house was the strongest in "The Three Little Pigs"?' },
    options: [{ uz: 'Gʻishtli uy', ru: 'Кирпичный дом', en: 'The brick house' }, { uz: 'Somonli uy', ru: 'Соломенный дом', en: 'The straw house' }, { uz: 'Shoxli uy', ru: 'Дом из веток', en: 'The stick house' }, { uz: 'Qogʻozli uy', ru: 'Бумажный дом', en: 'The paper house' }],
    correctIndex: 0,
    explanation: { uz: 'Naf-Naf qurgan gʻishtli uyni boʻri puflab yiqita olmadi.', ru: 'Кирпичный дом Наф-Нафа устоял против волка.', en: 'The brick house withstood the wolf!' },
  },
  {
    id: 'ftq7',
    prompt: { uz: 'Xalq ertaklari kimlar tomonidan yaratilgan?', ru: 'Кем созданы народные сказки?', en: 'Who created folk fairy tales?' },
    options: [{ uz: 'Xalq ogʻzaki ijodi orqali avloddan avlodga', ru: 'Народом и передавались из уст в уста', en: 'By ordinary people passed down over generations' }, { uz: 'Robotlar tomonidan', ru: 'Роботами', en: 'By robots' }, { uz: 'Kecha internetda', ru: 'Вчера в интернете', en: 'Yesterday online' }, { uz: 'Faqat 1 ta shoir', ru: 'Только одним поэтом', en: 'Only one poet' }],
    correctIndex: 0,
    explanation: { uz: 'Xalq ertaklarini ota-bobolarimiz ogʻzaki aytib kelishgan.', ru: 'Народные сказки передавались из поколения в поколение.', en: 'Folk tales are shared orally across generations.' },
  },
  {
    id: 'ftq8',
    prompt: { uz: 'Ertaklar bizga nimani oʻrgatadi?', ru: 'Чему учат нас сказки?', en: 'What do fairy tales teach us?' },
    options: [{ uz: 'Yaxshilik, doʻstlik va halollikni', ru: 'Доброте, дружбе и честности', en: 'Kindness, friendship, and honesty' }, { uz: 'Dangasalikni', ru: 'Лени', en: 'Laziness' }, { uz: 'Yolgʻonchilikni', ru: 'Обману', en: 'Dishonesty' }, { uz: 'Xafalikni', ru: 'Грусти', en: 'Sadness' }],
    correctIndex: 0,
    explanation: { uz: 'Har bir ertak yaxshi fazilatlarni ulugʻlaydi.', ru: 'Сказки всегда поддерживают добрые поступки.', en: 'Fairy tales celebrate good values.' },
  },
];

export const fairyTalesTopic: TopicData = {
  id: 'reading-fairy-tales',
  subjectId: 'reading',
  grades: [0, 1, 2, 3, 4],
  status: 'ready',
  title: {
    uz: 'Xalq ertaklari',
    ru: 'Народные сказки',
    en: 'Folk Fairy Tales',
  },
  subtitle: {
    uz: 'Mehribonlik, donolik va doʻstlik haqidagi ertaklar',
    ru: 'Сказки о доброте, мудрости и дружбе',
    en: 'Stories about kindness, wisdom, and friendship',
  },
  keywords: {
    uz: ['ertak', 'ertaklar', 'zumrad', 'qimmat', 'ur toʻqmoq', 'oʻqish', 'adabiyot'],
    ru: ['сказки', 'чтение', 'колобок', 'зумрад', 'народные'],
    en: ['fairy tales', 'reading', 'stories', 'folk', 'literature'],
  },
  slides: [
    {
      id: 'ft-s1',
      kind: 'title',
      title: { uz: 'Xalq ertaklari', ru: 'Народные сказки', en: 'Folk Fairy Tales' },
      body: {
        uz: 'Ertaklar bizni yaxshilikka, halollikka va jasoratga oʻrgatadi.',
        ru: 'Сказки учат нас доброте, честности и смелости.',
        en: 'Fairy tales teach us kindness, honesty, and courage.',
      },
      visual: 'fairy-tale-book',
    },
    {
      id: 'ft-s2',
      kind: 'goal',
      title: { uz: 'Dars maqsadi', ru: 'Цель урока', en: 'Learning goal' },
      body: {
        uz: 'Ertak qahramonlarini tanish va voqealar ketma-ketligini toʻgʻri tuzish.',
        ru: 'Узнать героев сказок и научиться выстраивать порядок событий.',
        en: 'Recognize classic characters and sequence story events.',
      },
      visual: 'fairy-tale-book',
    },
    {
      id: 'ft-s3',
      kind: 'explanation',
      title: { uz: 'Ertakning 3 qismi', ru: '3 части сказки', en: '3 parts of a fairy tale' },
      body: {
        uz: 'Har bir ertak boshlanishi («Bir bor ekan...»), asosiy voqealar va xulosa bilan tugaydi.',
        ru: 'Каждая сказка имеет зачин («Жили-были...»), основное действие и концовку.',
        en: 'Every fairy tale has a beginning ("Once upon a time..."), a middle adventure, and an ending.',
      },
      visual: 'fairy-tale-book',
    },
    {
      id: 'ft-s4',
      kind: 'example',
      title: { uz: '«Zumrad va Qimmat» sabogʻi', ru: 'Урок сказки «Зумрад и Киммат»', en: 'Lesson of "Zumrad and Qimmat"' },
      body: {
        uz: 'Mehnatsevar va xushmuomala Zumrad barcha qiyinchiliklarni yengadi, chunki u hammaga yaxshilik qiladi.',
        ru: 'Трудолюбивая и вежливая Зумрад преодолевает трудности благодаря доброму сердцу.',
        en: 'Hardworking and kind Zumrad overcomes challenges because she helps everyone along the way.',
      },
      visual: 'fairy-tale-book',
    },
    {
      id: 'ft-s5',
      kind: 'fact',
      title: { uz: 'Qiziqarli fakt', ru: 'Интересный факт', en: 'Interesting fact' },
      body: {
        uz: 'Koʻp xalq ertaklarida «3» raqami tez-tez uchraydi: 3 ta tilak, 3 ta sinov yoki 3 ta ogʻa-ini.',
        ru: 'Во многих сказках часто встречается число «3»: 3 желания, 3 испытания или 3 брата.',
        en: 'The number 3 appears in folk tales worldwide: 3 wishes, 3 trials, or 3 siblings.',
      },
      visual: 'fairy-tale-book',
    },
    {
      id: 'ft-s6',
      kind: 'mini-question',
      title: { uz: 'Mini savol', ru: 'Мини-вопрос', en: 'Mini question' },
      body: {
        uz: '«Ur toʻqmoq» ertagida sehrli buyumlar boboga kim tomonidan berilgan edi?',
        ru: 'Кто подарил дедушке волшебные вещи в сказке «Ур токмок»?',
        en: 'Who gave the grandfather magical gifts in "Ur toʻqmoq"?',
      },
      miniQuestion: {
        question: { uz: 'Qaysi qush boboga yordam berdi?', ru: 'Какая птица помогла дедушке?', en: 'Which bird helped the grandfather?' },
        answer: { uz: 'Turna (bobo uni davolagani uchun)!', ru: 'Журавль (в благодарность за помощь)!', en: 'The crane (because the grandfather healed it)!' },
      },
      visual: 'fairy-tale-book',
    },
    {
      id: 'ft-s7',
      kind: 'summary',
      title: { uz: 'Xulosa', ru: 'Итог', en: 'Summary' },
      body: {
        uz: 'Ertaklarda yaxshilik doim gʻalaba qozonadi. Endi oʻyinlarda qahramonlarni topaylik!',
        ru: 'В сказках добро всегда побеждает. Давайте проверим знания в играх!',
        en: 'In fairy tales, kindness always wins. Let’s play the story games!',
      },
      visual: 'fairy-tale-book',
    },
  ],
  games: [
    {
      id: 'ft-order',
      type: 'put-in-order',
      title: { uz: 'Voqealarni tartibga sol', ru: 'Расставь события по порядку', en: 'Put the story in order' },
      instruction: {
        uz: 'Ertak voqealarini boshidan oxirigacha tartiblang.',
        ru: 'Расположите события сказки от начала к концу.',
        en: 'Arrange the fairy tale events from start to finish.',
      },
      orderPuzzles: [
        {
          id: 'op1',
          prompt: { uz: '«Zumrad va Qimmat» ertagi ketma-ketligi:', ru: 'Порядок событий в «Зумрад и Киммат»:', en: 'Order of events in "Zumrad and Qimmat":' },
          items: [
            { id: 'i1', label: { uz: 'Zumrad oʻrmonda adashib qoladi', ru: 'Зумрад оказывается в лесу', en: 'Zumrad gets lost in the forest' } },
            { id: 'i2', label: { uz: 'Mehribon kampirning uyini tozalab yordam beradi', ru: 'Помогает доброй бабушке по дому', en: 'She helps the kind old woman clean' } },
            { id: 'i3', label: { uz: 'Kampir unga qizil sandiqcha sovgʻa qiladi', ru: 'Бабушка дарит ей красный сундук', en: 'She receives the red treasure chest' } },
            { id: 'i4', label: { uz: 'Zumrad baxtli va shod yashaydi', ru: 'Зумрад живёт счастливо', en: 'Zumrad lives happily ever after' } },
          ],
          explanation: { uz: 'Avval oʻrmon, soʻng yordam, keyin sovgʻa va baxtli yakun!', ru: 'Сначала лес, затем помощь, подарок и счастливый финал!', en: 'First the forest, then helping, then the gift, then the happy ending!' },
        },
        {
          id: 'op2',
          prompt: { uz: '«Boʻgʻirsoq» ertagi ketma-ketligi:', ru: 'Порядок событий в сказке «Колобок»:', en: 'Order of events in "The Gingerbread Bun":' },
          items: [
            { id: 'b1', label: { uz: 'Kampir boʻgʻirsoq pishiradi', ru: 'Бабушка испекла колобок', en: 'Grandmother bakes the round bun' } },
            { id: 'b2', label: { uz: 'Boʻgʻirsoq derazadan dumalab ketadi', ru: 'Колобок укатился с окошка', en: 'It rolls out the window' } },
            { id: 'b3', label: { uz: 'Yoʻlda quyon, boʻri va ayiqdan qochadi', ru: 'Убегает от зайца, волка и медведя', en: 'It escapes the rabbit, wolf, and bear' } },
            { id: 'b4', label: { uz: 'Ayyor tulki bilan uchrashadi', ru: 'Встречает хитрую лису', en: 'It meets the clever fox' } },
          ],
          explanation: { uz: 'Pishirilish → dumalash → hayvonlar → tulki.', ru: 'Выпечка → побег → звери → лиса.', en: 'Baking → rolling away → animals → fox.' },
        },
        {
          id: 'op3',
          prompt: { uz: 'Ertak tuzilishini tartiblang:', ru: 'Расположите части любой сказки:', en: 'Order the parts of a fairy tale:' },
          items: [
            { id: 'e1', label: { uz: '«Bir bor ekan, bir yoʻq ekan...» (Boshlanma)', ru: '«Жили-были...» (Зачин)', en: '"Once upon a time..." (Beginning)' } },
            { id: 'e2', label: { uz: 'Qahramon yoʻlga chiqadi (Asosiy qism)', ru: 'Герой отправляется в путь (Середина)', en: 'The hero goes on a quest (Middle)' } },
            { id: 'e3', label: { uz: 'Sinovdan muvaffaqiyatli oʻtadi', ru: 'Проходит главное испытание', en: 'Passes the main challenge' } },
            { id: 'e4', label: { uz: '«Murod-maqsadiga yetibdi» (Xulosa)', ru: 'Счастливая концовка (Финал)', en: '"Lived happily ever after" (Ending)' } },
          ],
          explanation: { uz: 'Har bir hikoya boshlanma, asosiy qism va xulosadan iborat.', ru: 'В сказке всегда есть зачин, развитие и финал.', en: 'Every story flows from beginning to middle to ending.' },
        },
        {
          id: 'op4',
          prompt: { uz: '«Sholgʻom» ertagida tortish navbati:', ru: 'Кто за кем тянул репку:', en: 'Order of helpers in "The Turnip":' },
          items: [
            { id: 't1', label: { uz: 'Bobo va buvi', ru: 'Дедка и бабка', en: 'Grandpa and Grandma' } },
            { id: 't2', label: { uz: 'Nabira', ru: 'Внучка', en: 'Granddaughter' } },
            { id: 't3', label: { uz: 'Kuchuk va mushuk', ru: 'Жучка и кошка', en: 'Dog and cat' } },
            { id: 't4', label: { uz: 'Sichqoncha yordami bilan chiqarildi!', ru: 'Мышка помогла вытянуть репку!', en: 'Little mouse helps pull it out!' } },
          ],
          explanation: { uz: 'Birlikda kichik sichqoncha ham katta yordam beradi!', ru: 'Вместе даже маленькая мышка приносит победу!', en: 'Together even the tiny mouse makes the difference!' },
        },
      ],
    },
    {
      id: 'ft-match-pairs',
      type: 'match-pairs',
      title: { uz: 'Qahramon va ertakni juftla', ru: 'Соедини героя и сказку', en: 'Match character and fairy tale' },
      instruction: {
        uz: 'Qahramon yoki sehrli buyumni uning ertagi bilan bogʻlang.',
        ru: 'Соедините героя или предмет с его сказкой.',
        en: 'Match each character or magic item to its tale.',
      },
      pairs: [
        { id: 'fp1', left: { uz: 'Sehrli qaynar xumcha', ru: 'Волшебный горшочек', en: 'Magic boiling pot' }, right: { uz: 'Ur toʻqmoq', ru: 'Ур токмок', en: 'Ur toʻqmoq' } },
        { id: 'fp2', left: { uz: 'Qizil sandiqcha', ru: 'Красный сундучок', en: 'Red treasure chest' }, right: { uz: 'Zumrad va Qimmat', ru: 'Зумрад и Киммат', en: 'Zumrad and Qimmat' } },
        { id: 'fp3', left: { uz: 'Oltin baliqcha', ru: 'Золотая рыбка', en: 'Golden fish' }, right: { uz: 'Baliqchi va baliq', ru: 'Сказка о рыбаке и рыбке', en: 'The Fisherman and the Fish' } },
        { id: 'fp4', left: { uz: 'Shisha tufli', ru: 'Хрустальная туфелька', en: 'Glass slipper' }, right: { uz: 'Zolushka', ru: 'Золушка', en: 'Cinderella' } },
        { id: 'fp5', left: { uz: 'Katta sabzavot', ru: 'Огромный овощ', en: 'Giant vegetable' }, right: { uz: 'Sholgʻom', ru: 'Репка', en: 'The Giant Turnip' } },
        { id: 'fp6', left: { uz: 'Uchta ayiq', ru: 'Три медведя', en: 'Three bears' }, right: { uz: 'Masha va ayiqlar', ru: 'Три медведя', en: 'Goldilocks' } },
        { id: 'fp7', left: { uz: 'Qoʻshiq aytuvchi non', ru: 'Поющий круглый хлеб', en: 'Singing round bun' }, right: { uz: 'Boʻgʻirsoq', ru: 'Колобок', en: 'Kolobok' } },
        { id: 'fp8', left: { uz: 'Sehrli chiroq', ru: 'Волшебная лампа', en: 'Magic lamp' }, right: { uz: 'Alovuddin', ru: 'Аладдин', en: 'Aladdin' } },
      ],
    },
    {
      id: 'ft-quiz-race',
      type: 'quiz-race',
      title: { uz: 'Ertaklar bilimdoni', ru: 'Знаток сказок', en: 'Fairy tale quiz race' },
      instruction: {
        uz: 'Savollarga toʻgʻri javob bering!',
        ru: 'Отвечайте на вопросы о любимых сказках!',
        en: 'Answer questions about classic fairy tales!',
      },
      quizQuestions: fairyTalesQuizQuestions,
    },
    {
      id: 'ft-build-house',
      type: 'build-house',
      title: { uz: 'Uy qurish: Ertaklar', ru: 'Построй домик: Сказки', en: 'Build a house: Fairy tales' },
      instruction: {
        uz: 'Ertak savollariga javob berib gʻishtli mustahkam uy quring!',
        ru: 'Отвечайте на вопросы и стройте прочный сказочный домик!',
        en: 'Answer story questions to build a sturdy brick house!',
      },
      quizQuestions: fairyTalesQuizQuestions,
    },
  ],
};
