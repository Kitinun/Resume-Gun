import { useLanguage } from "../../contexts/LanguageContext";
import Section from "../ui/Section";
import Reveal from "../ui/Reveal";

const skills = [
  { group: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Bootstrap", "HTML"] },
  { group: "Backend", items: ["Node.js", "PHP"] },
  { group: "Data", items: ["MySQL", "MSSQL"] },
  { group: "DevOps", items: ["Docker", "CI/CD", "Git"] },
  { group: "Design", items: ["Figma"] },
  { group: "Platforms", items: ["WordPress", "Airtable", "Budibase", "Zoho CRM", "Pipedrive"] },
  { group: "Automation", items: ["n8n", "Make", "LINE OA"] },
  { group: "Marketing", items: ["Google Tag Manager", "Google Ads"] },
];

const About = () => {
  const { t } = useLanguage();
  return (
    <Section id="about" index="01" title={t.about.title}>
      <div className="grid gap-16 laptop:grid-cols-12">
        <Reveal className="laptop:col-span-7">
          <p className="text-xl leading-relaxed text-fg/80 laptop:text-2xl laptop:leading-relaxed">
            {t.about.description}
          </p>
        </Reveal>

        <Reveal delay={0.1} className="laptop:col-span-5">
          <p className="mb-4 font-mono text-xs text-muted">{t.about.skills}</p>
          <dl className="border-t border-line">
            {skills.map(({ group, items }) => (
              <div key={group} className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-line py-3.5 text-sm">
                <dt className="text-muted">{group}</dt>
                <dd>{items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  );
};

export default About;
