"use client";

import Image from "next/image";
import { Card } from "@/components/ui/card";
import { UtensilsCrossed, Zap, Cake, Wine } from "lucide-react";

const services = [
  {
    id: 1,
    title: "Restaurant",
    description:
      "Indulge in our exquisite menu featuring both traditional Nigerian cuisine and international dishes, prepared with the freshest ingredients by our expert chefs.",
    image: "/images/restaurant-dining.jpg",
    icon: UtensilsCrossed,
  },
  {
    id: 2,
    title: "Fast Food",
    description:
      "Quick, delicious meals for those on the go. From suya to shawarma, meat pies to burgers, we serve up fast food favorites with our signature touch.",
    image: "/images/fast-food.jpg",
    icon: Zap,
  },
  {
    id: 3,
    title: "Bakery",
    description:
      "Fresh breads, pastries, cakes, and treats baked daily. Perfect for breakfast, special occasions, or whenever you crave something sweet.",
    image: "/images/bakery.jpg",
    icon: Cake,
  },
  {
    id: 4,
    title: "Bar",
    description:
      "Unwind with premium cocktails, fine wines, and a wide selection of spirits. Our bar offers the perfect atmosphere for relaxation and celebration.",
    image: "/images/bar.jpg",
    icon: Wine,
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-primary text-sm tracking-[0.3em] uppercase mb-4">
            What We Offer
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
            Our Services
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            From fine dining to quick bites, fresh pastries to crafted
            cocktails, we have something special for every palate.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service) => (
            <Card
              key={service.id}
              className="group relative overflow-hidden border-0 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="relative h-72 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-primary/90 flex items-center justify-center">
                    <service.icon className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-white">
                    {service.title}
                  </h3>
                </div>
                <p className="text-white/80 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
