import { useLanguage } from "../../contexts/LanguageContext";
import Section from "../ui/Section";
import TimelineRow from "../ui/TimelineRow";

const Education = () => {
  const { t } = useLanguage();
  const { roles, companies } = t.experience;

  const schools = [
    { id: "Uni", period: "2017 — 2020", location: "Khon Kaen", image: "/image/company/มข.webp" },
    { id: "HighSchool", period: "2004 — 2016", location: "Nakhon Ratchasima", image: "/image/company/มารีย์.webp" },
  ];

  return (
    <Section id="education" index="03" title={t.experience.educationTitle}>
      <ul className="border-t border-line">
        {schools.map((s) => (
          <TimelineRow
            key={s.id}
            period={s.period}
            title={roles[s.id]}
            org={companies[s.id]}
            location={s.location}
            image={s.image}
          />
        ))}
      </ul>
    </Section>
  );
};

export default Education;
