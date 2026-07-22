import React, { useState, useEffect } from "react";
import { Phone, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "Areas", href: "#areas" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "About", href: "#about" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-obsidian-900/95 backdrop-blur-md shadow-lg" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <a href="#hero" className="flex items-center gap-2">
            <span className="font-display text-2xl sm:text-3xl tracking-wide text-white">REVY<span className="text-orange">STUCK</span></span>
          </a>

          <div className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="text-obsidian-200 hover:text-orange text-sm font-medium tracking-widest uppercase transition-colors">
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a href="tel:+17785575563" className="emergency-pulse hidden sm:inline-flex items-center gap-2 bg-orange hover:bg-orange-600 text-white font-bold text-sm px-5 py-3 rounded transition-colors min-h-[48px]">
              <Phone className="w-4 h-4" />
              DISPATCH NOW
            </a>
            <a href="tel:+17785575563" className="sm:hidden emergency-pulse inline-flex items-center justify-center bg-orange hover:bg-orange-600 text-white rounded-full w-12 h-12 min-h-[48px] transition-colors">
              <Phone className="w-5 h-5" />
            </a>
            <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden text-white p-2 min-h-[48px] min-w-[48px] flex items-center justify-center">
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="lg:hidden bg-obsidian-900/98 backdrop-blur-md border-t border-obsidian-700">
            <div className="px-4 py-4 space-y-1">
              {NAV_LINKS.map((link) => (
                <a key={link.href} href={link.href} onClick={() => setMobileOpen(false)} className="block py-3 px-4 text-obsidian-200 hover:text-orange text-sm font-medium tracking-widest uppercase transition-colors min-h-[48px] flex items-center">
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}