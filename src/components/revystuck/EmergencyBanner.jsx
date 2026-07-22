import React from "react";
import { Phone } from "lucide-react";
import { motion } from "framer-motion";

export default function EmergencyBanner() {
  return (
    <section id="contact" className="relative bg-orange py-20 sm:py-28 overflow-hidden">
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "repeating-linear-gradient(45deg, transparent, transparent 20px, rgba(0,0,0,0.3) 20px, rgba(0,0,0,0.3) 22px)" }} />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <p className="text-white/80 text-sm font-bold tracking-widest uppercase mb-4">Emergency Dispatch</p>
          <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl text-white tracking-tight leading-none mb-6">STUCK RIGHT NOW?</h2>
          <p className="text-white text-lg sm:text-xl max-w-2xl mx-auto mb-10">Don't wait. Every minute stranded is a minute too long. Call now and we'll dispatch immediately.</p>

          <a href="tel:+12505551234" className="emergency-pulse inline-flex items-center justify-center gap-4 bg-obsidian-900 hover:bg-black text-white font-bold text-2xl sm:text-4xl font-display tracking-wide px-10 sm:px-16 py-6 sm:py-8 rounded transition-colors min-h-[64px]">
            <Phone className="w-8 h-8 sm:w-10 sm:h-10" />
            (250) 555-1234
          </a>

          <p className="text-white/80 text-sm mt-6 font-medium">Available 24 hours · 7 days a week · 365 days a year</p>
        </motion.div>
      </div>
    </section>
  );
}