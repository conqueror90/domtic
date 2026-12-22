import ServicesShowcase from "@/components/services/ServicesShowcase";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nos Services",
};

export default function ServicesPage() {
  return <ServicesShowcase />;
}
