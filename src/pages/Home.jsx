import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import ProjectIndexRow from "../components/ProjectIndexRow";
import { projects } from "../data/projects";

export default function Home() {
  const hero = projects[0];
  return (
    <>
      <section className="page-shell pt-6">
        <div className="grid min-h-[calc(100vh-90px)] grid-rows-[auto_1fr_auto] border-x border-black/20">
          <div className="grid gap-3 border-b border-black/20 px-4 py-4 text-[9px] uppercase tracking-[.14em] text-black/50 md:grid-cols-3">
            <span>Yunxiang Ceng / 曾云翔</span><span>Architecture / Urban Design / Visualization</span><span className="md:text-right">Archive 2024—2026</span>
          </div>
          <Link to={`/projects/${hero.id}`} className="group relative min-h-[65vh] overflow-hidden bg-black">
            <img className="absolute inset-0 h-full w-full object-cover opacity-90 transition duration-[1200ms] group-hover:scale-[1.012]" src={hero.homeCover} alt={hero.title} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/10" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white md:p-8">
              <p className="eyebrow mb-5 text-white/60">Architecture Portfolio</p>
              <h1 className="max-w-6xl text-[clamp(3.5rem,9vw,9.5rem)] font-semibold leading-[.79] tracking-[-.085em]">Projects as<br />urban research.</h1>
            </div>
          </Link>
          <div className="flex justify-between bg-black px-4 py-3 text-[9px] uppercase tracking-[.14em] text-white/65">
            <span>Selected Work 01 / {hero.title}</span><ArrowDown size={14} />
          </div>
        </div>
      </section>

      <section className="page-shell pt-28">
        <div className="mb-14 grid gap-8 md:grid-cols-2">
          <div><p className="eyebrow">Selected Works / 精选项目</p><h2 className="mt-6 text-6xl font-semibold leading-[.87] tracking-[-.075em] md:text-8xl">Project<br />Archive</h2></div>
          <p className="max-w-xl self-end text-sm leading-6 text-black/55">A monochrome architectural archive structured through large project numbers, image-led narratives and restrained editorial typography.</p>
        </div>
        <div className="border-b border-black/20">{projects.slice(0, 6).map((project) => <ProjectIndexRow key={project.id} project={project} prominent />)}</div>
        <div className="mt-8 flex justify-end"><Link to="/projects" className="flex items-center gap-2 text-[10px] uppercase tracking-[.13em] hover:opacity-45">Complete archive <ArrowUpRight size={15} /></Link></div>
      </section>
    </>
  );
}
