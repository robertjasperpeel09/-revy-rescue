import React from "react";
import { Phone, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const HERO_IMG = "/images/71104b010_generated_d0bfa10f.png";

export default function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img src={HERO_IMG} alt="Heavy-duty recovery truck extracting a stuck vehicle from snow in the British Columbia mountains" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian-900/90 via-obsidian-900/70 to-obsidian-900/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian-900 via-transparent to-obsidian-900/30" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 sm:py-40 w-full">
        <div className="max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
            <div className="inline-flex items-center gap-2 bg-orange/10 border border-orange/30 rounded-full px-4 py-2 mb-6">
              <span className="w-2 h-2 bg-orange rounded-full animate-pulse" />
              <span className="text-orange text-sm font-medium tracking-wide">24/7 EMERGENCY RESPONSE</span>
            </div>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }} className="font-display text-5xl sm:text-7xl lg:text-8xl text-white leading-[0.9] tracking-tight mb-6">
            BC'S TRUSTED<br />
            <span className="text-orange">OFF-ROAD</span><br />
            RECOVERY SPECIALISTS
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6 }} className="text-lg sm:text-xl text-obsidian-200 max-w-xl mb-10 leading-relaxed">
            Stuck in snow, mud, or off-road? Our experienced recovery team provides 24/7 emergency vehicle recovery across Revelstoke, Kamloops, Peachland, and surrounding areas.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.8 }} className="flex flex-col sm:flex-row gap-4">
            <a href="tel:+17785575563" className="emergency-pulse inline-flex items-center justify-center gap-3 bg-orange hover:bg-orange-600 text-white font-bold text-lg px-8 py-4 rounded transition-colors min-h-[56px]">
              <Phone className="w-5 h-5" />
              CALL NOW
            </a>
            <a href="#contact" className="inline-flex items-center justify-center gap-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-lg px-8 py-4 rounded transition-colors min-h-[56px]">
              REQUEST SERVICE
              <ArrowRight className="w-5 h-5" />
            </a>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 tension-line" />
    </section>
  );
}