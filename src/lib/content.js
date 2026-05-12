// Données structurées du portfolio.
// Centralisées ici pour séparer le contenu (éditorial) de la présentation (JSX).

export const hero = {
  name: "Bruno Belorgey",
  title: "Développeur Freelance Full Stack JavaScript",
  subtitle: "Angular · Node.js · React · IA augmenté (Claude Code)",
  tagline: "7 ans en production · 12 APIs intégrées · 300 contrats/mois",
  availability: "Disponible maintenant",
  remote: "Full remote · France",
};

export const missions = [
  {
    id: "api",
    title: "Intégration API & tunnel de souscription",
    description:
      "Connexion à des APIs partenaires (REST, SOAP), tunnel devis → souscription → signature électronique. Livraison production avec gestion d'erreurs, retry, et documentation.",
    deliverable: "1–3 semaines",
  },
  {
    id: "outil-metier",
    title: "Outil métier React / Angular",
    description:
      "Interface backoffice ou CRM sur mesure : composants réutilisables, formulaires complexes, gestion de rôles, exports. Architecture maintenable sur le long terme.",
    deliverable: "2–6 semaines",
  },
  {
    id: "automatisation",
    title: "Automatisation & scraping",
    description:
      "Robots Puppeteer, tâches planifiées, pipelines AWS SQS/S3. J'automatise les processus manuels répétitifs qui coûtent du temps à vos équipes opérationnelles.",
    deliverable: "3–10 jours",
  },
  {
    id: "ia",
    title: "Développement augmenté IA",
    description:
      "En production avec Claude Code depuis 2024 — livraison 2-3× plus rapide, qualité code maintenue. Idéal pour les sprints courts, MVPs ou équipes en sous-effectif.",
    deliverable: "Sur devis",
  },
];

export const projects = [
  {
    id: "guerir",
    title: "Retrouver le Calme — Cohérence cardiaque",
    description:
      "PWA installable sans app store : programme de cohérence cardiaque 28 jours avec exercices guidés et sons. Fonctionne 100% hors-ligne via Service Worker. Architecture vanilla JS — zéro dépendance, bundle < 50 Ko.",
    stack: ["PWA", "Service Worker", "HTML/CSS/JS", "Vercel"],
    live: "https://guerir.vercel.app",
    github: "https://github.com/bbelorgey/guerir",
    badge: "En production",
    featured: true,
  },
  {
    id: "easybike",
    title: "EasyBike — Vélos libres en temps réel",
    description:
      "Webapp cartographique temps réel : stations de vélos en libre-service sur plusieurs villes françaises. Zustand + React Query pour le state et cache, Leaflet avec clustering. Ville paramétrable par URL query string.",
    stack: ["React", "TypeScript", "Leaflet", "Zustand", "React Query", "Tailwind"],
    live: "https://easybike.vercel.app/?city=amiens",
    github: "https://github.com/bbelorgey/easybike",
    badge: "En production",
  },
  {
    id: "calcimmo",
    title: "CalcImmo — Simulateur de prêt immobilier",
    description:
      "Trois outils en un : mensualités, durée optimale et capacité d'achat. Architecture Redux Toolkit, formulaires interactifs avec sliders, calculs d'amortissement complets incluant le prêt à taux zéro.",
    stack: ["React", "Redux Toolkit", "Vite", "SCSS", "React Router"],
    live: "https://dispofireact.vercel.app",
    github: "https://github.com/bbelorgey/dispofireact",
    badge: "En production",
  },
  {
    id: "cv-generator-form",
    title: "CV Generator — Stepper Angular 21",
    description:
      "Formulaire Angular 21 en 4 étapes connecté à une API de génération IA. FormArray dynamique, validation croisée de dates, Angular Signals pour le state cross-composants, aperçu temps réel du CV pendant la saisie.",
    stack: ["Angular 21", "TypeScript", "Signals", "Reactive Forms", "Tailwind"],
    live: "https://cv-generator-form.vercel.app/step1",
    github: "https://github.com/bbelorgey/cv-generator-form",
    badge: "En production",
  },
];

export const experience = {
  company: "DISPOFI",
  period: "Fév. 2019 → Mars 2026",
  location: "Toulouse",
  role: "Développeur Full Stack",
  context: "Courtier digital assurance",
  metrics: [
    { value: "7 ans", label: "JavaScript" },
    { value: "12", label: "APIs partenaires" },
    { value: "41", label: "produits assurance" },
    { value: "300", label: "contrats / mois" },
    { value: "12", label: "robots Puppeteer" },
  ],
  bullets: [
    "Intégration et maintenance de 12 APIs assureurs (tarification + souscription)",
    "Tunnel de souscription complet : devis → signature électronique (Yousign) → upload",
    "CRM interne Angular 15 / Node.js — équipe de 10 commerciaux",
    "Adoption de Claude Code pour le développement augmenté en production",
  ],
  cvPdf: "/CV_Bruno_Belorgey.pdf",
};

export const atypicalPath = [
  { year: "1990", label: "Analyste programmeur" },
  { year: "1998-2008", label: "Vidéaste intermittent" },
  { year: "2009", label: "Développeur web" },
  { year: "2019", label: "Full Stack JS" },
  { year: "2024", label: "IA augmenté" },
];

export const atypicalConclusion =
  "Un parcours qui donne une vraie vision produit et utilisateur.";

export const stack = {
  Frontend: ["Angular", "React", "Next.js", "HTML5", "SCSS"],
  Backend: ["Node.js", "REST", "SOAP", "Puppeteer", "AWS S3/SQS"],
  Outils: ["Git", "MongoDB", "MySQL", "Claude Code", "Yousign"],
};

export const contact = {
  intro:
    "Une intégration API à réaliser, un outil métier à construire ou un sprint à accélérer ? Parlons-en.",
  responseTime: "Réponse sous 24h · Disponible maintenant",
  cdi: "Ouvert à un poste Full Stack JS dans une équipe produit à taille humaine. Mobilité nationale.",
  freelance:
    "Missions : intégration API, outil métier React/Angular, automatisation, dev augmenté IA. Full remote ou déplacement.",
  email: "bruno.belorgey@laposte.net",
  linkedin: "https://linkedin.com/in/brunobelorgey",
  linkedinLabel: "linkedin.com/in/brunobelorgey",
  github: "https://github.com/bbelorgey",
  githubLabel: "github.com/bbelorgey",
};
