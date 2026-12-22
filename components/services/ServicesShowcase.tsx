"use client";

import { useState } from "react";
import {
  Camera,
  ShieldAlert,
  Network,
  KeyRound,
  Flame,
  Wind,
  Tv,
  Clock,
  type LucideIcon,
} from "lucide-react";
import ServicesLeftItem from "./ServicesLeftItem";
import ServicesRightItem from "./ServicesRightItem";
import { DOMTIC_SERVICES, type ServiceIconName } from "@/lib/services";
import Container from "@/app/Components/Container";
import Breadcrumbs from "@/app/Components/Layout/BreadCrumbs";
import PageHeading from "@/app/Components/Layout/PageHeading";

const ICON_MAP: Record<ServiceIconName, LucideIcon> = {
  Camera,
  ShieldAlert,
  Network,
  KeyRound,
  Flame,
  Wind,
  Tv,
  Clock,
};

export default function ServicesShowcase() {
  const [selectedService, setSelectedService] = useState<number>(1);

  const currentService =
    DOMTIC_SERVICES.find((s) => s.num === selectedService) ??
    DOMTIC_SERVICES[0];

  const handlePrev = () => {
    setSelectedService((prev) => Math.max(1, prev - 1));
  };

  const handleNext = () => {
    setSelectedService((prev) => Math.min(DOMTIC_SERVICES.length, prev + 1));
  };

  return (
    <section className="w-full bg-white border-b border-b-slate-200">
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="relative bg-white border-b border-slate-200">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:40px_40px] opacity-35"
            />
            <div className="relative z-10 py-8">
              <Breadcrumbs labels={{ services: "Nos Services" }} />

              <PageHeading
                title="Nos Services &"
                highlightedText="Solutions"
                description="De l'étude à la maintenance — intégration de systèmes de sécurité, réseaux informatiques et infrastructures sur mesure."
              />
            </div>
          </div>
          {/*<SectionHeader
            badge="Nos Services"
            title="Des solutions de sécurité et d'infrastructure en"
            highlightedText="8 domaines"
            description="De l'étude à la maintenance, DOMTIC accompagne les entreprises, commerces, hôtels, sites industriels et bâtiments résidentiels."
            linkHref="/devis"
            linkLabel="Demander un devis"
          />*/}
        </div>

        <div className="w-full pt-4 pb-14 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-start">
          <div className="w-full min-w-0 lg:col-span-4 space-y-2.5">
            {DOMTIC_SERVICES.map((service) => (
              <ServicesLeftItem
                key={service.slug}
                icon={ICON_MAP[service.iconName]}
                title={service.title}
                smallDescription={service.smallDescription}
                isSelected={selectedService === service.num}
                onClick={() => setSelectedService(service.num)}
              />
            ))}
          </div>

          <div className="w-full min-w-0 lg:col-span-8 lg:sticky lg:top-24">
            <ServicesRightItem
              num={currentService.num}
              total={DOMTIC_SERVICES.length}
              slug={currentService.slug}
              icon={ICON_MAP[currentService.iconName]}
              title={currentService.title}
              smallDescription={currentService.smallDescription}
              description={currentService.description}
              highlights={currentService.highlights}
              solutions={currentService.solutions}
              prestations={currentService.prestations}
              onClickPrev={handlePrev}
              onClickNext={handleNext}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
