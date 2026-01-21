# 🚀 Comment Tester votre Site Stay Bliss

## ✅ Méthode Simple et Rapide

### Option 1 : Test Direct dans v0 (RECOMMANDÉ)

1. **Cliquez sur le bouton de prévisualisation** dans l'interface v0
2. Votre site s'ouvre dans un nouvel onglet
3. Testez toutes les fonctionnalités directement !

### Option 2 : Télécharger et Tester Localement

#### Étape 1 : Télécharger le Projet
- Cliquez sur les **trois points** en haut à droite de la prévisualisation
- Sélectionnez **"Download ZIP"**
- Extrayez le fichier ZIP sur votre ordinateur

#### Étape 2 : Ouvrir un Terminal
**Windows** : 
- Appuyez sur `Win + R`
- Tapez `cmd` et appuyez sur Entrée

**Mac/Linux** :
- Appuyez sur `Cmd + Espace`
- Tapez `Terminal` et appuyez sur Entrée

#### Étape 3 : Naviguer vers le Projet
```bash
cd chemin/vers/votre/dossier
# Exemple : cd Desktop/stay-bliss
```

#### Étape 4 : Installer et Lancer
```bash
npm install
npm run dev
```

#### Étape 5 : Ouvrir dans le Navigateur
- Ouvrez votre navigateur (Chrome, Firefox, Safari...)
- Allez sur : **http://localhost:3000**

---

## 🎯 Fonctionnalités à Tester

### 1️⃣ Page d'Accueil
- ✅ Cliquez sur les **2 boutons avec logos** (Conciergerie et IT)
- ✅ Vérifiez que le scroll vers les sections fonctionne

### 2️⃣ Section Conciergerie
- ✅ Consultez les **3 packs** (Starter 15%, Premium 20%, Prestige 25%)
- ✅ Regardez la galerie de propriétés

### 3️⃣ Section IT Solutions
- ✅ Vérifiez les **6 services** :
  - ERP : SAP & Odoo
  - Infrastructure : Réseau, Serveurs & Matériel
  - Sécurité : Firewall & Antivirus
  - Digitalisation : Applications web/mobile & SaaS
  - GED & SharePoint
  - UX/UI Design

### 4️⃣ Gestion des Projets IT (Dynamique)
- ✅ Ajoutez un nouveau projet
- ✅ Modifiez un projet existant
- ✅ Supprimez un projet
- ✅ Vérifiez que les données restent après rechargement de la page

### 5️⃣ Générateur de Devis (NOUVEAU)
- ✅ **Testez les 2 onglets** :
  - 📍 Onglet **Conciergerie** : Services de gestion immobilière
  - 💻 Onglet **IT Solutions** : Services informatiques
- ✅ Remplissez le formulaire
- ✅ Sélectionnez des services
- ✅ Cliquez sur "Calculer le devis"
- ✅ Téléchargez le devis généré

### 6️⃣ Témoignages par Pôle (NOUVEAU)
- ✅ **Filtrez les témoignages** :
  - Tous
  - Conciergerie uniquement
  - IT Solutions uniquement
- ✅ Ajoutez un nouveau témoignage
- ✅ Choisissez le service (Conciergerie ou IT)
- ✅ Supprimez un témoignage
- ✅ Vérifiez que les filtres fonctionnent correctement

### 7️⃣ Formulaire de Contact
- ✅ Remplissez le formulaire
- ✅ Envoyez un message test

---

## 📱 Test Responsive (Mobile/Tablette)

### Dans le Navigateur
1. Appuyez sur **F12** (outils développeur)
2. Cliquez sur l'icône **mobile/tablette** (en haut à gauche)
3. Sélectionnez différents appareils :
   - iPhone 12/13/14
   - iPad
   - Samsung Galaxy
4. Testez toutes les fonctionnalités

---

## 💾 Stockage des Données

Toutes les données sont enregistrées dans **localStorage** :
- Projets IT
- Témoignages

Pour voir les données stockées :
1. Ouvrez les **outils développeur** (F12)
2. Allez dans l'onglet **Application** ou **Storage**
3. Cliquez sur **Local Storage**
4. Vous verrez :
   - `staybliss_projects` : Liste des projets IT
   - `staybliss_testimonials` : Liste des témoignages

---

## 🔍 Vérifications Importantes

### ✅ Navigation
- Le menu fonctionne sur mobile
- Les liens de navigation scrollent vers les bonnes sections
- Les boutons avec logos redirigent vers les bonnes sections

### ✅ Logos et Design
- Les logos apparaissent correctement dans le Hero
- L'icône **Building2** pour Conciergerie
- L'icône **Laptop** pour IT Solutions

### ✅ Services IT Spécifiques
Vérifiez que les 6 services affichés sont :
1. ERP : SAP & Odoo
2. Infrastructure : Réseau, Serveurs & Matériel informatique
3. Sécurité : Firewall & Antivirus
4. Digitalisation : Applications web/mobile & SaaS
5. GED & SharePoint
6. UX/UI Design

### ✅ Devis par Pôle
- Onglet Conciergerie : affiche les packs et services de conciergerie
- Onglet IT : affiche les services informatiques
- Le calcul fonctionne pour chaque pôle
- Le téléchargement du PDF inclut le nom du pôle

### ✅ Témoignages par Pôle
- Les filtres "Conciergerie" et "IT Solutions" fonctionnent
- L'ajout de témoignage permet de choisir le pôle
- Les badges affichent correctement le pôle

---

## ❓ Problèmes Courants

### Le site ne démarre pas ?
```bash
# Supprimez node_modules et réinstallez
rm -rf node_modules
npm install
npm run dev
```

### Les données disparaissent ?
- Les données sont stockées dans localStorage
- Si vous videz le cache du navigateur, elles seront effacées
- C'est normal pour une version de développement

### Port 3000 déjà utilisé ?
```bash
# Utilisez un autre port
npm run dev -- -p 3001
```

---

## 🎉 Prêt pour la Production

Une fois les tests terminés :

1. **Déploiement sur Vercel** (recommandé)
   - Cliquez sur "Publish" dans v0
   - Votre site sera en ligne en 2 minutes !

2. **Export pour hébergement personnalisé**
   ```bash
   npm run build
   npm run start
   ```

---

## 📞 Besoin d'Aide ?

Si vous rencontrez des problèmes :
1. Vérifiez que Node.js est installé (`node --version`)
2. Vérifiez que npm est installé (`npm --version`)
3. Consultez le fichier README.md
4. Consultez le fichier ARCHITECTURE.md pour comprendre la structure

---

**Bon test ! 🚀**
