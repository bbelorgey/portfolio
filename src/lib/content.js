// Données structurées du portfolio.
// Centralisées ici pour séparer le contenu (éditorial) de la présentation (JSX).

export const hero = {
  name: "Bruno Belorgey",
  title: "Développeur Full Stack · Intégrateur API & outils métier",
  subtitle: "Angular · Node.js · React · IA augmenté (Claude Code)",
  tagline: "7 ans en production · 12 APIs intégrées · Spécialiste intégration",
  availability: "Disponible maintenant",
  remote: "Full remote · France",
};

export const manifesto = {
  headline: "Je code pour des organisations qui construisent quelque chose de réel.",
  lines: [
    "Pas pour grossir des métriques. Pour des outils qui durent — maintenables par des équipes sans DSI, sur des budgets serrés.",
    "Après 10 ans de création audiovisuelle et 7 ans en production technique, je sais que la tech est un levier, pas une fin.",
    "Je travaille prioritairement avec des structures ESS, des collectivités, des organisations civic tech et culturelles.",
  ],
};

export const missions = [
  {
    id: "api",
    title: "Intégration API & workflow métier",
    description:
      "Connexion à des APIs partenaires (REST, SOAP), construction de workflows métier de bout en bout. Livraison production avec gestion d'erreurs, retry, et documentation.",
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
    title: "Guérir — Cohérence cardiaque",
    description:
      "Programme guidé de cohérence cardiaque en 28 jours. PWA installable sans app store, fonctionne 100% hors-ligne via Service Worker. Zéro coût serveur — déployable par n'importe quelle association de santé mentale ou de bien-être sans infrastructure technique.",
    stack: ["PWA", "Service Worker", "HTML/CSS/JS", "Vercel"],
    live: "https://guerir.vercel.app",
    github: "https://github.com/bbelorgey/guerir",
    badge: "En production",
    impact: "Santé mentale · Civic tech",
    featured: true,
  },
  {
    id: "easybike",
    title: "EasyBike — Mobilité douce en temps réel",
    description:
      "Visualisation en temps réel des stations de vélos en libre-service. Outil de compréhension des flux de mobilité douce à l'échelle d'une ville — paramétrable par URL pour n'importe quel réseau de transport ou collectivité.",
    stack: ["React", "TypeScript", "Leaflet", "Zustand", "React Query", "Tailwind"],
    live: "https://easybike.vercel.app/?city=amiens",
    github: "https://github.com/bbelorgey/easybike",
    badge: "En production",
    impact: "Mobilité douce · Collectivités",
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
  {
    id: "sante-plus",
    title: "Santé+ — Comparateur mutuelles",
    description:
      "Recréation from scratch d'un comparateur d'assurance santé en 4 étapes : composition du foyer, profil des membres, besoins de couverture, affichage des offres. Angular 17 standalone, Angular Signals pour le state, API publique geo.api.gouv.fr pour l'autocomplete ville — zéro backend propriétaire. 12 assureurs mockés avec filtre et tri.",
    stack: ["Angular 17", "TypeScript", "Signals", "Tailwind CSS", "Standalone"],
    live: "https://comparateur-iota-sooty.vercel.app/",
    github: "https://github.com/bbelorgey/comparateur",
    badge: "En production",
  },
];

export const experience = {
  company: "DISPOFI",
  period: "Fév. 2019 → Mars 2026",
  location: "Toulouse",
  role: "Développeur Full Stack",
  context: "Courtier digital — plateforme de souscription multi-marques",
  narrative:
    "Pendant 7 ans, j'ai développé et maintenu l'ensemble de la plateforme technique de DISPOFI en équipe resserrée de 4 développeurs : 4 applications Angular (CRM interne, 9 comparateurs publics, espace client, backoffice), 12 modules d'intégration partenaires (REST et SOAP), 12 agents Puppeteer d'automatisation, et une architecture de messaging AWS SQS FIFO. Du front-end au pipeline de données, en passant par la signature électronique (Yousign), la génération de documents PDF et l'envoi de courriers recommandés dématérialisés (MySendingBox), j'ai couvert l'intégralité du périmètre applicatif avec une responsabilité de bout en bout.",
  metrics: [
    { value: "7 ans", label: "JavaScript en prod" },
    { value: "12", label: "APIs intégrées" },
    { value: "4", label: "applications Angular" },
    { value: "12", label: "robots Puppeteer" },
    { value: "8+", label: "services tiers" },
  ],
  bullets: [
    "Intégration et maintenance de 12 APIs partenaires : modules de tarification et de souscription (REST + SOAP)",
    "Workflow complet de signature électronique : de la création du devis à la transmission des documents signés",
    "CRM interne Angular 15 / Node.js — outil de vente quotidien pour 12 commerciaux et 3 gestionnaires",
    "Architecture messaging event-driven : AWS SQS FIFO + Dead Letter Queues",
    "Adoption de Claude Code en production depuis 2024 — livraison 2-3× plus rapide",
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

export const atypicalNarrative =
  "10 ans de création audiovisuelle avant le code. Ce n'est pas un détour — c'est ce qui me donne une lecture produit et utilisateur que les ingénieurs purs n'ont pas. Je construis des interfaces pour des humains, pas pour des specs.";

export const atypicalConclusion =
  "Un parcours qui donne une vraie vision produit et utilisateur.";

export const stack = {
  Frontend: ["Angular", "React", "Next.js", "TypeScript", "HTML5", "SCSS"],
  Backend: ["Node.js", "REST", "SOAP", "Puppeteer", "AWS S3/SQS"],
  Outils: ["Git", "MongoDB", "MySQL", "Claude Code", "Yousign"],
};

export const contact = {
  intro:
    "Une intégration API à réaliser, un outil métier à construire ou un sprint à accélérer ? Parlons-en.",
  responseTime: "Réponse sous 24h · Disponible maintenant",
  tjm: "à partir de 500 €/jour",
  freelance:
    "Missions : intégration API, outil métier React/Angular, automatisation, développement augmenté IA. Full remote ou déplacement ponctuel.",
  impact:
    "Je travaille prioritairement avec des structures ESS, des collectivités, des associations, et des équipes civic tech ou culturelles. Si votre projet a un impact réel sur des gens réels, écrivez-moi.",
  email: "bruno.belorgey@laposte.net",
  linkedin: "https://linkedin.com/in/brunobelorgey",
  linkedinLabel: "linkedin.com/in/brunobelorgey",
  github: "https://github.com/bbelorgey",
  githubLabel: "github.com/bbelorgey",
};
