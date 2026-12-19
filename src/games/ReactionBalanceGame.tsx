import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, FlaskConical, Minus, Plus, Trophy, XCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useTeamSession } from '../context/TeamSessionContext';
import { getLocalizedText } from '../i18n';
import { Difficulty, GameConfig, GradeLevel, ReactionPuzzle } from '../types/curriculum';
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

const DEFAULT_REACTION_PUZZLES: ReactionPuzzle[] = [
  {
    id: 'rx-h2o',
    reactants: [
      { formula: 'H₂', atoms: { H: 2 }, coeff: 2 },
      { formula: 'O₂', atoms: { O: 2 }, coeff: 1 },
    ],
    products: [{ formula: 'H₂O', atoms: { H: 2, O: 1 }, coeff: 2 }],
    reactionType: { uz: 'Birikish reaksiyasi', ru: 'Реакция соединения', en: 'Synthesis reaction' },
    explanation: {
      uz: '2H₂ + O₂ → 2H₂O: chapda va oʻngda 4 ta H hamda 2 ta O atomi tenglashdi.',
      ru: '2H₂ + O₂ → 2H₂O: слева и справа по 4 атома H и 2 атома O.',
      en: '2H₂ + O₂ → 2H₂O: 4 H atoms and 2 O atoms on both sides.',
    },
    hint: {
      uz: 'Oʻng tomonda 1 ta O bor, chapda O₂ da 2 ta — shuning uchun 2H₂O qilib koʻring.',
      ru: 'Справа в H₂O только 1 атом O — поставьте 2 перед H₂O.',
      en: 'There are 2 O atoms in O₂, so try coefficient 2 in front of H₂O.',
    },
  },
  {
    id: 'rx-nh3',
    reactants: [
      { formula: 'N₂', atoms: { N: 2 }, coeff: 1 },
      { formula: 'H₂', atoms: { H: 2 }, coeff: 3 },
    ],
    products: [{ formula: 'NH₃', atoms: { N: 1, H: 3 }, coeff: 2 }],
    reactionType: { uz: 'Ammiak sintezi (Birikish)', ru: 'Синтез аммиака', en: 'Ammonia synthesis' },
    explanation: {
      uz: 'N₂ + 3H₂ → 2NH₃: ikkala tomonda 2 ta N va 6 ta H atomi bor.',
      ru: 'N₂ + 3H₂ → 2NH₃: по 2 атома N и 6 атомов H с каждой стороны.',
      en: 'N₂ + 3H₂ → 2NH₃ balances 2 N and 6 H atoms.',
    },
    hint: {
      uz: 'N₂ ni tenglash uchun 2NH₃ yozing, shunda 6 ta H kerak boʻladi (3H₂).',
      ru: 'Для 2 атомов N поставьте 2 перед NH₃, тогда для H понадобится 3 перед H₂.',
      en: 'Use 2NH₃ to balance 2 N atoms, then 3H₂ for 6 H atoms.',
    },
  },
  {
    id: 'rx-ch4',
    reactants: [
      { formula: 'CH₄', atoms: { C: 1, H: 4 }, coeff: 1 },
      { formula: 'O₂', atoms: { O: 2 }, coeff: 2 },
    ],
    products: [
      { formula: 'CO₂', atoms: { C: 1, O: 2 }, coeff: 1 },
      { formula: 'H₂O', atoms: { H: 2, O: 1 }, coeff: 2 },
    ],
    reactionType: { uz: 'Yonish reaksiyasi', ru: 'Реакция горения', en: 'Combustion reaction' },
    explanation: {
      uz: 'CH₄ + 2O₂ → CO₂ + 2H₂O: 1 C, 4 H va 4 O atomi toʻliq teng.',
      ru: 'CH₄ + 2O₂ → CO₂ + 2H₂O: 1 C, 4 H и 4 O с обеих сторон.',
      en: 'CH₄ + 2O₂ → CO₂ + 2H₂O balances 1 C, 4 H, and 4 O.',
    },
    hint: {
      uz: '4 ta H atomini tenglash uchun 2H₂O qoʻying, keyin kislorodni sanang.',
      ru: 'Чтобы уравнять 4 атома H, поставьте 2 перед H₂O, затем посчитайте O.',
      en: 'Start by putting 2 in front of H₂O to match the 4 H atoms in CH₄.',
    },
  },
  {
    id: 'rx-fe-hcl',
    reactants: [
      { formula: 'Fe', atoms: { Fe: 1 }, coeff: 1 },
      { formula: 'HCl', atoms: { H: 1, Cl: 1 }, coeff: 2 },
    ],
    products: [
      { formula: 'FeCl₂', atoms: { Fe: 1, Cl: 2 }, coeff: 1 },
      { formula: 'H₂', atoms: { H: 2 }, coeff: 1 },
    ],
    reactionType: { uz: 'Oʻrin olish reaksiyasi', ru: 'Реакция замещения', en: 'Single replacement' },
    explanation: {
      uz: 'Fe + 2HCl → FeCl₂ + H₂: 1 Fe, 2 H va 2 Cl atomi teng.',
      ru: 'Fe + 2HCl → FeCl₂ + H₂: 1 Fe, 2 H и 2 Cl уравнены.',
      en: 'Fe + 2HCl → FeCl₂ + H₂ balances 1 Fe, 2 H, and 2 Cl.',
    },
    hint: {
      uz: 'Oʻngda 2 ta Cl va 2 ta H bor — HCl oldiga 2 qoʻying!',
      ru: 'Справа 2 атома Cl и 2 атома H — поставьте 2 перед HCl!',
      en: 'Right side has 2 Cl and 2 H atoms — set HCl to 2.',
    },
  },
  {
    id: 'rx-mgo',
    reactants: [
      { formula: 'Mg', atoms: { Mg: 1 }, coeff: 2 },
      { formula: 'O₂', atoms: { O: 2 }, coeff: 1 },
    ],
    products: [{ formula: 'MgO', atoms: { Mg: 1, O: 1 }, coeff: 2 }],
    reactionType: { uz: 'Oksidlanish (Birikish)', ru: 'Окисление (Соединение)', en: 'Oxidation synthesis' },
    explanation: {
      uz: '2Mg + O₂ → 2MgO: 2 ta Mg va 2 ta O atomi tenglashdi.',
      ru: '2Mg + O₂ → 2MgO: 2 атома Mg и 2 атома O.',
      en: '2Mg + O₂ → 2MgO balances 2 Mg and 2 O atoms.',
    },
    hint: {
      uz: 'Kislorod molekulasi O₂ da 2 ta atom bor, demak 2MgO hosil boʻladi.',
      ru: 'В молекуле O₂ два атома кислорода, значит образуется 2MgO.',
      en: 'O₂ provides 2 oxygen atoms, forming 2MgO (so 2Mg needed).',
    },
  },
  {
    id: 'rx-kclo3',
    reactants: [{ formula: 'KClO₃', atoms: { K: 1, Cl: 1, O: 3 }, coeff: 2 }],
    products: [
      { formula: 'KCl', atoms: { K: 1, Cl: 1 }, coeff: 2 },
      { formula: 'O₂', atoms: { O: 2 }, coeff: 3 },
    ],
    reactionType: { uz: 'Parchalanish reaksiyasi', ru: 'Реакция разложения', en: 'Decomposition reaction' },
    explanation: {
      uz: '2KClO₃ → 2KCl + 3O₂: 2 K, 2 Cl va 6 ta kislorod atomi teng!',
      ru: '2KClO₃ → 2KCl + 3O₂: 2 K, 2 Cl и 6 атомов кислорода!',
      en: '2KClO₃ → 2KCl + 3O₂ balances 2 K, 2 Cl, and 6 O atoms!',
    },
    hint: {
      uz: '3 va 2 ning eng kichik umumiy karralisi 6: shuning uchun 2KClO₃ va 3O₂!',
      ru: 'НОК для 3 и 2 равно 6: поставьте 2 перед KClO₃ и 3 перед O₂.',
      en: 'LCM of 3 and 2 oxygen atoms is 6: 2KClO₃ and 3O₂!',
    },
  },
];

function computeAtomLedger(
  puzzle: ReactionPuzzle,
  rCoeffs: number[],
  pCoeffs: number[]
): { el: string; left: number; right: number; equal: boolean }[] {
  const keys = new Set<string>();
  puzzle.reactants.forEach((t) => Object.keys(t.atoms).forEach((k) => keys.add(k)));
  puzzle.products.forEach((t) => Object.keys(t.atoms).forEach((k) => keys.add(k)));

  return Array.from(keys).map((el) => {
    const left = puzzle.reactants.reduce(
      (sum, term, i) => sum + (term.atoms[el] ?? 0) * (rCoeffs[i] ?? 1),
      0
    );
    const right = puzzle.products.reduce(
      (sum, term, i) => sum + (term.atoms[el] ?? 0) * (pCoeffs[i] ?? 1),
      0
    );
    return { el, left, right, equal: left === right && left > 0 };
  });
}

function formatTuple(r: number[], p: number[]): string {
  return `${r.join(' : ')}  →  ${p.join(' : ')}`;
}

export const ReactionBalanceGame: React.FC<Props> = ({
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

  useEffect(() => {
    teamSession?.setNativeTeamScoring(teamCount > 1);
    return () => {
      teamSession?.setNativeTeamScoring(false);
    };
  }, [teamSession, teamCount]);

  const puzzles = useMemo(() => {
    const base =
      game.reactionPuzzles && game.reactionPuzzles.length > 0
        ? game.reactionPuzzles
        : DEFAULT_REACTION_PUZZLES;
    const count = difficulty === 'easy' ? 4 : difficulty === 'medium' ? 5 : base.length;
    return shuffleArray(base).slice(0, Math.min(count, base.length));
  }, [game.reactionPuzzles, difficulty, seed]);

  const [pIndex, setPIndex] = useState(0);
  const current = puzzles[pIndex];

  const [rCoeffs, setRCoeffs] = useState<number[]>(() =>
    current ? current.reactants.map(() => 1) : []
  );
  const [pCoeffs, setPCoeffs] = useState<number[]>(() =>
    current ? current.products.map(() => 1) : []
  );
  const [score, setScore] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [roundWinner, setRoundWinner] = useState<number | null>(null);
  const [blockedTeams, setBlockedTeams] = useState<boolean[]>(() =>
    Array.from({ length: teamCount }, () => false)
  );
  const [feedback, setFeedback] = useState<{ type: 'correct' | 'wrong'; message: string } | null>(null);
  const [finished, setFinished] = useState(false);

  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
    };
  }, []);

  useEffect(() => {
    if (!current) return;
    setRCoeffs(current.reactants.map(() => 1));
    setPCoeffs(current.products.map(() => 1));
  }, [pIndex, current?.id]);

  useEffect(() => {
    const ratio = puzzles.length > 0 ? pIndex / puzzles.length : 0;
    gameMusic.updateConfig('reaction-balance', grade, 1 + ratio * 0.12);
  }, [pIndex, puzzles.length, grade]);

  // Pre-build 3–4 coefficient tuple choices for 2..5 team whiteboard mode
  const teamTuples = useMemo(() => {
    if (!current) return [];
    const correctR = current.reactants.map((r) => r.coeff);
    const correctP = current.products.map((p) => p.coeff);
    const correctStr = formatTuple(correctR, correctP);

    const candidates: { r: number[]; p: number[]; label: string; isCorrect: boolean }[] = [
      { r: correctR, p: correctP, label: correctStr, isCorrect: true },
    ];
    const seen = new Set([correctStr]);

    const nudgePool = [
      () => ({
        r: correctR.map((v, i) => (i === 0 ? v + 1 : v)),
        p: [...correctP],
      }),
      () => ({
        r: [...correctR],
        p: correctP.map((v, i) => (i === 0 ? Math.max(1, v - 1) : v + 1)),
      }),
      () => ({
        r: correctR.map((v) => (v > 1 ? v - 1 : v + 1)),
        p: [...correctP],
      }),
      () => ({
        r: correctR.map(() => 1),
        p: correctP.map(() => 1),
      }),
      () => ({
        r: correctR.map((v) => v + 1),
        p: correctP.map((v) => v + 1),
      }),
    ];

    let attempt = 0;
    while (candidates.length < (teamCount >= 4 ? 3 : 4) && attempt < 12) {
      const gen = nudgePool[attempt % nudgePool.length]();
      const label = formatTuple(gen.r, gen.p);
      if (!seen.has(label)) {
        seen.add(label);
        candidates.push({ r: gen.r, p: gen.p, label, isCorrect: false });
      }
      attempt += 1;
    }

    return shuffleArray(candidates);
  }, [current, teamCount]);

  const ledger = useMemo(() => {
    if (!current) return [];
    return computeAtomLedger(current, rCoeffs, pCoeffs);
  }, [current, rCoeffs, pCoeffs]);

  const isAllBalanced = ledger.length > 0 && ledger.every((row) => row.equal);

  const restart = () => {
    if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
    setSeed((s) => s + 1);
    setPIndex(0);
    setScore(0);
    setMistakes(0);
    setRoundWinner(null);
    setBlockedTeams(Array.from({ length: teamCount }, () => false));
    setFeedback(null);
    setFinished(false);
    teamSession?.resetScores();
  };

  const handleDifficultyChange = (d: Difficulty) => {
    setDifficulty(d);
    restart();
  };

  const advanceRound = () => {
    timeoutRef.current = window.setTimeout(() => {
      if (pIndex + 1 >= puzzles.length) {
        const stars = teamCount > 1 ? 3 : mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1;
        setFinished(true);
        onComplete(stars);
      } else {
        setPIndex((i) => i + 1);
        setRoundWinner(null);
        setBlockedTeams(Array.from({ length: teamCount }, () => false));
        setFeedback(null);
      }
    }, 1050);
  };

  const adjustCoeff = (side: 'r' | 'p', idx: number, delta: number) => {
    if (roundWinner !== null || finished) return;
    playClick(soundEnabled);
    if (side === 'r') {
      setRCoeffs((prev) => prev.map((v, i) => (i === idx ? Math.max(1, Math.min(6, v + delta)) : v)));
    } else {
      setPCoeffs((prev) => prev.map((v, i) => (i === idx ? Math.max(1, Math.min(6, v + delta)) : v)));
    }
  };

  const handleSoloCheck = () => {
    if (!current || roundWinner !== null || finished) return;
    if (isAllBalanced) {
      playCorrect(soundEnabled);
      setRoundWinner(0);
      setScore((s) => s + 15);
      const praise = t.games.correctPraise[pIndex % t.games.correctPraise.length];
      setFeedback({
        type: 'correct',
        message: `${praise} ${getLocalizedText(current.explanation, lang)}`,
      });
      advanceRound();
    } else {
      playWrong(soundEnabled);
      setMistakes((m) => m + 1);
      setFeedback({
        type: 'wrong',
        message: `${t.games.reactionBalance.unbalancedStatus} — ${getLocalizedText(current.hint, lang)}`,
      });
    }
  };

  const handleTeamTupleTap = (
    teamIdx: number,
    tuple: { r: number[]; p: number[]; isCorrect: boolean }
  ) => {
    if (!current || roundWinner !== null || finished || blockedTeams[teamIdx] || !teamSession) return;
    const team = teamSession.teams[teamIdx];
    if (!team) return;

    setRCoeffs(tuple.r);
    setPCoeffs(tuple.p);

    if (tuple.isCorrect) {
      playCorrect(soundEnabled);
      setRoundWinner(teamIdx);
      teamSession.awardPointsToTeam(teamIdx, 15);
      const praise = t.games.correctPraise[pIndex % t.games.correctPraise.length];
      setFeedback({
        type: 'correct',
        message: `${team.name}: ${praise} ${getLocalizedText(current.explanation, lang)}`,
      });
      advanceRound();
    } else {
      playWrong(soundEnabled);
      setBlockedTeams((prev) => prev.map((b, i) => (i === teamIdx ? true : b)));
      setFeedback({
        type: 'wrong',
        message: `${team.name}: ${t.games.tryAgain}`,
      });
      window.setTimeout(() => {
        setBlockedTeams((prev) => prev.map((b, i) => (i === teamIdx ? false : b)));
      }, 700);
    }
  };

  const displayScore =
    teamSession && teamCount > 1
      ? Math.max(...teamSession.teams.map((tm) => tm.score), 0)
      : score;

  const starsEarned = teamCount > 1 ? 3 : mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1;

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
      onDifficultyChange={handleDifficultyChange}
      score={displayScore}
      progressLabel={`${Math.min(pIndex + 1, puzzles.length)}/${puzzles.length}`}
      hintText={getLocalizedText(current?.hint ?? game.instruction, lang)}
      onRestart={restart}
      onExit={onExit}
      feedback={feedback}
      finished={finished}
    >
      {finished ? (
        <GameFinishModal
          stars={starsEarned}
          score={displayScore}
          maxScore={puzzles.length * 15}
          hasNextGame={hasNextGame}
          onRetry={restart}
          onNextGame={onNextGame}
          onExit={onExit}
          hideMascot={grade >= 7}
        />
      ) : (
        current && (
          <div className="flex flex-col gap-3 max-w-[1380px] w-full mx-auto">
            {/* Reaction Equation Stage */}
            <div
              className="rounded-2xl border-2 p-3 sm:p-5 flex flex-col gap-3"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: isAllBalanced && roundWinner !== null ? 'var(--success)' : 'var(--border)',
                boxShadow: 'var(--notebook-shadow)',
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-extrabold">
                <span className="inline-flex items-center gap-1.5" style={{ color: 'var(--primary)' }}>
                  <FlaskConical className="w-4 h-4" />
                  <span>{getLocalizedText(current.reactionType, lang)}</span>
                </span>
                <span
                  className="inline-flex items-center gap-1 font-extrabold"
                  style={{ color: isAllBalanced ? 'var(--success)' : 'var(--text-muted)' }}
                >
                  {isAllBalanced ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{t.games.reactionBalance.balancedStatus}</span>
                    </>
                  ) : (
                    <span>{t.games.reactionBalance.unbalancedStatus}</span>
                  )}
                </span>
              </div>

              {/* Interactive Equation Row */}
              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 py-1">
                {current.reactants.map((term, idx) => (
                  <React.Fragment key={`r-${idx}`}>
                    {idx > 0 && <span className="font-heading text-2xl font-extrabold opacity-70">+</span>}
                    <div
                      className="flex items-center gap-1.5 rounded-2xl border-2 px-2.5 py-2"
                      style={{
                        backgroundColor: 'var(--surface-alt)',
                        borderColor: 'var(--primary)',
                      }}
                    >
                      {teamCount <= 1 && (
                        <button
                          type="button"
                          onClick={() => adjustCoeff('r', idx, -1)}
                          aria-label="-1"
                          className="h-9 w-9 rounded-xl border border-[var(--border)] bg-[var(--surface)] flex items-center justify-center font-bold"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                      )}
                      <span className="min-w-[24px] text-center font-mono text-xl sm:text-2xl font-extrabold text-[var(--primary)] tabular-nums">
                        {rCoeffs[idx] ?? 1}
                      </span>
                      {teamCount <= 1 && (
                        <button
                          type="button"
                          onClick={() => adjustCoeff('r', idx, 1)}
                          aria-label="+1"
                          className="h-9 w-9 rounded-xl border border-[var(--border)] bg-[var(--surface)] flex items-center justify-center font-bold"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      )}
                      <span className="font-heading text-xl sm:text-2xl font-extrabold pl-1">
                        {term.formula}
                      </span>
                    </div>
                  </React.Fragment>
                ))}

                <span className="font-heading text-2xl sm:text-3xl font-extrabold px-1" style={{ color: 'var(--accent)' }}>
                  →
                </span>

                {current.products.map((term, idx) => (
                  <React.Fragment key={`p-${idx}`}>
                    {idx > 0 && <span className="font-heading text-2xl font-extrabold opacity-70">+</span>}
                    <div
                      className="flex items-center gap-1.5 rounded-2xl border-2 px-2.5 py-2"
                      style={{
                        backgroundColor: 'var(--surface-alt)',
                        borderColor: '#059669',
                      }}
                    >
                      {teamCount <= 1 && (
                        <button
                          type="button"
                          onClick={() => adjustCoeff('p', idx, -1)}
                          aria-label="-1"
                          className="h-9 w-9 rounded-xl border border-[var(--border)] bg-[var(--surface)] flex items-center justify-center font-bold"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                      )}
                      <span className="min-w-[24px] text-center font-mono text-xl sm:text-2xl font-extrabold text-emerald-600 tabular-nums">
                        {pCoeffs[idx] ?? 1}
                      </span>
                      {teamCount <= 1 && (
                        <button
                          type="button"
                          onClick={() => adjustCoeff('p', idx, 1)}
                          aria-label="+1"
                          className="h-9 w-9 rounded-xl border border-[var(--border)] bg-[var(--surface)] flex items-center justify-center font-bold"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      )}
                      <span className="font-heading text-xl sm:text-2xl font-extrabold pl-1">
                        {term.formula}
                      </span>
                    </div>
                  </React.Fragment>
                ))}
              </div>

              {/* Live Atom Conservation Table */}
              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 pt-1">
                {ledger.map((row) => (
                  <motion.div
                    key={row.el}
                    animate={{ scale: row.equal ? [1, 1.04, 1] : 1 }}
                    className="flex items-center gap-2 rounded-xl border px-3 py-1.5 text-sm font-bold tabular-nums"
                    style={{
                      backgroundColor: row.equal ? 'var(--success-bg)' : 'var(--surface-alt)',
                      borderColor: row.equal ? 'var(--success)' : 'var(--border)',
                      color: row.equal ? 'var(--success)' : 'var(--text)',
                    }}
                  >
                    <span className="font-heading font-extrabold">{row.el}:</span>
                    <span>
                      {row.left} {row.equal ? '=' : '≠'} {row.right}
                    </span>
                    {row.equal ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4 opacity-60" />}
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Solo Submit Button */}
            {teamCount <= 1 && (
              <div className="flex justify-center">
                <button
                  type="button"
                  disabled={roundWinner !== null}
                  onClick={handleSoloCheck}
                  className={`btn-tactile rounded-2xl border-b-4 px-8 py-3 font-heading font-extrabold ${
                    whiteboard ? 'text-xl min-h-[60px]' : 'text-lg min-h-[54px]'
                  }`}
                  style={{
                    backgroundColor: 'var(--primary)',
                    borderColor: 'var(--primary-shadow)',
                    color: 'var(--primary-fg)',
                  }}
                >
                  {t.games.reactionBalance.checkBtn}
                </button>
              </div>
            )}

            {/* Simultaneous Multi-Team Coefficient Tuple Selector */}
            {teamCount > 1 && teamSession && (
              <div className={`grid gap-2 ${teamGridCols}`}>
                {teamSession.teams.map((team, tIdx) => {
                  const isWinner = roundWinner === tIdx;
                  const isBlocked = blockedTeams[tIdx];
                  return (
                    <div
                      key={team.id}
                      className="flex flex-col gap-1.5 rounded-2xl border-3 p-2 transition-all"
                      style={{
                        backgroundColor: 'var(--surface)',
                        borderColor: isWinner ? 'var(--success)' : team.color,
                      }}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span
                          className="inline-flex items-center gap-1.5 font-heading text-xs sm:text-sm font-extrabold truncate"
                          style={{ color: team.color }}
                        >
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
                        {teamTuples.map((tuple, oIdx) => (
                          <button
                            key={`rx-tm-${tIdx}-${current.id}-${oIdx}`}
                            type="button"
                            disabled={roundWinner !== null || isBlocked}
                            onPointerDown={(e) => {
                              e.preventDefault();
                              handleTeamTupleTap(tIdx, tuple);
                            }}
                            onClick={(e) => {
                              if (e.detail === 0) handleTeamTupleTap(tIdx, tuple);
                            }}
                            className={`btn-tactile touch-manipulation rounded-xl border-2 border-b-4 px-2 py-1.5 font-mono font-extrabold tabular-nums disabled:opacity-45 ${
                              whiteboard
                                ? 'text-sm sm:text-base min-h-[50px]'
                                : 'text-xs sm:text-sm min-h-[44px]'
                            }`}
                            style={{
                              backgroundColor:
                                isWinner && tuple.isCorrect ? 'var(--success-bg)' : 'var(--surface-alt)',
                              borderColor: isWinner && tuple.isCorrect ? 'var(--success)' : team.color,
                              color: isWinner && tuple.isCorrect ? 'var(--success)' : 'var(--text)',
                            }}
                          >
                            {tuple.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )
      )}
    </GameShell>
  );
};
