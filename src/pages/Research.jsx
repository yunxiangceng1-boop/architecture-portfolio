import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { researchTopics } from "../data/projects";

export default function Research() {
  return (
    <section className="page-shell pt-16">
      <div className="grid gap-10 border-b border-black/20 pb-12 md:grid-cols-[1.2fr_.8fr]">
        <div><p className="eyebrow">Research Index / 研究议题</p><h1 className="display-title mt-7">Research</h1></div>
        <p className="max-w-xl self-end text-sm leading-6 text-black/55">Projects are indexed as recurring investigations into architecture, cities, movement and representation.</p>
      </div>
      <div className="border-b border-black/20">
        {researchTopics.map((topic) => (
          <article key={topic.number} className="grid gap-5 border-t border-black/20 py-8 first:border-t-0 md:grid-cols-[100px_.9fr_1.1fr]">
            <p className="text-6xl font-semibold leading-none tracking-[-.09em]">{topic.number}</p>
            <div><h2 className="text-4xl leading-none tracking-[-.06em]">{topic.title}</h2><p className="mt-2 text-sm text-black/45">{topic.titleCn}</p></div>
            <div className="grid gap-2 sm:grid-cols-2">{topic.projects.map((project) => <Link key={project.id} to={`/projects/${project.id}`} className="flex justify-between border-b border-black/20 py-2 text-xs hover:opacity-45"><span>{project.number} / {project.title}</span><ArrowUpRight size={14} /></Link>)}</div>
          </article>
        ))}
      </div>
    </section>
  );
}
