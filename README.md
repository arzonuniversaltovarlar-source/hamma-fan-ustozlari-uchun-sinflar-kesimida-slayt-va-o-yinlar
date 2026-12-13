# Darsplay — Interaktiv taʼlimiy oʻyinlar va slaydlar platformasi

**Darsplay** — 0–9-sinf oʻquvchilari hamda oʻqituvchilar uchun moʻljallangan 100% brauzerda ishlovchi (statik) taʼlimiy veb-ilova. Hech qanday server, maʼlumotlar bazasi yoki roʻyxatdan oʻtish talab qilinmaydi — barcha natijalar va yaratilgan mavzular `localStorage` xotirasida saqlanadi.

## Ishga tushirish va Vercel orqali joylash

```bash
npm install
npm run dev       # Mahalliy ishga tushirish
npm run build     # Ishlab chiqarish uchun yigʻish (dist/ papkasi)
```

Vercel'ga GitHub orqali joylaganda `vercel.json` fayli avtomatik SPA yoʻnaltirishni taʼminlaydi (sahifani yangilaganda 404 xatoligi chiqmaydi).

---

## Yangi mavzu qanday qoʻshiladi?

### 1-usul: Oʻqituvchi konstruktori orqali (kod yozmasdan)
Ilovadagi **«Oʻzingiz yarating»** (`/create`) sahifasini oching, mavzu nomi va kamida **6 ta** savol-javob kiriting (yoki JSON fayl yuklang). Darsplay avtomatik ravishda 6 xil oʻyin va savol slaydlarini yaratib beradi.

### 2-usul: Kodga doimiy mavzu qoʻshish
1. Tegishli fan papkasida yangi TypeScript fayl yarating, masalan:
   `src/data/math/multiplication.ts`
2. Faylda `TopicData` turidagi obyekt eksport qiling (`src/types/curriculum.ts` ga qarang):
   - `id`: takrorlanmas identifikator (masalan, `'math-multiplication'`)
   - `subjectId`: `'math' | 'ona-tili' | 'reading' | 'informatics' | 'russian' | 'english' | 'science' | 'chemistry' | 'physics'`
   - `grades`: mos sinflar massivi (masalan, `[2, 3, 4]`)
   - `status`: `'ready'`
   - `title`, `subtitle`: `{ uz, ru, en }` koʻrinishida 3 tilda (oʻzbek tilida toʻgʻri `oʻ` va `gʻ` harflaridan foydalaning)
   - `keywords`: qidiruv uchun `{ uz: [...], ru: [...], en: [...] }` kalit soʻzlari
   - `slides`: 6–8 ta slayd (`title`, `goal`, `explanation`, `example`, `fact`, `mini-question`, `summary`)
   - `games`: kamida 3 ta oʻyin (har birida kamida 8 ta savol/juftlik). Mavjud oʻyin turlari:
     - `quiz-race`, `match-pairs`, `memory-cards`, `drag-sort`, `word-builder`, `true-false`, `balloon-pop`, `put-in-order`, `spin-wheel`, `team-battle`, `robot-maze`, `fraction-pizza`.
3. Yaratilgan mavzuni `src/data/index.ts` faylidagi `READY_TOPICS` massiviga import qilib qoʻshing.
4. `npm run lint` va `npm run build` buyruqlari bilan xatolik yoʻqligini tekshiring!
