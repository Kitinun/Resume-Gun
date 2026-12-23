import Reveal from "./Reveal";

const TimelineRow = ({ period, duration, title, org, location, image, tags }) => (
  <Reveal as="li" className="grid gap-x-10 gap-y-4 border-b border-line py-8 tablet:grid-cols-[13rem_1fr]">
    <div className="font-mono text-xs leading-6 text-muted">
      <div>{period}</div>
      {duration && <div>{duration}</div>}
      <div className="tablet:hidden">{location}</div>
    </div>

    <div className="flex gap-5">
      {image && (
        <div className="h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-line bg-white p-1.5">
          <img src={image} alt="" width="32" height="32" className="h-full w-full object-contain" loading="lazy" decoding="async" />
        </div>
      )}
      <div className="min-w-0 flex-1">
        <div className="flex flex-col gap-1 tablet:flex-row tablet:items-baseline tablet:justify-between tablet:gap-6">
          <h3 className="text-lg font-medium tracking-tight">{title}</h3>
          <span className="hidden shrink-0 text-sm text-muted tablet:block">{location}</span>
        </div>
        <p className="mt-1 text-muted">{org}</p>
        {tags && (
          <ul className="mt-5 flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <li key={tag} className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[11px] text-muted">
                {tag}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  </Reveal>
);

export default TimelineRow;
