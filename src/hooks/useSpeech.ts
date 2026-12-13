import { useCallback, useEffect, useState } from 'react';
import { Language } from '../types/curriculum';

const LANG_PREFIX: Record<Language, string> = {
  uz: 'uz',
  ru: 'ru',
  en: 'en',
};

export function useSpeech(lang: Language, speechLangOverride?: Language) {
  const targetLang = speechLangOverride ?? lang;
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [speaking, setSpeaking] = useState(false);

  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;

  useEffect(() => {
    if (!supported) return;
    const updateVoices = () => {
      try {
        const list = window.speechSynthesis.getVoices();
        setVoices(list);
      } catch {
        setVoices([]);
      }
    };
    updateVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', updateVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', updateVoices);
    };
  }, [supported]);

  useEffect(() => {
    return () => {
      if (supported) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          // ignore
        }
      }
    };
  }, [supported]);

  const matchingVoice = voices.find((v) =>
    v.lang.toLowerCase().startsWith(LANG_PREFIX[targetLang])
  );

  const hasVoice = Boolean(supported && matchingVoice);

  const stop = useCallback(() => {
    if (!supported) return;
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
    setSpeaking(false);
  }, [supported]);

  const speak = useCallback(
    (text: string) => {
      if (!supported || !matchingVoice || !text.trim()) return;
      try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.voice = matchingVoice;
        utterance.lang = matchingVoice.lang;
        utterance.rate = 0.92;
        utterance.onstart = () => setSpeaking(true);
        utterance.onend = () => setSpeaking(false);
        utterance.onerror = () => setSpeaking(false);
        window.speechSynthesis.speak(utterance);
      } catch {
        setSpeaking(false);
      }
    },
    [supported, matchingVoice]
  );

  return { hasVoice, speaking, speak, stop };
}
