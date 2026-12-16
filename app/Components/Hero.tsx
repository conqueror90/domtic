"use client";

import React, { useState } from "react";
import { ShieldCheck, ArrowRight } from "lucide-react";
import HeroImages from "./Home/HeroImages";
import Link from "next/link";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";

// ============================================================================
// COMPOSANT HERO DOMTIC (SPLIT + IMAGE)
// ============================================================================

export function DomticHero({
  onAction,
}: {
  onAction?: (actionLabel: string) => void;
}) {
  const [toast, setToast] = useState<string | null>(null);

  const triggerAction = (label: string) => {
    if (onAction) onAction(label);
    setToast(label);
    setTimeout(() => setToast(null), 2600);
  };

  return (
    <div className="bg-slate-50 text-slate-900 flex flex-col">
      {/* =================================================================== */}
      {/* HERO : SPLIT SCREEN + IMAGE                                         */}
      {/* =================================================================== */}
      <section className="relative bg-white border-b border-slate-200 overflow-hidden">
        {/* Motif de grille subtil en arrière-plan */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:40px_40px] opacity-35"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Colonne Gauche : Message Principal & CTAs */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-primary/10 border border-primary/25 text-primary text-xs font-bold">
                <ShieldCheck className="w-4 h-4" />
                <span>Sécurité Électronique, Domotique & Réseaux</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.12]">
                Protégez et connectez vos espaces en{" "}
                <span className="text-primary">toute sérénité.</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Vente, installation et maintenance de systèmes d’alarmes
                anti-intrusion, vidéosurveillance 4K, détection d’incendie et
                solutions domotiques pour particuliers et professionnels.
              </p>

              {/* Boutons d'action */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/produits"
                  className={cn(
                    buttonVariants({ size: "xl", variant: "default" }),
                    "w-full sm:w-auto",
                  )}
                >
                  <span>Demander un Devis Gratuit</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/produits"
                  className={cn(
                    buttonVariants({ size: "xl", variant: "outline" }),
                    "w-full sm:w-auto",
                  )}
                >
                  <span>Voir nos Équipements</span>
                </Link>
              </div>

              {/* Points de réassurance */}
              <div className="pt-4 border-t border-slate-200 grid grid-cols-3 gap-4">
                <div>
                  <div className="text-xl sm:text-2xl font-extrabold text-slate-900">
                    24/7
                  </div>
                  <div className="text-xs font-semibold text-slate-500">
                    Supervision & Alertes Mobile
                  </div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-extrabold text-primary">
                    100%
                  </div>
                  <div className="text-xs font-semibold text-slate-500">
                    Matériel Certifié & Garanti
                  </div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-extrabold text-slate-900">
                    +500
                  </div>
                  <div className="text-xs font-semibold text-slate-500">
                    Sites Sécurisés & Équipés
                  </div>
                </div>
              </div>
            </div>

            {/* Colonne Droite : Visuel Équipements Sécurité & Domotique */}
            <div className="lg:col-span-6">
              <HeroImages />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default DomticHero;
