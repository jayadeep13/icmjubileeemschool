"use client";

import { useEffect, useRef } from "react";
import { X, ChevronLeft, ChevronRight, ImageIcon } from "lucide-react";

export default function GalleryLightbox({ items, index, onClose, onChangeIndex }) {
  const touchStartX = useRef(null);
  const item = items[index];

  const goPrev = () => onChangeIndex((index - 1 + items.length) % items.length);
  const goNext = () => onChangeIndex((index + 1) % items.length);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (delta > 50) goPrev();
    if (delta < -50) goNext();
    touchStartX.current = null;
  };

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-[80] bg-navy-950/95 flex items-center justify-center"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      role="dialog"
      aria-modal="true"
    >
      <button
        aria-label="Close gallery"
        onClick={onClose}
        className="absolute top-5 right-5 text-white/80 hover:text-white"
      >
        <X size={28} />
      </button>

      <button
        aria-label="Previous image"
        onClick={goPrev}
        className="absolute left-3 sm:left-6 text-white/70 hover:text-white p-2"
      >
        <ChevronLeft size={32} />
      </button>

      <div className="max-w-3xl w-full mx-16 sm:mx-24">
        <div className="aspect-[4/3] bg-navy-900 rounded-md flex items-center justify-center overflow-hidden">
          {item.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={item.image} alt={item.caption} className="max-h-full max-w-full object-contain" />
          ) : (
            <div className="flex flex-col items-center gap-3 text-white/40">
              <ImageIcon size={48} />
              <span className="text-sm">{item.caption}</span>
            </div>
          )}
        </div>
        <p className="text-center text-white/70 text-sm mt-4">
          {item.caption} — {index + 1} / {items.length}
        </p>
      </div>

      <button
        aria-label="Next image"
        onClick={goNext}
        className="absolute right-3 sm:right-6 text-white/70 hover:text-white p-2"
      >
        <ChevronRight size={32} />
      </button>
    </div>
  );
}
