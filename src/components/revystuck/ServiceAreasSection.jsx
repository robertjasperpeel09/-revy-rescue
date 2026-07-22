import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { motion } from "framer-motion";
import { MapPin, Navigation } from "lucide-react";
import "leaflet/dist/leaflet.css";

const AREAS = [
  { name: "Revelstoke", lat: 50.9979, lng: -118.1956, desc: "Selkirk Mountains & backcountry" },
  { name: "Kamloops", lat: 50.3743, lng: -120.4849, desc: "Thompson Valley & highlands" },
  { name: "Peachland", lat: 49.7787, lng: -119.7425, desc: "Okanagan Valley & forestry roads" },
];

const customIcon = window.L.divIcon({
  html: '<div style="background:#FF6B00;width:24px;height:24px;border-radius:50%;border:3px solid #fff;box-shadow:0 0 12px rgba(255,107,0,0.8);"></div>',
  className: '',
  iconSize: [24, 24],
  iconAnchor: [12, 12],
});

export default function ServiceAreasSection() {
  return (
    <section id="areas" className="relative py-20 sm:py-32 bg-obsidian-900 topo-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-12 sm:mb-16">
          <div className="flex items-center gap-3 mb-4">
            <Navigation className="w-5 h-5 text-orange" />
            <span className="text-orange text-sm font-medium tracking-widest uppercase">Operational Zone</span>
          </div>
          <h2 className="font-display text-4xl sm:text-6xl text-white tracking-tight leading-none">SERVICE <span className="text-orange">AREAS</span></h2>
          <p className="text-obsidian-200 text-lg mt-4 max-w-2xl">Covering British Columbia's most challenging terrain — from mountain passes to valley forestry roads.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="lg:col-span-2 space-y-4">
            {AREAS.map((area, idx) => (
              <motion.div key={area.name} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: idx * 0.1 }} className="bg-obsidian-700 border border-obsidian-600 hover:border-orange/50 rounded p-5 flex items-start gap-4 transition-all">
                <div className="w-10 h-10 bg-orange rounded flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-display text-2xl text-white tracking-wide">{area.name}</h3>
                  <p className="text-obsidian-200 text-sm">{area.desc}</p>
                  <p className="text-orange text-xs font-mono mt-1">{area.lat.toFixed(4)}° N, {Math.abs(area.lng).toFixed(4)}° W</p>
                </div>
              </motion.div>
            ))}
            <div className="bg-orange/10 border border-orange/30 rounded p-5">
              <p className="text-white text-sm font-medium">Outside these areas? We travel for recoveries throughout BC. <a href="tel:+12505551234" className="text-orange font-bold underline">Call to confirm.</a></p>
            </div>
          </div>

          <div className="lg:col-span-3 rounded overflow-hidden border border-obsidian-600 h-[400px] lg:h-[500px]">
            <MapContainer center={[50.5, -119.2]} zoom={6} scrollWheelZoom={false} style={{ height: "100%", width: "100%" }} className="bg-obsidian-800">
              <TileLayer
                url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                attribution='&copy; OpenStreetMap &copy; CARTO'
              />
              {AREAS.map((area) => (
                <Marker key={area.name} position={[area.lat, area.lng]} icon={customIcon}>
                  <Popup>
                    <strong style={{ color: "#FF6B00" }}>{area.name}</strong><br />
                    {area.desc}
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>
        </div>
      </div>
      <div className="tension-line mt-20" />
    </section>
  );
}