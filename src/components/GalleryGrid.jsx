"use client";

import { useMemo, useState } from "react";
import { ImageIcon } from "lucide-react";
import GalleryLightbox from "@/components/GalleryLightbox";

export default function GalleryGrid({ categories, items }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filtered = useMemo(
    () =>
      activeCategory === "All"
        ? items
        : items.filter((item) => item.category === activeCategory),
    [items, activeCategory]
  );

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-10">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-colors ${
              activeCategory === cat
                ? "bg-navy-900 text-white"
                : "bg-paper-soft text-ink-700 hover:bg-navy-50"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="text-ink-500 text-sm">No items in this category yet.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((item, i) => (
            <button
              key={item.id}
              onClick={() => setLightboxIndex(i)}
              className="group relative aspect-square rounded-md overflow-hidden bg-navy-50 border border-paper-line focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
            >
              {item.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={item.image}
                  alt={item.caption}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="h-full w-full flex flex-col items-center justify-center gap-2 text-navy-900/25">
                  <ImageIcon size={28} />
                  <span className="text-[11px] text-ink-500 px-2 text-center">
                    {item.caption}
                  </span>
                </div>
              )}
              <span className="absolute inset-x-0 bottom-0 bg-navy-950/70 text-white text-[11px] py-1.5 px-2 opacity-0 group-hover:opacity-100 transition-opacity">
                {item.category}
              </span>
            </button>
          ))}
        </div>
      )}

      {lightboxIndex !== null && (
        <GalleryLightbox
          items={filtered}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onChangeIndex={setLightboxIndex}
        />
      )}
    </div>
  );
}
