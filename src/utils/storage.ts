import { CustomTopicData, Language, ProgressState, ThemeMode } from '../types/curriculum';

const KEYS = {
  lang: 'darsplay_lang_v1',
  theme: 'darsplay_theme_v1',
  sound: 'darsplay_sound_v1',
  progress: 'darsplay_progress_v1',
  customTopics: 'darsplay_custom_topics_v1',
};

export const DEFAULT_PROGRESS: ProgressState = {
  starsByGame: {},
  completedTopics: [],
  badges: [],
  gamesPlayed: 0,
  slidesCompleted: [],
};

export function safeGetItem(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function safeSetItem(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export function loadLanguage(): Language {
  const raw = safeGetItem(KEYS.lang);
  if (raw === 'uz' || raw === 'ru' || raw === 'en') {
    return raw;
  }
  return 'uz';
}

export function saveLanguage(lang: Language): void {
  safeSetItem(KEYS.lang, lang);
}

export function loadTheme(): ThemeMode {
  const raw = safeGetItem(KEYS.theme);
  if (raw === 'light' || raw === 'dark' || raw === 'workly') {
    return raw;
  }
  try {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch {
    // Fallback to light
  }
  return 'light';
}

export function saveTheme(theme: ThemeMode): void {
  safeSetItem(KEYS.theme, theme);
}

export function loadSoundEnabled(): boolean {
  const raw = safeGetItem(KEYS.sound);
  if (raw === 'false') return false;
  return true;
}

export function saveSoundEnabled(enabled: boolean): void {
  safeSetItem(KEYS.sound, enabled ? 'true' : 'false');
}

export function loadProgress(): ProgressState {
  const raw = safeGetItem(KEYS.progress);
  if (!raw) return { ...DEFAULT_PROGRESS };
  try {
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      starsByGame: parsed.starsByGame && typeof parsed.starsByGame === 'object' ? parsed.starsByGame : {},
      completedTopics: Array.isArray(parsed.completedTopics) ? parsed.completedTopics : [],
      badges: Array.isArray(parsed.badges) ? parsed.badges : [],
      gamesPlayed: typeof parsed.gamesPlayed === 'number' ? parsed.gamesPlayed : 0,
      slidesCompleted: Array.isArray(parsed.slidesCompleted) ? parsed.slidesCompleted : [],
    };
  } catch {
    return { ...DEFAULT_PROGRESS };
  }
}

export function saveProgress(progress: ProgressState): void {
  safeSetItem(KEYS.progress, JSON.stringify(progress));
}

export function loadCustomTopics(): CustomTopicData[] {
  const raw = safeGetItem(KEYS.customTopics);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCustomTopics(topics: CustomTopicData[]): void {
  safeSetItem(KEYS.customTopics, JSON.stringify(topics));
}
