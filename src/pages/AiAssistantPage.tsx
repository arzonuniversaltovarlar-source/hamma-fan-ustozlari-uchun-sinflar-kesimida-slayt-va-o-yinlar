import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import confetti from 'canvas-confetti';
import {
  ArrowLeft,
  BookOpen,
  Check,
  Copy,
  FileText,
  FileUp,
  Gamepad2,
  Library,
  Loader2,
  Presentation,
  Printer,
  Search,
  Sparkles,
  Upload,
  Users,
  X,
} from 'lucide-react';
import { AiBuddyMascot, type AiBuddyMood } from '../components/AiBuddyMascot';
import { AiGamesPlayer } from '../components/AiGamesPlayer';
import { AiHandoutSheet } from '../components/AiHandoutSheet';
import { AiSlidesPresenter } from '../components/AiSlidesPresenter';
import { useApp } from '../context/AppContext';
import { SUBJECTS } from '../data';
import { getLocalizedText } from '../i18n';
import type { SavedAiProject } from '../types/aiLesson';
import type { Language } from '../types/curriculum';
import {
  fetchAiProjectById,
  fetchAiProjects,
  generateAiLessonProject,
  recordAiProjectUse,
} from '../utils/aiProjectsApi';
import { playClick, playCorrect, playVictory, playWrong } from '../utils/sound';

const MAX_PDF_BYTES = 12 * 1024 * 1024;
const GRADES = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
const OTHER_SUBJECT_VALUE = '__other__';

const TEXTS = {
  pageTitle: {
    uz: 'DarsAI — O‘qituvchi AI Yordamchisi',
    ru: 'DarsAI — AI Помощник учителя',
    en: 'DarsAI — Teacher AI Assistant',
  },
  pageSubtitle: {
    uz: 'PDF mavzungizni yuklang va tarif yozing: AI sizga slaytlar, 4 ta interaktiv o‘yin va chop etishga tayyor tarqatma yaratib, doimiy saqlab qo‘yadi.',
    ru: 'Загрузите PDF урока и описание: AI создаст слайды, 4 интерактивные игры и раздаточный материал для печати, сохранив всё в общей библиотеке.',
    en: 'Upload a topic PDF and description: AI creates slides, 4 interactive games, and a printable handout saved permanently for all teachers.',
  },
  createTab: { uz: 'Yangi loyiha yaratish', ru: 'Создать проект', en: 'Create New Lesson' },
  libraryTab: { uz: 'Saqlangan loyihalar', ru: 'Общая библиотека', en: 'Saved Library' },
  backHome: { uz: 'Bosh sahifa', ru: 'На главную', en: 'Home' },
  mascotIdle: {
    uz: 'Salom, ustoz! PDF fayl yuklang va darsingiz qanday bo‘lishini yozing — bir zumda slayt, o‘yin va tarqatma tayyorlab beraman!',
    ru: 'Здравствуйте! Загрузите PDF и опишите урок — я быстро подготовлю слайды, игры и раздатки!',
    en: 'Hello teacher! Upload a PDF and describe your lesson — I will build slides, games, and handouts in moments!',
  },
  mascotReady: {
    uz: 'Ajoyib! PDF fayl tanlandi. Endi «AI bilan tayyorlash» tugmasini bosing!',
    ru: 'Отлично! PDF загружен. Теперь нажмите «Создать с AI»!',
    en: 'Awesome! PDF attached. Now click "Generate with AI"!',
  },
  mascotThinking: {
    uz: 'PDF faylni sinchiklab o‘qib chiqyapman va qiziqarli slaytlar, o‘yinlar hamda tarqatma tayyorlayapman...',
    ru: 'Внимательно изучаю PDF и готовлю слайды, игры и раздаточный материал...',
    en: 'Reading your PDF carefully and crafting slides, games, and your printable handout...',
  },
  mascotDone: {
    uz: 'Tayyor! Loyihangiz sinf, fan va mavzu nomi bilan doimiy saqlab qo‘yildi. Endi istalgan ustoz undan foydalana oladi!',
    ru: 'Готово! Проект навсегда сохранён с классом, предметом и темой для всех учителей!',
    en: 'All done! Your lesson is permanently saved by grade, subject, and topic for every teacher!',
  },
  gradeLabel: { uz: 'Sinf', ru: 'Класс', en: 'Grade' },
  gradeSuffix: { uz: '-sinf', ru: ' класс', en: ' grade' },
  subjectLabel: { uz: 'Fan', ru: 'Предмет', en: 'Subject' },
  otherSubject: { uz: 'Boshqa fan (o‘zim yozaman)', ru: 'Другой предмет (ввести вручную)', en: 'Other subject (type custom)' },
  customSubjectPlaceholder: { uz: 'Masalan: Tarix, Biologiya, Geografiya...', ru: 'Например: История, Биология, География...', en: 'e.g. History, Biology, Geography...' },
  topicLabel: { uz: 'Mavzu nomi', ru: 'Название темы', en: 'Topic name' },
  topicPlaceholder: { uz: 'Masalan: Kasrlarni qo‘shish va ayirish', ru: 'Например: Сложение и вычитание дробей', en: 'e.g. Adding and subtracting fractions' },
  authorLabel: { uz: 'Ustoz ismi (ixtiyoriy)', ru: 'Имя учителя (необязательно)', en: 'Teacher name (optional)' },
  authorPlaceholder: { uz: 'Masalan: Nilufar Karimova', ru: 'Например: Нилуфар Каримова', en: 'e.g. Ms. Karimova' },
  langLabel: { uz: 'Material tili', ru: 'Язык материалов', en: 'Output language' },
  pdfLabel: { uz: 'Mavzu PDF fayli', ru: 'PDF файл темы', en: 'Topic PDF file' },
  pdfDropHint: { uz: 'PDF faylni bu yerga tashlang yoki tanlash uchun bosing (maks. 12 MB)', ru: 'Перетащите PDF сюда или нажмите для выбора (макс. 12 МБ)', en: 'Drop a PDF here or click to browse (max 12 MB)' },
  descLabel: { uz: 'Ustoz tarifi va talablari', ru: 'Описание и пожелания учителя', en: 'Teacher description & prompt' },
  descPlaceholder: {
    uz: 'Masalan: 5-sinf o‘quvchilari uchun sodda tilda, hayotiy misollar bilan slaytlar, 2 jamoali viktorina o‘yini va mustahkamlash uchun tarqatma tayyorla.',
    ru: 'Например: объясни простыми словами с жизненными примерами, сделай викторину для 2 команд и рабочий лист для закрепления.',
    en: 'e.g. Explain simply with everyday examples, create a fun 2-team quiz, and prepare a practice handout.',
  },
  generateBtn: { uz: 'AI bilan tayyorlash', ru: 'Создать с AI', en: 'Generate with AI' },
  generatingBtn: { uz: 'Tayyorlanmoqda...', ru: 'Генерация...', en: 'Generating...' },
  slidesTab: { uz: 'Slaytlar', ru: 'Слайды', en: 'Slides' },
  gamesTab: { uz: 'O‘yinlar', ru: 'Игры', en: 'Games' },
  handoutTab: { uz: 'Tarqatma', ru: 'Раздатка', en: 'Handout' },
  allGrades: { uz: 'Barcha sinflar', ru: 'Все классы', en: 'All grades' },
  allSubjects: { uz: 'Barcha fanlar', ru: 'Все предметы', en: 'All subjects' },
  searchPlaceholder: { uz: 'Mavzu, fan yoki ustoz bo‘yicha qidirish...', ru: 'Поиск по теме, предмету или учителю...', en: 'Search by topic, subject, or teacher...' },
  emptyLibrary: { uz: 'Hozircha saqlangan loyihalar yo‘q. Birinchi bo‘lib PDF yuklang!', ru: 'Пока нет сохранённых проектов. Загрузите первый PDF!', en: 'No saved projects yet. Upload the first PDF!' },
  openLesson: { uz: 'Darsni ochish', ru: 'Открыть урок', en: 'Open lesson' },
  savedBadge: { uz: 'Doimiy saqlangan', ru: 'Сохранено навсегда', en: 'Saved permanently' },
  copyLink: { uz: 'Havolani nusxalash', ru: 'Копировать ссылку', en: 'Copy link' },
  copied: { uz: 'Nusxalandi!', ru: 'Скопировано!', en: 'Copied!' },
  objectivesTitle: { uz: 'Dars maqsadlari', ru: 'Цели урока', en: 'Lesson objectives' },
  backToLibrary: { uz: 'Kutubxonaga qaytish', ru: 'К библиотеке', en: 'Back to library' },
  usesLabel: { uz: 'marta ishlatilgan', ru: 'использований', en: 'uses' },
  errPdfType: { uz: 'Faqat PDF (.pdf) fayl yuklash mumkin.', ru: 'Можно загрузить только PDF (.pdf) файл.', en: 'Only PDF (.pdf) files are allowed.' },
  errPdfSize: { uz: 'PDF fayl hajmi 12 MB dan oshmasligi kerak.', ru: 'Размер PDF не должен превышать 12 МБ.', en: 'PDF size must not exceed 12 MB.' },
  errRequired: { uz: 'Iltimos, fan, mavzu nomi, tarif va PDF faylni kiriting.', ru: 'Пожалуйста, заполните предмет, тему, описание и загрузите PDF.', en: 'Please provide subject, topic, description, and a PDF file.' },
  loadingProject: { uz: 'Loyiha yuklanmoqda...', ru: 'Загрузка проекта...', en: 'Loading project...' },
};

const QUICK_PROMPTS = {
  uz: [
    'Oddiy va qiziqarli tilda, hayotiy misollar bilan tushuntir.',
    '2 jamoali musobaqa uchun qiziqarli viktorina savollari ko‘proq bo‘lsin.',
    'Kichik sinflar uchun qisqa jumlalar, o‘yinlar va oson tarqatma yarat.',
  ],
  ru: [
    'Объясни простым языком с жизненными примерами.',
    'Сделай больше вопросов для командной викторины.',
    'Для младших классов: короткие фразы, игры и лёгкая раздатка.',
  ],
  en: [
    'Explain simply using fun everyday examples.',
    'Include lively questions suitable for a 2-team classroom quiz.',
    'Keep sentences short with engaging games and an easy handout.',
  ],
};

function readFileAsBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const base64 = result.includes(',') ? result.split(',')[1] : result;
      resolve(base64);
    };
    reader.onerror = () => reject(new Error('Could not read PDF file.'));
    reader.readAsDataURL(file);
  });
}

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString();
  } catch {
    return '';
  }
}

export const AiAssistantPage: React.FC = () => {
  const { lang, soundEnabled } = useApp();
  const navigate = useNavigate();
  const { projectId } = useParams<{ projectId?: string }>();

  const [mainTab, setMainTab] = useState<'create' | 'library'>('create');
  const [viewerTab, setViewerTab] = useState<'slides' | 'games' | 'handout'>('slides');

  // Create form state
  const [grade, setGrade] = useState<number>(5);
  const [subjectChoice, setSubjectChoice] = useState<string>(SUBJECTS[0]?.id ?? 'math');
  const [customSubject, setCustomSubject] = useState('');
  const [topic, setTopic] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [outputLang, setOutputLang] = useState<Language>(lang);
  const [description, setDescription] = useState('');
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [mascotMood, setMascotMood] = useState<AiBuddyMood>('idle');
  const [mascotMsg, setMascotMsg] = useState<string>(TEXTS.mascotIdle[lang]);

  // Saved library state
  const [projects, setProjects] = useState<SavedAiProject[]>([]);
  const [loadingList, setLoadingList] = useState(false);
  const [filterGrade, setFilterGrade] = useState('');
  const [filterSubject, setFilterSubject] = useState('');
  const [searchQ, setSearchQ] = useState('');

  // Currently opened project
  const [activeProject, setActiveProject] = useState<SavedAiProject | null>(null);
  const [loadingProject, setLoadingProject] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setOutputLang(lang);
  }, [lang]);

  useEffect(() => {
    if (!isGenerating && !errorMsg && !activeProject) {
      setMascotMsg(pdfFile ? TEXTS.mascotReady[lang] : TEXTS.mascotIdle[lang]);
    }
  }, [lang, pdfFile, isGenerating, errorMsg, activeProject]);

  const loadLibrary = useCallback(async () => {
    setLoadingList(true);
    try {
      const list = await fetchAiProjects();
      setProjects(list);
    } catch {
      // Keep current list on transient error
    } finally {
      setLoadingList(false);
    }
  }, []);

  useEffect(() => {
    void loadLibrary();
  }, [loadLibrary]);

  // Deep-link load if visiting /ai-assistant/:projectId
  useEffect(() => {
    if (!projectId) {
      setActiveProject(null);
      return;
    }
    let cancelled = false;
    setLoadingProject(true);
    setErrorMsg(null);
    fetchAiProjectById(projectId)
      .then((proj) => {
        if (cancelled) return;
        setActiveProject(proj);
        setMascotMood('celebrating');
        setMascotMsg(TEXTS.mascotDone[lang]);
        void recordAiProjectUse(proj.id).then((updated) => {
          if (updated && !cancelled) {
            setActiveProject(updated);
            setProjects((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
          }
        });
      })
      .catch(() => {
        if (cancelled) return;
        setActiveProject(null);
        setMainTab('library');
      })
      .finally(() => {
        if (!cancelled) setLoadingProject(false);
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectId]);

  const handleSelectFile = (file: File | null) => {
    setErrorMsg(null);
    if (!file) return;
    if (!file.name.toLowerCase().endsWith('.pdf') && file.type !== 'application/pdf') {
      setErrorMsg(TEXTS.errPdfType[lang]);
      setMascotMood('error');
      setMascotMsg(TEXTS.errPdfType[lang]);
      playWrong(soundEnabled);
      return;
    }
    if (file.size > MAX_PDF_BYTES) {
      setErrorMsg(TEXTS.errPdfSize[lang]);
      setMascotMood('error');
      setMascotMsg(TEXTS.errPdfSize[lang]);
      playWrong(soundEnabled);
      return;
    }
    setPdfFile(file);
    setMascotMood('listening');
    setMascotMsg(TEXTS.mascotReady[lang]);
    playCorrect(soundEnabled);
  };

  const resolvedSubject = useMemo(() => {
    if (subjectChoice === OTHER_SUBJECT_VALUE) return customSubject.trim();
    const meta = SUBJECTS.find((s) => s.id === subjectChoice);
    return meta ? getLocalizedText(meta.title, outputLang) : subjectChoice;
  }, [subjectChoice, customSubject, outputLang]);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!pdfFile || !resolvedSubject || topic.trim().length < 2 || description.trim().length < 5) {
      setErrorMsg(TEXTS.errRequired[lang]);
      setMascotMood('error');
      setMascotMsg(TEXTS.errRequired[lang]);
      playWrong(soundEnabled);
      return;
    }

    setIsGenerating(true);
    setMascotMood('thinking');
    setMascotMsg(TEXTS.mascotThinking[lang]);
    playClick(soundEnabled);

    try {
      const pdfBase64 = await readFileAsBase64(pdfFile);
      const created = await generateAiLessonProject({
        grade,
        subject: resolvedSubject,
        topic: topic.trim(),
        description: description.trim(),
        authorName: authorName.trim(),
        language: outputLang,
        pdfFileName: pdfFile.name,
        pdfBase64,
      });

      setProjects((prev) => [created, ...prev.filter((p) => p.id !== created.id)]);
      setActiveProject(created);
      setViewerTab('slides');
      setMascotMood('celebrating');
      setMascotMsg(TEXTS.mascotDone[lang]);
      playVictory(soundEnabled);
      confetti({ particleCount: 95, spread: 80, origin: { y: 0.6 } });
      navigate(`/ai-assistant/${created.id}`);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Xatolik yuz berdi.';
      setErrorMsg(message);
      setMascotMood('error');
      setMascotMsg(message);
      playWrong(soundEnabled);
    } finally {
      setIsGenerating(false);
    }
  };

  const uniqueSubjects = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => set.add(p.subject));
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const q = searchQ.trim().toLowerCase();
    return projects.filter((p) => {
      if (filterGrade !== '' && p.grade !== Number(filterGrade)) return false;
      if (filterSubject && p.subject !== filterSubject) return false;
      if (q) {
        return (
          p.topic.toLowerCase().includes(q) ||
          p.subject.toLowerCase().includes(q) ||
          p.authorName.toLowerCase().includes(q) ||
          p.summary.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [projects, filterGrade, filterSubject, searchQ]);

  const handleCopyLink = async () => {
    if (!activeProject) return;
    playClick(soundEnabled);
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/ai-assistant/${activeProject.id}`);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <main className="mx-auto max-w-[1400px] px-3 sm:px-6 py-5 sm:py-7 flex flex-col gap-5">
      {/* Top Bar (hidden on print) */}
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            to="/"
            onClick={() => playClick(soundEnabled)}
            className="btn-tactile inline-flex items-center gap-1.5 rounded-2xl border-2 px-3.5 py-2.5 text-sm font-extrabold whitespace-nowrap shrink-0"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--text)' }}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{TEXTS.backHome[lang]}</span>
          </Link>
          <div className="min-w-0">
            <h1 className="font-heading text-xl sm:text-3xl font-extrabold leading-tight flex items-center gap-2">
              <Sparkles className="w-6 h-6 shrink-0" style={{ color: 'var(--primary)' }} />
              <span>{TEXTS.pageTitle[lang]}</span>
            </h1>
            <p className="text-xs sm:text-sm font-semibold" style={{ color: 'var(--text-muted)' }}>
              {TEXTS.pageSubtitle[lang]}
            </p>
          </div>
        </div>

        {/* Mode Switcher */}
        <div
          className="inline-flex rounded-2xl border-2 p-1 gap-1"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <button
            type="button"
            onClick={() => {
              playClick(soundEnabled);
              setActiveProject(null);
              setMainTab('create');
              navigate('/ai-assistant');
            }}
            className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-extrabold whitespace-nowrap"
            style={{
              backgroundColor: !activeProject && mainTab === 'create' ? 'var(--primary)' : 'transparent',
              color: !activeProject && mainTab === 'create' ? 'var(--primary-fg)' : 'var(--text)',
            }}
          >
            <Sparkles className="w-4 h-4" />
            <span>{TEXTS.createTab[lang]}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playClick(soundEnabled);
              setActiveProject(null);
              setMainTab('library');
              navigate('/ai-assistant');
              void loadLibrary();
            }}
            className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-extrabold whitespace-nowrap"
            style={{
              backgroundColor: !activeProject && mainTab === 'library' ? 'var(--primary)' : 'transparent',
              color: !activeProject && mainTab === 'library' ? 'var(--primary-fg)' : 'var(--text)',
            }}
          >
            <Library className="w-4 h-4" />
            <span>
              {TEXTS.libraryTab[lang]} ({projects.length})
            </span>
          </button>
        </div>
      </div>

      {/* Cute Animated AI Mascot Banner (hidden on print) */}
      <section
        className="rounded-3xl border-2 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden"
        style={{
          backgroundColor: 'var(--surface)',
          borderColor: 'var(--border)',
          boxShadow: 'var(--notebook-shadow)',
        }}
      >
        <AiBuddyMascot mood={mascotMood} size="lg" message={mascotMsg} />
      </section>

      {/* Loading deep-linked project */}
      {loadingProject ? (
        <div className="rounded-3xl border-2 p-12 flex flex-col items-center justify-center gap-3" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}>
          <Loader2 className="w-9 h-9 animate-spin" style={{ color: 'var(--primary)' }} />
          <p className="font-heading font-extrabold">{TEXTS.loadingProject[lang]}</p>
        </div>
      ) : activeProject ? (
        /* -------- OPENED SAVED PROJECT VIEWER -------- */
        <section className="flex flex-col gap-5">
          {/* Project Header Card (hidden on print) */}
          <div
            className="rounded-3xl border-2 p-5 sm:p-6 flex flex-col gap-4 print:hidden"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-extrabold" style={{ color: 'var(--primary)' }}>
                  <span>{activeProject.grade}{TEXTS.gradeSuffix[lang]}</span>
                  <span>·</span>
                  <span>{activeProject.subject}</span>
                  <span>·</span>
                  <span className="text-emerald-700 dark:text-emerald-400">{TEXTS.savedBadge[lang]}</span>
                </div>
                <h2 className="mt-1 font-heading text-2xl sm:text-3xl font-extrabold">
                  {activeProject.topic}
                </h2>
                <p className="mt-1 text-sm sm:text-base font-semibold" style={{ color: 'var(--text-muted)' }}>
                  {activeProject.summary}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-3 text-xs font-bold" style={{ color: 'var(--text-muted)' }}>
                  <span>{activeProject.authorName}</span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1">
                    <FileText className="w-3.5 h-3.5" />
                    {activeProject.pdfFileName}
                  </span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <Users className="w-3.5 h-3.5" />
                    {activeProject.usesCount} {TEXTS.usesLabel[lang]}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="btn-tactile inline-flex items-center gap-1.5 rounded-xl border-2 px-3.5 py-2 text-xs sm:text-sm font-extrabold"
                  style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)' }}
                >
                  {copiedLink ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedLink ? TEXTS.copied[lang] : TEXTS.copyLink[lang]}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playClick(soundEnabled);
                    setActiveProject(null);
                    setMainTab('library');
                    navigate('/ai-assistant');
                  }}
                  className="btn-tactile inline-flex items-center gap-1.5 rounded-xl border-2 px-3.5 py-2 text-xs sm:text-sm font-extrabold"
                  style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
                >
                  <Library className="w-4 h-4" />
                  <span>{TEXTS.backToLibrary[lang]}</span>
                </button>
              </div>
            </div>

            {activeProject.objectives.length > 0 && (
              <div className="rounded-2xl p-4" style={{ backgroundColor: 'var(--surface-alt)' }}>
                <div className="text-xs font-extrabold uppercase tracking-wide mb-1.5" style={{ color: 'var(--primary)' }}>
                  {TEXTS.objectivesTitle[lang]}
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-sm font-bold">
                  {activeProject.objectives.map((obj, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Content Switcher: Slides | Games | Handout */}
            <div className="flex flex-wrap items-center gap-2 pt-1 border-t" style={{ borderColor: 'var(--border)' }}>
              <button
                type="button"
                onClick={() => {
                  playClick(soundEnabled);
                  setViewerTab('slides');
                }}
                className="btn-tactile inline-flex items-center gap-2 rounded-2xl border-2 px-5 py-2.5 text-sm sm:text-base font-extrabold"
                style={{
                  backgroundColor: viewerTab === 'slides' ? 'var(--primary)' : 'var(--surface-alt)',
                  borderColor: viewerTab === 'slides' ? 'var(--primary-shadow)' : 'var(--border)',
                  color: viewerTab === 'slides' ? 'var(--primary-fg)' : 'var(--text)',
                }}
              >
                <Presentation className="w-5 h-5" />
                <span>{TEXTS.slidesTab[lang]} ({activeProject.slides.length})</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  playClick(soundEnabled);
                  setViewerTab('games');
                }}
                className="btn-tactile inline-flex items-center gap-2 rounded-2xl border-2 px-5 py-2.5 text-sm sm:text-base font-extrabold"
                style={{
                  backgroundColor: viewerTab === 'games' ? 'var(--primary)' : 'var(--surface-alt)',
                  borderColor: viewerTab === 'games' ? 'var(--primary-shadow)' : 'var(--border)',
                  color: viewerTab === 'games' ? 'var(--primary-fg)' : 'var(--text)',
                }}
              >
                <Gamepad2 className="w-5 h-5" />
                <span>{TEXTS.gamesTab[lang]} (4)</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  playClick(soundEnabled);
                  setViewerTab('handout');
                }}
                className="btn-tactile inline-flex items-center gap-2 rounded-2xl border-2 px-5 py-2.5 text-sm sm:text-base font-extrabold"
                style={{
                  backgroundColor: viewerTab === 'handout' ? 'var(--primary)' : 'var(--surface-alt)',
                  borderColor: viewerTab === 'handout' ? 'var(--primary-shadow)' : 'var(--border)',
                  color: viewerTab === 'handout' ? 'var(--primary-fg)' : 'var(--text)',
                }}
              >
                <Printer className="w-5 h-5" />
                <span>{TEXTS.handoutTab[lang]}</span>
              </button>
            </div>
          </div>

          {viewerTab === 'slides' && (
            <AiSlidesPresenter
              slides={activeProject.slides}
              topic={activeProject.topic}
              subject={activeProject.subject}
              grade={activeProject.grade}
              language={activeProject.language}
              soundEnabled={soundEnabled}
            />
          )}

          {viewerTab === 'games' && (
            <AiGamesPlayer
              games={activeProject.games}
              language={activeProject.language}
              soundEnabled={soundEnabled}
            />
          )}

          {viewerTab === 'handout' && (
            <AiHandoutSheet
              handout={activeProject.handout}
              topic={activeProject.topic}
              subject={activeProject.subject}
              grade={activeProject.grade}
              language={activeProject.language}
              soundEnabled={soundEnabled}
            />
          )}
        </section>
      ) : mainTab === 'create' ? (
        /* -------- CREATE NEW AI PROJECT FROM PDF -------- */
        <form
          onSubmit={handleGenerate}
          className="rounded-3xl border-2 p-5 sm:p-8 flex flex-col gap-5"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <label className="flex flex-col gap-1.5 font-bold text-sm">
              <span>{TEXTS.gradeLabel[lang]}</span>
              <select
                value={grade}
                onChange={(e) => setGrade(Number(e.target.value))}
                className="rounded-2xl border-2 px-4 py-3 font-extrabold text-base"
                style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)', color: 'var(--text)' }}
              >
                {GRADES.map((g) => (
                  <option key={g} value={g}>
                    {g}{TEXTS.gradeSuffix[lang]}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5 font-bold text-sm">
              <span>{TEXTS.subjectLabel[lang]}</span>
              <select
                value={subjectChoice}
                onChange={(e) => setSubjectChoice(e.target.value)}
                className="rounded-2xl border-2 px-4 py-3 font-extrabold text-base"
                style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)', color: 'var(--text)' }}
              >
                {SUBJECTS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {getLocalizedText(s.title, lang)}
                  </option>
                ))}
                <option value={OTHER_SUBJECT_VALUE}>{TEXTS.otherSubject[lang]}</option>
              </select>
            </label>

            <label className="flex flex-col gap-1.5 font-bold text-sm">
              <span>{TEXTS.langLabel[lang]}</span>
              <select
                value={outputLang}
                onChange={(e) => setOutputLang(e.target.value as Language)}
                className="rounded-2xl border-2 px-4 py-3 font-extrabold text-base"
                style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)', color: 'var(--text)' }}
              >
                <option value="uz">O‘zbekcha</option>
                <option value="ru">Русский</option>
                <option value="en">English</option>
              </select>
            </label>

            <label className="flex flex-col gap-1.5 font-bold text-sm">
              <span>{TEXTS.authorLabel[lang]}</span>
              <input
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder={TEXTS.authorPlaceholder[lang]}
                maxLength={60}
                className="rounded-2xl border-2 px-4 py-3 font-bold text-base"
                style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)', color: 'var(--text)' }}
              />
            </label>
          </div>

          {subjectChoice === OTHER_SUBJECT_VALUE && (
            <label className="flex flex-col gap-1.5 font-bold text-sm">
              <span>{TEXTS.subjectLabel[lang]}</span>
              <input
                type="text"
                value={customSubject}
                onChange={(e) => setCustomSubject(e.target.value)}
                placeholder={TEXTS.customSubjectPlaceholder[lang]}
                maxLength={80}
                required
                className="rounded-2xl border-2 px-4 py-3 font-bold text-base"
                style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)', color: 'var(--text)' }}
              />
            </label>
          )}

          <label className="flex flex-col gap-1.5 font-bold text-sm">
            <span>{TEXTS.topicLabel[lang]}</span>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder={TEXTS.topicPlaceholder[lang]}
              maxLength={140}
              required
              className="rounded-2xl border-2 px-4 py-3 font-extrabold text-base"
              style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)', color: 'var(--text)' }}
            />
          </label>

          {/* Drag & Drop PDF Upload */}
          <div className="flex flex-col gap-1.5">
            <span className="font-bold text-sm">{TEXTS.pdfLabel[lang]}</span>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/pdf,.pdf"
              className="sr-only"
              onChange={(e) => handleSelectFile(e.target.files?.[0] ?? null)}
            />
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                handleSelectFile(e.dataTransfer.files?.[0] ?? null);
              }}
              onClick={() => fileInputRef.current?.click()}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  fileInputRef.current?.click();
                }
              }}
              className="cursor-pointer rounded-3xl border-3 border-dashed p-6 sm:p-8 flex flex-col items-center justify-center text-center gap-2 transition-colors"
              style={{
                backgroundColor: isDragging
                  ? 'color-mix(in srgb, var(--primary) 12%, var(--surface))'
                  : pdfFile
                  ? 'var(--success-bg)'
                  : 'var(--surface-alt)',
                borderColor: pdfFile ? 'var(--success)' : isDragging ? 'var(--primary)' : 'var(--border)',
              }}
            >
              {pdfFile ? (
                <>
                  <FileUp className="w-10 h-10 text-emerald-700" />
                  <div className="font-heading text-base sm:text-lg font-extrabold text-emerald-800 dark:text-emerald-300">
                    {pdfFile.name}
                  </div>
                  <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                    {(pdfFile.size / (1024 * 1024)).toFixed(2)} MB
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setPdfFile(null);
                      if (fileInputRef.current) fileInputRef.current.value = '';
                      setMascotMood('idle');
                    }}
                    className="mt-1 inline-flex items-center gap-1 rounded-xl border border-emerald-600 px-3 py-1 text-xs font-extrabold text-emerald-800 dark:text-emerald-300 bg-white/70 dark:bg-black/20"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>PDF</span>
                  </button>
                </>
              ) : (
                <>
                  <Upload className="w-10 h-10" style={{ color: 'var(--primary)' }} />
                  <div className="font-heading text-sm sm:text-base font-extrabold">
                    {TEXTS.pdfDropHint[lang]}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Teacher Description */}
          <div className="flex flex-col gap-2">
            <label className="flex flex-col gap-1.5 font-bold text-sm">
              <span>{TEXTS.descLabel[lang]}</span>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={TEXTS.descPlaceholder[lang]}
                rows={4}
                maxLength={2000}
                required
                className="rounded-2xl border-2 px-4 py-3 font-semibold text-base resize-y"
                style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)', color: 'var(--text)' }}
              />
            </label>
            <div className="flex flex-wrap gap-2">
              {QUICK_PROMPTS[lang].map((tip, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    playClick(soundEnabled);
                    setDescription((prev) => (prev ? `${prev} ${tip}` : tip));
                  }}
                  className="rounded-xl border px-3 py-1.5 text-xs font-bold text-left hover:brightness-95 transition"
                  style={{
                    backgroundColor: 'var(--surface-alt)',
                    borderColor: 'var(--border)',
                    color: 'var(--text-muted)',
                  }}
                >
                  + {tip}
                </button>
              ))}
            </div>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="rounded-2xl border-2 px-4 py-3 font-bold text-sm"
              style={{
                backgroundColor: 'var(--danger-bg)',
                borderColor: 'var(--danger)',
                color: 'var(--danger)',
              }}
            >
              {errorMsg}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold" style={{ color: 'var(--text-muted)' }}>
              <BookOpen className="w-4 h-4 shrink-0" style={{ color: 'var(--primary)' }} />
              <span>{TEXTS.savedBadge[lang]}</span>
            </div>

            <button
              type="submit"
              disabled={isGenerating}
              className="btn-tactile inline-flex items-center justify-center gap-2.5 rounded-2xl border-b-4 px-8 py-4 font-heading text-base sm:text-lg font-extrabold disabled:opacity-65"
              style={{
                backgroundColor: 'var(--primary)',
                borderColor: 'var(--primary-shadow)',
                color: 'var(--primary-fg)',
              }}
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>{TEXTS.generatingBtn[lang]}</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  <span>{TEXTS.generateBtn[lang]}</span>
                </>
              )}
            </button>
          </div>
        </form>
      ) : (
        /* -------- PERMANENT SHARED LIBRARY -------- */
        <section className="flex flex-col gap-4">
          <div
            className="rounded-3xl border-2 p-4 grid grid-cols-1 md:grid-cols-3 gap-3"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
          >
            <div className="relative">
              <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--text-muted)' }} />
              <input
                type="search"
                value={searchQ}
                onChange={(e) => setSearchQ(e.target.value)}
                placeholder={TEXTS.searchPlaceholder[lang]}
                className="w-full rounded-2xl border-2 pl-11 pr-4 py-2.5 font-bold text-sm"
                style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)', color: 'var(--text)' }}
              />
            </div>

            <select
              value={filterGrade}
              onChange={(e) => setFilterGrade(e.target.value)}
              className="rounded-2xl border-2 px-4 py-2.5 font-bold text-sm"
              style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)', color: 'var(--text)' }}
            >
              <option value="">{TEXTS.allGrades[lang]}</option>
              {GRADES.map((g) => (
                <option key={g} value={String(g)}>
                  {g}{TEXTS.gradeSuffix[lang]}
                </option>
              ))}
            </select>

            <select
              value={filterSubject}
              onChange={(e) => setFilterSubject(e.target.value)}
              className="rounded-2xl border-2 px-4 py-2.5 font-bold text-sm"
              style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)', color: 'var(--text)' }}
            >
              <option value="">{TEXTS.allSubjects[lang]}</option>
              {uniqueSubjects.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          {loadingList && projects.length === 0 ? (
            <div className="rounded-3xl border-2 p-12 flex justify-center" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}>
              <Loader2 className="w-8 h-8 animate-spin" style={{ color: 'var(--primary)' }} />
            </div>
          ) : filteredProjects.length === 0 ? (
            <div
              className="rounded-3xl border-2 p-10 text-center flex flex-col items-center gap-3"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
            >
              <Library className="w-10 h-10" style={{ color: 'var(--text-muted)' }} />
              <p className="font-heading text-lg font-extrabold">{TEXTS.emptyLibrary[lang]}</p>
              <button
                type="button"
                onClick={() => setMainTab('create')}
                className="btn-tactile rounded-2xl border-b-4 px-5 py-2.5 font-heading font-extrabold"
                style={{ backgroundColor: 'var(--primary)', borderColor: 'var(--primary-shadow)', color: 'var(--primary-fg)' }}
              >
                {TEXTS.createTab[lang]}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredProjects.map((proj) => (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => {
                    playClick(soundEnabled);
                    setViewerTab('slides');
                    navigate(`/ai-assistant/${proj.id}`);
                  }}
                  className="btn-tactile text-left rounded-3xl border-2 p-5 flex flex-col justify-between gap-4 shadow-sm hover:border-[var(--primary)] transition"
                  style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
                >
                  <div>
                    <div className="text-xs font-extrabold" style={{ color: 'var(--primary)' }}>
                      {proj.grade}{TEXTS.gradeSuffix[lang]} · {proj.subject}
                    </div>
                    <h3 className="mt-1 font-heading text-lg sm:text-xl font-extrabold leading-snug">
                      {proj.topic}
                    </h3>
                    <p className="mt-1.5 text-sm font-semibold line-clamp-3" style={{ color: 'var(--text-muted)' }}>
                      {proj.summary}
                    </p>
                  </div>

                  <div className="flex flex-col gap-2 pt-3 border-t text-xs font-bold" style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center gap-1">
                        <Presentation className="w-3.5 h-3.5" />
                        {proj.slides.length} {TEXTS.slidesTab[lang]}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Gamepad2 className="w-3.5 h-3.5" />
                        4 {TEXTS.gamesTab[lang]}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Printer className="w-3.5 h-3.5" />
                        {TEXTS.handoutTab[lang]}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span>{proj.authorName} · {formatDate(proj.createdAt)}</span>
                      <span className="font-extrabold" style={{ color: 'var(--primary)' }}>
                        {TEXTS.openLesson[lang]} →
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </section>
      )}
    </main>
  );
};
