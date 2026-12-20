import LogoCloudDemo from "@/components/shadcn-space/blocks/logo-cloud-01/logo-cloud";
import { DomticHero } from "../Components/Hero";
import ServicesSection from "../Components/Home/Services";
import PortfolioSection from "../Components/Home/Portfolio";
import StatsSection from "../Components/Home/Stats";
import { Metadata } from "next";
import BrandsSection from "../Components/Home/Brands";

export const metadata: Metadata = {
  title: "Accueil | Domtic",
};

export default function Home() {
  return (
    <>
      <DomticHero />
      <LogoCloudDemo />
      <ServicesSection />
      <PortfolioSection />
      <BrandsSection />
      <StatsSection />
    </>
  );
}
