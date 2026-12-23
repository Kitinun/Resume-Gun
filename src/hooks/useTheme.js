import { useEffect, useState } from "react";
import { readPref, writePref } from "../lib/storage";

const useTheme = () => {
  const [isDark, setIsDark] = useState(() => {
    const stored = readPref("theme");
    if (stored) return stored === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    writePref("theme", isDark ? "dark" : "light");
  }, [isDark]);

  const toggleTheme = () => setIsDark((prev) => !prev);

  return { isDark, toggleTheme };
};

export default useTheme;
