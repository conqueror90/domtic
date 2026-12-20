"use client";

import React, { useState } from "react";
import {
  Camera,
  ShieldAlert,
  Flame,
  Wind,
  Clock,
  Network,
  Tv,
  KeyRound,
  Compass,
  Award,
  Wrench,
  Headset,
  ArrowRight,
  ChevronRight,
  CheckCircle2,
  ShieldCheck,
  LayoutGrid,
  Columns2,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";

// ============================================================================
// DONNÉES OFFICIELLES — PAGE À PROPOS DOMTIC
// ============================================================================

const COMMITMENTS: {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    id: "sur-mesure",
    number: "01",
    title: "Des solutions sur mesure (Étude & Conception)",
    description:
      "Nous analysons vos risques et concevons un système de sécurité vraiment adapté à vos besoins et répondant parfaitement à vos exigences. Une veille permanente des techniques actuelles et futures nous permet de proposer des solutions opérationnelles optimisées en termes de qualité et de coûts.",
    icon: Compass,
  },
  {
    id: "materiels",
    number: "02",
    title: "La sélection des meilleurs matériels",
    description:
      "Nous ne sommes liés à aucun constructeur et proposons les matériels les plus efficaces au meilleur rapport qualité/coût. Performance et fiabilité sont les maîtres mots de cette étape.",
    icon: Award,
  },
  {
    id: "installation",
    number: "03",
    title: "Installation et formation",
    description:
      "Toutes nos installations sont réalisées par des équipes de professionnels qualifiés, formés en continu et sensibilisés aux dernières techniques de notre métier, qui est en constante évolution. Lors de la mise en service, nos techniciens prendront le temps nécessaire pour vous fournir les explications d’utilisation, de fonctionnement et d’entretien de votre matériel.",
    icon: Wrench,
  },
  {
    id: "maintenance",
    number: "04",
    title: "Maintenance",
    description:
      "DOMTIC est en mesure de vous proposer un contrat de maintenance adapté à vos besoins, afin de vous assurer en permanence une intervention technique rapide et de plus grande efficacité.",
    icon: Headset,
  },
];

const EXPERTISE_DOMAINS: {
  id: number;
  title: string;
  icon: LucideIcon;
}[] = [
  { id: 1, title: "Vidéosurveillance", icon: Camera },
  { id: 2, title: "Détection d’intrusion", icon: ShieldAlert },
  { id: 3, title: "Détection incendie", icon: Flame },
  { id: 4, title: "Désenfumage et asservissement", icon: Wind },
  { id: 5, title: "Pointage et gestion du temps", icon: Clock },
  {
    id: 6,
    title: "Réseaux informatiques et télécommunications",
    icon: Network,
  },
  { id: 7, title: "Distribution TV collective pour immeubles", icon: Tv },
  { id: 8, title: "Contrôle d’accès et gestion des entrées", icon: KeyRound },
];

type AboutVariant = "classic" | "editorial" | "bento";

// ============================================================================
// COMPOSANT PRINCIPAL : PAGE À PROPOS DOMTIC (3 VARIANTS)
// ============================================================================

export function DomticAboutPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* =================================================================== */}
      {/* VARIANT 1 : CLASSIQUE CORPORATE (SPLIT + GRILLE)                    */}
      {/* =================================================================== */}
      <div>
        {/* Hero Split */}
        <section className="relative bg-white border-b border-slate-200 overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:40px_40px] opacity-35"
          />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-5">
                <nav className="flex items-center gap-1.5 text-xs font-bold text-slate-500">
                  <Link
                    href={"/"}
                    className="hover:text-zinc-900 transition-colors"
                  >
                    Accueil
                  </Link>
                  <ChevronRight className="w-3.5 h-3.5" />
                  <span className="text-primary">À Propos</span>
                </nav>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-slate-900">
                  DOMTIC, votre interlocuteur unique pour vos projets de{" "}
                  <span className="text-primary">courant faible</span>.
                </h1>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  <strong>DOMTIC</strong> est une entreprise spécialisée dans la
                  vente, l’installation et la maintenance de systèmes de courant
                  faible et de technologies de l’information et de la
                  communication.
                </p>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  En tant qu’intégrateur de solutions, nous accompagnons les
                  entreprises, les professionnels et les particuliers dans la
                  réalisation de leurs projets, en proposant des solutions clé
                  en main adaptées à leurs besoins.
                </p>

                <div className="p-4 rounded bg-primary/10 border border-primary/25 text-xs sm:text-sm font-bold text-slate-800 leading-relaxed">
                  Notre expertise couvre plusieurs domaines : sécurité
                  électronique, détection incendie, désenfumage, contrôle
                  d’accès, vidéosurveillance, réseaux informatiques,
                  télécommunications et gestion du temps.
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative rounded overflow-hidden border border-slate-200 shadow-xl bg-slate-100">
                  <img
                    src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=80"
                    alt="Équipe technique DOMTIC en intervention"
                    className="w-full h-[360px] sm:h-[430px] object-cover"
                  />
                  <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded p-4 border border-slate-200 shadow-md flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded bg-primary text-white flex items-center justify-center shrink-0">
                        <ShieldCheck className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-sm font-extrabold text-slate-900">
                          Intégrateur de solutions clé en main
                        </div>
                        <div className="text-xs text-slate-500">
                          Entreprises, professionnels & particuliers
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Nos Engagements */}
        <section className="py-16 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10 space-y-2">
            <span className="inline-block px-3 py-1 rounded bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
              Nos Engagements
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              La qualité, la rigueur et l’accompagnement à chaque étape
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {COMMITMENTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  className="bg-white rounded border border-slate-200 hover:border-primary p-6 sm:p-8 shadow-sm transition-colors"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded bg-primary/10 text-primary flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-2xl font-black text-slate-200">
                      {item.number}
                    </span>
                  </div>
                  <h3 className="text-lg font-extrabold text-slate-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Nos Domaines d'Expertise */}
        <section className="py-16 lg:py-20 bg-white border-y border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
              <span className="inline-block px-3 py-1 rounded bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
                Nos domaines d’expertise
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Des solutions complètes pour vos infrastructures
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {EXPERTISE_DOMAINS.map((domain) => {
                const Icon = domain.icon;
                return (
                  <div
                    key={domain.id}
                    className="p-5 rounded border border-slate-200 bg-slate-50 hover:bg-white hover:border-primary hover:shadow-sm transition-all flex items-start gap-3.5"
                  >
                    <div className="w-10 h-10 rounded bg-primary text-white flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[11px] font-bold text-primary">
                        0{domain.id}
                      </span>
                      <h3 className="text-sm font-extrabold text-slate-900 leading-snug">
                        {domain.title}
                      </h3>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default DomticAboutPage;
