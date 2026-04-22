# Portfolio — Bruno Belorgey

Site portfolio personnel (une page, scroll vertical) visant à la fois des recruteurs CDI et des clients freelance. Construit avec Next.js (App Router) et Tailwind v4, déployé sur Vercel avec CI/CD GitHub automatique.

## Stack

- **Framework** : Next.js 16 (App Router, React 19)
- **Style** : Tailwind CSS v4 (tokens palette définis dans `src/app/globals.css` via `@theme`)
- **Police** : Inter via `next/font/google`
- **Hébergement** : Vercel
- **Langue** : français (lang="fr", commentaires en français)

## Arborescence

```
src/
├── app/
│   ├── layout.js        — metadata SEO + fonts + <html lang="fr">
│   ├── page.js          — compose les sections
│   └── globals.css      — palette + base styles
├── components/          — une section = un composant
│   ├── Hero.jsx
│   ├── Projects.jsx, ProjectCard.jsx
│   ├── Experience.jsx
│   ├── Stack.jsx
│   ├── Contact.jsx
│   ├── Separator.jsx    — ○───●───○
│   └── Footer.jsx
└── lib/
    └── content.js       — données structurées (projets, métriques, tags)
public/
└── CV_Bruno_Belorgey.pdf — CV téléchargeable depuis la section Expérience
```

**Règle de contribution** : pour modifier un texte, un projet ou une métrique, éditer **uniquement** `src/lib/content.js`. Les composants JSX n'ont pas à être touchés.

## Développement local

```bash
npm install
npm run dev       # http://localhost:3000
npm run lint
npm run build     # build de production
npm start         # lance le build de prod localement
```

## Déploiement Vercel

### Premier déploiement

1. Pousser le repo sur GitHub (`bbelorgey/portfolio`).
2. Sur [vercel.com/new](https://vercel.com/new), importer le repo.
3. Vercel détecte Next.js automatiquement — aucun réglage à changer.
4. Valider. Le site est en ligne sous `https://portfolio-<hash>.vercel.app`.

### Déploiements suivants

Chaque `git push` sur `main` redéploie en production. Chaque push sur une autre branche crée un déploiement de preview avec une URL dédiée.

### Ajouter un nom de domaine custom

1. Dans le projet Vercel → **Settings → Domains**.
2. Saisir le domaine (ex. `bruno-belorgey.fr`).
3. Chez le registrar, pointer le DNS selon les instructions de Vercel :
   - Pour l'apex : enregistrement `A` vers `76.76.21.21`
   - Pour `www` : enregistrement `CNAME` vers `cname.vercel-dns.com`
4. Vercel provisionne automatiquement le certificat TLS.

## Palette

| Rôle         | Hex       | Usage                              |
| ------------ | --------- | ---------------------------------- |
| Bleu profond | `#1e3a5f` | Titres, boutons primaires          |
| Cobalt       | `#0050ad` | Liens, accents secondaires         |
| Orange       | `#b45309` | Badge "En production", freelance   |
| Ink          | `#0f172a` | Texte principal                    |
| Muted        | `#475569` | Texte secondaire                   |
| Hairline     | `#e2e8f0` | Bordures cartes                    |

## Objectifs qualité

- Score Lighthouse > 90 (perf, a11y, SEO, best practices)
- Responsive mobile prioritaire
- Pas d'animation lourde au chargement
- `lang="fr"`, metadata Open Graph, focus visible accessible
