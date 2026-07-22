import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Image, MoveHorizontal } from "lucide-react";

const GALLERY = [
  { before: "/images/7306a2636_generated_7462ca63.png", after: "/images/e43443bf5_generated_e50525e3.png", location: "Revelstoke Backcountry", coords: "50.1332° N, 118.1962° W" },
  { before: "/images/06d2dc58c_generated_b82b013a.png", after: "/images/afc43faf0_generated_2d06f952.png", location: "Kamloops Highlands", coords: "50.3743° N, 120.4849° W" },
  { before: "/images/6dc23e660_generated_c35c8c61.png", after: "/images/23ca1adb4_generated_9e214eb1.png", location: "Peachland Forestry Roads", coords: "49.7787° N, 119.7425° W" },
];

function BeforeAfterSlider({ before, after, location, coords }) {
  const [pos, setPos] = useState(50);
  const ref = useRef(null);

  const handleMove = (clientX) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, x)));
  };

  return (
    <div ref={ref} className="relative w-full h-[300px] sm:h-[400px] overflow-hidden rounded cursor-ew-resize select-none" onMouseMove={(e) => e.buttons === 1 && handleMove(e.clientX)} onTouchMove={(e) => handleMove(e.touches[0].clientX)}>
      <img src={after} alt={`${location} - after successful recovery by REVYStuck`} className="absolute inset-0 w-full h-full object-cover" draggable="false" />
      <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
        <img src={before} alt={`${location} - vehicle stuck before recovery`} className="absolute inset-0 w-full h-full object-cover" style={{ width: ref.current ? `${ref.current.offsetWidth}px` : "100%" }} draggable="false" />
      </div>
      <div className="absolute top-3 left-3 bg-obsidian-900/80 backdrop-blur px-3 py-1 rounded text-xs font-mono text-orange">{coords}</div>
      <div className="absolute top-3 right-3 bg-obsidian-900/80 backdrop-blur px-3 py-1 rounded text-xs text-white font-medium">{location}</div>
      <div className="absolute top-0 bottom-0 w-1 bg-orange" style={{ left: `${pos}%`, transform: "translateX(-50%)" }}>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-orange rounded-full flex items-center justify-center shadow-lg">
          <MoveHorizontal className="w-5 h-5 text-white" />
        </div>
      </div>
      <span className="absolute bottom-3 left-3 text-xs font-bold text-white/70 uppercase tracking-widest">Before</span>
      <span className="absolute bottom-3 right-3 text-xs font-bold text-orange uppercase tracking-widest">After</span>
    </div>
  );
}

export default function GallerySection() {
  return (
    <section id="gallery" className="relative py-20 sm:py-32 bg-obsidian-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-12 sm:mb-16">
          <div className="flex items-center gap-3 mb-4">
            <Image className="w-5 h-5 text-orange" />
            <span className="text-orange text-sm font-medium tracking-widest uppercase">Proof Engine</span>
          </div>
          <h2 className="font-display text-4xl sm:text-6xl text-white tracking-tight leading-none">RECOVERY <span className="text-orange">GALLERY</span></h2>
          <p className="text-obsidian-200 text-lg mt-4 max-w-2xl">Real recoveries. Real results. Drag the slider to see before and after — this is what we do.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {GALLERY.map((item, idx) => (
            <motion.div key={idx} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: idx * 0.1 }}>
              <BeforeAfterSlider {...item} />
            </motion.div>
          ))}
        </div>
      </div>
      <div className="tension-line mt-20" />
    </section>
  );
}