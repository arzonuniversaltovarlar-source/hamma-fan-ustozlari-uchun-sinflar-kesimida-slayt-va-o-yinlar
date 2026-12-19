import React, { useState } from 'react';
import { Download, Eye, EyeOff, Printer } from 'lucide-react';
import type { AiHandout } from '../types/aiLesson';
import type { Language } from '../types/curriculum';
import { playClick } from '../utils/sound';

interface AiHandoutSheetProps {
  handout: AiHandout;
  topic: string;
  subject: string;
  grade: number;
  language: Language;
  soundEnabled: boolean;
}

const LABELS = {
  printBtn: { uz: 'Chop etish / PDF', ru: 'Печать / PDF', en: 'Print / PDF' },
  downloadBtn: { uz: 'Yuklab olish (.txt)', ru: 'Скачать (.txt)', en: 'Download (.txt)' },
  showAnswers: { uz: 'Javoblar kalitini ko‘rsatish', ru: 'Показать ответы', en: 'Show answer key' },
  hideAnswers: { uz: 'Javoblar kalitini yashirish', ru: 'Скрыть ответы', en: 'Hide answer key' },
  studentName: { uz: 'O‘quvchi F.I.Sh.:', ru: 'Ф.И.О. ученика:', en: 'Student Name:' },
  dateLabel: { uz: 'Sana:', ru: 'Дата:', en: 'Date:' },
  gradeLabel: { uz: 'Sinf:', ru: 'Класс:', en: 'Grade:' },
  warmup: { uz: '1. Qiziqarli boshlash savollari', ru: '1. Вопросы для разминки', en: '1. Warm-up Questions' },
  blanks: { uz: '2. Bo‘sh joylarni to‘ldiring', ru: '2. Заполните пропуски', en: '2. Fill in the Blanks' },
  matching: { uz: '3. Moslashtiring', ru: '3. Соотнесите пары', en: '3. Match the Columns' },
  openTasks: { uz: '4. Fikrlash va ijodiy topshiriqlar', ru: '4. Творческие задания', en: '4. Open Tasks' },
  exitTicket: { uz: '5. Dars yakuni (Exit Ticket)', ru: '5. Итог урока (Exit Ticket)', en: '5. Exit Ticket' },
  answers: { uz: 'O‘qituvchi uchun javoblar kaliti', ru: 'Ключ ответов для учителя', en: 'Teacher Answer Key' },
};

export const AiHandoutSheet: React.FC<AiHandoutSheetProps> = ({
  handout,
  topic,
  subject,
  grade,
  language,
  soundEnabled,
}) => {
  const [showAnswers, setShowAnswers] = useState(false);

  const handleDownloadTxt = () => {
    playClick(soundEnabled);
    const lines: string[] = [
      `${handout.title}`,
      `${subject} | ${grade} | ${topic}`,
      `====================================`,
      `${LABELS.studentName[language]} ______________________   ${LABELS.dateLabel[language]} ____________`,
      '',
      handout.instructions,
      '',
    ];

    if (handout.warmupQuestions.length > 0) {
      lines.push(LABELS.warmup[language]);
      handout.warmupQuestions.forEach((q, i) => lines.push(`  ${i + 1}. ${q}\n     ____________________________`));
      lines.push('');
    }
    if (handout.fillInBlanks.length > 0) {
      lines.push(LABELS.blanks[language]);
      handout.fillInBlanks.forEach((b, i) => lines.push(`  ${i + 1}. ${b.sentence}`));
      lines.push('');
    }
    if (handout.matchingLeft.length > 0) {
      lines.push(LABELS.matching[language]);
      handout.matchingLeft.forEach((item, i) => {
        const right = handout.matchingRight[i] ?? '';
        lines.push(`  ${i + 1}) ${item}    |    ${String.fromCharCode(65 + i)}) ${right}`);
      });
      lines.push('');
    }
    if (handout.openTasks.length > 0) {
      lines.push(LABELS.openTasks[language]);
      handout.openTasks.forEach((t, i) => lines.push(`  ${i + 1}. ${t}\n\n`));
    }
    if (handout.exitTicket) {
      lines.push(LABELS.exitTicket[language]);
      lines.push(`  ${handout.exitTicket}`);
      lines.push('  ____________________________________________');
      lines.push('');
    }
    if (handout.answerKey.length > 0) {
      lines.push(`--- ${LABELS.answers[language]} ---`);
      handout.answerKey.forEach((a, i) => lines.push(`  ${i + 1}. ${a}`));
    }

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const safeName = topic.toLowerCase().replace(/[^a-z0-9\u0400-\u04FF]+/gi, '-').slice(0, 50) || 'tarqatma';
    a.href = url;
    a.download = `${safeName}-tarqatma.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Actions Bar (hidden when printing) */}
      <div className="flex flex-wrap items-center justify-between gap-2 print:hidden">
        <button
          type="button"
          onClick={() => {
            playClick(soundEnabled);
            setShowAnswers((s) => !s);
          }}
          className="btn-tactile inline-flex items-center gap-2 rounded-xl border-2 px-4 py-2 text-sm font-extrabold"
          style={{
            backgroundColor: showAnswers ? 'var(--accent)' : 'var(--surface)',
            borderColor: showAnswers ? 'var(--accent-shadow)' : 'var(--border)',
            color: showAnswers ? 'var(--accent-fg)' : 'var(--text)',
          }}
        >
          {showAnswers ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          <span>{showAnswers ? LABELS.hideAnswers[language] : LABELS.showAnswers[language]}</span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleDownloadTxt}
            className="btn-tactile inline-flex items-center gap-2 rounded-xl border-2 px-4 py-2 text-sm font-extrabold"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border)',
              color: 'var(--text)',
            }}
          >
            <Download className="w-4 h-4" />
            <span>{LABELS.downloadBtn[language]}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playClick(soundEnabled);
              window.print();
            }}
            className="btn-tactile inline-flex items-center gap-2 rounded-xl border-b-4 px-5 py-2 text-sm font-extrabold"
            style={{
              backgroundColor: 'var(--primary)',
              borderColor: 'var(--primary-shadow)',
              color: 'var(--primary-fg)',
            }}
          >
            <Printer className="w-4 h-4" />
            <span>{LABELS.printBtn[language]}</span>
          </button>
        </div>
      </div>

      {/* Printable A4 Sheet */}
      <article className="ai-print-sheet rounded-3xl border-2 border-slate-300 bg-white text-slate-900 p-6 sm:p-10 shadow-md flex flex-col gap-6">
        <header className="border-b-2 border-slate-900 pb-4 flex flex-col gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold uppercase tracking-wider text-indigo-700">
            <span>DARS PLAY · {subject}</span>
            <span>{LABELS.gradeLabel[language]} {grade}</span>
          </div>
          <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900">
            {handout.title}
          </h3>
          <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm font-bold text-slate-700">
            <div className="border-b border-dashed border-slate-400 pb-1">
              {LABELS.studentName[language]}
            </div>
            <div className="border-b border-dashed border-slate-400 pb-1">
              {LABELS.dateLabel[language]}
            </div>
          </div>
          {handout.instructions && (
            <p className="mt-2 rounded-xl bg-slate-100 px-3.5 py-2.5 text-sm font-semibold text-slate-700">
              {handout.instructions}
            </p>
          )}
        </header>

        {handout.warmupQuestions.length > 0 && (
          <section className="flex flex-col gap-2.5">
            <h4 className="font-heading text-lg font-extrabold text-indigo-800">
              {LABELS.warmup[language]}
            </h4>
            <ol className="list-decimal pl-5 flex flex-col gap-3 text-sm sm:text-base font-semibold">
              {handout.warmupQuestions.map((q, i) => (
                <li key={i}>
                  <div>{q}</div>
                  <div className="mt-3 border-b border-slate-300 h-4" />
                </li>
              ))}
            </ol>
          </section>
        )}

        {handout.fillInBlanks.length > 0 && (
          <section className="flex flex-col gap-2.5">
            <h4 className="font-heading text-lg font-extrabold text-indigo-800">
              {LABELS.blanks[language]}
            </h4>
            <ol className="list-decimal pl-5 flex flex-col gap-2.5 text-sm sm:text-base font-semibold">
              {handout.fillInBlanks.map((fb, i) => (
                <li key={i} className="leading-relaxed">
                  <span>{fb.sentence}</span>
                  {showAnswers && fb.answer && (
                    <span className="ml-2 rounded-lg bg-emerald-100 px-2 py-0.5 text-xs font-extrabold text-emerald-800">
                      [{fb.answer}]
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </section>
        )}

        {handout.matchingLeft.length > 0 && (
          <section className="flex flex-col gap-2.5">
            <h4 className="font-heading text-lg font-extrabold text-indigo-800">
              {LABELS.matching[language]}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm sm:text-base font-semibold">
              <div className="flex flex-col gap-2">
                {handout.matchingLeft.map((item, i) => (
                  <div key={i} className="rounded-xl border border-slate-300 px-3 py-2 flex items-center gap-2">
                    <span className="font-extrabold text-indigo-700">{i + 1}.</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-col gap-2">
                {handout.matchingRight.map((item, i) => (
                  <div key={i} className="rounded-xl border border-slate-300 px-3 py-2 flex items-center gap-2">
                    <span className="font-extrabold text-amber-700">{String.fromCharCode(65 + i)}.</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {handout.openTasks.length > 0 && (
          <section className="flex flex-col gap-2.5">
            <h4 className="font-heading text-lg font-extrabold text-indigo-800">
              {LABELS.openTasks[language]}
            </h4>
            <ol className="list-decimal pl-5 flex flex-col gap-4 text-sm sm:text-base font-semibold">
              {handout.openTasks.map((t, i) => (
                <li key={i}>
                  <div>{t}</div>
                  <div className="mt-2 h-12 rounded-lg border border-dashed border-slate-300 bg-slate-50/60" />
                </li>
              ))}
            </ol>
          </section>
        )}

        {handout.exitTicket && (
          <section className="rounded-2xl border-2 border-indigo-200 bg-indigo-50/60 p-4">
            <h4 className="font-heading text-base font-extrabold text-indigo-900">
              {LABELS.exitTicket[language]}
            </h4>
            <p className="mt-1 text-sm sm:text-base font-semibold text-slate-800">{handout.exitTicket}</p>
            <div className="mt-4 border-b border-indigo-300 h-5" />
          </section>
        )}

        {showAnswers && handout.answerKey.length > 0 && (
          <section className="rounded-2xl border-2 border-emerald-400 bg-emerald-50 p-4">
            <h4 className="font-heading text-base font-extrabold text-emerald-900">
              {LABELS.answers[language]}
            </h4>
            <ol className="mt-2 list-decimal pl-5 text-sm font-bold text-emerald-900 flex flex-col gap-1">
              {handout.answerKey.map((ans, i) => (
                <li key={i}>{ans}</li>
              ))}
            </ol>
          </section>
        )}
      </article>
    </div>
  );
};
