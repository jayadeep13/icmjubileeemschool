"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";

export default function PageTransition() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    setVisible(true);
    const timer = setTimeout(() => setVisible(false), 650);
    return () => clearTimeout(timer);
  }, [pathname]);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[200] bg-white flex items-center justify-center pointer-events-none animate-page-transition-veil"
      aria-hidden="true"
    >
      <Image
        src="/logo.png"
        alt=""
        width={160}
        height={160}
        className="h-32 w-32 sm:h-40 sm:w-40 rounded-full object-cover shadow-[0_8px_30px_rgba(16,28,71,0.18)] animate-page-transition-logo"
      />
    </div>
  );
}
