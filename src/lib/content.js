// Données structurées du portfolio.
// Centralisées ici pour séparer le contenu (éditorial) de la présentation (JSX).

export const hero = {
  name: "Bruno Belorgey",
  title: "Développeur Full Stack JavaScript",
  subtitle: "Angular · Node.js · React · IA augmenté (Claude Code)",
  tagline: "7 ans en production · 12 APIs intégrées · 300 contrats/mois",
};

export const projects = [
  {
    id: "cv-generator",
    title: "Générateur de CV ciblé & Lettre de motivation",
    description:
      "Application React qui analyse une offre d'emploi et génère un CV reformulé + lettre de motivation personnalisée via l'API Anthropic. Backend serverless sécurisé, rate limiting, déploiement CI/CD automatique.",
    stack: ["React", "API Anthropic", "Vercel Serverless", "CI/CD"],
    live: "https://cv-generator-peach.vercel.app",
    github: "https://github.com/bbelorgey/cv-generator",
    badge: "En production",
    featured: true,
  },
  {
    id: "easy-bike",
    title: "Easy Bike — Stations VélÔToulouse en temps réel",
    description:
      "Application React affichant l'état des stations de vélos en temps réel. Projet de formation Wild Code School 2018.",
    stack: ["React", "API JCDecaux", "Google Maps"],
    live: null,
    github: "https://github.com/bbelorgey/toulouse-0918-js-easybike",
    badge: "Projet formation",
  },
  {
    id: "portfolio",
    title: "Ce portfolio",
    description:
      "Site portfolio construit en Next.js, déployé sur Vercel avec CI/CD GitHub automatique.",
    stack: ["Next.js", "Tailwind", "Vercel"],
    live: null,
    github: "https://github.com/bbelorgey/portfolio",
    badge: "Open source",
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
  cdi: "Disponible pour un poste de développeur Full Stack JS dans une équipe à taille humaine. Mobilité nationale.",
  freelance:
    "Disponible pour des missions : maintenance évolutive, intégration API, développement augmenté IA. Télétravail ou déplacement selon mission.",
  email: "bruno.belorgey@laposte.net",
  linkedin: "https://linkedin.com/in/brunobelorgey",
  linkedinLabel: "linkedin.com/in/brunobelorgey",
  github: "https://github.com/bbelorgey",
  githubLabel: "github.com/bbelorgey",
};
