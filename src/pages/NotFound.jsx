import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="page-shell py-24">
      <p className="text-[28vw] font-semibold leading-none tracking-[-0.1em] text-signal">404</p>
      <div className="flex items-end justify-between border-t architectural-border pt-6">
        <p className="text-2xl tracking-[-0.04em]">This archive page does not exist.</p>
        <Link className="text-xs uppercase tracking-[0.12em] hover:text-signal" to="/">Return home</Link>
      </div>
    </section>
  );
}
