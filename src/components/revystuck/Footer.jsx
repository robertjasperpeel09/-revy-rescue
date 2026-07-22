import React from "react";
import { Phone, Mail, Facebook, MapPin, ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-obsidian-900 border-t border-obsidian-700 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="font-display text-3xl text-white tracking-wide mb-3">REVY<span className="text-orange">STUCK</span></h3>
            <p className="text-obsidian-200 text-sm leading-relaxed">BC's Premier Off-Road Recovery Team. 24/7 emergency recovery, towing, and vehicle extraction across British Columbia.</p>
          </div>

          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-widest mb-4">Contact</h4>
            <ul className="space-y-3">
              <li><a href="tel:+12505551234" className="flex items-center gap-3 text-obsidian-200 hover:text-orange text-sm transition-colors min-h-[48px]"><Phone className="w-4 h-4 text-orange" /> (250) 555-1234</a></li>
              <li><a href="mailto:dispatch@revystuck.ca" className="flex items-center gap-3 text-obsidian-200 hover:text-orange text-sm transition-colors min-h-[48px]"><Mail className="w-4 h-4 text-orange" /> dispatch@revystuck.ca</a></li>
              <li><a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-obsidian-200 hover:text-orange text-sm transition-colors min-h-[48px]"><Facebook className="w-4 h-4 text-orange" /> Facebook</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-widest mb-4">Service Areas</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-obsidian-200 text-sm"><MapPin className="w-4 h-4 text-orange flex-shrink-0" /> Revelstoke, BC</li>
              <li className="flex items-center gap-3 text-obsidian-200 text-sm"><MapPin className="w-4 h-4 text-orange flex-shrink-0" /> Kamloops, BC</li>
              <li className="flex items-center gap-3 text-obsidian-200 text-sm"><MapPin className="w-4 h-4 text-orange flex-shrink-0" /> Peachland, BC</li>
              <li className="flex items-center gap-3 text-obsidian-200 text-sm"><MapPin className="w-4 h-4 text-orange flex-shrink-0" /> Throughout BC</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-widest mb-4">Emergency</h4>
            <a href="tel:+12505551234" className="emergency-pulse inline-flex items-center justify-center gap-2 bg-orange hover:bg-orange-600 text-white font-bold px-6 py-4 rounded w-full transition-colors min-h-[56px]">
              <Phone className="w-5 h-5" />
              CALL NOW
            </a>
            <p className="text-obsidian-200 text-xs mt-3">24/7 dispatch available. Call anytime.</p>
          </div>
        </div>

        <div className="tension-line mb-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-obsidian-200 text-xs">© {new Date().getFullYear()} REVYStuck Off-Road Recovery & Towing. All rights reserved.</p>
          <a href="#hero" className="inline-flex items-center gap-2 text-obsidian-200 hover:text-orange text-xs uppercase tracking-widest transition-colors min-h-[48px]">
            Back to Top <ArrowUp className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}