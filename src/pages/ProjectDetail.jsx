import { ArrowLeft, ArrowRight, Maximize2 } from "lucide-react";
import { useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import Lightbox from "../components/Lightbox";
import { getProject, projects } from "../data/projects";

export default function ProjectDetail() {
  const { id } = useParams();
  const project = getProject(id);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  if (!project) return <Navigate to="/projects" replace />;
  const position = projects.findIndex((item) => item.id === id);
  const previous = projects[(position - 1 + projects.length) % projects.length];
  const next = projects[(position + 1) % projects.length];
  return (
    <div className="bg-white">
      <section className="page-shell pt-8">
        <Link to="/projects" className="mb-8 inline-flex items-center gap-2 text-[9px] uppercase tracking-[.13em] hover:opacity-45"><ArrowLeft size={14} /> Project archive</Link>
        <div className="grid items-start gap-8 lg:grid-cols-[320px_1fr] xl:grid-cols-[390px_1fr]">
          <aside className="top-[98px] border-t border-black/20 lg:sticky">
            <div className="py-6">
              <p className="text-8xl font-semibold leading-none tracking-[-.1em]">{project.number}</p>
              <h1 className="mt-8 text-4xl leading-[.92] tracking-[-.065em]">{project.title}</h1>
              <p className="mt-3 text-sm text-black/50">{project.titleCn}</p>
            </div>
            <dl className="border-t border-black/20 text-[10px]">
              {[["Year", project.year], ["Location", project.location], ["Type", project.type], ["Images", project.images.length]].map(([key, value]) => (
                <div key={key} className="grid grid-cols-[82px_1fr] border-b border-black/20 py-3"><dt className="uppercase tracking-[.12em] text-black/40">{key}</dt><dd>{value}</dd></div>
              ))}
            </dl>
          </aside>
          <div>
            {project.images.map((item, index) => (
              <figure key={item.src} className="project-image pb-14" onClick={() => setLightboxIndex(index)}>
                <div className="relative bg-white">
                  <img
                    className={`w-full ${
                      item.hasMargin || (index === 0 && project.containCover)
                        ? "h-auto max-h-[82vh] object-contain"
                        : index === 0
                          ? "max-h-[82vh] min-h-[50vh] object-cover"
                          : "h-auto object-contain"
                    }`}
                    src={item.src}
                    alt={`${project.title} — ${item.title}`}
                    loading={index > 1 ? "lazy" : "eager"}
                  />
                  <Maximize2 className="absolute right-3 top-3 bg-white p-1" size={28} />
                </div>
                <figcaption className="mt-3 flex justify-between text-[9px] uppercase tracking-[.11em]"><span>{String(index + 1).padStart(2, "0")} — {item.title}</span><span className="text-black/40">{item.category}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <nav className="page-shell mt-16 grid border-y border-black/20 md:grid-cols-2">
        <Link to={`/projects/${previous.id}`} className="group border-b border-black/20 py-8 md:border-b-0 md:border-r md:pr-8"><span className="flex items-center gap-2 text-[9px] uppercase tracking-[.12em] text-black/40"><ArrowLeft size={14} /> Previous</span><p className="mt-5 text-3xl tracking-[-.055em] group-hover:opacity-45">{previous.title}</p></Link>
        <Link to={`/projects/${next.id}`} className="group py-8 md:pl-8 md:text-right"><span className="flex items-center justify-end gap-2 text-[9px] uppercase tracking-[.12em] text-black/40">Next <ArrowRight size={14} /></span><p className="mt-5 text-3xl tracking-[-.055em] group-hover:opacity-45">{next.title}</p></Link>
      </nav>
      {lightboxIndex !== null && <Lightbox images={project.images} index={lightboxIndex} onClose={() => setLightboxIndex(null)} onChange={setLightboxIndex} />}
    </div>
  );
}
