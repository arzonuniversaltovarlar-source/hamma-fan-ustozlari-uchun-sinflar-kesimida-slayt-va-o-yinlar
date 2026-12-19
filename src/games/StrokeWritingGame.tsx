import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Check, Eraser, PenTool, Play, Sparkles, Trophy } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useTeamSession } from '../context/TeamSessionContext';
import { getLocalizedText } from '../i18n';
import { Difficulty, GameConfig, GradeLevel, LocalizedText } from '../types/curriculum';
import { gameMusic } from '../utils/music';
import { shuffleArray } from '../utils/shuffle';
import { playClick, playCorrect, playWrong } from '../utils/sound';
import { GameFinishModal } from './GameFinishModal';
import { GameShell } from './GameShell';

interface Props {
  game: GameConfig;
  grade: GradeLevel;
  hasNextGame: boolean;
  onComplete: (stars: number) => void;
  onNextGame: () => void;
  onExit: () => void;
}

const STROKE_COLORS = ['#4F5DFF', '#10B981', '#F59E0B', '#E11D48'];

export const StrokeWritingGame: React.FC<Props> = ({
  game,
  grade,
  hasNextGame,
  onComplete,
  onNextGame,
  onExit,
}) => {
  const { lang, soundEnabled, whiteboard, t } = useApp();
  const teamSession = useTeamSession();
  const teamCount = teamSession?.teamCount ?? 1;

  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [seed, setSeed] = useState(0);
  const [mode, setMode] = useState<'trace' | 'elements'>(() =>
    teamCount > 1 ? 'elements' : 'trace'
  );

  useEffect(() => {
    teamSession?.setNativeTeamScoring(teamCount > 1 && mode === 'elements');
    return () => {
      teamSession?.setNativeTeamScoring(false);
    };
  }, [teamSession, teamCount, mode]);

  const items = useMemo(() => {
    const all = game.writingItems ?? [];
    const limit = difficulty === 'easy' ? Math.min(5, all.length) : all.length;
    return shuffleArray(all).slice(0, limit);
  }, [game.writingItems, difficulty, seed]);

  const [itemIdx, setItemIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [animStage, setAnimStage] = useState<number>(99); // 99 = show all stages
  const [paths, setPaths] = useState<[number, number][][]>([]);
  const [activeStroke, setActiveStroke] = useState<[number, number][] | null>(null);
  const [lockedCorrect, setLockedCorrect] = useState(false);
  const [roundWinner, setRoundWinner] = useState<number | null>(null);
  const [blockedTeams, setBlockedTeams] = useState<boolean[]>(() =>
    Array.from({ length: teamCount }, () => false)
  );
  const [feedback, setFeedback] = useState<{ type: 'correct' | 'wrong'; message: string } | null>(null);
  const [finished, setFinished] = useState(false);

  const svgRef = useRef<SVGSVGElement | null>(null);
  const current = items[itemIdx];

  useEffect(() => {
    const ratio = items.length > 0 ? itemIdx / items.length : 0;
    gameMusic.updateConfig('stroke-writing', grade, 1 + ratio * 0.1);
  }, [itemIdx, items.length, grade]);

  // Step-by-step stage highlight animation whenever current item changes or replay clicked
  const playStageAnimation = () => {
    if (!current) return;
    setAnimStage(0);
    current.strokes.forEach((_, idx) => {
      window.setTimeout(() => {
        setAnimStage(idx + 1);
      }, (idx + 1) * 580);
    });
  };

  useEffect(() => {
    if (!current) return;
    setAnimStage(current.strokes.length);
  }, [current]);

  const elementOptions = useMemo(() => {
    if (!current) return [] as { text: LocalizedText; isCorrect: boolean }[];
    const correctCombo: LocalizedText = {
      uz: current.elements.map((e) => e.name.uz).join(' + '),
      ru: current.elements.map((e) => e.name.ru).join(' + '),
      en: current.elements.map((e) => e.name.en).join(' + '),
    };
    const wrongOpts = current.wrongElementNames.slice(0, teamCount >= 4 ? 2 : 3).map((w) => ({
      text: w,
      isCorrect: false,
    }));
    return shuffleArray([{ text: correctCombo, isCorrect: true }, ...wrongOpts]);
  }, [current, teamCount]);

  const restart = () => {
    setSeed((s) => s + 1);
    setItemIdx(0);
    setScore(0);
    setMistakes(0);
    setPaths([]);
    setActiveStroke(null);
    setLockedCorrect(false);
    setRoundWinner(null);
    setBlockedTeams(Array.from({ length: teamCount }, () => false));
    setFeedback(null);
    setFinished(false);
    teamSession?.resetScores();
  };

  const toSvgCoords = (clientX: number, clientY: number): [number, number] | null => {
    const el = svgRef.current;
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    const x = ((clientX - rect.left) / rect.width) * 200;
    const y = ((clientY - rect.top) / rect.height) * 200;
    return [Math.max(0, Math.min(200, x)), Math.max(0, Math.min(200, y))];
  };

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (mode !== 'trace' || lockedCorrect || finished) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const pt = toSvgCoords(e.clientX, e.clientY);
    if (pt) setActiveStroke([pt]);
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!activeStroke || mode !== 'trace' || lockedCorrect || finished) return;
    const pt = toSvgCoords(e.clientX, e.clientY);
    if (pt) {
      setActiveStroke((prev) => (prev ? [...prev, pt] : [pt]));
    }
  };

  const finishStroke = () => {
    if (activeStroke && activeStroke.length > 0) {
      setPaths((prev) => [...prev, activeStroke]);
    }
    setActiveStroke(null);
  };

  const advanceNext = (wasTeam = false) => {
    window.setTimeout(() => {
      if (itemIdx + 1 >= items.length) {
        const stars = wasTeam ? 3 : mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1;
        setFinished(true);
        onComplete(stars);
      } else {
        setItemIdx((i) => i + 1);
        setPaths([]);
        setActiveStroke(null);
        setLockedCorrect(false);
        setRoundWinner(null);
        setBlockedTeams(Array.from({ length: teamCount }, () => false));
        setFeedback(null);
      }
    }, 950);
  };

  const handleCheckTrace = () => {
    if (!current || lockedCorrect || finished) return;
    const drawnPts = paths.flat();
    if (drawnPts.length < 4) {
      playWrong(soundEnabled);
      setMistakes((m) => m + 1);
      setFeedback({ type: 'wrong', message: t.games.strokeWriting.needMoreStroke });
      return;
    }

    const allCheckpoints = current.strokes.flatMap((st) => st.checkpoints);
    let hitCount = 0;
    for (const [cx, cy] of allCheckpoints) {
      const hit = drawnPts.some(([px, py]) => Math.hypot(px - cx, py - cy) <= 26);
      if (hit) hitCount++;
    }

    const coverage = allCheckpoints.length > 0 ? hitCount / allCheckpoints.length : 1;
    if (coverage >= 0.62) {
      playCorrect(soundEnabled);
      setLockedCorrect(true);
      setScore((s) => s + 10);
      setFeedback({
        type: 'correct',
        message: `${t.games.strokeWriting.goodTrace} ${getLocalizedText(current.label, lang)}`,
      });
      advanceNext(false);
    } else {
      playWrong(soundEnabled);
      setMistakes((m) => m + 1);
      setFeedback({ type: 'wrong', message: t.games.strokeWriting.needMoreStroke });
    }
  };

  const handleSoloElementSelect = (isCorrect: boolean) => {
    if (!current || lockedCorrect || finished) return;
    if (isCorrect) {
      playCorrect(soundEnabled);
      setLockedCorrect(true);
      setScore((s) => s + 10);
      setFeedback({
        type: 'correct',
        message: `${t.games.correctPraise[itemIdx % t.games.correctPraise.length]} ${getLocalizedText(current.label, lang)}`,
      });
      advanceNext(false);
    } else {
      playWrong(soundEnabled);
      setMistakes((m) => m + 1);
      setFeedback({
        type: 'wrong',
        message: `${t.games.gentleTryAgain} ${getLocalizedText(current.hint, lang)}`,
      });
    }
  };

  const handleTeamElementTap = (teamIdx: number, isCorrect: boolean) => {
    if (!current || roundWinner !== null || finished || blockedTeams[teamIdx] || !teamSession) return;
    const team = teamSession.teams[teamIdx];
    if (!team) return;

    if (isCorrect) {
      playCorrect(soundEnabled);
      setRoundWinner(teamIdx);
      setLockedCorrect(true);
      teamSession.awardPointsToTeam(teamIdx, 10);
      setFeedback({
        type: 'correct',
        message: `${team.name}: ${t.games.correctPraise[0]} ${getLocalizedText(current.label, lang)}`,
      });
      advanceNext(true);
    } else {
      playWrong(soundEnabled);
      setBlockedTeams((prev) => prev.map((b, i) => (i === teamIdx ? true : b)));
      setFeedback({
        type: 'wrong',
        message: `${team.name}: ${t.games.tryAgain}`,
      });
      window.setTimeout(() => {
        setBlockedTeams((prev) => prev.map((b, i) => (i === teamIdx ? false : b)));
      }, 650);
    }
  };

  const allDrawnPaths = [...paths, ...(activeStroke ? [activeStroke] : [])];
  const displayScore =
    teamSession && teamCount > 1 && mode === 'elements'
      ? Math.max(...teamSession.teams.map((tm) => tm.score), 0)
      : score;

  const starsEarned = teamCount > 1 && mode === 'elements' ? 3 : mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1;

  const teamGridCols =
    teamCount === 2
      ? 'grid-cols-1 sm:grid-cols-2'
      : teamCount === 3
      ? 'grid-cols-1 sm:grid-cols-3'
      : teamCount === 4
      ? 'grid-cols-2 lg:grid-cols-4'
      : 'grid-cols-2 md:grid-cols-3 lg:grid-cols-5';

  return (
    <GameShell
      title={getLocalizedText(game.title, lang)}
      instruction={getLocalizedText(game.instruction, lang)}
      grade={grade}
      difficulty={difficulty}
      onDifficultyChange={(d) => {
        setDifficulty(d);
        restart();
      }}
      score={displayScore}
      progressLabel={`${Math.min(itemIdx + 1, items.length)}/${items.length}`}
      hintText={current ? getLocalizedText(current.hint, lang) : undefined}
      onRestart={restart}
      onExit={onExit}
      feedback={feedback}
      finished={finished}
      bottomAction={
        mode === 'trace' ? (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                playClick(soundEnabled);
                setPaths([]);
              }}
              className="btn-tactile inline-flex items-center gap-1.5 rounded-xl border-2 px-3.5 py-2 text-sm font-bold"
              style={{
                backgroundColor: 'var(--surface-alt)',
                borderColor: 'var(--border)',
                color: 'var(--text)',
              }}
            >
              <Eraser className="w-4 h-4" />
              <span>{t.games.strokeWriting.clearBtn}</span>
            </button>
            <button
              type="button"
              onClick={handleCheckTrace}
              disabled={lockedCorrect}
              className="btn-tactile inline-flex items-center gap-1.5 rounded-xl border-b-4 px-5 py-2 font-heading text-sm sm:text-base font-extrabold"
              style={{
                backgroundColor: 'var(--primary)',
                borderColor: 'var(--primary-shadow)',
                color: 'var(--primary-fg)',
              }}
            >
              <Check className="w-4 h-4" />
              <span>{t.games.strokeWriting.checkBtn}</span>
            </button>
          </div>
        ) : undefined
      }
    >
      {finished ? (
        <GameFinishModal
          stars={starsEarned}
          score={displayScore}
          maxScore={items.length * 10}
          hasNextGame={hasNextGame}
          onRetry={restart}
          onNextGame={onNextGame}
          onExit={onExit}
          hideMascot={grade >= 7}
        />
      ) : (
        current && (
          <div className="flex flex-col gap-2.5 max-w-[1380px] w-full mx-auto">
            {/* Mode toggle bar */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div
                className="inline-flex rounded-xl border p-0.5"
                style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
              >
                <button
                  type="button"
                  onClick={() => {
                    playClick(soundEnabled);
                    setMode('trace');
                  }}
                  aria-pressed={mode === 'trace'}
                  className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs sm:text-sm font-extrabold min-h-[38px]"
                  style={{
                    backgroundColor: mode === 'trace' ? 'var(--primary)' : 'transparent',
                    color: mode === 'trace' ? 'var(--primary-fg)' : 'var(--text)',
                  }}
                >
                  <PenTool className="w-3.5 h-3.5" />
                  <span>{t.games.strokeWriting.modeTrace}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playClick(soundEnabled);
                    setMode('elements');
                  }}
                  aria-pressed={mode === 'elements'}
                  className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs sm:text-sm font-extrabold min-h-[38px]"
                  style={{
                    backgroundColor: mode === 'elements' ? 'var(--primary)' : 'transparent',
                    color: mode === 'elements' ? 'var(--primary-fg)' : 'var(--text)',
                  }}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{t.games.strokeWriting.modeElements}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  playClick(soundEnabled);
                  playStageAnimation();
                }}
                className="btn-tactile inline-flex items-center gap-1.5 rounded-xl border-2 px-3 py-1.5 text-xs sm:text-sm font-extrabold"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--border)',
                  color: 'var(--primary)',
                }}
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>{t.games.strokeWriting.animateBtn}</span>
              </button>
            </div>

            {mode === 'trace' ? (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
                {/* Left: Writing Elements & Numbered Stages Breakdown */}
                <div
                  className="md:col-span-5 rounded-3xl border-2 p-3.5 sm:p-4 flex flex-col justify-between gap-2.5"
                  style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h2 className="font-heading text-lg sm:text-2xl font-extrabold">
                        {getLocalizedText(current.label, lang)}
                      </h2>
                      <span
                        className="inline-flex h-11 min-w-[44px] px-2 items-center justify-center rounded-2xl font-heading text-2xl font-extrabold text-white"
                        style={{ backgroundColor: 'var(--primary)' }}
                      >
                        {current.symbol}
                      </span>
                    </div>

                    <p className="text-xs font-extrabold uppercase tracking-wider mb-2" style={{ color: 'var(--text-muted)' }}>
                      {t.games.strokeWriting.elementsTitle}
                    </p>

                    <div className="grid grid-cols-1 gap-2">
                      {current.elements.map((el, idx) => (
                        <div
                          key={el.id}
                          className="flex items-center gap-2.5 rounded-2xl border-2 p-2"
                          style={{
                            backgroundColor: 'var(--surface-alt)',
                            borderColor: STROKE_COLORS[idx % STROKE_COLORS.length],
                          }}
                        >
                          <span
                            className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-extrabold text-white"
                            style={{ backgroundColor: STROKE_COLORS[idx % STROKE_COLORS.length] }}
                          >
                            {idx + 1}
                          </span>
                          <svg viewBox="0 0 40 40" className="w-9 h-9 shrink-0 rounded-lg bg-white border border-slate-200">
                            <path
                              d={el.previewPath}
                              fill="none"
                              stroke={STROKE_COLORS[idx % STROKE_COLORS.length]}
                              strokeWidth="4"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                          <span className="text-sm font-extrabold">
                            {t.games.strokeWriting.stepLabel} {idx + 1}: {getLocalizedText(el.name, lang)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm font-semibold rounded-xl p-2.5 bg-[var(--surface-alt)]" style={{ color: 'var(--text-muted)' }}>
                    💡 {getLocalizedText(current.hint, lang)}
                  </p>
                </div>

                {/* Right: Guided Primary Notebook Tracing Canvas */}
                <div
                  className="md:col-span-7 rounded-3xl border-2 p-3 sm:p-4 flex flex-col items-center justify-center"
                  style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
                >
                  <p className="text-xs sm:text-sm font-bold mb-2" style={{ color: 'var(--text-muted)' }}>
                    {t.games.strokeWriting.tracePrompt}
                  </p>

                  <svg
                    ref={svgRef}
                    viewBox="0 0 200 200"
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={finishStroke}
                    onPointerCancel={finishStroke}
                    className={`touch-none cursor-crosshair rounded-2xl border-2 border-[#CBD5E1] bg-[#FFFDF7] shadow-inner ${
                      whiteboard ? 'w-64 h-64 sm:w-76 sm:h-76' : 'w-52 h-52 sm:w-64 sm:h-64'
                    }`}
                  >
                    {/* Calligraphic notebook guidelines */}
                    <line x1="10" y1="35" x2="190" y2="35" stroke="#93C5FD" strokeWidth="1.2" />
                    <line x1="10" y1="100" x2="190" y2="100" stroke="#93C5FD" strokeWidth="1.2" strokeDasharray="5 4" />
                    <line x1="10" y1="165" x2="190" y2="165" stroke="#3B82F6" strokeWidth="1.5" />
                    <line x1="100" y1="14" x2="100" y2="186" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="4 4" />

                    {/* Ghost outline strokes + animated stage overlays */}
                    {current.strokes.map((st, idx) => {
                      const col = STROKE_COLORS[idx % STROKE_COLORS.length];
                      const visible = idx < animStage;
                      return (
                        <g key={idx}>
                          <path
                            d={st.d}
                            fill="none"
                            stroke="#CBD5E1"
                            strokeWidth="16"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          {visible && (
                            <motion.path
                              initial={{ pathLength: 0 }}
                              animate={{ pathLength: 1 }}
                              transition={{ duration: 0.45 }}
                              d={st.d}
                              fill="none"
                              stroke={col}
                              strokeOpacity="0.48"
                              strokeWidth="8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeDasharray="6 6"
                            />
                          )}
                          <circle cx={st.start[0]} cy={st.start[1]} r="9" fill={col} />
                          <text
                            x={st.start[0]}
                            y={st.start[1] + 3.5}
                            textAnchor="middle"
                            fill="#FFFFFF"
                            fontSize="10"
                            fontWeight="900"
                          >
                            {idx + 1}
                          </text>
                        </g>
                      );
                    })}

                    {/* User's drawn ink strokes */}
                    {allDrawnPaths.map((pts, i) => {
                      if (pts.length < 2) return null;
                      const d = pts.map(([x, y], idx) => `${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
                      return (
                        <path
                          key={i}
                          d={d}
                          fill="none"
                          stroke="#1C2350"
                          strokeWidth="10"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      );
                    })}
                  </svg>
                </div>
              </div>
            ) : (
              /* Element Identification Quiz Mode (supports 1..5 simultaneous team buzzers!) */
              <div className="flex flex-col gap-2.5">
                <div
                  className="rounded-2xl border-2 p-3 sm:p-4 flex flex-col sm:flex-row items-center justify-center gap-4 text-center sm:text-left"
                  style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
                >
                  <svg viewBox="0 0 200 200" className="w-28 h-28 sm:w-32 sm:h-32 shrink-0 rounded-2xl border-2 border-[#CBD5E1] bg-[#FFFDF7]">
                    <line x1="10" y1="35" x2="190" y2="35" stroke="#93C5FD" strokeWidth="1" />
                    <line x1="10" y1="165" x2="190" y2="165" stroke="#60A5FA" strokeWidth="1.2" />
                    {current.strokes.map((st, idx) => (
                      <g key={idx}>
                        <path
                          d={st.d}
                          fill="none"
                          stroke={STROKE_COLORS[idx % STROKE_COLORS.length]}
                          strokeWidth="11"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <circle cx={st.start[0]} cy={st.start[1]} r="9" fill="#1C2350" />
                        <text x={st.start[0]} y={st.start[1] + 3.5} textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="900">
                          {idx + 1}
                        </text>
                      </g>
                    ))}
                  </svg>
                  <div>
                    <p className="text-xs sm:text-sm font-bold" style={{ color: 'var(--text-muted)' }}>
                      {t.games.strokeWriting.elementQuizPrompt}
                    </p>
                    <h2 className="font-heading text-xl sm:text-3xl font-extrabold mt-1">
                      {getLocalizedText(current.label, lang)} ({current.symbol})
                    </h2>
                  </div>
                </div>

                {teamCount <= 1 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {elementOptions.map((opt, idx) => (
                      <button
                        key={`${current.id}-opt-${idx}`}
                        type="button"
                        disabled={lockedCorrect}
                        onClick={() => handleSoloElementSelect(opt.isCorrect)}
                        className="btn-tactile rounded-2xl border-2 border-b-4 px-4 py-3.5 font-heading text-base sm:text-lg font-extrabold min-h-[58px]"
                        style={{
                          backgroundColor:
                            lockedCorrect && opt.isCorrect ? 'var(--success-bg)' : 'var(--surface-alt)',
                          borderColor:
                            lockedCorrect && opt.isCorrect ? 'var(--success)' : 'var(--border)',
                          color:
                            lockedCorrect && opt.isCorrect ? 'var(--success)' : 'var(--text)',
                        }}
                      >
                        {getLocalizedText(opt.text, lang)}
                      </button>
                    ))}
                  </div>
                ) : (
                  teamSession && (
                    <div className={`grid gap-2 ${teamGridCols}`}>
                      {teamSession.teams.map((team, tIdx) => {
                        const isWinner = roundWinner === tIdx;
                        const isBlocked = blockedTeams[tIdx];
                        return (
                          <div
                            key={team.id}
                            className="flex flex-col gap-1.5 rounded-2xl border-3 p-2"
                            style={{
                              backgroundColor: 'var(--surface)',
                              borderColor: isWinner ? 'var(--success)' : team.color,
                            }}
                          >
                            <div className="flex items-center justify-between gap-1">
                              <span className="inline-flex items-center gap-1.5 font-heading text-xs sm:text-sm font-extrabold truncate" style={{ color: team.color }}>
                                <span
                                  className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-black text-white"
                                  style={{ backgroundColor: team.color }}
                                >
                                  {tIdx + 1}
                                </span>
                                <span className="truncate">{team.name}</span>
                              </span>
                              <span className="inline-flex items-center gap-0.5 font-heading text-sm font-extrabold tabular-nums">
                                <Trophy className="w-3.5 h-3.5 text-[#FFB020]" />
                                {team.score}
                              </span>
                            </div>
                            <div className="grid grid-cols-1 gap-1.5">
                              {elementOptions.map((opt, oIdx) => (
                                <button
                                  key={`sw-${tIdx}-${current.id}-${oIdx}`}
                                  type="button"
                                  disabled={roundWinner !== null || isBlocked}
                                  onPointerDown={(e) => {
                                    e.preventDefault();
                                    handleTeamElementTap(tIdx, opt.isCorrect);
                                  }}
                                  onClick={(e) => {
                                    if (e.detail === 0) handleTeamElementTap(tIdx, opt.isCorrect);
                                  }}
                                  className="btn-tactile touch-manipulation rounded-xl border-2 border-b-4 px-2.5 py-2 font-heading text-xs sm:text-sm font-extrabold min-h-[46px] disabled:opacity-45"
                                  style={{
                                    backgroundColor:
                                      isWinner && opt.isCorrect ? 'var(--success-bg)' : 'var(--surface-alt)',
                                    borderColor: isWinner && opt.isCorrect ? 'var(--success)' : team.color,
                                    color: isWinner && opt.isCorrect ? 'var(--success)' : 'var(--text)',
                                  }}
                                >
                                  {getLocalizedText(opt.text, lang)}
                                </button>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )
                )}
              </div>
            )}
          </div>
        )
      )}
    </GameShell>
  );
};
