# 🚀 Guide de Démarrage Rapide - Stay Bliss

## ✅ Test Immédiat (Sans installation)

Votre site fonctionne **déjà** ! Il est visible dans la preview v0. 

### Pour tester toutes les fonctionnalités :

1. **Section Conciergerie** 
   - Cliquez sur "Conciergerie" dans le menu
   - Consultez les 3 packs tarifaires
   - Choisissez un pack avec le bouton "Choisir ce pack"

2. **Section IT Solutions**
   - Cliquez sur "IT Solutions" dans le menu
   - **Onglet "Nos Projets"** : Ajoutez vos réalisations
   - **Onglet "Devis Rapide"** : Générez un devis en ligne

3. **Section Témoignages**
   - Cliquez sur "Témoignages" dans le menu
   - Ajoutez des avis clients pour Conciergerie ou IT
   - Filtrez par type de service

4. **Formulaire de Contact**
   - Remplissez le formulaire
   - Recevez une confirmation

---

## 💻 Installation sur votre ordinateur

### Étape 1 : Télécharger le projet

**Méthode A : Via GitHub (Recommandé)**
```bash
# Si vous avez Git installé
git clone [votre-url-github]
cd stay-bliss
```

**Méthode B : Téléchargement ZIP**
1. Cliquez sur le bouton "Download ZIP" dans v0
2. Extrayez le fichier ZIP
3. Ouvrez le dossier dans votre terminal

### Étape 2 : Installer Node.js

Si Node.js n'est pas installé :
1. Allez sur https://nodejs.org
2. Téléchargez la version LTS (Long Term Support)
3. Installez en suivant les instructions
4. Vérifiez l'installation :
   ```bash
   node --version
   npm --version
   ```

### Étape 3 : Installer les dépendances

```bash
npm install
```

Cela va installer tous les packages nécessaires (Next.js, React, Tailwind, etc.)

### Étape 4 : Lancer le serveur

```bash
npm run dev
```

### Étape 5 : Ouvrir dans le navigateur

Ouvrez http://localhost:3000 dans votre navigateur préféré.

**Votre site est maintenant accessible localement !** 🎉

---

## 📝 Personnalisation Rapide

### 1. Changer les coordonnées

**Fichiers à modifier :**
- `/components/layout/footer.tsx`
- `/components/sections/contact-section.tsx`

**Remplacez :**
```typescript
// Email
contact@staybliss.com → votre-email@exemple.com

// Téléphone
+33 1 23 45 67 89 → votre numéro

// Adresse
Paris, France → votre ville
```

### 2. Modifier les tarifs des packs

**Fichier :** `/components/sections/conciergerie-section.tsx`

Cherchez :
```typescript
{
  name: 'Pack Essentiel',
  price: '199€',  // ← Changez ici
  // ...
}
```

### 3. Ajouter votre logo

**Option 1 : Texte uniquement (actuel)**
Dans `/components/layout/header.tsx` :
```typescript
<div className="text-2xl font-serif font-bold">
  Stay <span className="text-accent">Bliss</span>
</div>
```

**Option 2 : Image logo**
Remplacez par :
```typescript
<img src="/logo.png" alt="Stay Bliss" className="h-10" />
```

### 4. Changer les couleurs

**Fichier :** `/app/globals.css`

```css
:root {
  --color-accent: oklch(0.68 0.19 35);  /* Orange actuel */
  --color-primary: oklch(0.18 0 0);      /* Noir actuel */
}
```

**Exemples de couleurs :**
- Bleu : `oklch(0.55 0.24 250)`
- Vert : `oklch(0.55 0.20 140)`
- Rouge : `oklch(0.55 0.22 25)`

---

## 🎯 Fonctionnalités Principales

### Gestion des Projets IT

1. Allez sur la section **IT Solutions**
2. Cliquez sur **"Nos Projets"**
3. Cliquez sur **"Ajouter un projet"**
4. Remplissez :
   - Titre du projet
   - Description
   - Technologies utilisées
   - URL de l'image (optionnel)
   - URL du projet (optionnel)
5. Cliquez sur **"Ajouter"**

**Les projets sont stockés dans le localStorage du navigateur.**

### Générateur de Devis

1. Allez sur la section **IT Solutions**
2. Cliquez sur **"Devis Rapide"**
3. Remplissez les informations client
4. Sélectionnez le type de projet
5. Cochez les services souhaités
6. Cliquez sur **"Calculer le devis"**
7. Téléchargez le devis avec **"Télécharger le devis"**

**Prix configurables dans `/components/it/quote-generator.tsx`**

### Gestion des Témoignages

1. Allez sur la section **Témoignages**
2. Cliquez sur **"Ajouter un témoignage"**
3. Sélectionnez le service (Conciergerie ou IT)
4. Donnez une note (1-5 étoiles)
5. Écrivez le commentaire
6. Cliquez sur **"Publier"**

**Filtrage automatique par type de service.**

---

## 🌐 Déploiement en Ligne (GRATUIT)

### Option 1 : Vercel (Recommandé)

1. **Créez un compte sur vercel.com** (gratuit)
2. **Installez Vercel CLI** (optionnel) :
   ```bash
   npm install -g vercel
   ```
3. **Déployez** :
   ```bash
   vercel
   ```
4. Suivez les instructions
5. **Votre site est en ligne !** 🚀

**OU via l'interface web :**
1. Allez sur vercel.com
2. Cliquez sur "New Project"
3. Importez depuis GitHub
4. Cliquez sur "Deploy"

### Option 2 : Netlify

1. **Créez un compte sur netlify.com** (gratuit)
2. **Glissez-déposez** votre dossier de projet
3. Netlify détecte automatiquement Next.js
4. **Votre site est en ligne !** 🚀

---

## ❓ Problèmes Courants

### Erreur : "npm not found"
**Solution :** Installez Node.js depuis https://nodejs.org

### Erreur lors de npm install
**Solution :**
```bash
# Supprimez node_modules et package-lock.json
rm -rf node_modules package-lock.json

# Réinstallez
npm install
```

### Le site ne se charge pas à localhost:3000
**Solution :**
1. Vérifiez que le serveur est lancé (`npm run dev`)
2. Essayez un autre port :
   ```bash
   npm run dev -- -p 3001
   ```
3. Vérifiez qu'aucun autre processus n'utilise le port 3000

### Les images ne s'affichent pas
**Solution :** Les images utilisent actuellement des placeholders. Remplacez les URLs par vos vraies images :
```typescript
// Avant
src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/5f45cff1-9ef7-4bd3-8b2c-fbb3de11ba4c.png"

// Après
src="/images/votre-image.jpg"
```

### Les données disparaissent après rafraîchissement
**Normal !** Les données sont dans le localStorage :
- Elles persistent dans le même navigateur
- Elles disparaissent si vous videz le cache
- Pour une solution permanente, connectez une base de données

---

## 📚 Ressources

- **Documentation Next.js** : https://nextjs.org/docs
- **Tailwind CSS** : https://tailwindcss.com/docs
- **shadcn/ui** : https://ui.shadcn.com
- **Vercel** : https://vercel.com/docs
- **Netlify** : https://docs.netlify.com

---

## 🎓 Prochaines Étapes

1. ✅ **Testez le site** dans v0 ou localement
2. ✅ **Personnalisez** les textes et couleurs
3. ✅ **Ajoutez** vos vraies images
4. ✅ **Configurez** vos coordonnées
5. ✅ **Déployez** en ligne sur Vercel/Netlify
6. ✅ **Partagez** votre site !

---

## 💪 Vous êtes prêt !

Votre site Stay Bliss est **100% fonctionnel** et prêt à l'emploi. Toutes les fonctionnalités sont opérationnelles sans besoin de configuration supplémentaire.

**Bon succès avec Stay Bliss !** 🎉

---

**Questions ? Besoin d'aide ?**
Consultez le README.md pour plus de détails techniques.
