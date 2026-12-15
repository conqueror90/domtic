"use client";

import React, { useState } from "react";
import { ShieldCheck, ArrowRight } from "lucide-react";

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
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-[#008BBB]/10 border border-[#008BBB]/25 text-[#008BBB] text-xs font-bold">
                <ShieldCheck className="w-4 h-4" />
                <span>Sécurité Électronique, Domotique & Réseaux</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.12]">
                Protégez et connectez vos espaces en{" "}
                <span className="text-[#008BBB]">toute sérénité.</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Vente, installation et maintenance de systèmes d’alarmes
                anti-intrusion, vidéosurveillance 4K, détection d’incendie et
                solutions domotiques pour particuliers et professionnels.
              </p>

              {/* Boutons d'action */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => triggerAction("Demande de devis gratuit")}
                  className="w-full sm:w-auto px-6 py-3.5 rounded bg-[#008BBB] hover:bg-[#00739B] text-white font-bold text-sm shadow-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Demander un Devis Gratuit</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    triggerAction("Explorer le catalogue produits")
                  }
                  className="w-full sm:w-auto px-5 py-3.5 rounded bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 font-bold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Voir nos Équipements</span>
                </button>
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
                  <div className="text-xl sm:text-2xl font-extrabold text-[#008BBB]">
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
              <div className="relative rounded overflow-hidden border border-slate-200 shadow-xl bg-slate-100">
                <img
                  src="https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1200&q=80"
                  alt="Système de sécurité, caméras de surveillance et domotique Domtic"
                  className="w-full h-[360px] sm:h-[430px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded p-4 border border-slate-200 shadow-md flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded bg-[#008BBB] text-white flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-extrabold text-slate-900">
                        Installation & Maintenance Clé en Main
                      </div>
                      <div className="text-xs font-medium text-slate-500">
                        Alarmes, Caméras IP, Incendie & Maison Connectée
                      </div>
                    </div>
                  </div>
                  <span className="hidden sm:inline-block px-2.5 py-1 rounded bg-[#008BBB]/10 text-[#008BBB] text-xs font-bold shrink-0">
                    Garantie Pro
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default DomticHero;
