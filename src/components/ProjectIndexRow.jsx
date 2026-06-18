import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function ProjectIndexRow({ project, prominent = false }) {
  return (
    <Link to={`/projects/${project.id}`} className={`group grid gap-5 border-t border-black/20 py-5 hover:bg-black hover:text-white ${prominent ? "md:grid-cols-[100px_1.15fr_.65fr_1fr]" : "md:grid-cols-[76px_1.25fr_.65fr_1fr]"}`}>
      <p className={`${prominent ? "text-7xl" : "text-5xl"} font-semibold leading-none tracking-[-.09em]`}>{project.number}</p>
      <div>
        <h3 className={`${prominent ? "text-4xl md:text-5xl" : "text-2xl"} leading-[.94] tracking-[-.06em]`}>{project.title}</h3>
        <p className="mt-2 text-xs opacity-50">{project.titleCn}</p>
      </div>
      <div className="text-[9px] uppercase tracking-[.12em] opacity-50">
        <p>{project.year}</p><p className="mt-1">{project.location}</p><p className="mt-1">{project.type}</p>
      </div>
      <div className="relative overflow-hidden bg-neutral-200">
        <img
          className={`aspect-[16/9] h-full w-full transition duration-700 group-hover:scale-[1.02] ${project.containCover ? "object-contain bg-neutral-100" : "object-cover"}`}
          src={project.cover}
          alt={project.title}
        />
        <ArrowUpRight className="absolute right-3 top-3 bg-white p-1 text-black" size={27} />
      </div>
    </Link>
  );
}
