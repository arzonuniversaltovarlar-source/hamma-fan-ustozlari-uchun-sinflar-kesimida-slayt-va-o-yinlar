import { TopicData } from '../../types/curriculum';

export const partsOfSpeechTopic: TopicData = {
  id: 'ot-parts-of-speech',
  subjectId: 'ona-tili',
  grades: [2, 3, 4, 5, 6],
  status: 'ready',
  title: {
    uz: 'Soʻz turkumlari (Ot, Sifat, Son, Feʼl)',
    ru: 'Части речи узбекского языка (Ot, Sifat, Son, Feʼl)',
    en: 'Uzbek Parts of Speech (Noun, Adj, Number, Verb)',
  },
  subtitle: {
    uz: 'Kim? Nima? Qanday? Nechta? Nima qildi? savollari asosida soʻzlarni ajratish',
    ru: 'Определение частей речи по вопросам Kim? Nima? Qanday? Nechta? Nima qildi?',
    en: 'Classify Uzbek nouns, adjectives, numerals, and verbs by question words',
  },
  keywords: {
    uz: ['soʻz turkumlari', 'ot', 'sifat', 'son', 'fel', 'ona tili'],
    ru: ['части речи', 'существительное', 'прилагательное', 'числительное', 'глагол'],
    en: ['parts of speech', 'noun', 'adjective', 'numeral', 'verb'],
  },
  slides: [
    {
      id: 'ot-pos-s1',
      kind: 'title',
      title: {
        uz: 'Asosiy mustaqil soʻz turkumlari',
        ru: 'Основные части речи в узбекском языке',
        en: 'Core Parts of Speech in Uzbek',
      },
      body: {
        uz: 'Har bir soʻz oʻz savoli va vazifasiga ega. Eng koʻp uchraydigan 4 ta mustaqil soʻz turkumi: Ot, Sifat, Son va Feʼl.',
        ru: 'У каждой части речи есть свой вопрос. Четыре главные самостоятельные части речи: Ot, Sifat, Son и Feʼl.',
        en: 'Every word belongs to a part of speech based on what question it answers: Ot, Sifat, Son, or Feʼl.',
      },
      visual: 'ona-tili-lexics',
    },
    {
      id: 'ot-pos-s2',
      kind: 'explanation',
      title: {
        uz: 'Ot va Sifat',
        ru: 'Ot (Существительное) и Sifat (Прилагательное)',
        en: 'Ot (Noun) and Sifat (Adjective)',
      },
      body: {
        uz: 'Ot — shaxs va narsa nomini bildiradi (Kim? Nima? Qayer?). Sifat — shaxs va narsaning belgisini bildiradi (Qanday? Qanaqa?).',
        ru: 'Ot называет предмет или лицо (Kim? Nima?). Sifat обозначает признак предмета (Qanday? Qanaqa?).',
        en: 'Ot names people, places, or things (Kim? Nima?). Sifat describes qualities or colors (Qanday?).',
      },
      highlight: {
        uz: 'Ot: oʻquvchi, kitob, maktab · Sifat: bilimli, qizil, shirin',
        ru: 'Ot: oʻquvchi (ученик), kitob (книга) · Sifat: bilimli (знающий), qizil (красный)',
        en: 'Ot: oʻquvchi (student), kitob (book) · Sifat: qizil (red), shirin (sweet)',
      },
      visual: 'vowels-consonants',
    },
    {
      id: 'ot-pos-s3',
      kind: 'example',
      title: {
        uz: 'Son va Feʼl',
        ru: 'Son (Числительное) и Feʼl (Глагол)',
        en: 'Son (Numeral) and Feʼl (Verb)',
      },
      body: {
        uz: 'Son — sanogʻini va tartibini bildiradi (Nechta? Nechanchi?). Feʼl — harakat va holatni bildiradi (Nima qildi? Nima qilyapti?).',
        ru: 'Son обозначает количество или порядок (Nechta? Nechanchi?). Feʼl обозначает действие (Nima qildi?).',
        en: 'Son shows count or order (Nechta? Nechanchi?). Feʼl expresses actions or states (Nima qildi?).',
      },
      highlight: {
        uz: 'Son: beshta, ikkinchi, oʻnta · Feʼl: oʻqidi, yugurdi, kuylayapti',
        ru: 'Son: beshta (пять), ikkinchi (второй) · Feʼl: oʻqidi (читал), yugurdi (бежал)',
        en: 'Son: beshta (five), ikkinchi (second) · Feʼl: oʻqidi (read), yugurdi (ran)',
      },
      visual: 'ona-tili-syntax',
    },
    {
      id: 'ot-pos-s4',
      kind: 'mini-question',
      title: {
        uz: 'Savolga qarab toping!',
        ru: 'Определите по вопросу!',
        en: 'Identify by Question!',
      },
      body: {
        uz: '«Uchta yashil olma pishdi» gapidagi soʻzlar qaysi turkumga kiradi?',
        ru: 'К какой части речи относится слово «yashil» (зелёное) и «pishdi» (созрело)?',
        en: 'Analyze «Uchta yashil olma pishdi» (Three green apples ripened):',
      },
      miniQuestion: {
        question: {
          uz: '«Uchta» / «yashil» / «olma» / «pishdi» soʻzlari turkumini ayting:',
          ru: 'Разберите слова: «uchta», «yashil», «olma», «pishdi»:',
          en: 'Classify «uchta», «yashil», «olma», «pishdi»:',
        },
        answer: {
          uz: 'Uchta — Son · Yashil — Sifat · Olma — Ot · Pishdi — Feʼl!',
          ru: 'Uchta — Son · Yashil — Sifat · Olma — Ot · Pishdi — Feʼl!',
          en: 'Uchta — Numeral · Yashil — Adjective · Olma — Noun · Pishdi — Verb!',
        },
      },
    },
  ],
  games: [
    {
      id: 'pos-sort',
      type: 'drag-sort',
      title: {
        uz: 'Soʻz turkumlari savati',
        ru: 'Корзина частей речи',
        en: 'Parts of Speech Sorting',
      },
      instruction: {
        uz: 'Soʻzni savoliga qarab Ot, Sifat, Son yoki Feʼl savatiga soling!',
        ru: 'Распределите слова в корзины Ot, Sifat, Son и Feʼl!',
        en: 'Sort each Uzbek word into Noun, Adjective, Numeral, or Verb!',
      },
      baskets: [
        { id: 'ot', label: { uz: 'Ot (Kim? Nima?)', ru: 'Ot (Кто? Что?)', en: 'Ot (Noun)' }, color: '#0284C7' },
        { id: 'sifat', label: { uz: 'Sifat (Qanday?)', ru: 'Sifat (Какой?)', en: 'Sifat (Adjective)' }, color: '#D97706' },
        { id: 'son', label: { uz: 'Son (Nechta?)', ru: 'Son (Сколько?)', en: 'Son (Numeral)' }, color: '#10B981' },
        { id: 'fel', label: { uz: 'Feʼl (Nima qildi?)', ru: 'Feʼl (Что делал?)', en: 'Feʼl (Verb)' }, color: '#E11D48' },
      ],
      sortCards: [
        { id: 'ps1', label: { uz: 'Kitob', ru: 'Kitob (книга)', en: 'Kitob (book)' }, basketId: 'ot', explanation: { uz: 'Nima? — Kitob (Ot).', ru: 'Отвечает на вопрос Nima? — Ot.', en: 'Answers What? — Ot.' } },
        { id: 'ps2', label: { uz: 'Aqlli', ru: 'Aqlli (умный)', en: 'Aqlli (smart)' }, basketId: 'sifat', explanation: { uz: 'Qanday? — Aqlli (Sifat).', ru: 'Отвечает на вопрос Qanday? — Sifat.', en: 'Answers What kind? — Sifat.' } },
        { id: 'ps3', label: { uz: 'Yetti', ru: 'Yetti (семь)', en: 'Yetti (seven)' }, basketId: 'son', explanation: { uz: 'Nechta? — Yetti (Son).', ru: 'Отвечает на вопрос Nechta? — Son.', en: 'Answers How many? — Son.' } },
        { id: 'ps4', label: { uz: 'Yozdi', ru: 'Yozdi (написал)', en: 'Yozdi (wrote)' }, basketId: 'fel', explanation: { uz: 'Nima qildi? — Yozdi (Feʼl).', ru: 'Отвечает на вопрос Nima qildi? — Feʼl.', en: 'Action word — Feʼl.' } },
        { id: 'ps5', label: { uz: 'Shifokor', ru: 'Shifokor (врач)', en: 'Shifokor (doctor)' }, basketId: 'ot', explanation: { uz: 'Kim? — Shifokor (Ot).', ru: 'Отвечает на вопрос Kim? — Ot.', en: 'Answers Who? — Ot.' } },
        { id: 'ps6', label: { uz: 'Moviy', ru: 'Moviy (голубой)', en: 'Moviy (blue)' }, basketId: 'sifat', explanation: { uz: 'Qanday? — Moviy (rang belgisi, Sifat).', ru: 'Цвет (Qanday?) — Sifat.', en: 'Color adjective — Sifat.' } },
        { id: 'ps7', label: { uz: 'Uchinchi', ru: 'Uchinchi (третий)', en: 'Uchinchi (third)' }, basketId: 'son', explanation: { uz: 'Nechanchi? — Uchinchi (tartib son).', ru: 'Порядковое числительное — Son.', en: 'Ordinal numeral — Son.' } },
        { id: 'ps8', label: { uz: 'Yuguryapti', ru: 'Yuguryapti (бежит)', en: 'Yuguryapti (is running)' }, basketId: 'fel', explanation: { uz: 'Nima qilyapti? — Yuguryapti (Feʼl).', ru: 'Действие — Feʼl.', en: 'Present action — Feʼl.' } },
      ],
    },
    {
      id: 'pos-quiz',
      type: 'quiz-race',
      title: {
        uz: 'Savol-javob poygasi',
        ru: 'Викторина: Части речи',
        en: 'Parts of Speech Quiz Race',
      },
      instruction: {
        uz: 'Soʻzning qaysi turkumga tegishli ekanini tez toping!',
        ru: 'Быстро определите, к какой части речи относится слово!',
        en: 'Identify the correct part of speech as fast as you can!',
      },
      quizQuestions: [
        {
          id: 'pq1',
          prompt: { uz: '«Qanday?» savoliga javob boʻladigan soʻz turkumi:', ru: 'Какая часть речи отвечает на вопрос «Qanday?» (Какой?):', en: 'Which part of speech answers «Qanday?» (What kind?):' },
          options: [
            { uz: 'Sifat', ru: 'Sifat (Прилагательное)', en: 'Sifat (Adjective)' },
            { uz: 'Ot', ru: 'Ot (Существительное)', en: 'Ot (Noun)' },
            { uz: 'Son', ru: 'Son (Числительное)', en: 'Son (Numeral)' },
            { uz: 'Feʼl', ru: 'Feʼl (Глагол)', en: 'Feʼl (Verb)' },
          ],
          correctIndex: 0,
          explanation: { uz: 'Sifat narsa va shaxsning belgisini bildirib, «qanday?» savoliga javob beradi.', ru: 'Sifat обозначает признак предмета.', en: 'Sifat describes attributes.' },
        },
        {
          id: 'pq2',
          prompt: { uz: 'Qaysi qatorda faqat FEʼLlar berilgan?', ru: 'В какой строке даны только глаголы (Feʼl)?', en: 'Which row contains ONLY verbs (Feʼl)?' },
          options: [
            { uz: 'oʻqidi, uchdi, kuldi', ru: 'oʻqidi, uchdi, kuldi', en: 'oʻqidi, uchdi, kuldi' },
            { uz: 'qizil, katta, yaxshi', ru: 'qizil, katta, yaxshi', en: 'qizil, katta, yaxshi' },
            { uz: 'togʻ, daryo, shamol', ru: 'togʻ, daryo, shamol', en: 'togʻ, daryo, shamol' },
            { uz: 'beshta, oʻn, birinchi', ru: 'beshta, oʻn, birinchi', en: 'beshta, oʻn, birinchi' },
          ],
          correctIndex: 0,
          explanation: { uz: 'Oʻqidi, uchdi, kuldi — harakat bildiruvchi feʼllardir.', ru: 'Эти слова обозначают действие.', en: 'All three express actions.' },
        },
        {
          id: 'pq3',
          prompt: { uz: '«Oʻquvchilar maktabga keldi» gapida nechta OT bor?', ru: 'Сколько существительных (Ot) в предложении «Oʻquvchilar maktabga keldi»?', en: 'How many nouns (Ot) are in «Oʻquvchilar maktabga keldi»?' },
          options: [
            { uz: '2 ta (oʻquvchilar, maktabga)', ru: '2 (oʻquvchilar, maktabga)', en: '2 (oʻquvchilar, maktabga)' },
            { uz: '1 ta (keldi)', ru: '1 (keldi)', en: '1 (keldi)' },
            { uz: '3 ta', ru: '3', en: '3' },
            { uz: '0 ta', ru: '0', en: '0' },
          ],
          correctIndex: 0,
          explanation: { uz: 'Kimlar? — oʻquvchilar (Ot); qayerga? — maktabga (Ot); keldi — Feʼl.', ru: 'Oʻquvchilar и maktabga — существительные.', en: 'Oʻquvchilar (students) and maktabga (to school) are nouns.' },
        },
        {
          id: 'pq4',
          prompt: { uz: '«Ellikta» soʻzi qaysi soʻz turkumiga kiradi?', ru: 'К какой части речи относится слово «Ellikta» (пятьдесят)?', en: 'What part of speech is «Ellikta» (fifty)?' },
          options: [
            { uz: 'Son', ru: 'Son (Числительное)', en: 'Son (Numeral)' },
            { uz: 'Sifat', ru: 'Sifat', en: 'Sifat' },
            { uz: 'Feʼl', ru: 'Feʼl', en: 'Feʼl' },
            { uz: 'Ot', ru: 'Ot', en: 'Ot' },
          ],
          correctIndex: 0,
          explanation: { uz: 'Nechta? — ellikta (dona son).', ru: 'Отвечает на вопрос Nechta? — Son.', en: 'Answers How many? — Numeral.' },
        },
        {
          id: 'pq5',
          prompt: { uz: '«Chiroyli gul ochildi» gapida «chiroyli» qaysi turkum?', ru: 'Какая часть речи слово «chiroyli» в фразе «Chiroyli gul ochildi»?', en: 'What part of speech is «chiroyli» in «Chiroyli gul ochildi»?' },
          options: [
            { uz: 'Sifat', ru: 'Sifat', en: 'Sifat (Adjective)' },
            { uz: 'Ot', ru: 'Ot', en: 'Ot (Noun)' },
            { uz: 'Feʼl', ru: 'Feʼl', en: 'Feʼl (Verb)' },
            { uz: 'Son', ru: 'Son', en: 'Son (Numeral)' },
          ],
          correctIndex: 0,
          explanation: { uz: 'Qanday gul? — chiroyli gul (Sifat).', ru: 'Отвечает на вопрос Qanday? — Sifat.', en: 'Qanday gul? — chiroyli (Adjective).' },
        },
        {
          id: 'pq6',
          prompt: { uz: '«Kim? Nima?» savollariga qaysi soʻz turkumi javob beradi?', ru: 'Какая часть речи отвечает на вопросы «Kim? Nima?»?', en: 'Which part of speech answers «Kim? Nima?» (Who? What?)?' },
          options: [
            { uz: 'Ot', ru: 'Ot (Существительное)', en: 'Ot (Noun)' },
            { uz: 'Son', ru: 'Son', en: 'Son' },
            { uz: 'Feʼl', ru: 'Feʼl', en: 'Feʼl' },
            { uz: 'Sifat', ru: 'Sifat', en: 'Sifat' },
          ],
          correctIndex: 0,
          explanation: { uz: 'Shaxs va narsa nomini bildiruvchi Ot «kim? nima?» savoliga javob beradi.', ru: 'Ot отвечает на вопросы Kim? Nima?.', en: 'Ot names people and things.' },
        },
      ],
    },
    {
      id: 'pos-tf',
      type: 'true-false',
      title: {
        uz: 'Toʻgʻrimi yoki Notoʻgʻri?',
        ru: 'Правда или Ложь?',
        en: 'True or False: Parts of Speech',
      },
      instruction: {
        uz: 'Fikr toʻgʻri boʻlsa Toʻgʻri, xato boʻlsa Notoʻgʻri tugmasini bosing!',
        ru: 'Оцените утверждение: Правда или Ложь!',
        en: 'Decide if each grammar statement is True or False!',
      },
      trueFalseItems: [
        { id: 'ptf1', statement: { uz: '«Togʻ» soʻzi «nima?» savoliga javob beradi va Ot turkumiga kiradi.', ru: 'Слово «Togʻ» (гора) относится к Ot (существительному).', en: '«Togʻ» (mountain) answers «nima?» and is a Noun (Ot).' }, isTrue: true, explanation: { uz: 'Narsa-predmet nomi — Ot.', ru: 'Верно, это существительное.', en: 'Correct, mountain is a noun.' } },
        { id: 'ptf2', statement: { uz: '«Yugurdi» soʻzi Sifat turkumiga kiradi.', ru: 'Слово «Yugurdi» (бежал) — это Sifat (прилагательное).', en: '«Yugurdi» (ran) is an Adjective (Sifat).' }, isTrue: false, explanation: { uz: '«Yugurdi» — harakat bildiradi, shuning uchun Feʼl.', ru: 'Нет, это действие — Feʼl (глагол).', en: 'False — running is an action (Feʼl / Verb).' } },
        { id: 'ptf3', statement: { uz: '«Oʻninchi» — tartib son.', ru: '«Oʻninchi» (десятый) — это Son (числительное).', en: '«Oʻninchi» (tenth) is a Numeral (Son).' }, isTrue: true, explanation: { uz: 'Nechanchi? — oʻninchi (Son).', ru: 'Верно, порядковое числительное.', en: 'Correct, it is an ordinal numeral.' } },
        { id: 'ptf4', statement: { uz: '«Shirin» soʻzi «nima qildi?» savoliga javob beradi.', ru: 'Слово «Shirin» (сладкий) отвечает на вопрос «Nima qildi?»', en: '«Shirin» (sweet) answers «What did it do?».' }, isTrue: false, explanation: { uz: '«Shirin» «qanday?» savoliga javob beradi (Sifat).', ru: 'Оно отвечает на вопрос Qanday? (Sifat).', en: 'False — it answers Qanday? (Adjective).' } },
      ],
    },
  ],
};
