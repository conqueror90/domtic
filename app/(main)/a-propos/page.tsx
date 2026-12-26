import { Metadata } from "next";
import DomticAboutPage from "./DomticAbout";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "À Propos",
};

export default function AboutPage() {
  return (
    <>
      <DomticAboutPage />
    </>
  );
}
