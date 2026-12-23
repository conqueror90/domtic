export type ServiceIconName =
  | "Camera"
  | "ShieldAlert"
  | "Network"
  | "KeyRound"
  | "Flame"
  | "Wind"
  | "Tv"
  | "Clock";

export interface DomticService {
  num: number;
  slug: string;
  title: string;
  smallDescription: string;
  description: string;
  highlights?: string;
  solutions: string[];
  prestations?: string;
  iconName: ServiceIconName;
}

export const DOMTIC_SERVICES: DomticService[] = [
  {
    num: 1,
    slug: "video-surveillance",
    title: "Vidéosurveillance",
    smallDescription: "Protégez vos biens et surveillez-les en temps réel.",
    description:
      "DOMTIC propose des solutions de vidéosurveillance adaptées aux entreprises, commerces, hôtels, établissements de santé, bâtiments résidentiels et sites industriels.",
    highlights:
      "Nos installations permettent de surveiller les zones sensibles afin de prévenir les actes malveillants et faciliter l'exploitation des systèmes de sécurité.",
    solutions: [
      "Caméras analogiques et IP.",
      "Caméras dômes, bullet et PTZ.",
      "Enregistreurs DVR et NVR.",
      "Vidéosurveillance à distance sur smartphone et ordinateur.",
      "Détection intelligente et analyse vidéo.",
      "Solutions de stockage et d'enregistrement redondant.",
      "Liaisons de transmission filaires, fibre optique et sans fil.",
    ],
    prestations:
      "Étude, installation, configuration, mise en service et maintenance.",
    iconName: "Camera",
  },
  {
    num: 2,
    slug: "systemes-anti-intrusion",
    title: "Systèmes anti-intrusion",
    smallDescription: "Anticipez les intrusions et sécurisez vos espaces.",
    description:
      "DOMTIC conçoit et installe des systèmes de détection d'intrusion permettant de détecter toute tentative d'accès non autorisé et de déclencher les alertes nécessaires.",
    solutions: [
      "Centrales d'alarme filaires et sans fil.",
      "Détecteurs de mouvement et d'ouverture.",
      "Détecteurs extérieurs et protection périmétrique.",
      "Sirènes intérieures et extérieures.",
      "Claviers de commande et badges.",
      "Transmission des alertes à distance.",
      "Pilotage et supervision depuis smartphone.",
    ],
    iconName: "ShieldAlert",
  },
  {
    num: 3,
    slug: "reseaux-informatiques",
    title: "Réseaux informatiques",
    smallDescription: "Une infrastructure réseau performante et évolutive.",
    description:
      "Nous réalisons des infrastructures de communication permettant d'assurer la connectivité, la disponibilité et la performance des équipements informatiques et des systèmes de sécurité.",
    solutions: [
      "Câblage informatique et réseaux VDI.",
      "Réseaux LAN et Wi-Fi professionnels.",
      "Baies informatiques et brassage.",
      "Fibre optique et liaisons inter-bâtiments.",
      "Switches et équipements réseau.",
      "Solutions Wi-Fi pour hôtels et établissements professionnels.",
    ],
    iconName: "Network",
  },
  {
    num: 4,
    slug: "controle-dacces",
    title: "Contrôle d'accès",
    smallDescription:
      "Maîtrisez les accès à vos locaux et sécurisez vos zones sensibles.",
    description:
      "DOMTIC met en place des systèmes de contrôle d'accès permettant de gérer, autoriser et superviser les entrées et sorties des personnes au sein de vos infrastructures.",
    solutions: [
      "Lecteurs biométriques et empreintes digitales.",
      "Lecteurs de badges RFID et cartes.",
      "Contrôle d'accès par code PIN.",
      "Serrures électromagnétiques et gâches électriques.",
      "Tourniquets et tripodes.",
      "Barrières levantes.",
      "Gestion centralisée des accès.",
      "Historique et traçabilité des passages.",
    ],
    iconName: "KeyRound",
  },
  {
    num: 5,
    slug: "detection-incendie",
    title: "Détection incendie",
    smallDescription:
      "Détecter rapidement pour protéger les personnes et les biens.",
    description:
      "DOMTIC réalise des installations de détection incendie destinées à identifier les départs de feu et à déclencher les dispositifs d'alarme et de sécurité associés.",
    highlights:
      "Nous proposons des solutions adaptées à la nature, à la superficie et aux contraintes de chaque bâtiment.",
    solutions: [
      "Systèmes conventionnels.",
      "Systèmes adressables.",
      "Centrales de détection incendie.",
      "Détecteurs de fumée et de chaleur.",
      "Détecteurs multicritères.",
      "Détecteurs linéaires et détection de gaz.",
      "Détecteurs de flamme infrarouge et ultraviolet (IR et UV).",
      "Déclencheurs manuels.",
      "Diffuseurs sonores et lumineux.",
      "Modules d'entrées/sorties et interfaces techniques.",
      "Supervision et report d'alarmes.",
    ],
    prestations:
      "Étude, dimensionnement, installation, programmation, essais et maintenance.",
    iconName: "Flame",
  },
  {
    num: 6,
    slug: "desenfumage-et-asservissement",
    title: "Désenfumage et asservissement",
    smallDescription:
      "Maîtriser les fumées pour faciliter l'évacuation et l'intervention des secours.",
    description:
      "Nos installations permettent de coordonner les équipements de désenfumage et les dispositifs de sécurité conformément à la conception du système de sécurité incendie.",
    solutions: [
      "Volets et clapets de désenfumage.",
      "Coffrets et centrales de commande.",
      "Asservissement des volets et ouvrants.",
      "Commande des ventilateurs de désenfumage.",
      "Mise en surpression des cages d'escalier.",
      "Interfaces avec les systèmes de détection incendie.",
      "Scénarios de mise en sécurité et matrices de cause à effet.",
    ],
    iconName: "Wind",
  },
  {
    num: 7,
    slug: "distribution-tv-collective",
    title: "Distribution TV collective",
    smallDescription:
      "Une distribution TV centralisée pour tous les logements.",
    description:
      "DOMTIC conçoit et installe des systèmes de réception et de distribution de signaux TV par satellite pour les immeubles résidentiels, hôtels et ensembles immobiliers.",
    highlights:
      "Ces solutions permettent de centraliser la réception satellite et de distribuer les signaux vers plusieurs appartements à travers une infrastructure organisée.",
    solutions: [
      "Installation de paraboles collectives.",
      "Multiswitch et amplificateurs.",
      "Distribution TV par câblage coaxial.",
      "Réception de plusieurs satellites.",
      "Étude et dimensionnement des réseaux de distribution.",
    ],
    iconName: "Tv",
  },
  {
    num: 8,
    slug: "pointage-et-gestion-du-temps",
    title: "Pointage et gestion du temps",
    smallDescription:
      "Optimisez la gestion des présences et du temps de travail.",
    description:
      "DOMTIC propose des solutions de pointage et de gestion du temps permettant aux entreprises de suivre les présences, les retards, les absences et les horaires de leurs collaborateurs.",
    highlights:
      "Nos systèmes facilitent le suivi des ressources humaines et améliorent la fiabilité des données de présence.",
    solutions: [
      "Pointeuses biométriques.",
      "Contrôleur de ronde.",
      "Identification par empreinte digitale.",
      "Reconnaissance faciale.",
      "Pointage par badge RFID.",
      "Gestion des horaires et des équipes.",
      "Suivi des retards et absences.",
      "Gestion des heures supplémentaires.",
      "Logiciels de gestion et rapports de présence.",
      "Exportation des données pour la gestion RH.",
    ],
    iconName: "Clock",
  },
];
