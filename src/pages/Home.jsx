import React from "react";
import Navbar from "@/components/revystuck/Navbar";
import HeroSection from "@/components/revystuck/HeroSection";
import ServicesSection from "@/components/revystuck/ServicesSection";
import WhyChooseSection from "@/components/revystuck/WhyChooseSection";
import ServiceAreasSection from "@/components/revystuck/ServiceAreasSection";
import GallerySection from "@/components/revystuck/GallerySection";
import ReviewsSection from "@/components/revystuck/ReviewsSection";
import EmergencyBanner from "@/components/revystuck/EmergencyBanner";
import AboutSection from "@/components/revystuck/AboutSection";
import Footer from "@/components/revystuck/Footer";

export default function Home() {
  return (
    <div className="bg-obsidian-900 text-white min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection />
        <WhyChooseSection />
        <ServiceAreasSection />
        <GallerySection />
        <ReviewsSection />
        <EmergencyBanner />
        <AboutSection />
      </main>
      <Footer />
    </div>
  );
}