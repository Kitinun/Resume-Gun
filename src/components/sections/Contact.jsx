import { useEffect, useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";
import Reveal from "../ui/Reveal";
import { EMAIL, socials } from "../../lib/socials";
import NowPlaying from "../ui/NowPlaying";
import useClientDate from "../../hooks/useClientDate";

const timeFormat = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Bangkok" });

// Rendered only after mount: a time baked into the prerendered HTML would be wrong.
const LocalTime = ({ label }) => {
  const [now, setNow] = useState(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(id);
  }, []);
  if (!now) return null;
  return (
    <span>
      {label} <time dateTime={now.toISOString()}>{timeFormat.format(now)} GMT+7</time>
    </span>
  );
};

const Contact = () => {
  const { t } = useLanguage();
  const year = useClientDate().getFullYear();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <footer id="contact" className="scroll-mt-20 border-t border-line pt-24 laptop:pt-32">
      <Reveal>
        <p className="font-mono text-xs text-accent">06</p>
        <h2 className="mt-3 max-w-4xl text-5xl font-semibold leading-[1.02] tracking-[-0.045em] tablet:text-6xl laptop:text-8xl">
          {t.contact.title}
        </h2>
        <p className="mt-8 max-w-md text-lg text-muted">{t.contact.subtitle}</p>
      </Reveal>

      <Reveal delay={0.1} className="mt-12 flex flex-wrap items-center gap-3">
        <a
          href={`mailto:${EMAIL}`}
          className="text-xl font-medium tracking-tight underline decoration-line decoration-1 underline-offset-[10px] transition-colors hover:decoration-accent tablet:text-3xl"
        >
          {EMAIL}
        </a>
        <button
          onClick={copyEmail}
          aria-label={t.contact.copy}
          title={t.contact.copy}
          className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line px-3 text-xs text-muted transition-colors hover:text-fg"
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          <span aria-live="polite">{copied ? t.contact.copied : t.contact.copy}</span>
        </button>
      </Reveal>

      <Reveal delay={0.15} as="ul" className="mt-20 grid grid-cols-2 border-t border-line tablet:grid-cols-4">
        {socials.map((s, i) => (
          <li key={s.name} className={`border-b border-line ${i % 2 ? "border-l" : ""} ${i === 2 ? "tablet:border-l" : ""}`}>
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between px-1 py-6 text-sm transition-colors hover:text-fg tablet:px-5"
            >
              <span className={i % 2 ? "pl-4 tablet:pl-0" : ""}>{s.name}</span>
              <ArrowUpRight className="h-4 w-4 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" strokeWidth={1.75} />
            </a>
          </li>
        ))}
      </Reveal>

      <div className="flex flex-col gap-3 py-10 font-mono text-xs text-muted tablet:flex-row tablet:items-center tablet:justify-between">
        <span>© {year} Kitinun Khonson. {t.contact.rights}</span>
        <NowPlaying label={t.contact.listening} />
        <LocalTime label={t.contact.localTime} />
      </div>
    </footer>
  );
};

export default Contact;
