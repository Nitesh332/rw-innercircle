"use client";

import { useSyncExternalStore } from "react";
import { T } from "./translations";

export const LANGS: [string, string][] = [
  ["en", "English"],
  ["hi", "हिन्दी"],
  ["mr", "मराठी"],
  ["bn", "বাংলা"],
  ["ta", "தமிழ்"],
  ["te", "తెలుగు"],
  ["gu", "ગુજરાતી"],
  ["es", "Español"],
  ["fr", "Français"],
  ["pt", "Português"],
  ["ar", "العربية"],
  ["zh", "中文"],
];

export const GREET: Record<string, string> = {
  en: "Welcome",
  hi: "स्वागत है",
  mr: "स्वागत आहे",
  bn: "স্বাগতম",
  ta: "வரவேற்கிறோம்",
  te: "స్వాగతం",
  gu: "સ્વાગત છે",
  es: "Bienvenido",
  fr: "Bienvenue",
  pt: "Bem-vindo",
  ar: "أهلاً بك",
  zh: "欢迎",
};

// Scripts that need no letter-spacing and roomier line height.
export const NON_LATIN = ["hi", "mr", "bn", "ta", "te", "gu", "ar", "zh"];

function read(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Storage can be blocked (private mode); the choice then lasts for this visit only.
  }
}

// A tiny external store per setting, so React reads the saved value without
// a setState-in-effect round trip and the server always renders English/dark.
function createSetting(key: string, fallback: string, isValid: (v: string) => boolean) {
  let current: string | null = null;
  const listeners = new Set<() => void>();

  const get = () => {
    if (current === null) {
      const saved = read(key);
      current = saved && isValid(saved) ? saved : initial();
    }
    return current;
  };
  const initial = () => {
    if (key !== "rw-lang") return fallback;
    const browser = (navigator.languages || [navigator.language || "en"])
      .map((x) => x.slice(0, 2).toLowerCase())
      .find((x) => T[x]);
    return browser || fallback;
  };
  const set = (value: string) => {
    if (!isValid(value)) value = fallback;
    current = value;
    write(key, value);
    listeners.forEach((l) => l());
  };
  const subscribe = (l: () => void) => {
    listeners.add(l);
    return () => listeners.delete(l);
  };

  return function useSetting(): [string, (v: string) => void] {
    const value = useSyncExternalStore(subscribe, get, () => fallback);
    return [value, set];
  };
}

const useLangSetting = createSetting("rw-lang", "en", (v) => Boolean(T[v]));
export const useTheme = createSetting("rw-theme", "dark", (v) => v === "dark" || v === "light");

export function useLang() {
  const [lang, setLang] = useLangSetting();
  const t = (key: string) => T[lang]?.[key] ?? T.en[key] ?? "";
  return { lang, setLang, t };
}
