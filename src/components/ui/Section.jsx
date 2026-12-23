import Reveal from "./Reveal";

const Section = ({ id, index, title, aside, children }) => (
  <section id={id} className="scroll-mt-20 border-t border-line py-20 laptop:py-28">
    <Reveal className="mb-12 flex flex-col gap-6 laptop:mb-16 tablet:flex-row tablet:items-end tablet:justify-between">
      <div>
        <p className="font-mono text-xs text-accent">{index}</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight laptop:text-5xl laptop:tracking-[-0.03em]">
          {title}
        </h2>
      </div>
      {aside}
    </Reveal>
    {children}
  </section>
);

export default Section;
