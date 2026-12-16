"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ShieldCheck, Camera, House, Network } from "lucide-react";

const slides = [
  {
    src: "/assets/hero1.jpg",
    icon: Camera,
    title: "Vidéosurveillance Haute Définition",
    description: "Caméras IP, Surveillance à Distance & Alertes Mobiles",
    badge: "Surveillance 4K",
  },
  {
    src: "/assets/hero2.jpg",
    icon: House,
    title: "Maison Intelligente & Connectée",
    description: "Automatisation, Confort et Gestion Intelligente",
    badge: "Domotique",
  },
  {
    src: "/assets/hero3.jpg",
    icon: Network,
    title: "Réseaux Informatiques & Infrastructure",
    description: "Câblage réseau, Wi-Fi professionnel & Configuration",
    badge: "Réseaux Pro",
  },
];

export default function HeroImages() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const slide = slides[current];
  const Icon = slide.icon;

  return (
    <div className="relative w-full h-[360px] sm:h-[430px] overflow-hidden">
      {/* Images */}
      {slides.map((item, index) => (
        <Image
          key={item.src}
          src={item.src}
          alt={item.title}
          fill
          priority={index === 0}
          sizes="(max-width: 1024px) 100vw, 50vw"
          className={`
            object-cover transition-opacity duration-1000 ease-in-out
            ${index === current ? "opacity-100" : "opacity-0"}
          `}
        />
      ))}

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none" />

      {/* Dynamic information */}
      <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded p-4 border border-slate-200 shadow-md flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded bg-[#008BBB] text-white flex items-center justify-center shrink-0">
            <Icon className="w-5 h-5" />
          </div>

          <div className="min-w-0">
            <div className="text-sm font-extrabold text-slate-900">
              {slide.title}
            </div>
            <div className="text-xs font-medium text-slate-500">
              {slide.description}
            </div>
          </div>
        </div>

        <span className="hidden sm:inline-block px-2.5 py-1 rounded bg-[#008BBB]/10 text-[#008BBB] text-xs font-bold shrink-0">
          {slide.badge}
        </span>
      </div>
    </div>
  );
}
