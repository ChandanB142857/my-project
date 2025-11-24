import { useMemo, useState } from "react";
import type { Experience } from "../data/portfolio";

type Props = {
  items: Experience[];
};

const ExperienceTimeline = ({ items }: Props) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const mapped = useMemo(
    () =>
      items.map((item, index) => ({
        ...item,
        id: `${item.company}-${index}`,
      })),
    [items],
  );

  return (
    <div className="relative">
      <div className="absolute left-[14px] top-4 bottom-4 w-px bg-gradient-to-b from-cyan-400/70 via-white/10 to-purple-500/50" />
      <div className="space-y-4">
        {mapped.map((item, index) => {
          const isActive = index === activeIndex;
          return (
            <article
              key={item.id}
              onMouseEnter={() => setActiveIndex(index)}
              className={`relative pl-12 transition-all duration-500 ${
                isActive ? "scale-[1.01]" : "opacity-80"
              }`}
            >
              <span
                className={`absolute left-1.5 top-6 h-3 w-3 rounded-full ring-4 ring-white/10 transition-all duration-500 ${
                  isActive ? "bg-cyan-400 shadow-[0_0_28px_rgba(94,240,255,0.7)]" : "bg-white/30"
                }`}
              />
              <div className="glass-panel panel-border backdrop-layer p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-sm uppercase tracking-[0.2em] text-cyan-200/80">{item.duration}</p>
                    <h3 className="font-display text-xl md:text-2xl">
                      {item.role} · <span className="text-cyan-200">{item.company}</span>
                    </h3>
                    {item.location && <p className="text-sm text-white/70">{item.location}</p>}
                  </div>
                  <span className="glow-pill px-4 py-2 text-xs uppercase tracking-[0.18em]">
                    Lead Impact
                  </span>
                </div>
                <div className="mt-4 grid gap-3">
                  {item.achievements.map((achievement, idx) => (
                    <div
                      key={`${item.id}-achievement-${idx}`}
                      className="flex items-start gap-3 rounded-xl bg-white/10 p-3 text-sm text-white/90 transition-all duration-300 hover:bg-white/20"
                    >
                      <span className="mt-1 h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_14px_rgba(94,240,255,0.5)]" />
                      <p className="leading-relaxed">{achievement}</p>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};

export default ExperienceTimeline;
