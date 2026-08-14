"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";

// Shows the current poster once every time a visitor opens the homepage —
// no "seen it already" memory, so 5 visits in a day means 5 popups.
export default function PosterPopup() {
  const [poster, setPoster] = useState(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let ignore = false;
    fetch("/api/poster", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (ignore || !data?.poster?.url) return;
        setPoster(data.poster);
        setTimeout(() => setVisible(true), 500);
      })
      .catch(() => {});

    return () => {
      ignore = true;
    };
  }, []);

  const dismiss = () => {
    setVisible(false);
    setTimeout(() => setPoster(null), 300);
  };

  if (!poster) return null;

  return (
    <div
      className={`fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6 transition-opacity duration-300 ${
        visible ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Announcement"
    >
      <div
        className="absolute inset-0 bg-navy-950/70 backdrop-blur-sm"
        onClick={dismiss}
        aria-hidden="true"
      />
      <div
        className={`relative max-w-[92vw] max-h-[85vh] rounded-2xl overflow-hidden shadow-[0_30px_70px_rgba(16,28,71,0.4)] transition-all duration-300 ${
          visible ? "scale-100 translate-y-0" : "scale-95 translate-y-3"
        }`}
      >
        <button
          onClick={dismiss}
          aria-label="Close"
          className="absolute top-4 right-4 z-10 h-10 w-10 rounded-full bg-navy-950/60 text-white flex items-center justify-center hover:bg-navy-950/80 transition-colors"
        >
          <X size={20} />
        </button>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={poster.url}
          alt="School announcement"
          className="block max-w-[92vw] max-h-[85vh] w-auto h-auto object-contain"
        />
      </div>
    </div>
  );
}
