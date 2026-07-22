import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const REVIEWS = [
  { name: "Mike Thompson", location: "Revelstoke, BC", text: "Buried my truck to the doors in snow on a logging road at 2am. REVYStuck had me out in under an hour. These guys are lifesavers — literally.", rating: 5 },
  { name: "Sarah Chen", location: "Kamloops, BC", text: "Slid into a ditch on a icy backroad. Called REVYStuck and they showed up fast with the right equipment. Professional, careful with my vehicle, and fair pricing.", rating: 5 },
  { name: "Derek Williams", location: "Peachland, BC", text: "Got my Jeep stuck on a trail nobody else would come to. REVYStuck winched me out like it was nothing. Best recovery team in the Okanagan, hands down.", rating: 5 },
  { name: "Jenna Kowalski", location: "Revelstoke, BC", text: "Mud up to the axles on a forestry road. I thought I was going to have to abandon my SUV. These guys pulled me out quick and safe. Highly recommend.", rating: 5 },
  { name: "Tom Riley", location: "Kamloops, BC", text: "Towed my broken-down truck 200km to the shop without a scratch. Fair price, great communication, and serious equipment. The only number I'll call from now on.", rating: 5 },
  { name: "Lisa Martin", location: "Peachland, BC", text: "My husband's truck went off an embankment. REVYStuck extracted it safely from a steep ravine. Incredibly skilled operators. Worth every penny.", rating: 5 },
];

export default function ReviewsSection() {
  return (
    <section id="reviews" className="relative py-20 sm:py-32 bg-obsidian-900 topo-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-12 sm:mb-16 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Star className="w-5 h-5 text-orange fill-orange" />
            <span className="text-orange text-sm font-medium tracking-widest uppercase">Field Reports</span>
            <Star className="w-5 h-5 text-orange fill-orange" />
          </div>
          <h2 className="font-display text-4xl sm:text-6xl text-white tracking-tight leading-none">CUSTOMER <span className="text-orange">REVIEWS</span></h2>
          <div className="flex items-center justify-center gap-2 mt-4">
            {[...Array(5)].map((_, i) => <Star key={i} className="w-6 h-6 text-orange fill-orange" />)}
            <span className="text-white text-lg ml-2 font-bold">5.0</span>
            <span className="text-obsidian-200 text-sm">· Trusted by BC drivers</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {REVIEWS.map((review, idx) => (
            <motion.div key={idx} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: idx * 0.05 }} className="bg-obsidian-700 border border-obsidian-600 rounded p-6 relative">
              <Quote className="w-8 h-8 text-orange/30 absolute top-4 right-4" />
              <div className="flex gap-1 mb-3">
                {[...Array(review.rating)].map((_, i) => <Star key={i} className="w-4 h-4 text-orange fill-orange" />)}
              </div>
              <p className="text-obsidian-200 text-sm leading-relaxed mb-5">"{review.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange rounded-full flex items-center justify-center text-white font-bold text-sm">{review.name.charAt(0)}</div>
                <div>
                  <p className="text-white text-sm font-bold">{review.name}</p>
                  <p className="text-obsidian-200 text-xs">{review.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="tension-line mt-20" />
    </section>
  );
}