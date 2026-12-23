import { useEffect, useState } from "react";
import { Download, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { useLanguage } from "../../contexts/LanguageContext";

const RESUME_PDF = "/image/resume/Kitinun Khonson.pdf";

const navItems = [
  { key: "about", href: "#about" },
  { key: "experiences", href: "#experiences" },
  { key: "projects", href: "#projects" },
  { key: "hobbies", href: "#hobbies" },
  { key: "contact", href: "#contact" },
];

const openCommandPalette = () =>
  document.dispatchEvent(new KeyboardEvent("keydown", { key: "k", metaKey: true }));

const Navbar = ({ isDark, toggleTheme }) => {
  const { language, toggleLanguage, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Opened from the hero, the command palette and the menu.
  useEffect(() => {
    const open = () => setResumeOpen(true);
    document.addEventListener("open-resume-modal", open);
    return () => document.removeEventListener("open-resume-modal", open);
  }, []);

  // Mobile menu: Esc closes it, and the page behind it doesn't scroll.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    const onResize = () => window.matchMedia("(min-width: 1024px)").matches && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!resumeOpen) return;
    const onKey = (e) => e.key === "Escape" && setResumeOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [resumeOpen]);

  const iconButton =
    "inline-flex h-9 items-center justify-center rounded-full px-3 text-xs font-medium text-muted transition-colors hover:bg-subtle hover:text-fg";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ${
          menuOpen
            ? "border-b border-line bg-canvas"
            : scrolled
            ? "border-b border-line bg-canvas/80 backdrop-blur-xl"
            : "border-b border-transparent"
        }`}
      >
        <nav className="mx-auto flex h-16 max-w-[1120px] items-center justify-between px-6">
          <a href="#" className="text-sm font-semibold tracking-tight">
            Kitinun Khonson
          </a>

          <div className="hidden items-center gap-1 laptop:flex">
            {navItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                className="rounded-full px-3 py-2 text-sm text-muted transition-colors hover:text-fg"
              >
                {t.nav[item.key]}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-1">
            <button onClick={openCommandPalette} className={`${iconButton} hidden gap-1 font-mono tablet:inline-flex`} title="Command menu">
              <kbd className="font-mono">⌘K</kbd>
            </button>
            <button
              onClick={toggleLanguage}
              aria-label={language === "en" ? "TH – เปลี่ยนเป็นภาษาไทย" : "EN – Switch to English"}
              className={`${iconButton} font-mono`}
            >
              {language === "en" ? "TH" : "EN"}
            </button>
            <ThemeToggle isDark={isDark} toggleTheme={toggleTheme} />
            <button
              onClick={() => setResumeOpen(true)}
              className="ml-2 hidden h-9 items-center rounded-full bg-fg px-4 text-sm font-medium text-canvas transition-opacity hover:opacity-85 tablet:inline-flex"
            >
              {t.nav.resume}
            </button>
            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? t.nav.close : t.nav.menu}
              className={`${iconButton} laptop:hidden`}
            >
              {menuOpen ? t.nav.close : t.nav.menu}
            </button>
          </div>
        </nav>

        {menuOpen && (
          <div className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-canvas laptop:hidden">
            <div className="mx-auto flex max-w-[1120px] flex-col px-6 py-4">
              {navItems.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-line py-4 text-2xl font-medium tracking-tight last:border-0"
                >
                  {t.nav[item.key]}
                </a>
              ))}
              <button
                onClick={() => {
                  setMenuOpen(false);
                  setResumeOpen(true);
                }}
                className="mt-4 h-12 rounded-full bg-fg text-sm font-medium text-canvas"
              >
                {t.nav.resume}
              </button>
            </div>
          </div>
        )}
      </header>

      {resumeOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.nav.resume}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setResumeOpen(false)}
        >
          <div
            className="flex h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-line bg-canvas shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-3">
              <span className="text-sm font-medium">{t.nav.resume}</span>
              <div className="flex items-center gap-2">
                <a
                  href={RESUME_PDF}
                  download="Kitinun_Khonson_Resume.pdf"
                  className="inline-flex h-9 items-center gap-2 rounded-full bg-fg px-4 text-sm font-medium text-canvas transition-opacity hover:opacity-85"
                >
                  <Download className="h-4 w-4" strokeWidth={1.75} />
                  {t.hero.downloadResume}
                </a>
                <button
                  autoFocus
                  onClick={() => setResumeOpen(false)}
                  aria-label={t.nav.close}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full text-muted transition-colors hover:bg-subtle hover:text-fg"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <iframe src={`${RESUME_PDF}#toolbar=0`} className="h-full w-full flex-1 bg-subtle" title="Resume preview" />
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
