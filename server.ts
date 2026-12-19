import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express, { type Request, type Response } from 'express';
import { GoogleGenAI } from '@google/genai';

type Language = 'uz' | 'ru' | 'en';

interface AiSlide {
  title: string;
  bullets: string[];
  keyHighlight: string;
  teacherNote: string;
  visualIdea: string;
}

interface AiQuizItem {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

interface AiMatchPair {
  left: string;
  right: string;
}

interface AiTrueFalseItem {
  statement: string;
  isTrue: boolean;
  explanation: string;
}

interface AiFlashcard {
  front: string;
  back: string;
  hint: string;
}

interface AiHandoutFillBlank {
  sentence: string;
  answer: string;
}

interface AiHandout {
  title: string;
  instructions: string;
  warmupQuestions: string[];
  fillInBlanks: AiHandoutFillBlank[];
  matchingLeft: string[];
  matchingRight: string[];
  openTasks: string[];
  exitTicket: string;
  answerKey: string[];
}

interface SavedAiProject {
  id: string;
  grade: number;
  subject: string;
  topic: string;
  teacherDescription: string;
  authorName: string;
  pdfFileName: string;
  language: Language;
  summary: string;
  objectives: string[];
  slides: AiSlide[];
  games: {
    quiz: AiQuizItem[];
    matching: AiMatchPair[];
    trueFalse: AiTrueFalseItem[];
    flashcards: AiFlashcard[];
  };
  handout: AiHandout;
  createdAt: string;
  updatedAt: string;
  usesCount: number;
}

const PORT = Number(process.env.PORT) || 3000;
const MAX_PDF_BYTES = 12 * 1024 * 1024;
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const DATA_DIR = path.resolve(process.cwd(), 'data');
const PROJECTS_FILE = path.resolve(DATA_DIR, 'teacher-projects.json');

if (!PROJECTS_FILE.startsWith(DATA_DIR + path.sep)) {
  throw new Error('Invalid storage path configuration.');
}

function ensureStorageReady(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(PROJECTS_FILE)) {
    fs.writeFileSync(PROJECTS_FILE, '[]', 'utf8');
  }
}

function readProjects(): SavedAiProject[] {
  ensureStorageReady();
  try {
    const raw = fs.readFileSync(PROJECTS_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeProjects(projects: SavedAiProject[]): void {
  ensureStorageReady();
  const tmpFile = path.resolve(DATA_DIR, `.teacher-projects.${crypto.randomUUID()}.tmp`);
  if (!tmpFile.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid temporary storage path.');
  }
  fs.writeFileSync(tmpFile, JSON.stringify(projects, null, 2), 'utf8');
  fs.renameSync(tmpFile, PROJECTS_FILE);
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\s+/g, ' ').trim().slice(0, maxLen);
}

function sanitizeLongText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function sanitizeFileName(value: unknown): string {
  const raw = typeof value === 'string' ? value : 'dars.pdf';
  const base = path.basename(raw).replace(/[^a-zA-Z0-9._\-\u0400-\u04FF ]+/g, '_').trim();
  const safe = (base || 'dars.pdf').slice(0, 120);
  return safe.toLowerCase().endsWith('.pdf') ? safe : `${safe}.pdf`;
}

function sanitizeStringArray(value: unknown, maxItems: number, maxLen: number): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => sanitizeText(item, maxLen))
    .filter((s) => s.length > 0)
    .slice(0, maxItems);
}

function buildAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

const LESSON_PACK_SCHEMA = {
  type: 'object',
  properties: {
    summary: { type: 'string' },
    objectives: {
      type: 'array',
      items: { type: 'string' },
    },
    slides: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          title: { type: 'string' },
          bullets: { type: 'array', items: { type: 'string' } },
          keyHighlight: { type: 'string' },
          teacherNote: { type: 'string' },
          visualIdea: { type: 'string' },
        },
        required: ['title', 'bullets', 'keyHighlight', 'teacherNote', 'visualIdea'],
      },
    },
    games: {
      type: 'object',
      properties: {
        quiz: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              question: { type: 'string' },
              options: { type: 'array', items: { type: 'string' } },
              correctIndex: { type: 'integer' },
              explanation: { type: 'string' },
            },
            required: ['question', 'options', 'correctIndex', 'explanation'],
          },
        },
        matching: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              left: { type: 'string' },
              right: { type: 'string' },
            },
            required: ['left', 'right'],
          },
        },
        trueFalse: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              statement: { type: 'string' },
              isTrue: { type: 'boolean' },
              explanation: { type: 'string' },
            },
            required: ['statement', 'isTrue', 'explanation'],
          },
        },
        flashcards: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              front: { type: 'string' },
              back: { type: 'string' },
              hint: { type: 'string' },
            },
            required: ['front', 'back', 'hint'],
          },
        },
      },
      required: ['quiz', 'matching', 'trueFalse', 'flashcards'],
    },
    handout: {
      type: 'object',
      properties: {
        title: { type: 'string' },
        instructions: { type: 'string' },
        warmupQuestions: { type: 'array', items: { type: 'string' } },
        fillInBlanks: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              sentence: { type: 'string' },
              answer: { type: 'string' },
            },
            required: ['sentence', 'answer'],
          },
        },
        matchingLeft: { type: 'array', items: { type: 'string' } },
        matchingRight: { type: 'array', items: { type: 'string' } },
        openTasks: { type: 'array', items: { type: 'string' } },
        exitTicket: { type: 'string' },
        answerKey: { type: 'array', items: { type: 'string' } },
      },
      required: [
        'title',
        'instructions',
        'warmupQuestions',
        'fillInBlanks',
        'matchingLeft',
        'matchingRight',
        'openTasks',
        'exitTicket',
        'answerKey',
      ],
    },
  },
  required: ['summary', 'objectives', 'slides', 'games', 'handout'],
};

function getLanguageName(lang: Language): string {
  if (lang === 'ru') return 'Russian';
  if (lang === 'en') return 'English';
  return 'Uzbek (Latin script, clear natural pedagogical Uzbek)';
}

function getLocalizedError(lang: Language, code: 'missing_key' | 'invalid_key' | 'quota' | 'bad_pdf' | 'missing_fields' | 'generic'): string {
  const table: Record<typeof code, Record<Language, string>> = {
    missing_key: {
      uz: 'AI kaliti sozlanmagan. Iltimos, Settings > Secrets boʻlimida GEMINI_API_KEY ni tekshiring.',
      ru: 'Ключ AI не настроен. Проверьте GEMINI_API_KEY в разделе Settings > Secrets.',
      en: 'AI key is not configured. Please check GEMINI_API_KEY in Settings > Secrets.',
    },
    invalid_key: {
      uz: 'AI kaliti yaroqsiz yoki ruxsat etilmagan. Settings > Secrets boʻlimini tekshiring.',
      ru: 'Ключ AI недействителен или нет доступа. Проверьте Settings > Secrets.',
      en: 'AI key is invalid or unauthorized. Please check Settings > Secrets.',
    },
    quota: {
      uz: 'AI soʻrovlar limiti tugadi. Biroz kutib qayta urinib koʻring yoki Settings > Secrets boʻlimida kalitni tekshiring.',
      ru: 'Превышен лимит запросов AI. Попробуйте позже или проверьте ключ в Settings > Secrets.',
      en: 'AI request quota exceeded. Please try again later or check your key in Settings > Secrets.',
    },
    bad_pdf: {
      uz: 'Yuklangan fayl haqiqiy PDF emas yoki hajmi 12 MB dan katta.',
      ru: 'Загруженный файл не является корректным PDF или превышает 12 МБ.',
      en: 'Uploaded file is not a valid PDF or exceeds the 12 MB limit.',
    },
    missing_fields: {
      uz: 'Sinf, fan, mavzu nomi, tarif va PDF faylni toʻliq kiriting.',
      ru: 'Заполните класс, предмет, тему, описание и загрузите PDF файл.',
      en: 'Please provide grade, subject, topic, description, and a PDF file.',
    },
    generic: {
      uz: 'AI javobini tayyorlashda xatolik yuz berdi. Iltimos, qayta urinib koʻring.',
      ru: 'Произошла ошибка при генерации материалов AI. Попробуйте еще раз.',
      en: 'Failed to generate lesson materials. Please try again.',
    },
  };
  return table[code][lang];
}

function normalizeLessonOutput(raw: Record<string, unknown>, fallbackTopic: string): Pick<
  SavedAiProject,
  'summary' | 'objectives' | 'slides' | 'games' | 'handout'
> {
  const slidesRaw = Array.isArray(raw.slides) ? raw.slides : [];
  const slides: AiSlide[] = slidesRaw
    .slice(0, 10)
    .map((item) => {
      const s = (item && typeof item === 'object' ? item : {}) as Record<string, unknown>;
      return {
        title: sanitizeText(s.title, 160) || fallbackTopic,
        bullets: sanitizeStringArray(s.bullets, 6, 260),
        keyHighlight: sanitizeText(s.keyHighlight, 240),
        teacherNote: sanitizeLongText(s.teacherNote, 500),
        visualIdea: sanitizeText(s.visualIdea, 220),
      };
    })
    .filter((s) => s.title.length > 0 && s.bullets.length > 0);

  const gamesRaw = (raw.games && typeof raw.games === 'object' ? raw.games : {}) as Record<string, unknown>;

  const quiz: AiQuizItem[] = (Array.isArray(gamesRaw.quiz) ? gamesRaw.quiz : [])
    .slice(0, 10)
    .map((item) => {
      const q = (item && typeof item === 'object' ? item : {}) as Record<string, unknown>;
      const options = sanitizeStringArray(q.options, 4, 180);
      const rawIdx = typeof q.correctIndex === 'number' && Number.isInteger(q.correctIndex) ? q.correctIndex : 0;
      const correctIndex = options.length > 0 ? Math.max(0, Math.min(rawIdx, options.length - 1)) : 0;
      return {
        question: sanitizeText(q.question, 320),
        options,
        correctIndex,
        explanation: sanitizeText(q.explanation, 320),
      };
    })
    .filter((q) => q.question.length > 0 && q.options.length >= 2);

  const matching: AiMatchPair[] = (Array.isArray(gamesRaw.matching) ? gamesRaw.matching : [])
    .slice(0, 10)
    .map((item) => {
      const p = (item && typeof item === 'object' ? item : {}) as Record<string, unknown>;
      return {
        left: sanitizeText(p.left, 160),
        right: sanitizeText(p.right, 220),
      };
    })
    .filter((p) => p.left.length > 0 && p.right.length > 0);

  const trueFalse: AiTrueFalseItem[] = (Array.isArray(gamesRaw.trueFalse) ? gamesRaw.trueFalse : [])
    .slice(0, 10)
    .map((item) => {
      const tf = (item && typeof item === 'object' ? item : {}) as Record<string, unknown>;
      return {
        statement: sanitizeText(tf.statement, 280),
        isTrue: Boolean(tf.isTrue),
        explanation: sanitizeText(tf.explanation, 300),
      };
    })
    .filter((tf) => tf.statement.length > 0);

  const flashcards: AiFlashcard[] = (Array.isArray(gamesRaw.flashcards) ? gamesRaw.flashcards : [])
    .slice(0, 12)
    .map((item) => {
      const fc = (item && typeof item === 'object' ? item : {}) as Record<string, unknown>;
      return {
        front: sanitizeText(fc.front, 180),
        back: sanitizeText(fc.back, 300),
        hint: sanitizeText(fc.hint, 180),
      };
    })
    .filter((fc) => fc.front.length > 0 && fc.back.length > 0);

  const handoutRaw = (raw.handout && typeof raw.handout === 'object' ? raw.handout : {}) as Record<string, unknown>;
  const fillInBlanks: AiHandoutFillBlank[] = (Array.isArray(handoutRaw.fillInBlanks) ? handoutRaw.fillInBlanks : [])
    .slice(0, 8)
    .map((item) => {
      const fb = (item && typeof item === 'object' ? item : {}) as Record<string, unknown>;
      return {
        sentence: sanitizeText(fb.sentence, 300),
        answer: sanitizeText(fb.answer, 120),
      };
    })
    .filter((fb) => fb.sentence.length > 0);

  return {
    summary: sanitizeLongText(raw.summary, 600),
    objectives: sanitizeStringArray(raw.objectives, 6, 220),
    slides,
    games: {
      quiz,
      matching,
      trueFalse,
      flashcards,
    },
    handout: {
      title: sanitizeText(handoutRaw.title, 180) || fallbackTopic,
      instructions: sanitizeLongText(handoutRaw.instructions, 400),
      warmupQuestions: sanitizeStringArray(handoutRaw.warmupQuestions, 5, 260),
      fillInBlanks,
      matchingLeft: sanitizeStringArray(handoutRaw.matchingLeft, 8, 160),
      matchingRight: sanitizeStringArray(handoutRaw.matchingRight, 8, 220),
      openTasks: sanitizeStringArray(handoutRaw.openTasks, 5, 320),
      exitTicket: sanitizeText(handoutRaw.exitTicket, 280),
      answerKey: sanitizeStringArray(handoutRaw.answerKey, 20, 260),
    },
  };
}

async function callGeminiWithRetry(
  ai: GoogleGenAI,
  payload: Parameters<GoogleGenAI['interactions']['create']>[0]
) {
  let lastError: unknown;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      return await ai.interactions.create(payload);
    } catch (err) {
      lastError = err;
      const msg = err instanceof Error ? err.message : String(err);
      const isTransient = /5\d{2}|ECONNRESET|ETIMEDOUT|temporar|overloaded/i.test(msg);
      if (!isTransient || attempt === 2) throw err;
      await new Promise((resolve) => setTimeout(resolve, 600 * Math.pow(2, attempt)));
    }
  }
  throw lastError;
}

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '20mb' }));

// List all permanently saved teacher projects (public read so every visiting teacher can use them)
app.get('/api/ai-projects', (req: Request, res: Response) => {
  const gradeParam = typeof req.query.grade === 'string' ? req.query.grade.trim() : '';
  const subjectParam = typeof req.query.subject === 'string' ? req.query.subject.trim().toLowerCase() : '';
  const queryParam = typeof req.query.q === 'string' ? req.query.q.trim().toLowerCase() : '';

  let list = readProjects().sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  if (gradeParam !== '') {
    const g = Number(gradeParam);
    if (Number.isInteger(g) && g >= 0 && g <= 11) {
      list = list.filter((p) => p.grade === g);
    }
  }
  if (subjectParam) {
    list = list.filter((p) => p.subject.toLowerCase().includes(subjectParam));
  }
  if (queryParam) {
    list = list.filter(
      (p) =>
        p.topic.toLowerCase().includes(queryParam) ||
        p.subject.toLowerCase().includes(queryParam) ||
        p.summary.toLowerCase().includes(queryParam) ||
        p.authorName.toLowerCase().includes(queryParam)
    );
  }

  res.json({ projects: list });
});

app.get('/api/ai-projects/:id', (req: Request, res: Response) => {
  const id = String(req.params.id ?? '');
  if (!UUID_PATTERN.test(id)) {
    res.status(400).json({ error: 'Invalid project ID.' });
    return;
  }
  const project = readProjects().find((p) => p.id === id);
  if (!project) {
    res.status(404).json({ error: 'Project not found.' });
    return;
  }
  res.json({ project });
});

app.post('/api/ai-projects/:id/use', (req: Request, res: Response) => {
  const id = String(req.params.id ?? '');
  if (!UUID_PATTERN.test(id)) {
    res.status(400).json({ error: 'Invalid project ID.' });
    return;
  }
  const projects = readProjects();
  const idx = projects.findIndex((p) => p.id === id);
  if (idx === -1) {
    res.status(404).json({ error: 'Project not found.' });
    return;
  }
  projects[idx] = {
    ...projects[idx],
    usesCount: (projects[idx].usesCount ?? 0) + 1,
    updatedAt: new Date().toISOString(),
  };
  writeProjects(projects);
  res.json({ project: projects[idx] });
});

app.post('/api/ai-assistant/generate', async (req: Request, res: Response) => {
  const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<string, unknown>;

  const language: Language =
    body.language === 'ru' ? 'ru' : body.language === 'en' ? 'en' : 'uz';
  const grade = Number(body.grade);
  const subject = sanitizeText(body.subject, 80);
  const topic = sanitizeText(body.topic, 140);
  const description = sanitizeLongText(body.description, 2000);
  const authorName = sanitizeText(body.authorName, 60) || (language === 'ru' ? 'Учитель' : language === 'en' ? 'Teacher' : 'Ustoz');
  const pdfFileName = sanitizeFileName(body.pdfFileName);
  const rawBase64 = typeof body.pdfBase64 === 'string' ? body.pdfBase64.trim() : '';

  if (
    !Number.isInteger(grade) ||
    grade < 0 ||
    grade > 11 ||
    subject.length < 2 ||
    topic.length < 2 ||
    description.length < 5 ||
    rawBase64.length < 16
  ) {
    res.status(400).json({ error: getLocalizedError(language, 'missing_fields') });
    return;
  }

  const cleanBase64 = rawBase64.replace(/^data:application\/pdf;base64,/i, '').replace(/\s+/g, '');
  let pdfBuffer: Buffer;
  try {
    pdfBuffer = Buffer.from(cleanBase64, 'base64');
  } catch {
    res.status(400).json({ error: getLocalizedError(language, 'bad_pdf') });
    return;
  }

  // Verify PDF magic header (%PDF-) and size limit
  const header = pdfBuffer.subarray(0, 5).toString('ascii');
  if (!header.startsWith('%PDF-') || pdfBuffer.length === 0 || pdfBuffer.length > MAX_PDF_BYTES) {
    res.status(400).json({ error: getLocalizedError(language, 'bad_pdf') });
    return;
  }

  const ai = buildAiClient();
  if (!ai) {
    res.status(503).json({ error: getLocalizedError(language, 'missing_key') });
    return;
  }

  const targetLangName = getLanguageName(language);
  const systemInstruction = `You are DarsAI, a warm, expert school teacher assistant for grades 0 to 11.
Analyze the attached PDF textbook/lesson material carefully and follow the teacher's instructions verbatim.
Respond ONLY with valid JSON matching the requested schema, written entirely in ${targetLangName}.
Create classroom-ready, engaging, accurate, age-appropriate materials tailored to Grade ${grade}, Subject "${subject}", Topic "${topic}":
- summary: concise 2-3 sentence lesson summary.
- objectives: 3-5 clear measurable learning objectives.
- slides: 6-8 lively presentation slides with concise bullets (3-5 per slide), a bold keyHighlight takeaway, a practical teacherNote tip, and a concrete visualIdea suggestion.
- games.quiz: 7 engaging multiple-choice questions with EXACTLY 4 distinct options, accurate 0-based correctIndex, and a short friendly explanation.
- games.matching: 6-8 crisp matching pairs (left term/concept -> right definition/example/match).
- games.trueFalse: 6-8 interesting True/False statements with clear explanations.
- games.flashcards: 6-8 flip cards (front prompt/term, back concise answer, helpful hint).
- handout: a complete printable student worksheet with title, clear instructions, 3 warmupQuestions, 5 fillInBlanks (using "_____" for the blank), 5-6 matchingLeft items and matchingRight items (shuffled in right column), 3 openTasks, 1 exitTicket prompt, and a clear answerKey list for the teacher.
Do not copy raw markdown hashes or control characters. Keep everything accurate to the uploaded PDF.`;

  const promptText = `Grade: ${grade}
Subject: ${subject}
Topic: ${topic}
Teacher's instructions / description:
${description}

Generate the full interactive slides, 4 engaging classroom games (quiz, matching, true/false, flashcards), and printable student handout strictly based on the attached PDF and teacher's instructions above.`;

  try {
    const interaction = await callGeminiWithRetry(ai, {
      model: 'gemini-helium',
      input: [
        {
          type: 'document',
          mime_type: 'application/pdf',
          data: cleanBase64,
        },
        {
          type: 'text',
          text: promptText,
        },
      ],
      system_instruction: systemInstruction,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: LESSON_PACK_SCHEMA,
      },
    });

    const jsonText =
      interaction && typeof interaction === 'object' && 'output_text' in interaction
        ? interaction.output_text?.trim()
        : undefined;
    if (!jsonText) {
      res.status(502).json({ error: getLocalizedError(language, 'generic') });
      return;
    }

    const parsed = JSON.parse(jsonText) as Record<string, unknown>;
    const normalized = normalizeLessonOutput(parsed, topic);

    if (normalized.slides.length === 0 || normalized.games.quiz.length === 0) {
      res.status(502).json({ error: getLocalizedError(language, 'generic') });
      return;
    }

    const now = new Date().toISOString();
    const project: SavedAiProject = {
      id: crypto.randomUUID(),
      grade,
      subject,
      topic,
      teacherDescription: description,
      authorName,
      pdfFileName,
      language,
      summary: normalized.summary,
      objectives: normalized.objectives,
      slides: normalized.slides,
      games: normalized.games,
      handout: normalized.handout,
      createdAt: now,
      updatedAt: now,
      usesCount: 0,
    };

    const existing = readProjects();
    existing.unshift(project);
    writeProjects(existing);

    res.status(201).json({ project });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    if (/API_KEY_INVALID|PERMISSION_DENIED|401|403/i.test(msg)) {
      res.status(403).json({ error: getLocalizedError(language, 'invalid_key') });
      return;
    }
    if (/RESOURCE_EXHAUSTED|429|quota/i.test(msg)) {
      res.status(429).json({ error: getLocalizedError(language, 'quota') });
      return;
    }
    console.error('AI generation error:', msg.slice(0, 300));
    res.status(500).json({ error: getLocalizedError(language, 'generic') });
  }
});

async function startServer(): Promise<void> {
  ensureStorageReady();

  if (process.env.NODE_ENV !== 'production') {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Darsplay server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
