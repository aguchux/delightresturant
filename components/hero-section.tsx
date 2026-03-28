"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";

export function HeroSection() {
  const handleScroll = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-restaurant.jpg"
          alt="Delight Restaurant & Bar interior"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 lg:px-8 pt-20">
        <div className="max-w-4xl">
          <p className="text-white/80 text-sm tracking-[0.3em] uppercase mb-6 animate-fade-in">
            Welcome to
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.1] mb-6">
            <span className="block text-balance">Delight</span>
            <span className="block text-balance">Restaurant</span>
            <span className="block text-balance">& Bar</span>
          </h1>
          <p className="text-white/90 text-lg md:text-xl max-w-xl mb-10 leading-relaxed">
            Experience the finest dining, fresh baked goods, quick bites, and
            premium drinks in the heart of Enugu, Nigeria.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              size="lg"
              onClick={() => handleScroll("#contact")}
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-base"
            >
              Book a Table
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => handleScroll("#services")}
              className="border-white text-white bg-transparent hover:bg-white/10 hover:text-white px-8 py-6 text-base"
            >
              Explore Our Services
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <button
          onClick={() => handleScroll("#services")}
          className="flex flex-col items-center gap-2 text-white/70 hover:text-white transition-colors"
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-6 h-10 rounded-full border-2 border-white/50 flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-white/70 rounded-full animate-bounce" />
          </div>
        </button>
      </div>
    </section>
  );
}
