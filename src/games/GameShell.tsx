import React, { useEffect, useRef, useState } from 'react';
import { Clock, HelpCircle, LogOut, Music, RotateCcw, Users, VolumeX } from 'lucide-react';
import { QalamchaMascot } from '../components/QalamchaMascot';
import { useApp } from '../context/AppContext';
import { useTeamSession } from '../context/TeamSessionContext';
import { Difficulty, GradeLevel } from '../types/curriculum';
import { gameMusic } from '../utils/music';
import { playClick } from '../utils/sound';

interface GameShellProps {
  title: string;
  instruction: string;
  grade: GradeLevel;
  difficulty: Difficulty;
  onDifficultyChange: (d: Difficulty) => void;
  score: number;
  progressLabel: string;
  hintText?: string;
  onRestart: () => void;
  onExit: () => void;
  feedback?: { type: 'correct' | 'wrong'; message: string } | null;
  children: React.ReactNode;
  bottomAction?: React.ReactNode;
  finished?: boolean;
}

export const GameShell: React.FC<GameShellProps> = ({
  title,
  instruction,
  grade,
  difficulty,
  onDifficultyChange,
  score,
  progressLabel,
  hintText,
  onRestart,
  onExit,
  feedback,
  children,
  bottomAction,
  finished = false,
}) => {
  const { soundEnabled, whiteboard, t } = useApp();
  const teamSession = useTeamSession();
  const [timerOn, setTimerOn] = useState(false); // Optional and OFF by default
  const [elapsed, setElapsed] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const prevScoreRef = useRef<number>(score);

  const isPreschool = grade === 0;
  const isUpper = grade >= 7;

  useEffect(() => {
    setShowHint(false);
  }, [progressLabel]);

  // Pause background music cleanly when game finishes
  useEffect(() => {
    if (finished) {
      gameMusic.stop();
    }
  }, [finished]);

  // Universal turn-based team score tracking for games without native multi-team scoring
  useEffect(() => {
    if (!teamSession || teamSession.nativeTeamScoring || teamSession.teamCount <= 1) {
      prevScoreRef.current = score;
      return;
    }
    const delta = score - prevScoreRef.current;
    if (delta > 0) {
      teamSession.awardActiveTeamAndAdvance(delta);
    } else if (score === 0 && prevScoreRef.current > 0) {
      teamSession.resetScores();
    }
    prevScoreRef.current = score;
  }, [score, teamSession]);

  useEffect(() => {
    if (!timerOn || finished || isPreschool) return;
    const id = window.setInterval(() => {
      setElapsed((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerOn, finished, isPreschool]);

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  };

  const difficulties: Difficulty[] = ['easy', 'medium', 'hard'];

  return (
    <div className="flex flex-col h-[calc(100dvh-74px)] max-h-[calc(100dvh-74px)] overflow-hidden mx-auto max-w-[1440px] px-2.5 sm:px-6 py-2 sm:py-3 gap-2">
      {/* Compact Game Top HUD */}
      <div
        className="shrink-0 flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 px-3 py-2"
        style={{
          backgroundColor: 'var(--surface)',
          borderColor: 'var(--border)',
        }}
      >
        <div className="min-w-0">
          <h1 className="font-heading text-base sm:text-xl font-extrabold truncate">{title}</h1>
          <p className="text-xs sm:text-sm font-semibold truncate" style={{ color: 'var(--text-muted)' }}>
            {instruction}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {/* Difficulty selector (hidden on Grade 0 to keep preschool ultra simple) */}
          {!isPreschool && (
            <div
              role="group"
              aria-label={t.games.difficulty.label}
              className="inline-flex rounded-xl border p-0.5"
              style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)' }}
            >
              {difficulties.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => {
                    playClick(soundEnabled);
                    onDifficultyChange(d);
                  }}
                  aria-pressed={difficulty === d}
                  className="rounded-lg px-2.5 py-1 text-xs font-bold min-h-[38px]"
                  style={{
                    backgroundColor: difficulty === d ? 'var(--primary)' : 'transparent',
                    color: difficulty === d ? 'var(--primary-fg)' : 'var(--text)',
                  }}
                >
                  {t.games.difficulty[d]}
                </button>
              ))}
            </div>
          )}

          {/* Optional Timer (off by default, hidden on Grade 0) */}
          {!isPreschool && (
            <button
              type="button"
              onClick={() => {
                playClick(soundEnabled);
                setTimerOn((on) => !on);
              }}
              aria-pressed={timerOn}
              className="inline-flex items-center gap-1.5 rounded-xl border-2 px-2.5 py-1.5 text-xs font-bold min-h-[40px]"
              style={{
                backgroundColor: timerOn ? 'var(--surface-alt)' : 'transparent',
                borderColor: 'var(--border)',
                color: 'var(--text)',
              }}
            >
              <Clock className="w-4 h-4" />
              <span className="tabular-nums">
                {timerOn ? formatTime(elapsed) : t.games.timerOff}
              </span>
            </button>
          )}

          {/* Game Music Toggle */}
          {teamSession && (
            <button
              type="button"
              onClick={() => {
                playClick(soundEnabled);
                teamSession.toggleMusic();
              }}
              aria-pressed={teamSession.musicEnabled}
              aria-label={
                teamSession.musicEnabled ? t.games.teamSetup.musicOn : t.games.teamSetup.musicOff
              }
              title={
                teamSession.musicEnabled ? t.games.teamSetup.musicOn : t.games.teamSetup.musicOff
              }
              className="inline-flex items-center gap-1 rounded-xl border-2 px-2.5 py-1.5 text-xs font-bold min-h-[40px]"
              style={{
                backgroundColor: teamSession.musicEnabled ? 'var(--surface-alt)' : 'transparent',
                borderColor: 'var(--border)',
                color: teamSession.musicEnabled ? 'var(--primary)' : 'var(--text-muted)',
              }}
            >
              {teamSession.musicEnabled ? (
                <Music className="w-4 h-4" />
              ) : (
                <VolumeX className="w-4 h-4" />
              )}
              <span className="hidden md:inline">
                {teamSession.musicEnabled ? t.games.teamSetup.musicOn : t.games.teamSetup.musicOff}
              </span>
            </button>
          )}

          {/* Progress & Score */}
          <div
            className="inline-flex items-center gap-2.5 rounded-xl px-3 py-1.5 text-xs sm:text-sm font-extrabold tabular-nums"
            style={{ backgroundColor: 'var(--surface-alt)', color: 'var(--text)' }}
          >
            <span>{progressLabel}</span>
            <span>·</span>
            <span style={{ color: 'var(--primary)' }}>
              {t.games.score}: {score}
            </span>
          </div>
        </div>
      </div>

      {/* Multi-Team Live Scoreboard Strip (when 2..5 teams are playing) */}
      {teamSession && teamSession.teamCount > 1 && !finished && (
        <div
          className="shrink-0 flex flex-col gap-1 rounded-2xl border-2 px-2.5 py-1.5"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--border)',
          }}
        >
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 min-w-0">
            {teamSession.teams.map((team, idx) => {
              const isNativeSimultaneous = teamSession.nativeTeamScoring;
              const isActive = !isNativeSimultaneous && idx === teamSession.activeTeamIdx;
              return (
                <button
                  key={team.id}
                  type="button"
                  onClick={() => {
                    if (isNativeSimultaneous) return;
                    playClick(soundEnabled);
                    teamSession.setActiveTeamIdx(idx);
                  }}
                  aria-pressed={isNativeSimultaneous ? undefined : isActive}
                  className={`flex flex-1 min-w-[92px] items-center justify-between gap-1.5 rounded-xl border-2 px-2.5 py-1.5 transition-all ${
                    isNativeSimultaneous ? 'cursor-default' : 'cursor-pointer'
                  }`}
                  style={{
                    backgroundColor: isNativeSimultaneous
                      ? 'var(--surface-alt)'
                      : isActive
                      ? team.color
                      : 'var(--surface-alt)',
                    borderColor: team.color,
                    color: isActive ? '#FFFFFF' : 'var(--text)',
                  }}
                >
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span
                      className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-black text-white shadow-sm"
                      style={{ backgroundColor: isActive ? 'rgba(255,255,255,0.28)' : team.color }}
                    >
                      {idx + 1}
                    </span>
                    <div className="flex flex-col items-start min-w-0 leading-tight">
                      <span className="text-[11px] sm:text-xs font-extrabold truncate max-w-[90px]">
                        {team.name}
                      </span>
                      {isActive && (
                        <span className="text-[10px] font-bold opacity-90">
                          {t.games.teamSetup.activeTurn}
                        </span>
                      )}
                    </div>
                  </div>
                  <span
                    className="font-heading text-sm sm:text-base font-extrabold tabular-nums shrink-0"
                    style={{ color: isActive ? '#FFFFFF' : team.color }}
                  >
                    {team.score}
                  </span>
                </button>
              );
            })}
          </div>
          {teamSession.nativeTeamScoring && (
            <p className="text-[11px] font-bold text-center" style={{ color: 'var(--text-muted)' }}>
              {t.games.teamSetup.firstWinsHint}
            </p>
          )}
        </div>
      )}

      {/* Scrollable Inner Stage (never clips top question banner when multi-team layout is tall) */}
      <div className="flex-1 min-h-0 overflow-y-auto flex flex-col gap-2.5 pr-0.5">
        <div
          className={`w-full shrink-0 ${
            teamSession && teamSession.teamCount > 1 ? 'mt-0 mb-auto' : 'my-auto'
          }`}
        >
          {children}
        </div>

        {/* Gentle Feedback / Mascot Hint */}
        {showHint && hintText && !finished && (
          <div className="shrink-0">
            <QalamchaMascot
              mood="thinking"
              message={hintText}
              compact={isUpper || whiteboard}
            />
          </div>
        )}

        {feedback && !finished && (
          <div
            role="status"
            aria-live="polite"
            className="shrink-0 rounded-2xl border-2 px-4 py-2 text-sm sm:text-base font-bold"
            style={{
              backgroundColor: feedback.type === 'correct' ? 'var(--success-bg)' : 'var(--warning-bg)',
              borderColor: feedback.type === 'correct' ? 'var(--success)' : 'var(--warning)',
              color: feedback.type === 'correct' ? 'var(--success)' : 'var(--warning)',
            }}
          >
            {feedback.message}
          </div>
        )}
      </div>

      {/* Always-Visible Bottom Action Bar (great for phones & lower-half whiteboard reach!) */}
      {!finished && (
        <div
          className="shrink-0 flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 px-3 py-2"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--border)',
          }}
        >
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                playClick(soundEnabled);
                onExit();
              }}
              className="btn-tactile inline-flex items-center gap-1.5 rounded-xl border-2 px-3.5 py-2 text-sm font-bold"
              style={{
                backgroundColor: 'var(--surface-alt)',
                borderColor: 'var(--border)',
                color: 'var(--text)',
              }}
            >
              <LogOut className="w-4 h-4" />
              <span>{t.games.exit}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playClick(soundEnabled);
                setElapsed(0);
                teamSession?.resetScores();
                onRestart();
              }}
              className="btn-tactile inline-flex items-center gap-1.5 rounded-xl border-2 px-3.5 py-2 text-sm font-bold"
              style={{
                backgroundColor: 'var(--surface-alt)',
                borderColor: 'var(--border)',
                color: 'var(--text)',
              }}
            >
              <RotateCcw className="w-4 h-4" />
              <span className="hidden sm:inline">{t.games.retry}</span>
            </button>

            {teamSession && (
              <button
                type="button"
                onClick={() => {
                  playClick(soundEnabled);
                  teamSession.onChangeTeams();
                }}
                className="btn-tactile inline-flex items-center gap-1.5 rounded-xl border-2 px-3 py-2 text-sm font-bold"
                style={{
                  backgroundColor: 'var(--surface-alt)',
                  borderColor: 'var(--border)',
                  color: 'var(--text)',
                }}
              >
                <Users className="w-4 h-4" />
                <span className="hidden md:inline">{t.games.teamSetup.changeTeamsBtn}</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            {hintText && (
              <button
                type="button"
                onClick={() => {
                  playClick(soundEnabled);
                  setShowHint((h) => !h);
                }}
                aria-expanded={showHint}
                className="btn-tactile inline-flex items-center gap-1.5 rounded-xl border-b-4 px-4 py-2 text-sm font-extrabold"
                style={{
                  backgroundColor: 'var(--accent)',
                  borderColor: 'var(--accent-shadow)',
                  color: 'var(--accent-fg)',
                }}
              >
                <HelpCircle className="w-4 h-4" />
                <span>{t.games.hint}</span>
              </button>
            )}
            {bottomAction}
          </div>
        </div>
      )}
    </div>
  );
};
