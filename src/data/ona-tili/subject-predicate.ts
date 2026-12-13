import { TopicData } from '../../types/curriculum';

export const subjectPredicateTopic: TopicData = {
  id: 'ot-subject-predicate',
  subjectId: 'ona-tili',
  grades: [3, 4, 5, 6, 7, 8],
  status: 'ready',
  title: {
    uz: 'Gapning bosh boʻlaklari: Ega va Kesim',
    ru: 'Главные члены предложения: Ega и Kesim',
    en: 'Subject & Predicate in Uzbek (Ega va Kesim)',
  },
  subtitle: {
    uz: 'Gapda kim haqida aytilayotgani (Ega) va u haqida nima deyilgani (Kesim)',
    ru: 'Нахождение подлежащего (Ega) и сказуемого (Kesim) в предложении',
    en: 'Identifying the Subject (Ega) and Predicate (Kesim) in sentences',
  },
  keywords: {
    uz: ['ega', 'kesim', 'bosh bolaklar', 'gap', 'sintaksis', 'ona tili'],
    ru: ['подлежащее', 'сказуемое', 'главные члены', 'синтаксис', 'ega', 'kesim'],
    en: ['subject', 'predicate', 'ega', 'kesim', 'sentence structure'],
  },
  slides: [
    {
      id: 'sp-s1',
      kind: 'title',
      title: {
        uz: 'Gapning asosiy ustunlari: Ega va Kesim',
        ru: 'Основа предложения: Ega (подлежащее) и Kesim (сказуемое)',
        en: 'Core Pillars of a Sentence: Ega & Kesim',
      },
      body: {
        uz: 'Ega va kesim gapning bosh boʻlaklaridir. Ularsiz tugallangan fikr — gap hosil boʻlmaydi.',
        ru: 'Ega и Kesim образуют грамматическую основу любого предложения в узбекском языке.',
        en: 'Subject (Ega) and Predicate (Kesim) form the grammatical backbone of every Uzbek sentence.',
      },
      visual: 'ona-tili-syntax',
    },
    {
      id: 'sp-s2',
      kind: 'explanation',
      title: {
        uz: 'Ega (Подлежащее / Subject)',
        ru: 'Ega — Подлежащее',
        en: 'Ega — The Subject',
      },
      body: {
        uz: 'Gapda fikr qaratilgan shaxs yoki narsa EGA deyiladi. Ega «Kim? Nima? Qayer?» (bosh kelishikda) savollariga javob boʻladi.',
        ru: 'Ega обозначает того, о ком или о чём говорится в предложении. Отвечает на вопросы Kim? Nima? (в основном падеже).',
        en: 'Ega tells who or what the sentence is about, answering Kim? or Nima? in the nominative case.',
      },
      highlight: {
        uz: '«[Quyosh] charaqladi» → Nima charaqladi? Quyosh (Ega).',
        ru: '«[Quyosh] charaqladi» → Что засияло? Quyosh (Ega).',
        en: '«[Quyosh] charaqladi» → What shone? Quyosh (Ega).',
      },
      visual: 'ona-tili-syntax',
    },
    {
      id: 'sp-s3',
      kind: 'example',
      title: {
        uz: 'Kesim (Сказуемое / Predicate)',
        ru: 'Kesim — Сказуемое',
        en: 'Kesim — The Predicate',
      },
      body: {
        uz: 'Ega haqida nima deyilganini (harakat yoki holatini) bildiradigan bosh boʻlak KESIM deyiladi. Oʻzbek tilida kesim koʻpincha gap oxirida turadi!',
        ru: 'Kesim называет действие или состояние подлежащего. В узбекском языке сказуемое обычно стоит в самом конце предложения!',
        en: 'Kesim states what the subject does or is. In Uzbek sentences, the predicate usually stands at the end!',
      },
      highlight: {
        uz: '«Oʻquvchilar kutubxonada kitob [oʻqishdi]» → Nima qilishdi? Oʻqishdi (Kesim).',
        ru: '«Oʻquvchilar kitob [oʻqishdi]» → Что сделали? Oʻqishdi (Kesim).',
        en: '«Oʻquvchilar kitob [oʻqishdi]» → What did they do? Oʻqishdi (Kesim).',
      },
      visual: 'ona-tili-syntax',
    },
    {
      id: 'sp-s4',
      kind: 'mini-question',
      title: {
        uz: 'Ega va kesimni ajrating!',
        ru: 'Выделите Ega и Kesim!',
        en: 'Find Ega and Kesim!',
      },
      body: {
        uz: '«Bahorda lola va boychechaklar ochildi» gapining bosh boʻlaklarini toping:',
        ru: 'Найдите грамматическую основу в предложении «Bahorda lolalar ochildi»:',
        en: 'Find the Subject and Predicate in «Bahorda lolalar ochildi»:',
      },
      miniQuestion: {
        question: {
          uz: 'Ega = ?   Kesim = ?',
          ru: 'Ega = ?   Kesim = ?',
          en: 'Ega = ?   Kesim = ?',
        },
        answer: {
          uz: 'Ega: lolalar (nimalar?),  Kesim: ochildi (nima qildi?). «Bahorda» esa payt holi.',
          ru: 'Ega: lolalar (тюльпаны), Kesim: ochildi (расцвели). «Bahorda» — обстоятельство времени.',
          en: 'Ega: lolalar (tulips), Kesim: ochildi (bloomed). «Bahorda» is an adverbial of time.',
        },
      },
    },
  ],
  games: [
    {
      id: 'sp-match',
      type: 'match-pairs',
      title: {
        uz: 'Ega va Kesimni moslashtir',
        ru: 'Соедини Ega и Kesim',
        en: 'Match Subjects & Predicates',
      },
      instruction: {
        uz: 'Har bir gap uchun mos ega yoki kesimni bogʻlang!',
        ru: 'Подберите подходящее сказуемое к каждому подлежащему!',
        en: 'Pair each Uzbek Subject (Ega) with a logical Predicate (Kesim)!',
      },
      pairs: [
        { id: 'spm1', left: { uz: 'Dehqon (Ega)', ru: 'Dehqon (Земледелец)', en: 'Dehqon (Farmer)' }, right: { uz: 'ekdi (Kesim)', ru: 'ekdi (посадил)', en: 'ekdi (planted)' } },
        { id: 'spm2', left: { uz: 'Qaldirgʻoch (Ega)', ru: 'Qaldirgʻoch (Ласточка)', en: 'Qaldirgʻoch (Swallow)' }, right: { uz: 'uchib keldi (Kesim)', ru: 'uchib keldi (прилетела)', en: 'uchib keldi (flew back)' } },
        { id: 'spm3', left: { uz: 'Oʻquvchi (Ega)', ru: 'Oʻquvchi (Ученик)', en: 'Oʻquvchi (Student)' }, right: { uz: 'masala yechdi (Kesim)', ru: 'masala yechdi (решил задачу)', en: 'masala yechdi (solved)' } },
        { id: 'spm4', left: { uz: 'Shamol (Ega)', ru: 'Shamol (Ветер)', en: 'Shamol (Wind)' }, right: { uz: 'esdi (Kesim)', ru: 'esdi (подул)', en: 'esdi (blew)' } },
        { id: 'spm5', left: { uz: 'Yulduzlar (Ega)', ru: 'Yulduzlar (Звёзды)', en: 'Yulduzlar (Stars)' }, right: { uz: 'porladi (Kesim)', ru: 'porladi (засияли)', en: 'porladi (sparkled)' } },
        { id: 'spm6', left: { uz: 'Daryo (Ega)', ru: 'Daryo (Река)', en: 'Daryo (River)' }, right: { uz: 'oqdi (Kesim)', ru: 'oqdi (потекла)', en: 'oqdi (flowed)' } },
      ],
    },
    {
      id: 'sp-sort',
      type: 'drag-sort',
      title: {
        uz: 'Gap boʻlaklarini ajrat',
        ru: 'Разбери члены предложения',
        en: 'Sort Ega, Kesim & Secondary Parts',
      },
      instruction: {
        uz: 'Qavs ichidagi soʻzlarni Ega, Kesim yoki Ikkinchi darajali boʻlak savatiga tashlang!',
        ru: 'Отнесите выделенное слово к Ega, Kesim или второстепенным членам!',
        en: 'Sort highlighted sentence words into Ega, Kesim, or Secondary parts!',
      },
      baskets: [
        { id: 'ega', label: { uz: 'Ega (Kim? Nima?)', ru: 'Ega (Подлежащее)', en: 'Ega (Subject)' }, color: '#2563EB' },
        { id: 'kesim', label: { uz: 'Kesim (Nima qildi?)', ru: 'Kesim (Сказуемое)', en: 'Kesim (Predicate)' }, color: '#D97706' },
        { id: 'other', label: { uz: 'Ikkinchi darajali boʻlak', ru: 'Второстеп. член', en: 'Secondary part' }, color: '#10B981' },
      ],
      sortCards: [
        { id: 'spc1', label: { uz: '[Anvar] bogʻda gullar ekdi.', ru: '[Anvar] bogʻda gullar ekdi.', en: '[Anvar] bogʻda gullar ekdi.' }, basketId: 'ega', explanation: { uz: 'Kim ekdi? — Anvar (Ega).', ru: 'Кто посадил? — Анвар (Ega).', en: 'Who planted? — Anvar (Ega).' } },
        { id: 'spc2', label: { uz: 'Anvar bogʻda gullar [ekdi].', ru: 'Anvar bogʻda gullar [ekdi].', en: 'Anvar bogʻda gullar [ekdi].' }, basketId: 'kesim', explanation: { uz: 'Nima qildi? — ekdi (Kesim).', ru: 'Что сделал? — посадил (Kesim).', en: 'Action at end — Kesim.' } },
        { id: 'spc3', label: { uz: 'Anvar [bogʻda] gullar ekdi.', ru: 'Anvar [bogʻda] gullar ekdi.', en: 'Anvar [bogʻda] gullar ekdi.' }, basketId: 'other', explanation: { uz: 'Qayerda? — bogʻda (oʻrin holi, ikkinchi darajali boʻlak).', ru: 'Где? — в саду (второстепенный член).', en: 'Where? — in the garden (adverbial).' } },
        { id: 'spc4', label: { uz: '[Bulbul] tongda sayradi.', ru: '[Bulbul] tongda sayradi.', en: '[Bulbul] tongda sayradi.' }, basketId: 'ega', explanation: { uz: 'Nima sayradi? — bulbul (Ega).', ru: 'Что запело? — соловей (Ega).', en: 'What sang? — bulbul (Ega).' } },
        { id: 'spc5', label: { uz: 'Bulbul tongda [sayradi].', ru: 'Bulbul tongda [sayradi].', en: 'Bulbul tongda [sayradi].' }, basketId: 'kesim', explanation: { uz: 'Nima qildi? — sayradi (Kesim).', ru: 'Что сделал? — запел (Kesim).', en: 'Verb at end — Kesim.' } },
        { id: 'spc6', label: { uz: 'Bulbul [tongda] sayradi.', ru: 'Bulbul [tongda] sayradi.', en: 'Bulbul [tongda] sayradi.' }, basketId: 'other', explanation: { uz: 'Qachon? — tongda (payt holi, ikkinchi darajali boʻlak).', ru: 'Когда? — на рассвете (второстеп. член).', en: 'When? — at dawn (time modifier).' } },
      ],
    },
    {
      id: 'sp-car',
      type: 'car-race',
      title: {
        uz: 'Sintaksis poygasi: Ega va Kesim',
        ru: 'Гонка синтаксиса: Ega и Kesim',
        en: 'Ega & Kesim Speed Race',
      },
      instruction: {
        uz: 'Gapdagi ega va kesimni toʻgʻri topib marraga yeting!',
        ru: 'Верно определяйте Ega и Kesim и обгоняйте соперников!',
        en: 'Identify Ega and Kesim accurately to cross the finish line!',
      },
      quizQuestions: [
        {
          id: 'spq1',
          prompt: {
            uz: '«Tonggi shabada barglarni tebratdi» gapida EGA qaysi?',
            ru: 'Где Ega (подлежащее) в предложении «Tonggi shabada barglarni tebratdi»?',
            en: 'Which word is Ega (Subject) in «Tonggi shabada barglarni tebratdi»?',
          },
          options: [
            { uz: 'shabada', ru: 'shabada', en: 'shabada' },
            { uz: 'tebratdi', ru: 'tebratdi', en: 'tebratdi' },
            { uz: 'barglarni', ru: 'barglarni', en: 'barglarni' },
            { uz: 'tonggi', ru: 'tonggi', en: 'tonggi' },
          ],
          correctIndex: 0,
          explanation: { uz: 'Nima tebratdi? — shabada (Ega).', ru: 'Что колыхнуло? — ветерок (shabada).', en: 'What swayed the leaves? — shabada (breeze).' },
        },
        {
          id: 'spq2',
          prompt: {
            uz: '«Bizning sinfimiz musobaqada gʻolib boʻldi» — KESIM qaysi?',
            ru: 'Найдите Kesim в предложении «Bizning sinfimiz musobaqada gʻolib boʻldi»:',
            en: 'Find Kesim (Predicate) in «Bizning sinfimiz musobaqada gʻolib boʻldi»:',
          },
          options: [
            { uz: 'gʻolib boʻldi', ru: 'gʻolib boʻldi', en: 'gʻolib boʻldi' },
            { uz: 'sinfimiz', ru: 'sinfimiz', en: 'sinfimiz' },
            { uz: 'musobaqada', ru: 'musobaqada', en: 'musobaqada' },
            { uz: 'bizning', ru: 'bizning', en: 'bizning' },
          ],
          correctIndex: 0,
          explanation: { uz: 'Nima qildi? — gʻolib boʻldi (qoʻshma kesim).', ru: 'Что сделал? — победил (gʻolib boʻldi).', en: 'What happened? — gʻolib boʻldi (won).' },
        },
        {
          id: 'spq3',
          prompt: {
            uz: 'Oʻzbek tilida kesim odatda gapning qayerida joylashadi?',
            ru: 'Где обычно стоит сказуемое (Kesim) в узбекском предложении?',
            en: 'Where is the Predicate (Kesim) usually placed in an Uzbek sentence?',
          },
          options: [
            { uz: 'Gap oxirida', ru: 'В конце предложения', en: 'At the end of the sentence' },
            { uz: 'Faqat gap boshida', ru: 'Только в начале', en: 'Always at the beginning' },
            { uz: 'Verguldan oldin', ru: 'Перед запятой', en: 'Before a comma' },
            { uz: 'Gapda boʻlmaydi', ru: 'Его нет в предложении', en: 'Not in the sentence' },
          ],
          correctIndex: 0,
          explanation: { uz: 'Oʻzbek tili sintaksisida ega boshroqda, kesim esa odatda gap oxirida keladi.', ru: 'В узбекском языке сказуемое стоит в конце.', en: 'Uzbek follows Subject-Object-Verb order, so Kesim closes the sentence.' },
        },
        {
          id: 'spq4',
          prompt: {
            uz: '«Toshkent — goʻzal va qadimiy shahar» gapida «shahar» nima?',
            ru: 'Чем является слово «shahar» в предложении «Toshkent — goʻzal shahar»?',
            en: 'In «Toshkent — goʻzal shahar», what role is «shahar»?',
          },
          options: [
            { uz: 'Ot-kesim', ru: 'Именное сказуемое (Kesim)', en: 'Noun Predicate (Kesim)' },
            { uz: 'Ega', ru: 'Подлежащее (Ega)', en: 'Subject (Ega)' },
            { uz: 'Omonim', ru: 'Омоним', en: 'Homonym' },
            { uz: 'Son', ru: 'Числительное', en: 'Numeral' },
          ],
          correctIndex: 0,
          explanation: { uz: 'Toshkent (Ega) — qanday shahar? — shahar (Kesim).', ru: 'Toshkent — Ega, shahar — именное сказуемое (Kesim).', en: 'Toshkent is the Subject; shahar acts as a noun predicate (Kesim).' },
        },
        {
          id: 'spq5',
          prompt: {
            uz: '«Quyosh chiqdi» — necha boʻlakli gap?',
            ru: 'Из каких членов состоит предложение «Quyosh chiqdi»?',
            en: 'What does «Quyosh chiqdi» consist of?',
          },
          options: [
            { uz: 'Faqat Ega va Kesimdan (yigʻiq gap)', ru: 'Только из Ega и Kesim', en: 'Only Ega and Kesim' },
            { uz: 'Faqat ikkinchi darajali boʻlaklardan', ru: 'Только из второстепенных', en: 'Only secondary parts' },
            { uz: 'Ikkita kesimdan', ru: 'Из двух сказуемых', en: 'Two predicates' },
            { uz: 'Undalmali gap', ru: 'С обращением', en: 'With a vocative' },
          ],
          correctIndex: 0,
          explanation: { uz: 'Quyosh (Ega) + chiqdi (Kesim) — yigʻiq gap.', ru: 'Quyosh (Ega) + chiqdi (Kesim) — нераспространённое предложение.', en: 'Just Subject + Predicate.' },
        },
      ],
    },
  ],
};
