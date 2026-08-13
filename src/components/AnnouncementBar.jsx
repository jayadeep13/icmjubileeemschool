"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { schoolData } from "@/data/schoolData";

export default function AnnouncementBar({ year }) {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="bg-navy-950 text-white text-xs sm:text-sm">
      <div className="container-page flex items-center justify-center gap-3 py-2 relative">
        <p className="text-center">
          Admissions Open for {year || schoolData.admissionsYear}{" "}
          <span className="text-gold-400 mx-1">|</span>{" "}
          {schoolData.classesOffered}
        </p>
        <button
          aria-label="Dismiss announcement"
          onClick={() => setVisible(false)}
          className="absolute right-3 sm:right-4 text-white/70 hover:text-white transition-colors"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  );
}
