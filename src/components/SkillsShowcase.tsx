import { useMemo, useState } from "react";
import type { Portfolio } from "../data/portfolio";

type Props = {
  skills: Portfolio["core_technical_skills"];
};

const palette = [
  "from-cyan-400/70 via-sky-500/70 to-blue-600/60",
  "from-purple-400/70 via-fuchsia-500/70 to-pink-600/60",
  "from-emerald-400/70 via-teal-500/70 to-cyan-600/60",
  "from-amber-400/70 via-orange-500/70 to-rose-500/60",
  "from-indigo-400/70 via-blue-500/70 to-cyan-500/60",
];

const SkillsShowcase = ({ skills }: Props) => {
  const categories = useMemo(
    () => [
      { title: "Front-End Systems", items: skills.frontend },
      { title: "Back-End & APIs", items: skills.backend },
      { title: "Platforms & Tooling", items: skills.tools_and_platforms },
      { title: "Testing & Perf", items: skills.testing_and_optimization },
      { title: "Leadership & Practice", items: skills.other },
    ],
    [skills],
  );

  const allSkills = useMemo(() => categories.flatMap((cat) => cat.items), [categories]);
  const initialSpotlight =
    skills.frontend.find((item) => item.toLowerCase().includes("react")) ||
    skills.frontend.find((item) => item.toLowerCase().includes("astro")) ||
    allSkills[0];
  const [spotlight, setSpotlight] = useState(initialSpotlight);

  return (
    <div className="glass-panel panel-border backdrop-layer p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="section-title">Core Skills</p>
          <h3 className="font-display text-2xl">Stack fluency across product, platform, and performance</h3>
        </div>
        <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-cyan-100 shadow-inner">
          Spotlight: <span className="font-semibold text-white">{spotlight}</span>
        </div>
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        {categories.map((category, index) => (
          <div
            key={category.title}
            className={`relative overflow-hidden rounded-2xl border border-white/10 bg-white/10 p-[1px] transition-all duration-500 hover:-translate-y-1 hover:border-white/20`}
          >
            <div
              className={`absolute inset-0 bg-gradient-to-br ${palette[index % palette.length]} opacity-25 blur-2xl`}
            />
            <div className="relative h-full rounded-[18px] bg-[#0c1224]/80 p-5">
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-display text-lg text-white">{category.title}</h4>
                <span className="text-xs uppercase tracking-[0.18em] text-white/60">
                  {category.items.length} items
                </span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {category.items.map((skill) => (
                  <button
                    key={`${category.title}-${skill}`}
                    onMouseEnter={() => setSpotlight(skill)}
                    className={`rounded-full px-3 py-1 text-sm text-white transition-all duration-300 hover:-translate-y-[2px] hover:shadow-[0_10px_30px_rgba(94,240,255,0.25)] ${
                      spotlight === skill
                        ? "bg-white/20 ring-2 ring-cyan-300/60"
                        : "bg-white/10 border border-white/10"
                    }`}
                  >
                    {skill}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillsShowcase;
