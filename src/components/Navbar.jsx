"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, Menu, X, Phone } from "lucide-react";
import { navData } from "@/data/navData";
import { schoolData } from "@/data/schoolData";
import Button from "@/components/Button";

const TAGLINE = "English Medium School";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSubOpen, setMobileSubOpen] = useState(null);
  const closeTimer = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleEnter = (label) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenDropdown(label);
  };
  const handleLeave = () => {
    closeTimer.current = setTimeout(() => setOpenDropdown(null), 150);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 bg-white/95 backdrop-blur transition-shadow duration-300 ${
          scrolled ? "shadow-[0_1px_0_0_rgba(0,0,0,0.06)]" : ""
        }`}
      >
      <div className="container-page">
        <div className="flex items-center justify-between h-20 sm:h-24">
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <Image
              src="/logo.png"
              alt={`${schoolData.name} logo`}
              width={56}
              height={56}
              className="h-12 w-12 sm:h-14 sm:w-14 rounded-full object-cover"
              priority
            />
            <span className="leading-tight">
              <span className="block font-display text-base sm:text-lg font-semibold tracking-wide">
                <span className="text-navy-950">ICM</span>{" "}
                <span className="text-gold-600">Jubilee</span>
              </span>
              <span className="block text-[10px] sm:text-xs tracking-[0.14em] uppercase text-ink-600">
                {TAGLINE}
              </span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1">
            {navData.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.children && handleEnter(item.label)}
                onMouseLeave={() => item.children && handleLeave()}
              >
                <Link
                  href={item.href}
                  className="flex items-center gap-1 whitespace-nowrap rounded-sm px-3 py-2 text-sm font-medium text-ink-700 hover:text-navy-900 hover:bg-paper-soft transition-colors"
                >
                  {item.label}
                  {item.children && (
                    <ChevronDown
                      size={14}
                      className={`transition-transform ${
                        openDropdown === item.label ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </Link>

                {item.children && openDropdown === item.label && (
                  <div className="absolute top-full left-0 pt-2 min-w-[240px]">
                    <div className="bg-white border border-paper-line rounded-md shadow-lg py-2">
                      {item.children.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          className="block px-5 py-2.5 text-sm text-ink-700 hover:bg-paper-soft hover:text-navy-900 transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="hidden lg:flex items-center">
            <Button href="/admissions" variant="gold" className="text-xs">
              Admissions Open
            </Button>
          </div>

          <button
            className="lg:hidden p-2 text-navy-950"
            aria-label="Open menu"
            onClick={() => setMobileOpen(true)}
          >
            <Menu size={26} />
          </button>
        </div>
      </div>
    </header>

    {/* Mobile slide-out menu */}
      <div
        className={`fixed inset-0 z-[60] lg:hidden transition-opacity duration-300 ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="absolute inset-0 bg-navy-950/50"
          onClick={() => setMobileOpen(false)}
        />
        <div
          className={`absolute top-0 right-0 h-full w-[85%] max-w-sm bg-white shadow-2xl transition-transform duration-300 flex flex-col ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between px-5 h-20 border-b border-paper-line">
            <div className="flex items-center gap-2">
              <Image
                src="/logo.png"
                alt={`${schoolData.name} logo`}
                width={40}
                height={40}
                className="h-10 w-10 rounded-full object-cover"
              />
              <span className="font-display font-semibold text-navy-950">
                ICM Jubilee
              </span>
            </div>
            <button
              aria-label="Close menu"
              onClick={() => setMobileOpen(false)}
              className="p-2 text-navy-950"
            >
              <X size={24} />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-2 py-4">
            {navData.map((item) => (
              <div key={item.label} className="border-b border-paper-line/70">
                <div className="flex items-center justify-between">
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 px-4 py-4 text-[15px] font-medium text-ink-900"
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <button
                      aria-label={`Toggle ${item.label} submenu`}
                      className="px-4 py-4 text-ink-500"
                      onClick={() =>
                        setMobileSubOpen(
                          mobileSubOpen === item.label ? null : item.label
                        )
                      }
                    >
                      <ChevronDown
                        size={18}
                        className={`transition-transform ${
                          mobileSubOpen === item.label ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  )}
                </div>
                {item.children && mobileSubOpen === item.label && (
                  <div className="pb-2 pl-6">
                    {item.children.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href}
                        onClick={() => setMobileOpen(false)}
                        className="block py-2.5 text-sm text-ink-500 hover:text-navy-900"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="p-5 border-t border-paper-line space-y-3">
            <Button href="/admissions" variant="primary" className="w-full">
              Admissions Open
            </Button>
            <a
              href={`tel:${schoolData.contact.phones[0]}`}
              className="flex items-center justify-center gap-2 text-sm font-medium text-navy-900 border border-navy-900/20 rounded-sm py-3"
            >
              <Phone size={16} /> Call the School
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
