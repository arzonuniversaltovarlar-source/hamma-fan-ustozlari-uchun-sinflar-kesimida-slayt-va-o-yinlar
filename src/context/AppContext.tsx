import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { dictionaries, TranslationDict } from '../i18n';
import { CustomTopicData, Language, ProgressState, ThemeMode } from '../types/curriculum';
import {
  DEFAULT_PROGRESS,
  getSiteVisits,
  loadCustomTopics,
  loadLanguage,
  loadProgress,
  loadSoundEnabled,
  loadTheme,
  recordSiteVisit,
  saveCustomTopics,
  saveLanguage,
  saveProgress,
  saveSoundEnabled,
  saveTheme,
  VISITORS_STORAGE_KEY,
} from '../utils/storage';

interface AppContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  soundEnabled: boolean;
  toggleSound: () => void;
  whiteboard: boolean;
  toggleWhiteboard: () => void;
  t: TranslationDict;
  progress: ProgressState;
  totalStars: number;
  visitorCount: number;
  recordGameResult: (topicId: string, gameId: string, stars: number, totalGamesInTopic: number) => void;
  recordSlideCompleted: (topicId: string) => void;
  resetProgress: () => void;
  customTopics: CustomTopicData[];
  saveCustomTopic: (topic: CustomTopicData) => void;
  deleteCustomTopic: (topicId: string) => void;
  importCustomTopics: (topics: CustomTopicData[]) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function computeBadges(
  next: ProgressState,
  customCount: number
): string[] {
  const badges = new Set<string>(next.badges);
  const totalStars = Object.values(next.starsByGame).reduce((sum, s) => sum + s, 0);
  if (totalStars >= 1) badges.add('firstStar');
  if (totalStars >= 10) badges.add('starCollector');
  if (next.completedTopics.length >= 1) badges.add('topicMaster');
  if (next.gamesPlayed >= 5) badges.add('gameExplorer');
  if (customCount >= 1) badges.add('teacherCreator');
  return Array.from(badges);
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => loadLanguage());
  const [theme, setThemeState] = useState<ThemeMode>(() => loadTheme());
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => loadSoundEnabled());
  const [whiteboard, setWhiteboard] = useState<boolean>(false);
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress());
  const [customTopics, setCustomTopics] = useState<CustomTopicData[]>(() => loadCustomTopics());
  const [visitorCount, setVisitorCount] = useState<number>(() => recordSiteVisit());

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === VISITORS_STORAGE_KEY) {
        setVisitorCount(getSiteVisits());
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    document.documentElement.setAttribute('data-whiteboard', whiteboard ? 'true' : 'false');
  }, [whiteboard]);

  const setLang = useCallback((nextLang: Language) => {
    setLangState(nextLang);
    saveLanguage(nextLang);
  }, []);

  const setTheme = useCallback((nextTheme: ThemeMode) => {
    setThemeState(nextTheme);
    saveTheme(nextTheme);
  }, []);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      saveSoundEnabled(next);
      return next;
    });
  }, []);

  const toggleWhiteboard = useCallback(() => {
    setWhiteboard((prev) => {
      const next = !prev;
      try {
        if (next && !document.fullscreenElement && document.documentElement.requestFullscreen) {
          void document.documentElement.requestFullscreen().catch(() => undefined);
        } else if (!next && document.fullscreenElement && document.exitFullscreen) {
          void document.exitFullscreen().catch(() => undefined);
        }
      } catch {
        // Fullscreen may be blocked inside embedded frames; CSS whiteboard layout still activates
      }
      return next;
    });
  }, []);

  const recordGameResult = useCallback(
    (topicId: string, gameId: string, stars: number, totalGamesInTopic: number) => {
      setProgress((prev) => {
        const key = `${topicId}:${gameId}`;
        const existingStars = prev.starsByGame[key] ?? 0;
        const starsByGame = {
          ...prev.starsByGame,
          [key]: Math.max(existingStars, stars),
        };
        const completedCountForTopic = Object.keys(starsByGame).filter(
          (k) => k.startsWith(`${topicId}:`) && starsByGame[k] > 0
        ).length;
        const completedTopics =
          totalGamesInTopic > 0 &&
          completedCountForTopic >= totalGamesInTopic &&
          !prev.completedTopics.includes(topicId)
            ? [...prev.completedTopics, topicId]
            : prev.completedTopics;

        const next: ProgressState = {
          ...prev,
          starsByGame,
          completedTopics,
          gamesPlayed: prev.gamesPlayed + 1,
        };
        next.badges = computeBadges(next, customTopics.length);
        saveProgress(next);
        return next;
      });
    },
    [customTopics.length]
  );

  const recordSlideCompleted = useCallback((topicId: string) => {
    setProgress((prev) => {
      if (prev.slidesCompleted.includes(topicId)) return prev;
      const next: ProgressState = {
        ...prev,
        slidesCompleted: [...prev.slidesCompleted, topicId],
      };
      saveProgress(next);
      return next;
    });
  }, []);

  const resetProgress = useCallback(() => {
    const empty: ProgressState = { ...DEFAULT_PROGRESS };
    setProgress(empty);
    saveProgress(empty);
  }, []);

  const saveCustomTopic = useCallback((topic: CustomTopicData) => {
    setCustomTopics((prev) => {
      const idx = prev.findIndex((t) => t.id === topic.id);
      const nextList = idx >= 0 ? prev.map((t) => (t.id === topic.id ? topic : t)) : [topic, ...prev];
      saveCustomTopics(nextList);
      setProgress((p) => {
        const updated = { ...p, badges: computeBadges(p, nextList.length) };
        saveProgress(updated);
        return updated;
      });
      return nextList;
    });
  }, []);

  const deleteCustomTopic = useCallback((topicId: string) => {
    setCustomTopics((prev) => {
      const nextList = prev.filter((t) => t.id !== topicId);
      saveCustomTopics(nextList);
      return nextList;
    });
  }, []);

  const importCustomTopics = useCallback((incoming: CustomTopicData[]) => {
    setCustomTopics((prev) => {
      const map = new Map<string, CustomTopicData>();
      prev.forEach((item) => map.set(item.id, item));
      incoming.forEach((item) => map.set(item.id, item));
      const merged = Array.from(map.values()).sort((a, b) => b.createdAt - a.createdAt);
      saveCustomTopics(merged);
      setProgress((p) => {
        const updated = { ...p, badges: computeBadges(p, merged.length) };
        saveProgress(updated);
        return updated;
      });
      return merged;
    });
  }, []);

  const totalStars = useMemo(
    () => Object.values(progress.starsByGame).reduce((sum, s) => sum + s, 0),
    [progress.starsByGame]
  );

  const t = useMemo(() => dictionaries[lang], [lang]);

  const value = useMemo<AppContextValue>(
    () => ({
      lang,
      setLang,
      theme,
      setTheme,
      soundEnabled,
      toggleSound,
      whiteboard,
      toggleWhiteboard,
      t,
      progress,
      totalStars,
      visitorCount,
      recordGameResult,
      recordSlideCompleted,
      resetProgress,
      customTopics,
      saveCustomTopic,
      deleteCustomTopic,
      importCustomTopics,
    }),
    [
      lang,
      setLang,
      theme,
      setTheme,
      soundEnabled,
      toggleSound,
      whiteboard,
      toggleWhiteboard,
      t,
      progress,
      totalStars,
      visitorCount,
      recordGameResult,
      recordSlideCompleted,
      resetProgress,
      customTopics,
      saveCustomTopic,
      deleteCustomTopic,
      importCustomTopics,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
