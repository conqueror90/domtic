import { Metadata } from "next";
import DomticAboutPage from "./DomticAbout";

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
