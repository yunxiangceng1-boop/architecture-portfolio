import { Menu, X } from "lucide-react";
import { useState } from "react";
import { NavLink } from "react-router-dom";

const links = [["/projects", "Projects", "项目"], ["/research", "Research", "研究"], ["/about", "About", "关于"]];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-black/20 bg-white/95 backdrop-blur">
      <div className="page-shell flex h-[66px] items-center justify-between">
        <NavLink to="/" onClick={() => setOpen(false)} className="flex items-baseline gap-3">
          <span className="text-sm font-bold tracking-[-.03em]">YUNXIANG CENG</span>
          <span className="hidden text-[9px] uppercase tracking-[.16em] text-black/45 sm:inline">Architecture Portfolio</span>
        </NavLink>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map(([to, en, cn]) => (
            <NavLink key={to} to={to} className={({ isActive }) => `flex items-baseline gap-2 text-[11px] uppercase tracking-[.1em] hover:opacity-45 ${isActive ? "font-bold" : ""}`}>
              {en}<span className="text-[9px] normal-case tracking-normal text-black/40">{cn}</span>
            </NavLink>
          ))}
        </nav>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X size={20} /> : <Menu size={20} />}</button>
      </div>
      {open && (
        <nav className="page-shell border-t border-black/20 pb-4 md:hidden">
          {links.map(([to, en, cn]) => (
            <NavLink key={to} to={to} onClick={() => setOpen(false)} className="flex justify-between border-b border-black/20 py-4 text-3xl tracking-[-.05em]">
              {en}<span className="text-xs text-black/45">{cn}</span>
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
