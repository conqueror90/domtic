"use client";

import React, { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  ChevronRight,
  ShieldCheck,
  Building2,
  Home,
  Wrench,
} from "lucide-react";
import Container from "../Container";

// ============================================================================
// DONNÉES & OPTIONS DU FORMULAIRE CONTACT DOMTIC
// ============================================================================

const SUBJECT_DOMAINS = [
  "Alarmes & Anti-Intrusion",
  "Vidéosurveillance 4K",
  "Détection d'Incendie (SSI)",
  "Domotique & Maison Connectée",
  "Informatique & Réseaux Pro",
  "Maintenance & SAV",
];

const CLIENT_TYPES = [
  { id: "entreprise", label: "Entreprise / Pro", icon: Building2 },
  { id: "particulier", label: "Particulier / Villa", icon: Home },
  { id: "installateur", label: "Installateur / Revendeur", icon: Wrench },
];

// ============================================================================
// COMPOSANT PRINCIPAL : PAGE CONTACT DOMTIC
// ============================================================================

export function ContactPage() {
  const [clientType, setClientType] = useState<string>("entreprise");
  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [wilaya, setWilaya] = useState("Oran");
  const [selectedDomains, setSelectedDomains] = useState<string[]>([
    "Vidéosurveillance 4K",
  ]);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const toggleDomain = (domain: string) => {
    setSelectedDomains((prev) =>
      prev.includes(domain)
        ? prev.filter((d) => d !== domain)
        : [...prev, domain],
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !message.trim()) {
      setErrorMsg(
        "Veuillez renseigner votre nom, votre numéro de téléphone et votre message.",
      );
      return;
    }
    setErrorMsg(null);
    setSubmitted(true);
  };

  const handleReset = () => {
    setFullName("");
    setCompany("");
    setPhone("");
    setEmail("");
    setMessage("");
    setSubmitted(false);
  };

  return (
    <>
      {/* =================================================================== */}
      {/* EN-TÊTE DE PAGE (STYLE HERO SPLIT + IMAGE)                          */}
      {/* =================================================================== */}

      {/* =================================================================== */}
      {/* CONTENU PRINCIPAL : COORDONNÉES À GAUCHE + FORMULAIRE À DROITE      */}
      {/* =================================================================== */}
      <Container className="py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* COLONNE GAUCHE : INFORMATIONS DE CONTACT & AGENCE (5 Colonnes) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded border border-slate-200 p-6 shadow-sm space-y-5">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-primary">
                  Coordonnées Directes
                </span>
                <h2 className="text-xl font-extrabold text-slate-900 mt-1">
                  Agence & Showroom Domtic
                </h2>
              </div>

              <div className="space-y-4">
                {/* Adresse */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-extrabold text-slate-900">
                      Adresse
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                      Zone d’Activités, Route d’Arzew — Oran, Algérie
                    </p>
                  </div>
                </div>

                {/* Téléphone */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-extrabold text-slate-900">
                      Téléphone Commercial & Technique
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5">
                      +213 (0) 41 00 00 00 / +213 (0) 550 00 00 00
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-extrabold text-slate-900">
                      E-mail
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5">
                      contact@domtic.dz • devis@domtic.dz
                    </p>
                  </div>
                </div>

                {/* Horaires */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-extrabold text-slate-900">
                      Horaires d’ouverture
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Samedi au Jeudi : 08h30 – 18h00
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Carte de localisation stylisée */}
            <div className="bg-white rounded border border-slate-200 overflow-hidden shadow-sm">
              <div className="relative h-56 bg-slate-100">
                <iframe
                  title="Localisation Domtic Oran"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=-0.6650%2C35.6750%2C-0.5850%2C35.7200&layer=mapnik&marker=35.6971%2C-0.6308"
                  className="w-full h-full border-0"
                  loading="lazy"
                />
              </div>
              <div className="px-4 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs font-bold text-slate-700">
                <span>Showroom & Atelier Technique</span>
                <span className="text-primary">Oran, Algérie</span>
              </div>
            </div>
          </div>

          {/* COLONNE DROITE : FORMULAIRE DE CONTACT / DEVIS (7 Colonnes) */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded border border-slate-200 p-6 sm:p-8 shadow-sm">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h2 className="text-2xl font-extrabold text-slate-900">
                    Votre demande a bien été envoyée !
                  </h2>
                  <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    Merci{" "}
                    <span className="font-bold text-slate-900">{fullName}</span>
                    . Un conseiller technique Domtic vous recontactera au{" "}
                    <span className="font-bold text-primary">{phone}</span> sous
                    24h.
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-5 py-2.5 rounded bg-primary hover:bg-[#00739B] text-white text-xs font-bold cursor-pointer"
                    >
                      Envoyer une autre demande
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-primary">
                      Formulaire en ligne
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                      Envoyez-nous votre demande
                    </h2>
                  </div>

                  {/* Profil du demandeur */}
                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">
                      Vous êtes
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {CLIENT_TYPES.map((type) => {
                        const Icon = type.icon;
                        const active = clientType === type.id;
                        return (
                          <button
                            key={type.id}
                            type="button"
                            onClick={() => setClientType(type.id)}
                            className={`p-3 rounded border text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer ${
                              active
                                ? "bg-primary/10 border-primary text-primary"
                                : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                            }`}
                          >
                            <Icon className="w-4 h-4 shrink-0" />
                            <span>{type.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Coordonnées */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Nom & Prénom *
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Ex. Karim Benali"
                        className="w-full px-3.5 py-2.5 rounded border border-slate-300 text-sm focus:outline-none focus:border-primary"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Société (optionnel)
                      </label>
                      <input
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Nom de votre entreprise"
                        className="w-full px-3.5 py-2.5 rounded border border-slate-300 text-sm focus:outline-none focus:border-primary"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Téléphone *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Ex. 0550 00 00 00"
                        className="w-full px-3.5 py-2.5 rounded border border-slate-300 text-sm focus:outline-none focus:border-primary"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        E-mail
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="nom@exemple.dz"
                        className="w-full px-3.5 py-2.5 rounded border border-slate-300 text-sm focus:outline-none focus:border-primary"
                      />
                    </div>
                  </div>

                  {/* Wilaya */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Wilaya du projet
                    </label>
                    <input
                      type="text"
                      value={wilaya}
                      onChange={(e) => setWilaya(e.target.value)}
                      placeholder="Ex. Oran, Alger, Tlemcen, Mostaganem..."
                      className="w-full px-3.5 py-2.5 rounded border border-slate-300 text-sm focus:outline-none focus:border-primary"
                    />
                  </div>

                  {/* Domaines concernés */}
                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">
                      Équipements ou services souhaités
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {SUBJECT_DOMAINS.map((domain) => {
                        const active = selectedDomains.includes(domain);
                        return (
                          <button
                            key={domain}
                            type="button"
                            onClick={() => toggleDomain(domain)}
                            className={`px-3 py-1.5 rounded text-xs font-bold border transition-colors cursor-pointer ${
                              active
                                ? "bg-primary border-primary text-white"
                                : "bg-slate-50 border-slate-200 text-slate-700 hover:border-primary"
                            }`}
                          >
                            {domain}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Détails de votre besoin *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Décrivez votre local/habitation, le nombre de caméras ou détecteurs souhaités, ou toute demande particulière..."
                      className="w-full px-3.5 py-2.5 rounded border border-slate-300 text-sm focus:outline-none focus:border-primary"
                    />
                  </div>

                  {errorMsg && (
                    <div className="p-3 rounded bg-red-50 border border-red-200 text-xs font-bold text-red-700">
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-6 py-3.5 rounded bg-primary hover:bg-[#00739B] text-white text-sm font-bold inline-flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Envoyer ma demande</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </Container>
    </>
  );
}

export default ContactPage;
