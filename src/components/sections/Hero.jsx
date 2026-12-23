import { ArrowRight } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";
import useClientDate from "../../hooks/useClientDate";
import { socials } from "../../lib/socials";

const CAREER_START = new Date(2021, 5, 1); // Jun 2021, first role

const Hero = () => {
  const { t } = useLanguage();
  const now = useClientDate();
  const years = Math.floor((now - CAREER_START) / (365.25 * 24 * 3600 * 1000));

  const stats = [
    { value: `${years}+`, label: t.hero.stats.years },
    { value: "10+", label: t.hero.stats.projects },
    { value: "20+", label: t.hero.stats.tech },
    { value: "SUT", label: t.hero.stats.current },
  ];

  return (
    <section className="pb-24 pt-32 laptop:pb-32 laptop:pt-44">
      <div className="grid items-end gap-14 laptop:grid-cols-12 laptop:gap-16">
        <div className="laptop:col-span-7">
          <p className="animate-rise flex items-center gap-2.5 font-mono text-xs text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-moss" aria-hidden="true" />
              {t.hero.status}
              <span className="text-line" aria-hidden="true">/</span>
              {t.hero.location}
          </p>

          <h1 className="animate-rise [animation-delay:50ms] mt-8 text-5xl font-semibold leading-[1.02] tracking-[-0.045em] tablet:text-6xl laptop:text-7xl laptopl:text-[5.25rem]">
              {t.hero.name}
          </h1>

          <p className="animate-rise [animation-delay:100ms] mt-8 max-w-xl text-lg leading-relaxed text-muted laptop:text-xl">
              {t.hero.tagline}
          </p>

          <div className="animate-rise [animation-delay:150ms] mt-10 flex flex-wrap items-center gap-3">
            <button
              onClick={() => document.dispatchEvent(new Event("open-resume-modal"))}
              className="inline-flex h-11 items-center rounded-full bg-fg px-6 text-sm font-medium text-canvas transition-opacity hover:opacity-85"
            >
              {t.hero.viewResume}
            </button>
            <a
              href="#contact"
              className="group inline-flex h-11 items-center gap-2 rounded-full border border-line px-6 text-sm font-medium transition-colors hover:border-fg/30"
            >
              {t.hero.contact}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" strokeWidth={1.75} />
            </a>
          </div>

          <ul className="animate-rise [animation-delay:200ms] mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            {socials.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-line underline-offset-4 transition-colors hover:text-fg hover:decoration-accent"
                >
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* No entrance animation: the portrait is the LCP element and must paint immediately. */}
        <div className="laptop:col-span-5">
          <figure className="mx-auto max-w-sm laptop:ml-auto laptop:mr-0">
            <div className="aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-subtle">
              <img
                src="/image/profile-960.webp"
                srcSet="/image/profile-480.webp 480w, /image/profile-640.webp 640w, /image/profile-960.webp 960w"
                sizes="(min-width: 1024px) 384px, (min-width: 432px) 384px, calc(100vw - 48px)"
                alt={t.hero.name}
                className="h-full w-full object-cover object-[56%_50%]"
                fetchpriority="high"
                loading="eager"
                decoding="async"
                width="960"
                height="960"
              />
            </div>
            <figcaption className="mt-4 flex justify-between font-mono text-xs text-muted">
              <span>{t.hero.nickname} — {t.hero.role}</span>
              <span>{t.hero.location}</span>
            </figcaption>
          </figure>
        </div>
      </div>

      <dl className="animate-rise [animation-delay:250ms] mt-24 grid grid-cols-2 border-t border-line laptop:mt-32 laptop:grid-cols-4">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className={`py-8 pr-6 ${i % 2 === 1 ? "pl-6 border-l border-line" : ""} ${
              i > 1 ? "border-t border-line laptop:border-t-0" : ""
            } ${i === 2 ? "laptop:border-l laptop:pl-6" : ""}`}
          >
            <dt className="text-sm text-muted">{stat.label}</dt>
            <dd className="mt-2 text-3xl font-semibold tracking-tight laptop:text-4xl">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
};

export default Hero;
