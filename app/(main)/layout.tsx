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
  description: "Sécurité électronique, domotique et informatique.",
  openGraph: {
    title: "Domtic | Sécurité Électronique",
    description: "Sécurité électronique, domotique et informatique.",
    url: "https://domtic.dz",
    siteName: "Domtic",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Domtic - Sécurité Électronique",
      },
    ],
    locale: "fr_DZ",
    type: "website",
  },
};

export default function MainLayout({ children }: LayoutProps<"/">) {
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
