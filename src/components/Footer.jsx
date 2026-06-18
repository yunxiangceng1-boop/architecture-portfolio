export default function Footer() {
  return (
    <footer className="mt-24 border-t border-black/20">
      <div className="page-shell grid gap-6 py-8 text-[9px] uppercase tracking-[.13em] text-black/50 sm:grid-cols-3">
        <span>Yunxiang Ceng © {new Date().getFullYear()}</span>
        <span>Architecture / Urban Design / Visualization</span>
        <a className="sm:text-right hover:text-black" href="mailto:yunxiangceng1@gmail.com">yunxiangceng1@gmail.com</a>
      </div>
    </footer>
  );
}
