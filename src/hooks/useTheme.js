import { useEffect, useState } from "react";
import { writePref } from "../lib/storage";

/**
 * The theme class on <html> is the source of truth: index.html sets it before
 * first paint. State starts as light to match the prerendered HTML, then syncs.
 */
const useTheme = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggleTheme = () => {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    writePref("theme", next ? "dark" : "light");
    setIsDark(next);
  };

  return { isDark, toggleTheme };
};

export default useTheme;
