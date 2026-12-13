import { TopicData } from '../../types/curriculum';

export const synonymsAntonymsHomonymsTopic: TopicData = {
  id: 'ot-lexics',
  subjectId: 'ona-tili',
  grades: [2, 3, 4, 5, 6, 7],
  status: 'ready',
  title: {
    uz: 'Sinonim, antonim va omonimlar',
    ru: 'Синонимы, антонимы и омонимы (узб. язык)',
    en: 'Uzbek Synonyms, Antonyms & Homonyms',
  },
  subtitle: {
    uz: 'Maʼnodosh, qarama-qarshi va shakldosh soʻzlar olami',
    ru: 'Слова с близким, противоположным значением и омонимы',
    en: 'Meanings, opposites, and multi-meaning words in Uzbek',
  },
  keywords: {
    uz: ['sinonim', 'antonim', 'omonim', 'manodosh', 'qarama-qarshi', 'shakldosh', 'ona tili'],
    ru: ['синонимы', 'антонимы', 'омонимы', 'лексика', 'узбекский'],
    en: ['synonyms', 'antonyms', 'homonyms', 'uzbek vocabulary'],
  },
  slides: [
    {
      id: 'ot-lex-s1',
      kind: 'title',
      title: {
        uz: 'Soʻzlar maʼnosi: Sinonim, Antonim, Omonim',
        ru: 'Лексика: Синонимы, Антонимы и Омонимы',
        en: 'Meaning Relationships in Uzbek Words',
      },
      body: {
        uz: 'Ona tilimizda soʻzlar maʼnosiga koʻra uchta muhim guruhga boʻlinadi: maʼnodosh (sinonim), zid maʼnoli (antonim) va shakldosh (omonim).',
        ru: 'В узбекском языке выделяют три ключевые группы слов по значению: синонимы (близкие по смыслу), антонимы (противоположные) и омонимы (одинаковые по форме).',
        en: 'Uzbek words are grouped by meaning relationships into synonyms, antonyms, and homonyms.',
      },
      visual: 'ona-tili-lexics',
    },
    {
      id: 'ot-lex-s2',
      kind: 'explanation',
      title: {
        uz: 'Sinonimlar (Maʼnodosh soʻzlar)',
        ru: 'Синонимы (Maʼnodosh soʻzlar)',
        en: 'Synonyms (Maʼnodosh soʻzlar)',
      },
      body: {
        uz: 'Yozilishi har xil, lekin bir xil yoki bir-biriga yaqin maʼnoni bildiruvchi soʻzlar sinonim deyiladi.',
        ru: 'Слова, которые пишутся по-разному, но имеют одинаковое или очень близкое значение.',
        en: 'Words spelled differently that carry the same or closely related meaning.',
      },
      highlight: {
        uz: 'Vatan — Yurt · Chiroyli — Goʻzal · Odam — Inson · Kuldi — Jilmaydi',
        ru: 'Vatan — Yurt (Родина) · Chiroyli — Goʻzal (красивый) · Odam — Inson (человек)',
        en: 'Vatan — Yurt (homeland) · Chiroyli — Goʻzal (beautiful) · Odam — Inson (person)',
      },
      visual: 'ona-tili-lexics',
    },
    {
      id: 'ot-lex-s3',
      kind: 'example',
      title: {
        uz: 'Antonimlar va Omonimlar farqi',
        ru: 'Разница между антонимами и омонимами',
        en: 'Antonyms vs. Homonyms',
      },
      body: {
        uz: 'Antonimlar bir-biriga qarama-qarshi maʼnoli soʻzlar (oq — qora, kun — tun). Omonimlar esa bir xil yozilib va aytilib, butunlay boshqa maʼno beradigan soʻzlardir.',
        ru: 'Антонимы имеют противоположный смысл (oq — qora). Омонимы пишутся и звучат одинаково, но означают совершенно разное.',
        en: 'Antonyms are opposites (issiq — sovuq), while homonyms share identical spelling with completely different meanings.',
      },
      highlight: {
        uz: 'Omonim: «Yoz» (issiq fasl) / «Yoz» (xat yoz!) · «Ot» (hayvon) / «Ot» (ism)',
        ru: 'Омонимы: «Yoz» (лето / пиши!) · «Ot» (конь / имя)',
        en: 'Homonyms: «Yoz» (summer / write) · «Ot» (horse / name)',
      },
      visual: 'ona-tili-lexics',
    },
    {
      id: 'ot-lex-s4',
      kind: 'mini-question',
      title: {
        uz: 'Oʻylab toping!',
        ru: 'Подумайте и ответьте!',
        en: 'Think and Check!',
      },
      body: {
        uz: '«Bosh» va «olma» soʻzlari qanday soʻzlar turiga kiradi?',
        ru: 'К какой группе относятся слова «ot» (конь / имя) и «tut» (тутовник / лови)?',
        en: 'Why is «tut» (mulberry / catch!) an example of a homonym?',
      },
      miniQuestion: {
        question: {
          uz: '«Yoz» (fasl) va «yoz» (harakat) — qaysi tur?',
          ru: '«Yoz» (лето) и «yoz» (пиши) — это…',
          en: '«Yoz» (summer) and «yoz» (write) are…',
        },
        answer: {
          uz: 'Omonim (shakldosh soʻzlar): bir xil yoziladi, ammo maʼnolari turlicha!',
          ru: 'Омонимы: одинаково пишутся, но имеют разные значения!',
          en: 'Homonyms: identical form with distinct meanings!',
        },
      },
    },
  ],
  games: [
    {
      id: 'lex-sort',
      type: 'drag-sort',
      title: {
        uz: 'Savatlarga ajrat: Sinonim, Antonim, Omonim',
        ru: 'Сортировка: Синоним, Антоним, Омоним',
        en: 'Sort Word Pairs by Meaning Type',
      },
      instruction: {
        uz: 'Har bir soʻz juftini toʻgʻri savatchaga joylashtiring!',
        ru: 'Разложите каждую пару слов в правильную корзину!',
        en: 'Sort each word pair into Synonym, Antonym, or Homonym!',
      },
      baskets: [
        { id: 'syn', label: { uz: 'Sinonim (Maʼnodosh)', ru: 'Синоним', en: 'Synonym' }, color: '#4F5DFF' },
        { id: 'ant', label: { uz: 'Antonim (Qarama-qarshi)', ru: 'Антоним', en: 'Antonym' }, color: '#DC2626' },
        { id: 'omo', label: { uz: 'Omonim (Shakldosh)', ru: 'Омоним', en: 'Homonym' }, color: '#D97706' },
      ],
      sortCards: [
        {
          id: 'lx1',
          label: { uz: 'Vatan — Yurt', ru: 'Vatan — Yurt', en: 'Vatan — Yurt' },
          basketId: 'syn',
          explanation: { uz: 'Ikkalasi ham tugʻilib oʻsgan yurt maʼnosini beradi.', ru: 'Оба слова означают «Родина».', en: 'Both mean homeland.' },
        },
        {
          id: 'lx2',
          label: { uz: 'Issiq — Sovuq', ru: 'Issiq — Sovuq', en: 'Issiq — Sovuq' },
          basketId: 'ant',
          explanation: { uz: 'Qarama-qarshi harorat maʼnolarini bildiradi.', ru: 'Противоположные по смыслу слова (горячий — холодный).', en: 'Opposite meanings (hot — cold).' },
        },
        {
          id: 'lx3',
          label: { uz: 'Ot (hayvon) — Ot (ism)', ru: 'Ot (конь) — Ot (имя)', en: 'Ot (horse) — Ot (name)' },
          basketId: 'omo',
          explanation: { uz: 'Bir xil yoziladi va aytiladi, ammo maʼnolari boshqa.', ru: 'Пишутся одинаково, значения разные.', en: 'Same spelling, totally different meanings.' },
        },
        {
          id: 'lx4',
          label: { uz: 'Goʻzal — Chiroyli', ru: 'Goʻzal — Chiroyli', en: 'Goʻzal — Chiroyli' },
          basketId: 'syn',
          explanation: { uz: 'Ikkalasi ham chiroylilik sifatini ifodalaydi.', ru: 'Оба слова означают «красивый».', en: 'Both mean beautiful.' },
        },
        {
          id: 'lx5',
          label: { uz: 'Baland — Past', ru: 'Baland — Past', en: 'Baland — Past' },
          basketId: 'ant',
          explanation: { uz: 'Zid maʼnoli sifatlar.', ru: 'Антонимы (высокий — низкий).', en: 'Opposite adjectives (tall — low).' },
        },
        {
          id: 'lx6',
          label: { uz: 'Yoz (fasl) — Yoz (harakat)', ru: 'Yoz (лето) — Yoz (пиши)', en: 'Yoz (summer) — Yoz (write)' },
          basketId: 'omo',
          explanation: { uz: 'Yil fasli va yozish harakati — shakldosh soʻzlar.', ru: 'Время года и действие письма — омонимы.', en: 'Season vs action — classic Uzbek homonym.' },
        },
        {
          id: 'lx7',
          label: { uz: 'Katta — Ulkan', ru: 'Katta — Ulkan', en: 'Katta — Ulkan' },
          basketId: 'syn',
          explanation: { uz: 'Yaqin maʼnoli sifatlar (sinonim).', ru: 'Синонимы (большой — огромный).', en: 'Synonyms (big — huge).' },
        },
        {
          id: 'lx8',
          label: { uz: 'Tut (meva) — Tut (ushla!)', ru: 'Tut (тутовник) — Tut (держи!)', en: 'Tut (mulberry) — Tut (hold!)' },
          basketId: 'omo',
          explanation: { uz: 'Bir xil shakldagi ikki boshqa soʻz — omonim.', ru: 'Одинаковая форма, разный смысл — омоним.', en: 'Identical form, two distinct meanings.' },
        },
      ],
    },
    {
      id: 'lex-pairs',
      type: 'match-pairs',
      title: {
        uz: 'Maʼno juftliklarini top',
        ru: 'Подбери смысловые пары',
        en: 'Match Word Relationships',
      },
      instruction: {
        uz: 'Chap va oʻng ustundagi mos soʻzlarni bogʻlang!',
        ru: 'Соедините слова с подходящей парой!',
        en: 'Pair each Uzbek word with its indicated match!',
      },
      pairs: [
        { id: 'lp1', left: { uz: 'Oq (antonimi)', ru: 'Oq (антоним)', en: 'Oq (antonym)' }, right: { uz: 'Qora', ru: 'Qora', en: 'Qora' } },
        { id: 'lp2', left: { uz: 'Doʻst (sinonimi)', ru: 'Doʻst (синоним)', en: 'Doʻst (synonym)' }, right: { uz: 'Oʻrtoq', ru: 'Oʻrtoq', en: 'Oʻrtoq' } },
        { id: 'lp3', left: { uz: 'Erta (antonimi)', ru: 'Erta (антоним)', en: 'Erta (antonym)' }, right: { uz: 'Kech', ru: 'Kech', en: 'Kech' } },
        { id: 'lp4', left: { uz: 'Shahar (omonim emas: sin.)', ru: 'Tez (синоним)', en: 'Tez (synonym)' }, right: { uz: 'Chaqqon', ru: 'Chaqqon', en: 'Chaqqon' } },
        { id: 'lp5', left: { uz: 'Koʻz (buloq / tana aʼzosi)', ru: 'Koʻz (родник / глаз)', en: 'Koʻz (spring / eye)' }, right: { uz: 'Omonim', ru: 'Омоним', en: 'Homonym' } },
        { id: 'lp6', left: { uz: 'Kuldi (antonimi)', ru: 'Kuldi (антоним)', en: 'Kuldi (antonym)' }, right: { uz: 'Yigʻladi', ru: 'Yigʻladi', en: 'Yigʻladi' } },
      ],
    },
    {
      id: 'lex-tug',
      type: 'tug-of-war',
      title: {
        uz: 'Soʻz ustasi: Arqon tortish',
        ru: 'Знаток лексики: Перетягивание каната',
        en: 'Lexics Tug of War',
      },
      instruction: {
        uz: 'Toʻgʻri sinonim, antonim yoki omonimni birinchi topib gʻalaba qozoning!',
        ru: 'Первым выберите верный ответ, чтобы перетянуть канат!',
        en: 'Buzz in first with the right synonym, antonym, or homonym!',
      },
      quizQuestions: [
        {
          id: 'lq1',
          prompt: {
            uz: '«Osmon» soʻzining sinonimi qaysi?',
            ru: 'Какое слово является синонимом к слову «Osmon» (небо)?',
            en: 'Which word is a synonym of «Osmon» (sky)?',
          },
          options: [
            { uz: 'Samo', ru: 'Samo', en: 'Samo' },
            { uz: 'Yer', ru: 'Yer', en: 'Yer' },
            { uz: 'Tosh', ru: 'Tosh', en: 'Tosh' },
            { uz: 'Suv', ru: 'Suv', en: 'Suv' },
          ],
          correctIndex: 0,
          explanation: { uz: 'Osmon — samo — koʻk oʻzaro sinonimlardir.', ru: 'Osmon и samo — синонимы.', en: 'Osmon and samo both mean sky.' },
        },
        {
          id: 'lq2',
          prompt: {
            uz: '«Yangi — Eski» juftligi nima?',
            ru: 'Чем является пара «Yangi — Eski» (новый — старый)?',
            en: 'What type of pair is «Yangi — Eski» (new — old)?',
          },
          options: [
            { uz: 'Antonim', ru: 'Антоним', en: 'Antonym' },
            { uz: 'Sinonim', ru: 'Синоним', en: 'Synonym' },
            { uz: 'Omonim', ru: 'Омоним', en: 'Homonym' },
            { uz: 'Kesim', ru: 'Сказуемое', en: 'Predicate' },
          ],
          correctIndex: 0,
          explanation: { uz: 'Yangi va eski bir-biriga qarama-qarshi maʼnoli antonimlardir.', ru: 'Противоположные слова — антонимы.', en: 'Opposite words are antonyms.' },
        },
        {
          id: 'lq3',
          prompt: {
            uz: 'Qaysi soʻz omonim boʻla oladi?',
            ru: 'Какое слово может быть омонимом?',
            en: 'Which word is an Uzbek homonym?',
          },
          options: [
            { uz: 'Bogʻ (meva bogʻi / ip bogʻi)', ru: 'Bogʻ (сад / узел)', en: 'Bogʻ (garden / knot)' },
            { uz: 'Daftar (faqat daftar)', ru: 'Daftar (тетрадь)', en: 'Daftar (notebook)' },
            { uz: 'Qalamdon (faqat qalamdon)', ru: 'Qalamdon (пенал)', en: 'Qalamdon (pencil case)' },
            { uz: 'Deraza (faqat deraza)', ru: 'Deraza (окно)', en: 'Deraza (window)' },
          ],
          correctIndex: 0,
          explanation: { uz: '«Bogʻ» meva bogʻi va bogʻich maʼnolarida omonim hisoblanadi.', ru: 'Слово «bogʻ» имеет разные значения (сад / связка).', en: '«Bogʻ» means both orchard/garden and bundle/tie.' },
        },
        {
          id: 'lq4',
          prompt: {
            uz: '«Daryo» soʻzining sinonimi qaysi qatorda?',
            ru: 'Выберите антоним к слову «Bahor» — шутим: синоним к слову «Sovgʻa»:',
            en: 'Which word is a synonym of «Sovgʻa» (gift)?',
          },
          options: [
            { uz: 'Hadya', ru: 'Hadya', en: 'Hadya' },
            { uz: 'Qaygʻu', ru: 'Qaygʻu', en: 'Qaygʻu' },
            { uz: 'Tosh', ru: 'Tosh', en: 'Tosh' },
            { uz: 'Sovuq', ru: 'Sovuq', en: 'Sovuq' },
          ],
          correctIndex: 0,
          explanation: { uz: 'Sovgʻa va hadya (tuhfa) — sinonim soʻzlar.', ru: 'Sovgʻa и hadya — синонимы (подарок).', en: 'Sovgʻa and hadya both mean gift.' },
        },
        {
          id: 'lq5',
          prompt: {
            uz: '«Yumshoq» soʻzining antonimini toping:',
            ru: 'Найдите антоним к слову «Yumshoq» (мягкий):',
            en: 'Find the antonym of «Yumshoq» (soft):',
          },
          options: [
            { uz: 'Qattiq', ru: 'Qattiq', en: 'Qattiq' },
            { uz: 'Mayin', ru: 'Mayin', en: 'Mayin' },
            { uz: 'Muloyim', ru: 'Muloyim', en: 'Muloyim' },
            { uz: 'Issiq', ru: 'Issiq', en: 'Issiq' },
          ],
          correctIndex: 0,
          explanation: { uz: 'Yumshoq — qattiq qarama-qarshi maʼnoli antonimlardir.', ru: 'Yumshoq (мягкий) — Qattiq (твёрдый).', en: 'Yumshoq (soft) — Qattiq (hard).' },
        },
        {
          id: 'lq6',
          prompt: {
            uz: '«Olma» (meva) va «olma!» (buyruq feʼli) nima?',
            ru: '«Olma» (яблоко) и «olma!» (не бери!) — это…',
            en: '«Olma» (apple) and «olma!» (do not take!) are…',
          },
          options: [
            { uz: 'Omonim', ru: 'Омоним', en: 'Homonym' },
            { uz: 'Sinonim', ru: 'Синоним', en: 'Synonym' },
            { uz: 'Antonim', ru: 'Антоним', en: 'Antonym' },
            { uz: 'Sifat', ru: 'Прилагательное', en: 'Adjective' },
          ],
          correctIndex: 0,
          explanation: { uz: 'Shakli bir xil, ammo biri ot, biri inkor feʼli — omonim.', ru: 'Одинаковая форма, разные значения — омонимы.', en: 'Identical form, distinct meanings — homonyms.' },
        },
      ],
    },
  ],
};
