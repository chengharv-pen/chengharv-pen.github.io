import { useState, useEffect, useCallback } from "react";

const LANG_KEY = "preferredLanguage";

function readStored() {
  try {
    return localStorage.getItem(LANG_KEY) === "fr" ? "fr" : "en";
  } catch {
    return "en";
  }
}

export function useLanguage() {
  const [language, setLanguage] = useState(readStored);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem(LANG_KEY, language);
    } catch {
      /* storage unavailable: keep in-memory only */
    }
  }, [language]);

  // Keep other open tabs in sync.
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === LANG_KEY && e.newValue) setLanguage(e.newValue === "fr" ? "fr" : "en");
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const toggleLanguage = useCallback(() => setLanguage((l) => (l === "en" ? "fr" : "en")), []);

  return { language, toggleLanguage };
}
