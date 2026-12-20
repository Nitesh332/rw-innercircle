"use client";

import Script from "next/script";
import { useSyncExternalStore } from "react";

const LANGUAGES = [
  { code: "en", label: "🌐 English" },
  { code: "hi", label: "हिन्दी" },
  { code: "mr", label: "मराठी" },
  { code: "gu", label: "ગુજરાતી" },
  { code: "bn", label: "বাংলা" },
  { code: "ta", label: "தமிழ்" },
  { code: "te", label: "తెలుగు" },
  { code: "kn", label: "ಕನ್ನಡ" },
  { code: "ml", label: "മലയാളം" },
  { code: "pa", label: "ਪੰਜਾਬੀ" },
  { code: "ur", label: "اردو" },
  { code: "fr", label: "Français" },
  { code: "es", label: "Español" },
  { code: "de", label: "Deutsch" },
  { code: "ar", label: "العربية" },
  { code: "pt", label: "Português" },
  { code: "ja", label: "日本語" },
  { code: "zh-CN", label: "中文" },
];

const CODES = LANGUAGES.map((l) => l.code);

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: {
      translate: {
        TranslateElement: new (
          options: { pageLanguage: string; includedLanguages: string; autoDisplay: boolean },
          elementId: string,
        ) => unknown;
      };
    };
  }
}

// Google Translate reads the "googtrans" cookie (e.g. "/en/hi") on load and
// translates the page, so switching language is: set cookie, reload.
function readLanguageCookie(): string {
  const match = document.cookie.match(/(?:^|;\s*)googtrans=\/[^/]+\/([^;]+)/);
  const lang = match ? decodeURIComponent(match[1]) : "en";
  return CODES.includes(lang) ? lang : "en";
}

function writeLanguageCookie(lang: string) {
  const host = location.hostname;
  const expired = "expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
  // Clear old values on both the host and parent domain, where Google may set them.
  document.cookie = `googtrans=; ${expired}`;
  document.cookie = `googtrans=; ${expired}; domain=${host}`;
  document.cookie = `googtrans=; ${expired}; domain=.${host}`;
  if (lang !== "en") {
    document.cookie = `googtrans=/en/${lang}; path=/`;
  }
}

// Defined at module load so it exists before Google's script calls it back.
if (typeof window !== "undefined") {
  window.googleTranslateElementInit = () => {
    new window.google!.translate.TranslateElement(
      { pageLanguage: "en", includedLanguages: CODES.join(","), autoDisplay: false },
      "google_translate_element",
    );
  };
}

const subscribe = () => () => {};

export default function LanguageSwitcher() {
  // The cookie only changes right before a reload, so nothing to subscribe to.
  const lang = useSyncExternalStore(subscribe, readLanguageCookie, () => "en");

  function onChange(event: React.ChangeEvent<HTMLSelectElement>) {
    writeLanguageCookie(event.target.value);
    location.reload();
  }

  return (
    <>
      <select
        className="lang notranslate"
        translate="no"
        aria-label="Choose website language"
        value={lang}
        onChange={onChange}
      >
        {LANGUAGES.map((l) => (
          <option key={l.code} value={l.code}>
            {l.label}
          </option>
        ))}
      </select>
      <div id="google_translate_element" aria-hidden="true" />
      {/* Only load Google's script when a non-English language is chosen. */}
      {lang !== "en" && (
        <Script
          src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
          strategy="afterInteractive"
        />
      )}
    </>
  );
}
