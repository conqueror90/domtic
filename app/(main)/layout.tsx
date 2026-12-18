import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./../globals.css";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import BackToTopButton from "../Components/Layout/BackToTopButton";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Domtic",
    template: "%s | Domtic",
  },
  description: "Impressions de tous types de cartes de visite etc.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${plusJakartaSans.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-slate-50 flex flex-col">
        <Navbar />
        <main className="pt-16">{children}</main>
        <Footer />
        <BackToTopButton />
      </body>
    </html>
  );
}
