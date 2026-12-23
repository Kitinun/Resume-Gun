import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { m, AnimatePresence } from "framer-motion";
import { useLanguage } from "../../contexts/LanguageContext";
import Section from "../ui/Section";
import { optimized, srcSet } from "../../lib/images";

const Hobbies = () => {
  const { t } = useLanguage();
  const [filter, setFilter] = useState("all");
  const [openIndex, setOpenIndex] = useState(null);
  const n = t.hobbies.images;

  const images = [
    { src: "/image/wedding/0Z9A1945.webp", category: "wedding", title: n.weddingDay },
    { src: "/image/wedding/0Z9A1993.webp", category: "wedding", title: n.moments },
    { src: "/image/wedding/0Z9A2372.webp", category: "wedding", title: n.celebration },
    { src: "/image/wedding/0Z9A2392.webp", category: "wedding", title: n.smile },
    { src: "/image/wedding/7V8A1956.webp", category: "wedding", title: n.family },
    { src: "/image/wedding/7V8A2104.webp", category: "wedding", title: n.love },
    { src: "/image/hobby/Cycling/SIMPLESAMPLE-136.webp", category: "cycling", title: n.morningRide },
    { src: "/image/hobby/Cycling/SIMPLESAMPLE-194 2.webp", category: "cycling", title: n.cyclingCrew },
    { src: "/image/hobby/Cycling/SIMPLESAMPLE-203.webp", category: "cycling", title: n.onTheRoad },
    { src: "/image/hobby/Cycling/SIMPLESAMPLE-236 2.webp", category: "cycling", title: n.nightRide },
    { src: "/image/hobby/running/bangkok-2026.webp", category: "running", title: n.bangkok2026 },
    { src: "/image/hobby/running/korat-2026.webp", category: "running", title: n.korat2026 },
    { src: "/image/hobby/running/16482317-E237-475E-9E03-C405945C6FC3.webp", category: "running", title: n.marathon },
    { src: "/image/hobby/running/IMG_2446.webp", category: "running", title: n.track },
    { src: "/image/hobby/running/IMG_2937.webp", category: "running", title: n.runner },
    { src: "/image/hobby/running/IMG_4788.webp", category: "running", title: n.finishLine },
  ];

  const visible = filter === "all" ? images : images.filter((img) => img.category === filter);
  const current = openIndex === null ? null : visible[openIndex];

  const step = useCallback(
    (dir) => setOpenIndex((i) => (i === null ? i : (i + dir + visible.length) % visible.length)),
    [visible.length]
  );

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpenIndex(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [openIndex, step]);

  const filters = ["all", "wedding", "cycling", "running"];

  return (
    <Section
      id="hobbies"
      index="05"
      title={t.hobbies.title}
      aside={
        <div role="tablist" aria-label={t.hobbies.title} className="inline-flex self-start rounded-full border border-line p-1 tablet:self-auto">
          {filters.map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-4 py-1.5 text-sm transition-colors ${
                filter === f ? "bg-fg text-canvas" : "text-muted hover:text-fg"
              }`}
            >
              {t.hobbies.filters[f]}
            </button>
          ))}
        </div>
      }
    >
      <p className="-mt-6 mb-10 max-w-md text-muted laptop:-mt-10">{t.hobbies.subtitle}</p>

      <m.ul
        key={filter}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="grid grid-cols-2 gap-3 laptop:grid-cols-3"
      >
        {visible.map((img, i) => (
          <li key={img.src}>
            <button
              onClick={() => setOpenIndex(i)}
              className="group relative block aspect-[4/5] w-full overflow-hidden rounded-xl bg-subtle"
            >
              <img
                src={optimized(img.src, 960)}
                srcSet={srcSet(img.src)}
                sizes="(min-width: 1120px) 357px, (min-width: 1024px) 31vw, 47vw"
                alt=""
                width="960"
                height="1200"
                className="h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
                loading="lazy"
                decoding="async"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4 text-left text-sm text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                {img.title}
              </span>
            </button>
          </li>
        ))}
      </m.ul>

      <AnimatePresence>
        {current && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={current.title}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/95 p-4"
            onClick={() => setOpenIndex(null)}
          >
            <img
              src={optimized(current.src, 1600)}
              alt={current.title}
              className="max-h-[80vh] max-w-full rounded-lg object-contain"
              onClick={(e) => e.stopPropagation()}
            />
            <div className="mt-6 flex items-center gap-6 font-mono text-xs text-white/60" onClick={(e) => e.stopPropagation()}>
              <button onClick={() => step(-1)} aria-label="Previous" className="p-2 transition-colors hover:text-white">
                <ArrowLeft className="h-4 w-4" />
              </button>
              <span>
                {current.title} · {openIndex + 1}/{visible.length}
              </span>
              <button onClick={() => step(1)} aria-label="Next" className="p-2 transition-colors hover:text-white">
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            <button
              autoFocus
              onClick={() => setOpenIndex(null)}
              aria-label="Close"
              className="absolute right-5 top-5 rounded-full p-2 text-white/60 transition-colors hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </m.div>
        )}
      </AnimatePresence>
    </Section>
  );
};

export default Hobbies;
