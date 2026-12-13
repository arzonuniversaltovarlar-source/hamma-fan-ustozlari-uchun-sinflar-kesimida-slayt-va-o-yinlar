import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { useApp } from './AppContext';

export interface TeamInfo {
  id: number;
  name: string;
  color: string;
  emoji: string;
  score: number;
}

export const TEAM_PALETTE = [
  { color: '#4F5DFF', emoji: '🦁' },
  { color: '#E11D48', emoji: '🐯' },
  { color: '#059669', emoji: '🦅' },
  { color: '#D97706', emoji: '🦊' },
  { color: '#7C3AED', emoji: '🐺' },
];

interface TeamSessionContextValue {
  teamCount: number; // 1..5
  teams: TeamInfo[];
  activeTeamIdx: number;
  setActiveTeamIdx: (idx: number) => void;
  awardPointsToTeam: (teamIdx: number, points: number) => void;
  awardActiveTeamAndAdvance: (points: number) => void;
  advanceTurnOnly: () => void;
  resetScores: () => void;
  onChangeTeams: () => void;
  musicEnabled: boolean;
  toggleMusic: () => void;
  nativeTeamScoring: boolean;
  setNativeTeamScoring: (v: boolean) => void;
}

const TeamSessionContext = createContext<TeamSessionContextValue | null>(null);

interface ProviderProps {
  teamCount: number;
  teamNames: string[];
  onChangeTeams: () => void;
  children: React.ReactNode;
}

export const TeamSessionProvider: React.FC<ProviderProps> = ({
  teamCount,
  teamNames,
  onChangeTeams,
  children,
}) => {
  const { t } = useApp();
  const [scores, setScores] = useState<number[]>(() => Array.from({ length: teamCount }, () => 0));
  const [activeTeamIdx, setActiveTeamIdx] = useState(0);
  const [musicEnabled, setMusicEnabled] = useState(true);
  const [nativeTeamScoring, setNativeTeamScoring] = useState(false);

  const teams = useMemo<TeamInfo[]>(() => {
    return Array.from({ length: teamCount }, (_, i) => ({
      id: i,
      name: teamNames[i]?.trim() || t.games.teamSetup.teamDefaultNames[i] || `Team ${i + 1}`,
      color: TEAM_PALETTE[i % TEAM_PALETTE.length].color,
      emoji: TEAM_PALETTE[i % TEAM_PALETTE.length].emoji,
      score: scores[i] ?? 0,
    }));
  }, [teamCount, teamNames, scores, t.games.teamSetup.teamDefaultNames]);

  const awardPointsToTeam = useCallback((teamIdx: number, points: number) => {
    if (points === 0) return;
    setScores((prev) => prev.map((s, idx) => (idx === teamIdx ? s + points : s)));
  }, []);

  const advanceTurnOnly = useCallback(() => {
    if (teamCount <= 1) return;
    setActiveTeamIdx((i) => (i + 1) % teamCount);
  }, [teamCount]);

  const awardActiveTeamAndAdvance = useCallback(
    (points: number) => {
      setScores((prev) => prev.map((s, idx) => (idx === activeTeamIdx ? s + points : s)));
      if (teamCount > 1) {
        setActiveTeamIdx((i) => (i + 1) % teamCount);
      }
    },
    [activeTeamIdx, teamCount]
  );

  const resetScores = useCallback(() => {
    setScores(Array.from({ length: teamCount }, () => 0));
    setActiveTeamIdx(0);
  }, [teamCount]);

  const toggleMusic = useCallback(() => {
    setMusicEnabled((m) => !m);
  }, []);

  const value = useMemo<TeamSessionContextValue>(
    () => ({
      teamCount,
      teams,
      activeTeamIdx,
      setActiveTeamIdx,
      awardPointsToTeam,
      awardActiveTeamAndAdvance,
      advanceTurnOnly,
      resetScores,
      onChangeTeams,
      musicEnabled,
      toggleMusic,
      nativeTeamScoring,
      setNativeTeamScoring,
    }),
    [
      teamCount,
      teams,
      activeTeamIdx,
      awardPointsToTeam,
      awardActiveTeamAndAdvance,
      advanceTurnOnly,
      resetScores,
      onChangeTeams,
      musicEnabled,
      toggleMusic,
      nativeTeamScoring,
    ]
  );

  return <TeamSessionContext.Provider value={value}>{children}</TeamSessionContext.Provider>;
};

export function useTeamSession(): TeamSessionContextValue | null {
  return useContext(TeamSessionContext);
}
