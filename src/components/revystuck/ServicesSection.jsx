import React from "react";
import { motion } from "framer-motion";
import { Snowflake, Mountain, TreePine, Anchor, Wrench, Truck, Car, LifeBuoy } from "lucide-react";

const SERVICES = [
  { num: "01", title: "Off-Road Recovery", desc: "Expert extraction of vehicles stuck on remote trails, logging roads, and backcountry terrain across BC.", img: "/images/e6562866b_generated_d0c6547e.png", icon: Mountain },
  { num: "02", title: "Snow Recovery", desc: "Deep snow extractions in Revelstoke and BC mountain passes. We pull vehicles from the worst winter conditions.", img: "/images/8a6e15ee6_generated_6c408b10.png", icon: Snowflake },
  { num: "03", title: "Mud Recovery", desc: "Stuck axle-deep in mud on logging roads? Our heavy-duty winches and recovery gear get you out fast.", img: "/images/d4688c2a5_generated_e0fe3d2c.png", icon: TreePine },
  { num: "04", title: "Winching Services", desc: "Professional winching with heavy-duty cables and rigging. Safe, controlled extractions from any angle.", img: "/images/e85d0d473_generated_efbdd006.png", icon: Anchor },
  { num: "05", title: "Vehicle Extraction", desc: "Recovering vehicles from ditches, embankments, ravines, and steep terrain. No situation is too complex.", img: "/images/e6562866b_generated_d0c6547e.png", icon: Car },
  { num: "06", title: "Roadside Assistance", desc: "Tire changes, jump starts, fuel delivery, and lockout service on highways and remote roads throughout BC.", img: "/images/5622a3c8b_generated_a206bb35.png", icon: LifeBuoy },
  { num: "07", title: "Towing Services", desc: "Local and long-distance towing with modern flatbed and wheel-lift equipment. Safe transport every time.", img: "/images/3ec4e0184_generated_96b7b8b1.png", icon: Truck },
];

export default function ServicesSection() {
  return (
    <section id="services" className="relative py-20 sm:py-32 bg-obsidian-900 topo-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-12 sm:mb-16">
          <div className="flex items-center gap-3 mb-4">
            <Wrench className="w-5 h-5 text-orange" />
            <span className="text-orange text-sm font-medium tracking-widest uppercase">Capability Matrix</span>
          </div>
          <h2 className="font-display text-4xl sm:text-6xl text-white tracking-tight leading-none">OUR <span className="text-orange">SERVICES</span></h2>
          <p className="text-obsidian-200 text-lg mt-4 max-w-2xl">Specialized recovery and towing solutions for every situation. From mud to snow to steep ravines — we handle it all.</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {SERVICES.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.div key={service.num} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: idx * 0.05 }} className="group relative bg-obsidian-700 rounded overflow-hidden border border-obsidian-600 hover:border-orange/50 transition-all min-h-[320px] flex flex-col">
                <div className="relative h-40 overflow-hidden">
                  <img src={service.img} alt={service.title} className="w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian-700 to-transparent" />
                  <span className="absolute top-3 right-4 font-display text-5xl text-orange/20 group-hover:text-orange/40 transition-colors">{service.num}</span>
                  <div className="absolute bottom-3 left-4 w-10 h-10 bg-orange rounded flex items-center justify-center">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-display text-2xl text-white tracking-wide mb-2">{service.title}</h3>
                  <p className="text-obsidian-200 text-sm leading-relaxed">{service.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
      <div className="tension-line mt-20" />
    </section>
  );
}