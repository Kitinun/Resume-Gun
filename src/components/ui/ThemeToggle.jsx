import { Moon, Sun } from "lucide-react";

// Icons switch with CSS (dark:) so the prerendered HTML is right before hydration.
const ThemeToggle = ({ isDark, toggleTheme }) => (
  <button
    onClick={toggleTheme}
    aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
    className="inline-flex h-9 w-9 items-center justify-center rounded-full text-muted transition-colors hover:bg-subtle hover:text-fg"
  >
    <Sun className="hidden h-4 w-4 dark:block" strokeWidth={1.75} aria-hidden="true" />
    <Moon className="h-4 w-4 dark:hidden" strokeWidth={1.75} aria-hidden="true" />
  </button>
);

export default ThemeToggle;
