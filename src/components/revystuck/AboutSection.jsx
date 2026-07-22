import React from "react";
import { motion } from "framer-motion";
import { Info } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="relative py-20 sm:py-32 bg-obsidian-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div className="flex items-center gap-3 mb-4">
              <Info className="w-5 h-5 text-orange" />
              <span className="text-orange text-sm font-medium tracking-widest uppercase">Our Story</span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl text-white tracking-tight leading-none mb-6">ABOUT <span className="text-orange">REVYSTUCK</span></h2>
            <div className="space-y-4 text-obsidian-200 text-base sm:text-lg leading-relaxed">
              <p>REVYStuck Off-Road Recovery & Towing was born from the rugged backcountry of British Columbia. Founded by recovery operators who've spent decades navigating the Selkirk Mountains, Thompson Valley, and Okanagan forestry roads, we know BC terrain like no one else.</p>
              <p>From vehicles buried in three feet of snow on Revelstoke mountain passes to trucks axle-deep in mud on remote logging roads, we've handled the recoveries other companies won't touch. Our team combines heavy-duty specialized equipment with real-world experience extracting vehicles from the most challenging situations imaginable.</p>
              <p>We're not just a towing company. We're a recovery team built for BC's worst conditions — and we're available when you need us most. Every call gets the same response: fast dispatch, skilled operators, and the right equipment to get you unstuck.</p>
            </div>
            <div className="grid grid-cols-3 gap-4 mt-8">
              <div className="text-center">
                <p className="font-display text-4xl text-orange">15+</p>
                <p className="text-obsidian-200 text-xs uppercase tracking-wide mt-1">Years Experience</p>
              </div>
              <div className="text-center">
                <p className="font-display text-4xl text-orange">2000+</p>
                <p className="text-obsidian-200 text-xs uppercase tracking-wide mt-1">Recoveries Done</p>
              </div>
              <div className="text-center">
                <p className="font-display text-4xl text-orange">24/7</p>
                <p className="text-obsidian-200 text-xs uppercase tracking-wide mt-1">Always Ready</p>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="relative">
            <img src="/images/3ec4e0184_generated_96b7b8b1.png" alt="REVYStuck recovery truck at work on a BC highway at night" className="w-full h-[400px] sm:h-[500px] object-cover rounded" />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian-800/60 to-transparent rounded" />
            <div className="absolute bottom-4 left-4 bg-obsidian-900/80 backdrop-blur px-4 py-2 rounded border-l-4 border-orange">
              <p className="text-white text-sm font-bold">REVYStuck Recovery Unit</p>
              <p className="text-orange text-xs font-mono">Dispatched · BC Highway</p>
            </div>
          </motion.div>
        </div>
      </div>
      <div className="tension-line mt-20" />
    </section>
  );
}