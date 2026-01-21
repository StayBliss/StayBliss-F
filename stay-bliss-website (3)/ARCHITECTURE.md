# 🏗️ Architecture du Site Stay Bliss

## Vue d'ensemble

Le site Stay Bliss est construit comme une **application one-page** (une seule page) avec **navigation par ancres**. Toutes les sections sont chargées sur la même page pour une expérience utilisateur fluide.

---

## 📄 Structure du Site (Page Unique)

### `/app/page.tsx` - LA PAGE PRINCIPALE

C'est **le cœur du site**. Cette page unique contient toutes les sections :

```typescript
export default function HomePage() {
  return (
    <div className="min-h-screen">
      <HeroSection />           {/* Section d'accueil */}
      <AboutSection />          {/* À propos */}
      <ConciergerieSection />   {/* Pôle Conciergerie */}
      <ITSolutionsSection />    {/* Pôle IT */}
      <TestimonialsSection />   {/* Témoignages */}
      <ContactSection />        {/* Contact */}
    </div>
  )
}
```

**Toutes les sections sont sur UNE SEULE PAGE** = Pas de rechargement, navigation fluide !

---

## 🧩 Les Sections Principales

### 1. Hero Section (`components/sections/hero-section.tsx`)

**Ce qui s'affiche :**
- Grande image de fond plein écran
- Titre principal "Stay Bliss"
- Sous-titre accrocheur
- 2 boutons d'action (Conciergerie / IT Solutions)
- Animation de scroll vers le bas

**Ancre de navigation :** `#accueil`

---

### 2. About Section (`components/sections/about-section.tsx`)

**Ce qui s'affiche :**
- Présentation des deux pôles d'activité
- 4 cartes avec icônes :
  - Conciergerie Premium
  - Solutions IT Sur Mesure
  - Excellence & Fiabilité
  - Équipe Experte

**Pas d'ancre** (section informative)

---

### 3. Conciergerie Section (`components/sections/conciergerie-section.tsx`)

**Ce qui s'affiche :**
- Image démonstrative du service
- 3 packs tarifaires :
  - Pack Essentiel (199€/mois)
  - Pack Premium (349€/mois) ⭐ POPULAIRE
  - Pack Excellence (549€/mois)
- Chaque pack a :
  - Liste des fonctionnalités
  - Bouton "Choisir ce pack"
- Statistiques (500+ biens gérés, 98% satisfaction, +35% revenus)

**Ancre de navigation :** `#conciergerie`

**Personnalisation :**
```typescript
const packs = [
  {
    name: 'Pack Essentiel',
    price: '199€',  // ← Modifiez ici
    period: '/mois',
    features: [...] // ← Ajoutez/supprimez des fonctionnalités
  }
]
```

---

### 4. IT Solutions Section (`components/sections/it-solutions-section.tsx`)

**Ce qui s'affiche :**
- Image démonstrative des services IT
- 6 cartes de services :
  - Développement Web
  - Applications Mobiles
  - Cloud & DevOps
  - Bases de Données
  - SEO & Marketing Digital
  - UI/UX Design
- **2 onglets interactifs :**
  - 📁 **Nos Projets** → Gestion du portfolio
  - 💰 **Devis Rapide** → Générateur de devis

**Ancre de navigation :** `#it-solutions`

#### Sous-composant : Projects Manager (`components/it/projects-manager.tsx`)

**Fonctionnalités :**
- ✅ **Ajouter** des projets IT
- ✅ **Modifier** les projets existants
- ✅ **Supprimer** des projets
- ✅ Afficher l'image, les technologies, l'URL

**Stockage :** `localStorage` → clé `staybliss_projects`

**Structure de données :**
```typescript
interface Project {
  id: string
  title: string
  description: string
  technologies: string
  imageUrl: string
  projectUrl: string
  date: string
}
```

#### Sous-composant : Quote Generator (`components/it/quote-generator.tsx`)

**Fonctionnalités :**
- ✅ Formulaire client (nom, email, type de projet)
- ✅ Sélection de services avec prix
- ✅ Calcul automatique du total HT/TTC
- ✅ Génération et téléchargement du devis (fichier .txt)

**Services disponibles :**
```typescript
const services = [
  { id: 'web', name: 'Site web vitrine', price: 2500 },
  { id: 'ecommerce', name: 'Site e-commerce', price: 5000 },
  { id: 'webapp', name: 'Application web', price: 8000 },
  // ... autres services
]
```

**Personnalisation :** Modifiez les prix directement dans le tableau `services`

---

### 5. Testimonials Section (`components/sections/testimonials-section.tsx`)

**Ce qui s'affiche :**
- Boutons de filtrage : Tous / Conciergerie / IT
- Bouton "Ajouter un témoignage"
- Grille de cartes de témoignages avec :
  - Nom du client
  - Entreprise
  - Note (étoiles)
  - Commentaire
  - Type de service (badge)
  - Date
  - Bouton supprimer

**Ancre de navigation :** `#temoignages`

**Stockage :** `localStorage` → clé `staybliss_testimonials`

**Structure de données :**
```typescript
interface Testimonial {
  id: string
  name: string
  company: string
  service: 'conciergerie' | 'it'
  rating: number (1-5)
  comment: string
  date: string
}
```

---

### 6. Contact Section (`components/sections/contact-section.tsx`)

**Ce qui s'affiche :**
- **Formulaire de contact :**
  - Nom complet
  - Email
  - Téléphone
  - Service souhaité (dropdown)
  - Sujet
  - Message
  - Bouton "Envoyer"
- **Coordonnées de l'entreprise :**
  - Email : contact@staybliss.com
  - Téléphone : +33 1 23 45 67 89
  - Adresse : Paris, France
- **Horaires d'ouverture**

**Ancre de navigation :** `#contact`

**Note :** Le formulaire affiche une notification toast, mais n'envoie pas réellement d'email (à configurer avec un service comme SendGrid, Resend, etc.)

---

## 🧭 Navigation

### Header (`components/layout/header.tsx`)

**Desktop :**
- Logo "Stay Bliss" (cliquable → retour en haut)
- Menu horizontal : Accueil, Conciergerie, IT Solutions, Témoignages, Contact
- Bouton CTA "Demander un devis"

**Mobile :**
- Logo
- Icône hamburger
- Menu slide-in avec tous les liens

**Navigation par ancres :**
```typescript
const navigation = [
  { name: 'Accueil', href: '#accueil' },
  { name: 'Conciergerie', href: '#conciergerie' },
  { name: 'IT Solutions', href: '#it-solutions' },
  { name: 'Témoignages', href: '#temoignages' },
  { name: 'Contact', href: '#contact' },
]
```

**Scroll fluide activé** via CSS :
```css
html {
  scroll-behavior: smooth;
}
```

---

### Footer (`components/layout/footer.tsx`)

**4 colonnes :**
1. **À propos** - Logo et description
2. **Conciergerie** - Liens rapides
3. **IT Solutions** - Liens rapides
4. **Contact** - Coordonnées et icônes

**Copyright dynamique** avec année actuelle

---

## 🎨 Système de Design

### Thème (`app/globals.css`)

**Couleurs principales :**
```css
:root {
  --color-primary: oklch(0.18 0 0);      /* Noir élégant */
  --color-accent: oklch(0.68 0.19 35);   /* Orange chaleureux */
  --color-background: oklch(1 0 0);      /* Blanc pur */
  --color-muted: oklch(0.96 0.005 85);   /* Gris très clair */
}
```

**Typographie :**
- **Titres** : Playfair Display (serif, élégant)
- **Texte** : Inter (sans-serif, moderne)

**Espacements et bordures :**
- Radius par défaut : 0.5rem
- Container : max-width avec padding responsive

---

## 💾 Gestion des Données (localStorage)

### Pourquoi localStorage ?

✅ **Avantages :**
- Pas besoin de base de données
- Fonctionne instantanément
- Pas de configuration serveur
- Données persistantes dans le navigateur

❌ **Limites :**
- Données stockées localement uniquement
- Limite de ~5-10 MB
- Supprimées si cache nettoyé

### Clés utilisées :

```typescript
// Projets IT
localStorage.getItem('staybliss_projects')
localStorage.setItem('staybliss_projects', JSON.stringify(projects))

// Témoignages
localStorage.getItem('staybliss_testimonials')
localStorage.setItem('staybliss_testimonials', JSON.stringify(testimonials))
```

### Migration vers une vraie base de données

Pour évoluer vers une vraie DB (Supabase, MongoDB, etc.), il suffit de remplacer :

```typescript
// Au lieu de
const projects = JSON.parse(localStorage.getItem('staybliss_projects') || '[]')

// Faire
const projects = await fetchProjectsFromDatabase()
```

---

## 📱 Responsive Design

Le site est **100% responsive** avec breakpoints :

- **Mobile** : < 768px
  - Menu hamburger
  - Grilles en 1 colonne
  - Espacement réduit

- **Tablet** : 768px - 1024px
  - Grilles en 2 colonnes
  - Menu visible

- **Desktop** : > 1024px
  - Grilles en 3-4 colonnes
  - Espacement complet

**Classes Tailwind utilisées :**
```typescript
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
```

---

## 🚀 Performance

### Optimisations intégrées :

✅ **Images :**
- Attribut `loading="lazy"` automatique
- Format WebP recommandé
- Placeholders avec placehold.co

✅ **Code :**
- Code splitting automatique (Next.js)
- Tree shaking des imports
- Minification en production

✅ **Fonts :**
- Google Fonts optimisées via Next.js
- Chargement asynchrone

✅ **CSS :**
- Tailwind CSS v4 (ultra-rapide)
- Purge automatique des classes inutilisées
- CSS moderne avec variables natives

---

## 🔒 Sécurité

### Bonnes pratiques implémentées :

✅ **Formulaires :**
- Validation HTML5 (`required`, `type="email"`)
- Sanitization recommandée côté serveur (à implémenter)

✅ **XSS Protection :**
- React échappe automatiquement les données
- Pas de `dangerouslySetInnerHTML`

✅ **HTTPS :**
- Forcé automatiquement sur Vercel/Netlify

⚠️ **À faire pour la production :**
- Ajouter rate limiting sur le formulaire
- Implémenter CAPTCHA (contre spam)
- Configurer CSP headers

---

## 🛠️ Extensibilité

### Ajouter une nouvelle section :

1. **Créer le composant :**
```typescript
// components/sections/nouvelle-section.tsx
export function NouvelleSection() {
  return (
    <section id="nouvelle" className="py-20">
      {/* Votre contenu */}
    </section>
  )
}
```

2. **Importer dans page.tsx :**
```typescript
import { NouvelleSection } from '@/components/sections/nouvelle-section'

export default function HomePage() {
  return (
    <div>
      {/* ... autres sections ... */}
      <NouvelleSection />
    </div>
  )
}
```

3. **Ajouter au menu (header.tsx) :**
```typescript
const navigation = [
  // ... liens existants ...
  { name: 'Nouvelle', href: '#nouvelle' },
]
```

---

## 📊 Structure des Dossiers

```
stay-bliss/
│
├── app/                      # Next.js App Router
│   ├── layout.tsx           # ← Layout global (Header + Footer)
│   ├── page.tsx             # ← PAGE PRINCIPALE (tout est ici !)
│   └── globals.css          # ← Thème et styles globaux
│
├── components/
│   ├── layout/
│   │   ├── header.tsx       # ← Navigation
│   │   └── footer.tsx       # ← Pied de page
│   │
│   ├── sections/            # ← TOUTES LES SECTIONS DU SITE
│   │   ├── hero-section.tsx
│   │   ├── about-section.tsx
│   │   ├── conciergerie-section.tsx
│   │   ├── it-solutions-section.tsx
│   │   ├── testimonials-section.tsx
│   │   └── contact-section.tsx
│   │
│   ├── it/                  # ← Composants spécifiques IT
│   │   ├── projects-manager.tsx
│   │   └── quote-generator.tsx
│   │
│   └── ui/                  # ← Composants UI réutilisables (shadcn)
│       ├── button.tsx
│       ├── card.tsx
│       ├── dialog.tsx
│       ├── input.tsx
│       ├── tabs.tsx
│       └── ... (40+ composants)
│
├── lib/
│   └── utils.ts             # ← Fonction cn() pour classes CSS
│
├── hooks/
│   └── use-toast.ts         # ← Hook pour notifications
│
├── public/                  # ← Images et assets statiques
│   └── (ajoutez vos images ici)
│
├── package.json
├── tsconfig.json
├── next.config.js
├── postcss.config.mjs
├── README.md
├── GUIDE_DEMARRAGE.md
└── ARCHITECTURE.md          # ← Ce fichier !
```

---

## 🎯 Résumé : Comment tout fonctionne ensemble

1. **L'utilisateur visite le site** → Charge `/app/page.tsx`
2. **page.tsx** → Affiche toutes les sections une par une
3. **Header** → Liens d'ancre pour naviguer entre sections
4. **Sections** → Affichent le contenu (certaines avec localStorage)
5. **Footer** → Informations de contact et liens
6. **Scroll fluide** → Navigation agréable entre sections

**C'est une Single Page Application (SPA)** avec Next.js et React, 100% fonctionnelle sans backend !

---

**Questions sur l'architecture ?** Consultez le README.md ou le GUIDE_DEMARRAGE.md !
