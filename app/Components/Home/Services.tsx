"use client";

import React, { useState } from "react";
import {
  ClipboardCheck,
  Wrench,
  Smartphone,
  Headset,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";

// ============================================================================
// DONNÉES SIMPLIFIÉES DES SERVICES DOMTIC
// ============================================================================

export interface DomticServiceItem {
  id: string;
  step: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

const DOMTIC_SERVICES: DomticServiceItem[] = [
  {
    id: "audit",
    step: "01",
    title: "Étude & Devis Gratuit",
    description:
      "Visite sur site, analyse de vos besoins et proposition technique chiffrée sous 24h.",
    icon: ClipboardCheck,
  },
  {
    id: "installation",
    step: "02",
    title: "Installation Clé en Main",
    description:
      "Pose soignée et câblage aux normes par nos techniciens qualifiés.",
    icon: Wrench,
  },
  {
    id: "configuration",
    step: "03",
    title: "Configuration Mobile",
    description:
      "Paramétrage de vos accès à distance sur smartphone et prise en main rapide.",
    icon: Smartphone,
  },
  {
    id: "maintenance",
    step: "04",
    title: "Maintenance & SAV",
    description:
      "Entretien périodique et dépannage rapide pour garantir la continuité de service.",
    icon: Headset,
  },
];

// ============================================================================
// COMPOSANT PRINCIPAL : SECTION NOS SERVICES (ÉPURÉE)
// ============================================================================

export function ServicesSection({
  onAction,
}: {
  onAction?: (label: string) => void;
}) {
  const [toast, setToast] = useState<string | null>(null);

  const notify = (label: string) => {
    if (onAction) onAction(label);
    setToast(label);
    setTimeout(() => setToast(null), 2400);
  };

  return (
    <section
      id="services"
      className="py-14 lg:py-20 bg-slate-50 border-b border-slate-200 text-slate-900"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête concis */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-block px-3 py-1 rounded bg-[#008BBB]/10 text-[#008BBB] text-[11px] font-bold uppercase tracking-wider mb-2">
              Nos Services
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              De l’étude à la{" "}
              <span className="text-[#008BBB]">maintenance</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => notify("Demander un devis")}
            className="px-5 py-2.5 rounded bg-[#008BBB] hover:bg-[#00739B] text-white text-sm font-bold inline-flex items-center gap-2 transition-colors cursor-pointer self-start sm:self-auto"
          >
            <span>Demander un Devis</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Grille simple des 4 étapes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {DOMTIC_SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="bg-white rounded border border-slate-200 hover:border-[#008BBB] p-6 transition-colors group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded bg-[#008BBB]/10 text-[#008BBB] group-hover:bg-[#008BBB] group-hover:text-white flex items-center justify-center transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-extrabold text-slate-300">
                    {service.step}
                  </span>
                </div>

                <h3 className="text-base font-extrabold text-slate-900 mb-1.5">
                  {service.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Toast discret */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-2.5 rounded shadow-lg text-xs font-bold"
        >
          {toast}
        </div>
      )}
    </section>
  );
}

export default ServicesSection;
