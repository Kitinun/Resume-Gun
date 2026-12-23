import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";
import Section from "../ui/Section";
import Reveal from "../ui/Reveal";

const ProjectCard = ({ project, featured, internalLabel }) => {
  const isLink = project.link && project.link !== "#";
  const Tag = isLink ? "a" : "div";
  const linkProps = isLink ? { href: project.link, target: "_blank", rel: "noopener noreferrer" } : {};

  return (
    <Tag
      {...linkProps}
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-canvas transition-colors duration-300 ${
        isLink ? "hover:border-fg/25" : ""
      } ${featured ? "tablet:flex-row" : ""}`}
    >
      <div
        className={`flex items-center justify-center bg-subtle ${
          featured ? "aspect-[16/10] tablet:aspect-auto tablet:min-h-[22rem] tablet:w-3/5" : "aspect-[16/10]"
        }`}
      >
        <img
          src={project.image}
          alt=""
          width={project.wide ? 640 : 480}
          height={project.wide ? 283 : 480}
          // Fixed sizes: a % height can't resolve inside an aspect-ratio box, so the logo
          // would render at its intrinsic size and stretch the card when it loads.
          className={`${
            project.wide
              ? "h-auto w-40 tablet:w-48"
              : featured
              ? "h-32 w-32 laptop:h-40 laptop:w-40"
              : "h-24 w-24 tablet:h-28 tablet:w-28"
          } rounded-xl object-contain opacity-80 grayscale transition-all duration-700 ease-out-expo group-hover:scale-[1.04] group-hover:opacity-100 group-hover:grayscale-0`}
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className={`flex flex-1 flex-col p-6 laptop:p-8 ${featured ? "tablet:justify-end" : ""}`}>
        <div className="flex items-start justify-between gap-4">
          <h3 className={`font-medium tracking-tight ${featured ? "text-2xl" : "text-lg"}`}>{project.title}</h3>
          {isLink && (
            <ArrowUpRight
              className="h-5 w-5 shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
              strokeWidth={1.75}
            />
          )}
        </div>
        <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>
        <p className="mt-auto pt-6 font-mono text-xs text-muted">
          {isLink ? new URL(project.link).hostname : internalLabel}
        </p>
      </div>
    </Tag>
  );
};

const Projects = () => {
  const { t } = useLanguage();
  const d = t.projects.descriptions;

  const projects = [
    { title: "NMC HR Information System", description: d.nmcHr, image: "/image/project/nmc.webp", link: "https://hr.nmc.ac.th/" },
    { title: "iFit SUT — SUT Run Together", description: d.ifit, image: "/image/company/sut.webp", wide: true, link: "https://ifit.sut.ac.th/" },
    { title: "COIN — Class of Innovator", description: d.coin, image: "/image/project/coin.webp", link: "https://coin.futureskill.co/" },
    { title: "Growth Academy", description: d.growth, image: "/image/project/grow.webp", link: "https://growth.futureskill.co/" },
    { title: "SUT Unireg", description: d.unireg, image: "/image/company/sut.webp", wide: true, link: "https://unireg.sut.ac.th/th" },
    { title: "SUT Operational", description: d.operational, image: "/image/company/sut.webp", wide: true, link: "https://operational.sut.ac.th/" },
    { title: "SUT Internal Info Service", description: d.internal, image: "/image/company/sut.webp", wide: true, link: "#" },
  ];

  return (
    <Section id="projects" index="04" title={t.projects.title}>
      <div className="grid gap-4 tablet:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal key={project.title} delay={(i % 2) * 0.06} className={i === 0 ? "tablet:col-span-2" : ""}>
            <ProjectCard project={project} featured={i === 0} internalLabel={t.projects.internal} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
};

export default Projects;
