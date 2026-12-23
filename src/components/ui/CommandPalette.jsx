import { useEffect, useState } from "react";
import { Command } from "cmdk";
import { ArrowRight, Briefcase, Code, FileText, Image, Languages, Mail, Moon, Sun, User } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";

const itemClass =
  "flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted aria-selected:bg-subtle aria-selected:text-fg";
const groupClass =
  "px-2 py-2 [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pb-2 [&_[cmdk-group-heading]]:pt-1 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:text-muted";

export const CommandPalette = ({ isDark, toggleTheme }) => {
  const [open, setOpen] = useState(false);
  const { language, toggleLanguage, t } = useLanguage();
  const en = language === "en";

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const run = (fn) => () => {
    setOpen(false);
    fn();
  };
  const goTo = (id) => run(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }));

  const sections = [
    { id: "about", label: t.nav.about, icon: User, keywords: "about me เกี่ยวกับ" },
    { id: "experiences", label: t.nav.experiences, icon: Briefcase, keywords: "experience work ประสบการณ์" },
    { id: "projects", label: t.nav.projects, icon: Code, keywords: "projects work portfolio ผลงาน" },
    { id: "hobbies", label: t.nav.hobbies, icon: Image, keywords: "life hobbies photos ไลฟ์สไตล์ รูป" },
    { id: "contact", label: t.nav.contact, icon: Mail, keywords: "contact email ติดต่อ" },
  ];

  return (
    <Command.Dialog
      open={open}
      onOpenChange={setOpen}
      label="Command menu"
      overlayClassName="fixed inset-0 z-[150] bg-black/40 backdrop-blur-sm"
      contentClassName="fixed left-1/2 top-[18vh] z-[151] w-[calc(100%-2rem)] max-w-[560px] -translate-x-1/2"
    >
      <div className="overflow-hidden rounded-2xl border border-line bg-canvas shadow-2xl">
        <Command.Input
          autoFocus
          placeholder={en ? "Type a command or search…" : "พิมพ์คำสั่งหรือค้นหา…"}
          className="w-full border-b border-line bg-transparent px-5 py-4 text-base text-fg placeholder:text-muted focus:outline-none"
        />
        <Command.List className="max-h-[360px] overflow-y-auto">
          <Command.Empty className="py-12 text-center text-sm text-muted">
            {en ? "No results." : "ไม่พบคำสั่ง"}
          </Command.Empty>

          <Command.Group heading={en ? "Navigate" : "ไปยัง"} className={groupClass}>
            {sections.map(({ id, label, icon: Icon, keywords }) => (
              <Command.Item key={id} value={`${label} ${keywords}`} onSelect={goTo(id)} className={itemClass}>
                <Icon className="h-4 w-4" strokeWidth={1.75} />
                {label}
                <ArrowRight className="ml-auto h-3.5 w-3.5 opacity-40" />
              </Command.Item>
            ))}
          </Command.Group>

          <Command.Group heading={en ? "Actions" : "คำสั่ง"} className={groupClass}>
            <Command.Item
              value="resume cv download เรซูเม่"
              onSelect={run(() => document.dispatchEvent(new Event("open-resume-modal")))}
              className={itemClass}
            >
              <FileText className="h-4 w-4" strokeWidth={1.75} />
              {en ? "View resume" : "ดูเรซูเม่"}
            </Command.Item>
            <Command.Item value="theme dark light ธีม มืด สว่าง" onSelect={run(toggleTheme)} className={itemClass}>
              {isDark ? <Sun className="h-4 w-4" strokeWidth={1.75} /> : <Moon className="h-4 w-4" strokeWidth={1.75} />}
              {en ? (isDark ? "Switch to light theme" : "Switch to dark theme") : isDark ? "เปลี่ยนเป็นธีมสว่าง" : "เปลี่ยนเป็นธีมมืด"}
            </Command.Item>
            <Command.Item value="language thai english ภาษา ไทย อังกฤษ" onSelect={run(toggleLanguage)} className={itemClass}>
              <Languages className="h-4 w-4" strokeWidth={1.75} />
              {en ? "เปลี่ยนเป็นภาษาไทย" : "Switch to English"}
            </Command.Item>
          </Command.Group>
        </Command.List>

        <div className="flex items-center justify-between border-t border-line px-5 py-3 font-mono text-[11px] text-muted">
          <span>↑↓ {en ? "navigate" : "เลื่อน"}</span>
          <span>↵ {en ? "select" : "เลือก"} · esc {en ? "close" : "ปิด"}</span>
        </div>
      </div>
    </Command.Dialog>
  );
};

export default CommandPalette;
