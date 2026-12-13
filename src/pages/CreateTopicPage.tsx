import React, { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Download, Edit3, FileJson, Play, Plus, Save, Trash2, Upload } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { useApp } from '../context/AppContext';
import { getSubjectMeta, SUBJECTS } from '../data';
import { getLocalizedText } from '../i18n';
import { CustomQuestionInput, CustomTopicData, GradeLevel, SubjectId } from '../types/curriculum';
import { playClick, playCorrect } from '../utils/sound';

function emptyQuestionRow(idx: number): CustomQuestionInput & { wrongRaw: string } {
  return {
    id: `cq-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 5)}`,
    question: '',
    correctAnswer: '',
    wrongAnswers: [],
    wrongRaw: '',
    explanation: '',
  };
}

const SAMPLE_JSON = `{
  "title": "Oʻzbekiston shaharlari",
  "subjectId": "science",
  "grade": 4,
  "questions": [
    { "question": "Oʻzbekiston poytaxti?", "correctAnswer": "Toshkent", "wrongAnswers": ["Samarqand", "Buxoro"] },
    { "question": "Registon maydoni qaysi shaharda?", "correctAnswer": "Samarqand", "wrongAnswers": ["Xiva", "Fargʻona"] },
    { "question": "Ichan Qalʼa qayerda joylashgan?", "correctAnswer": "Xiva", "wrongAnswers": ["Termiz", "Andijon"] },
    { "question": "Minorai Kalon qaysi shaharda?", "correctAnswer": "Buxoro", "wrongAnswers": ["Navoiy", "Nukus"] },
    { "question": "Vodiy markazidagi mashhur shahar?", "correctAnswer": "Fargʻona", "wrongAnswers": ["Qarshi", "Jizzax"] },
    { "question": "Qoraqalpogʻiston poytaxti?", "correctAnswer": "Nukus", "wrongAnswers": ["Urganch", "Namangan"] }
  ]
}`;

export const CreateTopicPage: React.FC = () => {
  const { lang, soundEnabled, customTopics, saveCustomTopic, deleteCustomTopic, importCustomTopics, t } = useApp();
  const [searchParams] = useSearchParams();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [mode, setMode] = useState<'manual' | 'json'>('manual');
  const [editingId, setEditingId] = useState<string | null>(null);

  const initialSubject = (searchParams.get('subject') as SubjectId) || 'math';
  const resolvedInitialSubject: SubjectId = SUBJECTS.some((s) => s.id === initialSubject)
    ? initialSubject
    : 'math';
  const initialSubjectMeta = getSubjectMeta(resolvedInitialSubject) ?? SUBJECTS[0];

  const initialGradeRaw = Number(searchParams.get('grade'));
  const parsedInitialGrade = (Number.isInteger(initialGradeRaw) && initialGradeRaw >= 0 && initialGradeRaw <= 9
    ? initialGradeRaw
    : initialSubjectMeta.availableGrades[0]) as GradeLevel;
  const initialGrade = initialSubjectMeta.availableGrades.includes(parsedInitialGrade)
    ? parsedInitialGrade
    : initialSubjectMeta.availableGrades[0];
  const initialTitle = searchParams.get('title') || '';

  const [title, setTitle] = useState(initialTitle);
  const [subjectId, setSubjectId] = useState<SubjectId>(resolvedInitialSubject);
  const [grade, setGrade] = useState<GradeLevel>(initialGrade);
  const availableGrades = (getSubjectMeta(subjectId) ?? SUBJECTS[0]).availableGrades;
  const [rows, setRows] = useState<(CustomQuestionInput & { wrongRaw: string })[]>(() =>
    Array.from({ length: 6 }, (_, i) => emptyQuestionRow(i))
  );

  const [jsonInput, setJsonInput] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    if (initialTitle && !editingId) setTitle(initialTitle);
  }, [initialTitle, editingId]);

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setRows(Array.from({ length: 6 }, (_, i) => emptyQuestionRow(i)));
    setErrorMsg(null);
  };

  const handleSaveManual = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!title.trim()) {
      setErrorMsg(t.create.errors.titleRequired);
      return;
    }

    const validRows = rows.filter((r) => r.question.trim() || r.correctAnswer.trim());
    if (validRows.length < 6) {
      setErrorMsg(t.create.errors.needSixQuestions);
      return;
    }

    for (const r of validRows) {
      if (!r.question.trim() || !r.correctAnswer.trim()) {
        setErrorMsg(t.create.errors.emptyQuestionOrAnswer);
        return;
      }
    }

    const topic: CustomTopicData = {
      id: editingId || `custom-${Date.now()}`,
      title: title.trim(),
      subjectId,
      grade,
      createdAt: Date.now(),
      questions: validRows.map((r) => ({
        id: r.id,
        question: r.question.trim(),
        correctAnswer: r.correctAnswer.trim(),
        wrongAnswers: r.wrongRaw
          .split(',')
          .map((w) => w.trim())
          .filter(Boolean),
        explanation: r.explanation?.trim() || undefined,
      })),
    };

    saveCustomTopic(topic);
    playCorrect(soundEnabled);
    setSuccessMsg(t.create.savedSuccess);
    resetForm();
  };

  const validateCustomObject = (raw: unknown): CustomTopicData | null => {
    if (!raw || typeof raw !== 'object') return null;
    const obj = raw as Record<string, unknown>;
    if (typeof obj.title !== 'string' || !obj.title.trim()) return null;
    if (!Array.isArray(obj.questions) || obj.questions.length < 6) return null;

    const cleanQuestions: CustomQuestionInput[] = [];
    for (let i = 0; i < obj.questions.length; i++) {
      const q = obj.questions[i] as Record<string, unknown>;
      if (!q || typeof q.question !== 'string' || typeof q.correctAnswer !== 'string') {
        return null;
      }
      if (!q.question.trim() || !q.correctAnswer.trim()) return null;
      const wrongArr = Array.isArray(q.wrongAnswers)
        ? q.wrongAnswers.filter((w): w is string => typeof w === 'string' && w.trim().length > 0)
        : [];
      cleanQuestions.push({
        id: typeof q.id === 'string' ? q.id : `cq-${Date.now()}-${i}`,
        question: q.question.trim(),
        correctAnswer: q.correctAnswer.trim(),
        wrongAnswers: wrongArr,
        explanation: typeof q.explanation === 'string' ? q.explanation.trim() : undefined,
      });
    }

    const subj =
      typeof obj.subjectId === 'string' && SUBJECTS.some((s) => s.id === obj.subjectId)
        ? (obj.subjectId as SubjectId)
        : subjectId;
    const subjMeta = getSubjectMeta(subj) ?? SUBJECTS[0];
    const gNum = Number(obj.grade);
    const parsedGrade = (Number.isInteger(gNum) && gNum >= 0 && gNum <= 9 ? gNum : grade) as GradeLevel;
    const validGrade = subjMeta.availableGrades.includes(parsedGrade)
      ? parsedGrade
      : subjMeta.availableGrades[0];

    return {
      id: typeof obj.id === 'string' && obj.id.startsWith('custom-') ? obj.id : `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title: obj.title.trim(),
      subjectId: subj,
      grade: validGrade,
      createdAt: Date.now(),
      questions: cleanQuestions,
    };
  };

  const handleSaveJson = () => {
    setErrorMsg(null);
    setSuccessMsg(null);
    let parsed: unknown;
    try {
      parsed = JSON.parse(jsonInput);
    } catch {
      setErrorMsg(t.create.errors.invalidJson);
      return;
    }

    const validated = validateCustomObject(parsed);
    if (!validated) {
      setErrorMsg(t.create.errors.jsonSchemaError);
      return;
    }

    saveCustomTopic(validated);
    playCorrect(soundEnabled);
    setSuccessMsg(t.create.savedSuccess);
    setJsonInput('');
  };

  const handleExportAll = () => {
    playClick(soundEnabled);
    const blob = new Blob([JSON.stringify(customTopics, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `darsplay-topics-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMsg(null);
    setSuccessMsg(null);
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const list = Array.isArray(parsed) ? parsed : [parsed];
      const validList = list
        .map(validateCustomObject)
        .filter((x): x is CustomTopicData => Boolean(x));
      if (validList.length === 0) {
        setErrorMsg(t.create.errors.importError);
        return;
      }
      importCustomTopics(validList);
      playCorrect(soundEnabled);
      setSuccessMsg(t.create.savedSuccess);
    } catch {
      setErrorMsg(t.create.errors.importError);
    } finally {
      e.target.value = '';
    }
  };

  const startEdit = (topic: CustomTopicData) => {
    playClick(soundEnabled);
    setMode('manual');
    setEditingId(topic.id);
    setTitle(topic.title);
    setSubjectId(topic.subjectId);
    setGrade(topic.grade);
    setRows(
      topic.questions.map((q) => ({
        ...q,
        wrongRaw: q.wrongAnswers.join(', '),
      }))
    );
    setErrorMsg(null);
    setSuccessMsg(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="mx-auto max-w-[1150px] px-3 sm:px-6 py-5 sm:py-8 flex flex-col gap-6">
      <Breadcrumbs items={[{ label: t.create.title }]} />

      <section
        className="rounded-3xl border-2 p-5 sm:p-8 flex flex-col gap-4"
        style={{
          backgroundColor: 'var(--surface)',
          borderColor: 'var(--border)',
          boxShadow: 'var(--notebook-shadow)',
        }}
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="font-heading text-2xl sm:text-3xl font-extrabold">{t.create.title}</h1>
            <p className="mt-1 text-sm sm:text-base font-semibold" style={{ color: 'var(--text-muted)' }}>
              {t.create.subtitle}
            </p>
            <p className="mt-1 text-xs sm:text-sm font-bold" style={{ color: 'var(--primary)' }}>
              {t.create.autoGeneratedGamesNote}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {customTopics.length > 0 && (
              <button
                type="button"
                onClick={handleExportAll}
                className="btn-tactile inline-flex items-center gap-1.5 rounded-xl border-2 px-4 py-2 text-sm font-bold"
                style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)' }}
              >
                <Download className="w-4 h-4" />
                <span>{t.create.exportBtn}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="btn-tactile inline-flex items-center gap-1.5 rounded-xl border-2 px-4 py-2 text-sm font-bold"
              style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)' }}
            >
              <Upload className="w-4 h-4" />
              <span>{t.create.importBtn}</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleImportFile}
              className="hidden"
            />
          </div>
        </div>

        {/* Mode Tabs */}
        <div
          role="tablist"
          className="inline-flex rounded-2xl border-2 p-1 self-start"
          style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)' }}
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'manual'}
            onClick={() => setMode('manual')}
            className="rounded-xl px-4 py-2 font-heading text-sm sm:text-base font-extrabold"
            style={{
              backgroundColor: mode === 'manual' ? 'var(--primary)' : 'transparent',
              color: mode === 'manual' ? 'var(--primary-fg)' : 'var(--text)',
            }}
          >
            {t.create.manualTab}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'json'}
            onClick={() => setMode('json')}
            className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 font-heading text-sm sm:text-base font-extrabold"
            style={{
              backgroundColor: mode === 'json' ? 'var(--primary)' : 'transparent',
              color: mode === 'json' ? 'var(--primary-fg)' : 'var(--text)',
            }}
          >
            <FileJson className="w-4 h-4" />
            <span>{t.create.jsonTab}</span>
          </button>
        </div>

        <p className="text-xs sm:text-sm font-bold" style={{ color: 'var(--text-muted)' }}>
          {t.create.languageNotice}
        </p>

        {errorMsg && (
          <div
            role="alert"
            className="rounded-2xl border-2 px-4 py-3 text-sm sm:text-base font-bold"
            style={{ backgroundColor: 'var(--danger-bg)', borderColor: 'var(--danger)', color: 'var(--danger)' }}
          >
            {errorMsg}
          </div>
        )}

        {successMsg && (
          <div
            role="status"
            className="rounded-2xl border-2 px-4 py-3 text-sm sm:text-base font-bold"
            style={{ backgroundColor: 'var(--success-bg)', borderColor: 'var(--success)', color: 'var(--success)' }}
          >
            {successMsg}
          </div>
        )}

        {mode === 'manual' ? (
          <form onSubmit={handleSaveManual} className="flex flex-col gap-5">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <label className="md:col-span-1 flex flex-col gap-1.5 text-sm font-extrabold">
                <span>{t.create.topicNameLabel}</span>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={t.create.topicNamePlaceholder}
                  className="rounded-xl border-2 px-3.5 py-2.5 text-base font-bold"
                  style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)' }}
                />
              </label>

              <label className="flex flex-col gap-1.5 text-sm font-extrabold">
                <span>{t.create.subjectLabel}</span>
                <select
                  value={subjectId}
                  onChange={(e) => {
                    const nextSubj = e.target.value as SubjectId;
                    setSubjectId(nextSubj);
                    const nextMeta = getSubjectMeta(nextSubj);
                    if (nextMeta && !nextMeta.availableGrades.includes(grade)) {
                      setGrade(nextMeta.availableGrades[0]);
                    }
                  }}
                  className="rounded-xl border-2 px-3.5 py-2.5 text-base font-bold"
                  style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)' }}
                >
                  {SUBJECTS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {getLocalizedText(s.title, lang)}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5 text-sm font-extrabold">
                <span>{t.create.gradeLabel}</span>
                <select
                  value={grade}
                  onChange={(e) => setGrade(Number(e.target.value) as GradeLevel)}
                  className="rounded-xl border-2 px-3.5 py-2.5 text-base font-bold"
                  style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)' }}
                >
                  {availableGrades.map((g) => (
                    <option key={g} value={g}>
                      {g === 0 ? t.gradeStep.gradeBadgePreschool : `${g}`}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div>
              <h2 className="font-heading text-lg font-extrabold">{t.create.questionsHeading}</h2>
              <p className="text-xs sm:text-sm font-semibold mb-3" style={{ color: 'var(--text-muted)' }}>
                {t.create.minQuestionsNote}
              </p>

              <div className="flex flex-col gap-3">
                {rows.map((row, idx) => (
                  <div
                    key={row.id}
                    className="rounded-2xl border-2 p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-end"
                    style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)' }}
                  >
                    <label className="md:col-span-4 flex flex-col gap-1 text-xs font-extrabold">
                      <span>
                        {idx + 1}. {t.create.questionLabel}
                      </span>
                      <input
                        type="text"
                        value={row.question}
                        onChange={(e) => {
                          const val = e.target.value;
                          setRows((prev) => prev.map((r, i) => (i === idx ? { ...r, question: val } : r)));
                        }}
                        className="rounded-xl border px-3 py-2 text-sm font-bold"
                        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
                      />
                    </label>

                    <label className="md:col-span-3 flex flex-col gap-1 text-xs font-extrabold">
                      <span>{t.create.correctAnswerLabel}</span>
                      <input
                        type="text"
                        value={row.correctAnswer}
                        onChange={(e) => {
                          const val = e.target.value;
                          setRows((prev) => prev.map((r, i) => (i === idx ? { ...r, correctAnswer: val } : r)));
                        }}
                        className="rounded-xl border px-3 py-2 text-sm font-bold"
                        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
                      />
                    </label>

                    <label className="md:col-span-4 flex flex-col gap-1 text-xs font-extrabold">
                      <span>{t.create.wrongAnswersLabel}</span>
                      <input
                        type="text"
                        value={row.wrongRaw}
                        placeholder={t.create.wrongAnswersHint}
                        onChange={(e) => {
                          const val = e.target.value;
                          setRows((prev) => prev.map((r, i) => (i === idx ? { ...r, wrongRaw: val } : r)));
                        }}
                        className="rounded-xl border px-3 py-2 text-sm font-bold"
                        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
                      />
                    </label>

                    <div className="md:col-span-1 flex justify-end">
                      <button
                        type="button"
                        disabled={rows.length <= 6}
                        onClick={() => setRows((prev) => prev.filter((_, i) => i !== idx))}
                        aria-label={t.create.removeQuestionBtn}
                        className="rounded-xl border p-2.5 disabled:opacity-30"
                        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--danger)' }}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setRows((prev) => [...prev, emptyQuestionRow(prev.length)])}
                className="btn-tactile inline-flex items-center gap-1.5 rounded-2xl border-2 px-4 py-2.5 text-sm font-extrabold"
                style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)' }}
              >
                <Plus className="w-4 h-4" />
                <span>{t.create.addQuestionBtn}</span>
              </button>

              <button
                type="submit"
                className="btn-tactile inline-flex items-center gap-2 rounded-2xl border-b-4 px-6 py-3 font-heading text-base font-extrabold"
                style={{
                  backgroundColor: 'var(--primary)',
                  borderColor: 'var(--primary-shadow)',
                  color: 'var(--primary-fg)',
                }}
              >
                <Save className="w-5 h-5" />
                <span>{editingId ? t.create.updateTopicBtn : t.create.saveTopicBtn}</span>
              </button>
            </div>
          </form>
        ) : (
          <div className="flex flex-col gap-4">
            <div className="rounded-2xl border p-4" style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)' }}>
              <h2 className="font-heading text-base font-extrabold">{t.create.jsonFormatTitle}</h2>
              <p className="text-xs sm:text-sm font-semibold mt-0.5" style={{ color: 'var(--text-muted)' }}>
                {t.create.jsonFormatDesc}
              </p>
              <pre className="mt-2 overflow-x-auto rounded-xl bg-black/90 text-emerald-300 p-3 text-xs leading-relaxed">
                {SAMPLE_JSON}
              </pre>
            </div>

            <textarea
              rows={8}
              value={jsonInput}
              onChange={(e) => setJsonInput(e.target.value)}
              placeholder={t.create.jsonPlaceholder}
              className="w-full rounded-2xl border-2 p-4 font-mono text-sm"
              style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)', color: 'var(--text)' }}
            />

            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleSaveJson}
                className="btn-tactile inline-flex items-center gap-2 rounded-2xl border-b-4 px-6 py-3 font-heading text-base font-extrabold"
                style={{
                  backgroundColor: 'var(--primary)',
                  borderColor: 'var(--primary-shadow)',
                  color: 'var(--primary-fg)',
                }}
              >
                <Save className="w-5 h-5" />
                <span>{t.create.parseJsonBtn}</span>
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Saved Custom Topics List */}
      {customTopics.length > 0 && (
        <section>
          <h2 className="font-heading text-xl font-extrabold mb-3">
            {t.create.savedTopicsHeading}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {customTopics.map((ct) => {
              const subj = getSubjectMeta(ct.subjectId);
              return (
                <div
                  key={ct.id}
                  className="rounded-3xl border-2 p-5 flex flex-col justify-between gap-4"
                  style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
                >
                  <div>
                    <div className="text-xs font-bold" style={{ color: 'var(--text-muted)' }}>
                      {subj ? getLocalizedText(subj.title, lang) : ct.subjectId} · {ct.grade} · {ct.questions.length}
                    </div>
                    <h3 className="mt-1 font-heading text-xl font-extrabold">{ct.title}</h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      to={`/subject/${ct.subjectId}/grade/${ct.grade}/topic/${ct.id}`}
                      onClick={() => playClick(soundEnabled)}
                      className="btn-tactile inline-flex items-center gap-1.5 rounded-xl border-b-2 px-4 py-2 font-heading text-sm font-extrabold"
                      style={{
                        backgroundColor: 'var(--primary)',
                        borderColor: 'var(--primary-shadow)',
                        color: 'var(--primary-fg)',
                      }}
                    >
                      <Play className="w-4 h-4 fill-current" />
                      <span>{t.create.openCreatedBtn}</span>
                    </Link>

                    <button
                      type="button"
                      onClick={() => startEdit(ct)}
                      className="btn-tactile inline-flex items-center gap-1.5 rounded-xl border-2 px-3.5 py-2 text-sm font-bold"
                      style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)' }}
                    >
                      <Edit3 className="w-4 h-4" />
                      <span>{t.create.editBtn}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        deleteCustomTopic(ct.id);
                        setSuccessMsg(t.create.deletedSuccess);
                      }}
                      className="btn-tactile inline-flex items-center gap-1.5 rounded-xl border-2 px-3.5 py-2 text-sm font-bold"
                      style={{
                        backgroundColor: 'var(--danger-bg)',
                        borderColor: 'var(--danger)',
                        color: 'var(--danger)',
                      }}
                    >
                      <Trash2 className="w-4 h-4" />
                      <span>{t.create.deleteBtn}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </main>
  );
};
