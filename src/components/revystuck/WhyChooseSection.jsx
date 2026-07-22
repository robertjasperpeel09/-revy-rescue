import React from "react";
import { motion } from "framer-motion";
import { Clock, Award, Cog, Zap, ShieldCheck, MapPin } from "lucide-react";

const REASONS = [
  { icon: Clock, title: "24/7 Emergency Response", desc: "Day or night, rain or snow. We dispatch immediately when you're stuck and need help fast." },
  { icon: Award, title: "Experienced Operators", desc: "Years of recovery experience in BC's most demanding terrain. We've seen it all and solved it all." },
  { icon: Cog, title: "Specialized Equipment", desc: "Heavy-duty winches, wreckers, and recovery gear built for the toughest extractions in any condition." },
  { icon: Zap, title: "Fast Response Times", desc: "Strategically positioned across BC to reach you quickly. Every minute counts when you're stranded." },
  { icon: ShieldCheck, title: "Fully Insured", desc: "Complete insurance coverage on every recovery. Your vehicle is protected from the moment we hook up." },
  { icon: MapPin, title: "Trusted Across BC", desc: "Revelstoke, Kamloops, Peachland and everywhere in between. The team BC drivers rely on." },
];

export default function WhyChooseSection() {
  return (
    <section id="why-us" className="relative py-20 sm:py-32 bg-obsidian-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-12 sm:mb-16">
          <div className="flex items-center gap-3 mb-4">
            <ShieldCheck className="w-5 h-5 text-orange" />
            <span className="text-orange text-sm font-medium tracking-widest uppercase">Trust Protocol</span>
          </div>
          <h2 className="font-display text-4xl sm:text-6xl text-white tracking-tight leading-none">WHY CHOOSE <span className="text-orange">REVYSTUCK</span></h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {REASONS.map((reason, idx) => {
            const Icon = reason.icon;
            return (
              <motion.div key={reason.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: idx * 0.05 }} className="bg-obsidian-700 border border-obsidian-600 hover:border-orange/50 rounded p-6 transition-all">
                <div className="w-12 h-12 bg-orange/10 border border-orange/30 rounded flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-orange" />
                </div>
                <h3 className="font-display text-xl text-white tracking-wide mb-2">{reason.title}</h3>
                <p className="text-obsidian-200 text-sm leading-relaxed">{reason.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
      <div className="tension-line mt-20" />
    </section>
  );
}