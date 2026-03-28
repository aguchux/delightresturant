"use client";

import Image from "next/image";
import { Check } from "lucide-react";

const features = [
  "Premium quality ingredients",
  "Expert culinary team",
  "Elegant ambiance",
  "Exceptional service",
  "Private dining available",
  "Catering services",
];

export function AboutSection() {
  return (
    <section id="about" className="py-24 bg-secondary">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Grid */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="relative h-48 md:h-64 rounded-lg overflow-hidden">
                  <Image
                    src="/images/restaurant-dining.jpg"
                    alt="Fine dining experience"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative h-32 md:h-40 rounded-lg overflow-hidden">
                  <Image
                    src="/images/bakery.jpg"
                    alt="Fresh bakery items"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="relative h-32 md:h-40 rounded-lg overflow-hidden">
                  <Image
                    src="/images/fast-food.jpg"
                    alt="Fast food selection"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative h-48 md:h-64 rounded-lg overflow-hidden">
                  <Image
                    src="/images/bar.jpg"
                    alt="Premium bar service"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
            {/* Experience Badge */}
            <div className="absolute -bottom-6 -right-4 lg:right-8 bg-primary text-primary-foreground px-6 py-4 rounded-lg shadow-xl">
              <div className="text-center">
                <span className="block text-3xl font-serif font-bold">10+</span>
                <span className="text-xs tracking-wider uppercase">
                  Years of Excellence
                </span>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="lg:pl-8">
            <p className="text-primary text-sm tracking-[0.3em] uppercase mb-4">
              About Us
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
              A Culinary Journey in the Heart of Enugu
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              At Delight Restaurant & Bar, we believe in creating memorable
              dining experiences. Our establishment combines the warmth of
              Nigerian hospitality with exceptional cuisine and service.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Whether you&apos;re joining us for a business lunch, romantic
              dinner, family celebration, or just a quick bite, our team is
              dedicated to making every visit special. From our kitchen to our
              bar, every detail is crafted with care and passion.
            </p>

            {/* Features List */}
            <div className="grid grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-foreground text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
