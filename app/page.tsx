import LogoCloudDemo from "@/components/shadcn-space/blocks/logo-cloud-01/logo-cloud";
import { DomticHero } from "./Components/Hero";
import ServicesSection from "./Components/Home/Services";
import PortfolioSection from "./Components/Home/Portfolio";

export default function Home() {
  return (
    <>
      <DomticHero />
      <LogoCloudDemo />
      <ServicesSection />
      <PortfolioSection />
    </>
  );
}
