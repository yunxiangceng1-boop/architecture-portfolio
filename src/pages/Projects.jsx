import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { categories, projects } from "../data/projects";

export default function Projects() {
  const [active, setActive] = useState("All");
  const filtered = useMemo(() => active === "All" ? projects : projects.filter((project) => project.tags.includes(active)), [active]);
  const forcedWhiteNumbers = new Set(["02", "05", "06", "10"]);
  return (
    <section className="page-shell pt-16">
      <div className="grid gap-10 border-b border-black/20 pb-12 md:grid-cols-[1.25fr_.75fr]">
        <div><p className="eyebrow">Project Archive / 项目档案</p><h1 className="display-title mt-7">Projects</h1></div>
        <p className="max-w-xl self-end text-sm leading-6 text-black/55">{projects.length} projects ordered as a continuous architectural and urban research archive.</p>
      </div>
      <div className="sticky top-[66px] z-20 flex gap-2 overflow-x-auto border-b border-black/20 bg-white/95 py-4 backdrop-blur">
        {categories.map((category) => (
          <button key={category} onClick={() => setActive(category)} className={`whitespace-nowrap border px-3 py-2 text-[9px] uppercase tracking-[.1em] ${active === category ? "border-black bg-black text-white" : "border-black/25 hover:border-black"}`}>{category}</button>
        ))}
      </div>
      <div className="grid gap-x-3 gap-y-0 sm:grid-cols-2">
        {filtered.map((project) => (
          <Link
            key={project.id}
            to={`/projects/${project.id}`}
            className="group grid grid-rows-[auto_1fr] border border-black/20 bg-white"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-neutral-100">
              <img
                className={`h-full w-full transition duration-700 group-hover:scale-[1.018] ${project.containCover ? "object-contain" : "object-cover"}`}
                src={project.cover}
                alt={project.title}
              />
              <span
                className={`absolute left-4 top-3 text-7xl font-semibold leading-none tracking-[-.1em] md:text-8xl ${
                  forcedWhiteNumbers.has(project.number) || project.lightCoverNumber ? "text-white" : "text-neutral-700"
                }`}
              >
                {project.number}
              </span>
              <ArrowUpRight className="absolute right-3 top-3 bg-white p-2 text-black" size={40} />
            </div>
            <div className="grid min-h-[150px] content-start gap-4 border-t border-black/20 p-5 lg:grid-cols-[1fr_150px]">
              <div>
                <h2 className="text-3xl leading-[.9] tracking-[-.06em] lg:text-4xl">{project.title}</h2>
                <p className="mt-2 text-xs text-black/50">{project.titleCn}</p>
              </div>
              <div className="text-[9px] uppercase tracking-[.12em] text-black/50 lg:text-right">
                <p>{project.year}</p>
                <p className="mt-1">{project.location}</p>
                <p className="mt-1">{project.type}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
