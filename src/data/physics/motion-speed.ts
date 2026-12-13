import { QuizQuestion, TopicData } from '../../types/curriculum';

const motionQuizQuestions: QuizQuestion[] = [
  {
    id: 'phq1',
    prompt: { uz: 'Tezlikning Xalqaro birliklar tizimidagi (SI) asosiy birligi qaysi?', ru: 'Основная единица скорости в системе СИ?', en: 'What is the SI unit of speed?' },
    options: [{ uz: 'm/s (metr/sekund)', ru: 'м/с (метр в секунду)', en: 'm/s (meters per second)' }, { uz: 'kg (kilogramm)', ru: 'кг (килограмм)', en: 'kg (kilogram)' }, { uz: 'Litr', ru: 'Литр', en: 'Liter' }, { uz: 'Vatt', ru: 'Ватт', en: 'Watt' }],
    correctIndex: 0,
    explanation: { uz: 'SI tizimida tezlik m/s da oʻlchanadi.', ru: 'В системе СИ скорость измеряется в м/с.', en: 'In SI units, speed is measured in m/s.' },
  },
  {
    id: 'phq2',
    prompt: { uz: 'Poyezd 3 soatda 240 km yurdi. Tezligi qancha?', ru: 'Поезд прошёл 240 км за 3 часа. Найдите скорость.', en: 'A train travels 240 km in 3 hours. What is its speed?' },
    options: [{ uz: '80 km/soat', ru: '80 км/ч', en: '80 km/h' }, { uz: '60 km/soat', ru: '60 км/ч', en: '60 km/h' }, { uz: '120 km/soat', ru: '120 км/ч', en: '120 km/h' }, { uz: '720 km/soat', ru: '720 км/ч', en: '720 km/h' }],
    correctIndex: 0,
    explanation: { uz: 'v = 240 ÷ 3 = 80 km/soat.', ru: 'v = 240 ÷ 3 = 80 км/ч.', en: 'v = 240 ÷ 3 = 80 km/h.' },
  },
  {
    id: 'phq3',
    prompt: { uz: 'Yuguruvchi 10 sekundda 50 metr yugurdi. Tezligi qancha?', ru: 'Бегун пробежал 50 м за 10 с. Какова скорость?', en: 'A runner covers 50 m in 10 s. What is their speed?' },
    options: [{ uz: '5 m/s', ru: '5 м/с', en: '5 m/s' }, { uz: '500 m/s', ru: '500 м/с', en: '500 m/s' }, { uz: '40 m/s', ru: '40 м/с', en: '40 m/s' }, { uz: '10 m/s', ru: '10 м/с', en: '10 m/s' }],
    correctIndex: 0,
    explanation: { uz: '50 m ÷ 10 s = 5 m/s.', ru: '50 м ÷ 10 с = 5 м/с.', en: '50 m ÷ 10 s = 5 m/s.' },
  },
  {
    id: 'phq4',
    prompt: { uz: 'Masofani (s) topish uchun qaysi formula ishlatiladi?', ru: 'Какая формула находит пройденный путь (s)?', en: 'Which formula gives distance (s)?' },
    options: [{ uz: 's = v × t', ru: 's = v × t', en: 's = v × t' }, { uz: 's = v + t', ru: 's = v + t', en: 's = v + t' }, { uz: 's = v ÷ t', ru: 's = v ÷ t', en: 's = v ÷ t' }],
    correctIndex: 0,
    explanation: { uz: 'Masofa = Tezlik × Vaqt.', ru: 'Путь = Скорость × Время.', en: 'Distance = Speed × Time.' },
  },
  {
    id: 'phq5',
    prompt: { uz: 'Avtomobil 70 km/soat tezlik bilan 2 soat yursa, qancha yoʻl bosadi?', ru: 'Автомобиль едет 2 часа со скоростью 70 км/ч. Какой путь?', en: 'A car drives at 70 km/h for 2 hours. How far does it go?' },
    options: [{ uz: '140 km', ru: '140 км', en: '140 km' }, { uz: '35 km', ru: '35 км', en: '35 km' }, { uz: '72 km', ru: '72 км', en: '72 km' }],
    correctIndex: 0,
    explanation: { uz: '70 × 2 = 140 km.', ru: '70 × 2 = 140 км.', en: '70 × 2 = 140 km.' },
  },
  {
    id: 'phq6',
    prompt: { uz: 'Qaysi asbob avtomobil tezligini koʻrsatadi?', ru: 'Какой прибор измеряет скорость автомобиля?', en: 'Which instrument shows a car’s speed?' },
    options: [{ uz: 'Spidometr', ru: 'Спидометр', en: 'Speedometer' }, { uz: 'Termometr', ru: 'Термометр', en: 'Thermometer' }, { uz: 'Tarozi', ru: 'Весы', en: 'Scale' }],
    correctIndex: 0,
    explanation: { uz: 'Spidometr lahzalik tezlikni koʻrsatadi.', ru: 'Спидометр показывает текущую скорость.', en: 'A speedometer measures speed.' },
  },
  {
    id: 'phq7',
    prompt: { uz: 'Yorugʻlikning vakuumdagi tezligi qancha?', ru: 'Чему равна скорость света в вакууме?', en: 'About how fast does light travel in a vacuum?' },
    options: [{ uz: '300 000 km/s', ru: '300 000 км/с', en: '300,000 km/s' }, { uz: '300 km/soat', ru: '300 км/ч', en: '300 km/h' }, { uz: '1000 m/s', ru: '1000 м/с', en: '1,000 m/s' }],
    correctIndex: 0,
    explanation: { uz: 'Yorugʻlik 1 sekundda Yer ekvatori atrofini 7.5 marta aylanib chiqa oladi!', ru: 'Свет проходит 300 000 км каждую секунду!', en: 'Light travels ~300,000 km every second!' },
  },
  {
    id: 'phq8',
    prompt: { uz: 'Agar bir xil masofani kamroq vaqtda bossangiz, tezligingiz qanday boʻladi?', ru: 'Если пройти тот же путь за меньшее время, скорость...', en: 'If you cover the same distance in less time, your speed is...' },
    options: [{ uz: 'Katta (tezroq)', ru: 'Больше (быстрее)', en: 'Greater (faster)' }, { uz: 'Kichik (sekinroq)', ru: 'Меньше (медленнее)', en: 'Smaller (slower)' }, { uz: 'Nolga teng', ru: 'Равна нулю', en: 'Zero' }],
    correctIndex: 0,
    explanation: { uz: 'Vaqt kamaygan sari tezlik ortadi!', ru: 'Чем меньше время на тот же путь, тем выше скорость.', en: 'Less time for the same distance means higher speed!' },
  },
];

export const motionSpeedTopic: TopicData = {
  id: 'physics-motion-speed',
  subjectId: 'physics',
  grades: [6, 7],
  status: 'ready',
  title: {
    uz: 'Harakat va tezlik',
    ru: 'Движение и скорость',
    en: 'Motion and Speed',
  },
  subtitle: {
    uz: 'Tez, sekin, masofa va vaqt orasidagi bogʻliqlik',
    ru: 'Быстро, медленно, путь, время и скорость',
    en: 'Fast, slow, distance, time, and speed',
  },
  keywords: {
    uz: ['fizika', 'harakat', 'tezlik', 'masofa', 'vaqt', 'v = s / t'],
    ru: ['физика', 'движение', 'скорость', 'путь', 'время'],
    en: ['physics', 'motion', 'speed', 'distance', 'time', 'velocity'],
  },
  slides: [
    {
      id: 'ph-s1',
      kind: 'title',
      title: { uz: 'Harakat va tezlik', ru: 'Движение и скорость', en: 'Motion and Speed' },
      body: {
        uz: 'Nega gepard toshbaqadan tez yuguradi? Tezlikni qanday oʻlchaymiz?',
        ru: 'Почему гепард быстрее черепахи? Как измерить скорость движения?',
        en: 'Why is a cheetah faster than a turtle? How do we measure speed?',
      },
      visual: 'motion-track',
    },
    {
      id: 'ph-s2',
      kind: 'goal',
      title: { uz: 'Dars maqsadi', ru: 'Цель урока', en: 'Learning goal' },
      body: {
        uz: 'Harakat turlarini bilish, tezlikni solishtirish va v = s / t formulasini tushunish.',
        ru: 'Сравнивать скорости разных тел и научиться использовать формулу v = s / t.',
        en: 'Compare speeds and understand how distance, time, and speed relate (v = s / t).',
      },
      visual: 'motion-track',
    },
    {
      id: 'ph-s3',
      kind: 'explanation',
      title: { uz: 'Tezlik formulasi', ru: 'Формула скорости', en: 'The speed formula' },
      body: {
        uz: 'Tezlik (v) — jismning vaqt birligida (t) bosib oʻtgan masofasidir (s). Tezlikni topish uchun masofani vaqtga boʻlamiz!',
        ru: 'Скорость (v) показывает, какой путь (s) тело проходит за единицу времени (t): v = s / t.',
        en: 'Speed (v) tells us how far (s) an object travels in a given time (t): v = s / t.',
      },
      highlight: {
        uz: 'v = s / t  (Masofa ÷ Vaqt)',
        ru: 'v = s / t  (Путь ÷ Время)',
        en: 'v = s / t  (Distance ÷ Time)',
      },
      visual: 'motion-track',
    },
    {
      id: 'ph-s4',
      kind: 'example',
      title: { uz: 'Hayotiy misol', ru: 'Пример из жизни', en: 'Real-world example' },
      body: {
        uz: 'Avtomobil 2 soatda 120 km yoʻl bossa, uning tezligi 120 ÷ 2 = 60 km/soat boʻladi!',
        ru: 'Если машина проехала 120 км за 2 часа, её скорость равна 120 ÷ 2 = 60 км/ч!',
        en: 'If a car travels 120 km in 2 hours, its speed is 120 ÷ 2 = 60 km/h!',
      },
      highlight: { uz: '🚗 120 km ÷ 2 h = 60 km/h', ru: '🚗 120 км ÷ 2 ч = 60 км/ч', en: '🚗 120 km ÷ 2 h = 60 km/h' },
      visual: 'motion-track',
    },
    {
      id: 'ph-s5',
      kind: 'fact',
      title: { uz: 'Qiziqarli fakt', ru: 'Интересный факт', en: 'Interesting fact' },
      body: {
        uz: 'Koinotdagi eng katta tezlik — yorugʻlik tezligi: sekundiga taxminan 300 000 kilometr!',
        ru: 'Самая высокая скорость во Вселенной — скорость света: около 300 000 километров в секунду!',
        en: 'The fastest speed in the universe is the speed of light: about 300,000 kilometers per second!',
      },
      visual: 'motion-track',
    },
    {
      id: 'ph-s6',
      kind: 'mini-question',
      title: { uz: 'Mini savol', ru: 'Мини-вопрос', en: 'Mini question' },
      body: {
        uz: 'Velosipedchi 3 soatda 45 km masofa bosdi. Uning tezligi qancha?',
        ru: 'Велосипедист проехал 45 км за 3 часа. Какова его скорость?',
        en: 'A cyclist rides 45 km in 3 hours. What is their speed?',
      },
      miniQuestion: {
        question: { uz: '45 km ÷ 3 soat = ?', ru: '45 км ÷ 3 ч = ?', en: '45 km ÷ 3 hours = ?' },
        answer: { uz: '15 km/soat!', ru: '15 км/ч!', en: '15 km/h!' },
      },
      visual: 'motion-track',
    },
    {
      id: 'ph-s7',
      kind: 'summary',
      title: { uz: 'Xulosa', ru: 'Итог', en: 'Summary' },
      body: {
        uz: 'Masofa = Tezlik × Vaqt. Endi fizika oʻyinlarida tezligingizni sinab koʻring!',
        ru: 'Путь = Скорость × Время. Проверим знания в играх!',
        en: 'Distance = Speed × Time. Ready to race in the physics games!',
      },
      visual: 'motion-track',
    },
  ],
  games: [
    {
      id: 'ph-order',
      type: 'put-in-order',
      title: { uz: 'Sekindan tezga tartibla', ru: 'От медленного к быстрому', en: 'Order from slowest to fastest' },
      instruction: {
        uz: 'Harakatlanuvchilarni eng sekinidan eng teziga qarab joylashtiring.',
        ru: 'Расположите объекты от самого медленного к самому быстрому.',
        en: 'Arrange from slowest to fastest!',
      },
      orderPuzzles: [
        {
          id: 'pop1',
          prompt: { uz: 'Sekindan tezga (1-guruh):', ru: 'От медленного к быстрому (1):', en: 'Slowest to fastest (Set 1):' },
          items: [
            { id: 's1', label: { uz: '🐢 Toshbaqa (~0.3 km/soat)', ru: '🐢 Черепаха (~0.3 км/ч)', en: '🐢 Turtle (~0.3 km/h)' } },
            { id: 's2', label: { uz: '🚶 Piyoda odam (~5 km/soat)', ru: '🚶 Пешеход (~5 км/ч)', en: '🚶 Walking person (~5 km/h)' } },
            { id: 's3', label: { uz: '🐆 Gepard (~100 km/soat)', ru: '🐆 Гепард (~100 км/ч)', en: '🐆 Cheetah (~100 km/h)' } },
            { id: 's4', label: { uz: '✈️ Samolyot (~850 km/soat)', ru: '✈️ Самолёт (~850 км/ч)', en: '✈️ Airplane (~850 km/h)' } },
          ],
          explanation: { uz: 'Toshbaqa → Piyoda → Gepard → Samolyot.', ru: 'Черепаха → Пешеход → Гепард → Самолёт.', en: 'Turtle → Walker → Cheetah → Airplane.' },
        },
        {
          id: 'pop2',
          prompt: { uz: 'Sekindan tezga (2-guruh):', ru: 'От медленного к быстрому (2):', en: 'Slowest to fastest (Set 2):' },
          items: [
            { id: 't1', label: { uz: '🐌 Shilliqqurt', ru: '🐌 Улитка', en: '🐌 Snail' } },
            { id: 't2', label: { uz: '🚲 Velosiped', ru: '🚲 Велосипед', en: '🚲 Bicycle' } },
            { id: 't3', label: { uz: '🚄 Afrosiyob poyezdi', ru: '🚄 Скоростной поезд', en: '🚄 High-speed train' } },
            { id: 't4', label: { uz: '🚀 Koinot raketasi', ru: '🚀 Космическая ракета', en: '🚀 Space rocket' } },
          ],
          explanation: { uz: 'Shilliqqurt → Velosiped → Poyezd → Raketa.', ru: 'Улитка → Велосипед → Поезд → Ракета.', en: 'Snail → Bicycle → High-speed train → Rocket.' },
        },
        {
          id: 'pop3',
          prompt: { uz: 'Tezlikni topish qadamlarini tartiblang:', ru: 'Шаги вычисления скорости:', en: 'Steps to calculate speed:' },
          items: [
            { id: 'f1', label: { uz: 'Bosib oʻtilgan masofani (s) aniqlang', ru: 'Измерьте пройденный путь (s)', en: 'Measure total distance (s)' } },
            { id: 'f2', label: { uz: 'Sarflangan vaqtni (t) oʻlchang', ru: 'Узнайте затраченное время (t)', en: 'Measure elapsed time (t)' } },
            { id: 'f3', label: { uz: 'Masofani vaqtga boʻling (s ÷ t)', ru: 'Разделите путь на время (s ÷ t)', en: 'Divide distance by time (s ÷ t)' } },
            { id: 'f4', label: { uz: 'Birlikni yozing (m/s yoki km/soat)', ru: 'Запишите единицу (м/с или км/ч)', en: 'Write the unit (m/s or km/h)' } },
          ],
          explanation: { uz: 'Avval s va t ni topamiz, keyin s ÷ t qilamiz.', ru: 'Сначала находим s и t, затем делим s на t.', en: 'Measure s and t, then compute s ÷ t.' },
        },
      ],
    },
    {
      id: 'ph-quiz-race',
      type: 'quiz-race',
      title: { uz: 'Tezlik poygasi', ru: 'Гонка скоростей', en: 'Speed quiz race' },
      instruction: {
        uz: 'Tezlik va masofa masalalarini yeching!',
        ru: 'Решайте задачи на движение и скорость!',
        en: 'Solve motion and speed questions!',
      },
      quizQuestions: motionQuizQuestions,
    },
    {
      id: 'ph-car-race',
      type: 'car-race',
      title: { uz: 'Mashina poygasi: Fizika', ru: 'Гонка машин: Физика', en: 'Car race: Speed' },
      instruction: {
        uz: 'Tezlik masalalarini yechib mashinani marraga yetkazing!',
        ru: 'Решайте задачи на скорость и побеждайте в гонке!',
        en: 'Solve speed problems to win the car race!',
      },
      quizQuestions: motionQuizQuestions,
    },
    {
      id: 'ph-tug-of-war',
      type: 'tug-of-war',
      title: { uz: 'Arqon tortish: Kuch va tezlik', ru: 'Перетягивание каната: Сила', en: 'Tug of war: Forces' },
      instruction: {
        uz: 'Toʻgʻri javob berib arqonni oʻz tomoningizga torting!',
        ru: 'Отвечайте верно и перетяните канат!',
        en: 'Answer right to pull the rope onto your side!',
      },
      quizQuestions: motionQuizQuestions,
    },
    {
      id: 'ph-true-false',
      type: 'true-false',
      title: { uz: 'Toʻgʻri yoki notoʻgʻri', ru: 'Правда или ложь', en: 'True or false swipe' },
      instruction: {
        uz: 'Fizik mulohaza toʻgʻrimi? Suring yoki tugmani bosing!',
        ru: 'Верно ли утверждение? Смахните или нажмите кнопку!',
        en: 'Is the physics statement true or false?',
      },
      trueFalseItems: [
        {
          id: 'phtf1',
          statement: { uz: 'Magnit temir buyumlarni oʻziga tortadi.', ru: 'Магнит притягивает железные предметы.', en: 'A magnet attracts iron objects.' },
          isTrue: true,
          explanation: { uz: 'Ha, magnit maydoni temir, nikel va kobaltni tortadi.', ru: 'Да, магнит притягивает железо.', en: 'Yes! Magnets pull on iron and steel.' },
        },
        {
          id: 'phtf2',
          statement: { uz: 'Tovush tezligi yorugʻlik tezligidan katta.', ru: 'Скорость звука больше скорости света.', en: 'Sound travels faster than light.' },
          isTrue: false,
          explanation: { uz: 'Avval chaqmoqni koʻramiz, keyin momaqaldiroqni eshitamiz — yorugʻlik ancha tez!', ru: 'Сначала мы видим молнию, потом слышим гром — свет намного быстрее!', en: 'Light is much faster — that is why we see lightning before thunder!' },
        },
        {
          id: 'phtf3',
          statement: { uz: 'Tinch turgan jismning tezligi 0 ga teng.', ru: 'Скорость неподвижного тела равна 0.', en: 'A parked car has a speed of 0.' },
          isTrue: true,
          explanation: { uz: 'Masofa oʻzgarmasa, tezlik 0 boʻladi.', ru: 'Если тело не движется, его скорость 0.', en: 'No movement means zero speed.' },
        },
        {
          id: 'phtf4',
          statement: { uz: '1 soatda 60 daqiqa bor.', ru: 'В одном часе 60 минут.', en: 'One hour has 60 minutes.' },
          isTrue: true,
          explanation: { uz: '1 soat = 60 daqiqa = 3600 sekund.', ru: '1 час = 60 минут = 3600 секунд.', en: '1 hour equals 60 minutes.' },
        },
        {
          id: 'phtf5',
          statement: { uz: '60 km/soat bilan yurgan poyezd 30 minutda 60 km yuradi.', ru: 'Поезд со скоростью 60 км/ч проедет 60 км за 30 минут.', en: 'At 60 km/h, a train goes 60 km in 30 minutes.' },
          isTrue: false,
          explanation: { uz: '30 minut (yarim soat) da u 30 km yuradi.', ru: 'За полчаса (30 минут) он проедет 30 км.', en: 'In 30 minutes (half an hour) it goes 30 km.' },
        },
        {
          id: 'phtf6',
          statement: { uz: 'Ishqalanish kuchi harakatni sekinlashtiradi.', ru: 'Сила трения замедляет движение.', en: 'Friction slows down moving objects.' },
          isTrue: true,
          explanation: { uz: 'Koptok maysada ishqalanish sababli toʻxtaydi.', ru: 'Мяч останавливается на траве из-за трения.', en: 'Friction is why a rolling ball eventually stops.' },
        },
        {
          id: 'phtf7',
          statement: { uz: 'Oyda ham Yer kabi ogʻirlik kuchi bor.', ru: 'На Луне сила тяжести точно такая же, как на Земле.', en: 'Gravity on the Moon is just as strong as on Earth.' },
          isTrue: false,
          explanation: { uz: 'Oyning tortish kuchi Yernikidan 6 marta kichik!', ru: 'На Луне сила тяжести примерно в 6 раз меньше!', en: 'Moon gravity is about 6 times weaker than Earth’s!' },
        },
        {
          id: 'phtf8',
          statement: { uz: 'Tezlikni bilish uchun masofa va vaqt kerak.', ru: 'Чтобы найти скорость, нужны путь и время.', en: 'You need distance and time to calculate speed.' },
          isTrue: true,
          explanation: { uz: 'Ha, v = s / t.', ru: 'Да, v = s / t.', en: 'Yes, v = s / t.' },
        },
      ],
    },
  ],
};
