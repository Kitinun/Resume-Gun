import { createContext, useContext, useEffect, useState } from "react";
import { en } from "../locales/en";
import { th } from "../locales/th";
import { readPref, writePref } from "../lib/storage";

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  // The prerendered HTML is English, so hydration must start in English too.
  // A saved Thai preference is applied right after; until then index.html keeps
  // the page hidden (.i18n-pending) so Thai readers don't see English flash by.
  const [language, setLanguage] = useState("en");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (readPref("language") === "th") setLanguage("th");
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    writePref("language", language);
    document.documentElement.lang = language;
    document.documentElement.classList.remove("i18n-pending");
  }, [language, ready]);

  const toggleLanguage = () => setLanguage((prev) => (prev === "en" ? "th" : "en"));
  const t = language === "en" ? en : th;

  return <LanguageContext.Provider value={{ language, toggleLanguage, t }}>{children}</LanguageContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) throw new Error("useLanguage must be used within a LanguageProvider");
  return context;
};
