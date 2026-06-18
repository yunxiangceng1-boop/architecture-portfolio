import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect } from "react";

export default function Lightbox({ images, index, onClose, onChange }) {
  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") onChange((index - 1 + images.length) % images.length);
      if (event.key === "ArrowRight") onChange((index + 1) % images.length);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [images.length, index, onChange, onClose]);

  const current = images[index];
  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-[#111] text-white">
      <div className="flex h-16 items-center justify-between border-b border-white/15 px-4 md:px-8">
        <div>
          <p className="text-xs uppercase tracking-[0.13em]">{current.title}</p>
          <p className="mt-1 text-[10px] text-white/45">{String(index + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}</p>
        </div>
        <button onClick={onClose} aria-label="Close image"><X size={22} /></button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center p-4 md:p-10">
        <img className="max-h-full max-w-full object-contain" src={current.src} alt={current.title} />
        <button
          className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/30 p-2 md:left-7"
          onClick={() => onChange((index - 1 + images.length) % images.length)}
          aria-label="Previous image"
        >
          <ChevronLeft />
        </button>
        <button
          className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/30 p-2 md:right-7"
          onClick={() => onChange((index + 1) % images.length)}
          aria-label="Next image"
        >
          <ChevronRight />
        </button>
      </div>
    </div>
  );
}
