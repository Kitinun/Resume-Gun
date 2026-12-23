import { useLanguage } from "../../contexts/LanguageContext";
import Section from "../ui/Section";
import TimelineRow from "../ui/TimelineRow";
import { formatMonths, formatPeriod, monthsIn } from "../../lib/duration";

const Experience = () => {
  const { language, t } = useLanguage();
  const { roles, companies } = t.experience;

  const jobs = [
    {
      id: "MIS_SUT",
      period: "NOV 2025 - Present",
      location: "Nakhon Ratchasima",
      image: "/image/company/sut.webp",
      skills: ["Next.js", "React", "Node.js", "TypeScript", "Tailwind", "MySQL", "MSSQL", "Docker", "CI/CD"],
    },
    {
      id: "DHR_SUT",
      period: "JAN 2025 - OCT 2025",
      location: "Nakhon Ratchasima",
      image: "/image/company/sut.webp",
      skills: ["Next.js", "React", "Node.js", "TypeScript", "Tailwind", "MySQL", "MSSQL", "Docker", "CI/CD"],
    },
    {
      id: "FutureSkill",
      period: "AUG 2022 - 2024",
      location: "Bangkok",
      image: "/image/company/futureskill.webp",
      skills: ["Next.js", "React", "Tailwind", "TypeScript", "GTM"],
    },
    {
      id: "ApplicationDD",
      period: "SEP 2021 - JUN 2022",
      location: "Nakhon Ratchasima",
      image: "/image/company/appDD.webp",
      skills: ["HTML/CSS", "JavaScript", "UX/UI", "Bootstrap", "Figma"],
    },
    {
      id: "MEMSG",
      period: "JUN 2021 - AUG 2021",
      location: "Nakhon Ratchasima",
      image: "/image/company/ms_msg.webp",
      skills: ["React Native", "JavaScript"],
    },
  ];

  const total = jobs.reduce((sum, job) => sum + monthsIn(job.period), 0);

  return (
    <Section
      id="experiences"
      index="02"
      title={t.experience.title}
      aside={
        <p className="font-mono text-xs text-muted">
          {t.experience.total} — <span className="text-fg">{formatMonths(total, language)}</span>
        </p>
      }
    >
      <ul className="border-t border-line">
        {jobs.map((job) => (
          <TimelineRow
            key={job.id}
            period={formatPeriod(job.period, t.experience.present)}
            duration={formatMonths(monthsIn(job.period), language)}
            title={roles[job.id]}
            org={companies[job.id]}
            location={job.location}
            image={job.image}
            tags={job.skills}
          />
        ))}
      </ul>
    </Section>
  );
};

export default Experience;
