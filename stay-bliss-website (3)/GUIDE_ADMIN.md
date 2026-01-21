# Guide d'Accès Administrateur - Stay Bliss

## 🔐 Accès à la Partie Administrateur

### URL d'accès
Pour accéder à la partie administrateur, allez à :
```
http://localhost:3000/admin
```
Ou en production :
```
https://votre-domaine.com/admin
```

### Identifiants par défaut
- **Nom d'utilisateur :** `admin`
- **Mot de passe :** `staybliss2024`

⚠️ **IMPORTANT : Changez ces identifiants dès la première connexion pour des raisons de sécurité !**

---

## 📊 Dashboard Administrateur

Une fois connecté, vous accéderez au dashboard avec deux sections principales :

### 1. Gestion des Projets IT
Dans cette section, vous pouvez :
- ✅ Ajouter de nouveaux projets réalisés
- ✏️ Modifier les projets existants
- 🗑️ Supprimer des projets
- 📸 Ajouter des images de projets
- 📝 Décrire les technologies utilisées
- 🔗 Ajouter des liens vers les projets

**Informations à renseigner pour chaque projet :**
- Nom du projet
- Client
- Description détaillée
- Technologies utilisées (ex: React, Node.js, etc.)
- Catégorie (Web, Mobile, ERP, etc.)
- Date de réalisation
- Statut (Terminé, En cours)
- URL du projet (optionnel)
- Image du projet

### 2. Gestion des Biens en Conciergerie
Dans cette section, vous pouvez :
- ✅ Ajouter les biens que vous gérez
- ✏️ Modifier les informations des biens
- 🗑️ Retirer des biens de la liste
- 📸 Ajouter des photos des propriétés
- 💰 Indiquer les tarifs et revenus

**Informations à renseigner pour chaque bien :**
- Nom/Titre du bien
- Type (Appartement, Villa, Studio, etc.)
- Adresse complète
- Description détaillée
- Nombre de chambres
- Nombre de salles de bain
- Capacité d'accueil
- Prix par nuit (en DHS)
- Pack de gestion (20%, 25%, 30%)
- Équipements et services
- Images du bien
- Statut (Disponible, Réservé, Maintenance)

---

## 💾 Sauvegarde des Données

Toutes les données sont sauvegardées automatiquement dans le navigateur (localStorage).

**Options de sauvegarde :**
- **Export des données :** Cliquez sur "Exporter les données" pour télécharger un fichier JSON
- **Import des données :** Cliquez sur "Importer les données" pour restaurer depuis un fichier JSON

⚠️ **Recommandation :** Exportez régulièrement vos données pour éviter toute perte !

---

## 🔒 Sécurité

### Modifier les identifiants par défaut

Pour changer les identifiants de connexion, modifiez le fichier :
```
/app/admin/page.tsx
```

Cherchez ces lignes :
```typescript
const ADMIN_USERNAME = 'admin'
const ADMIN_PASSWORD = 'staybliss2024'
```

Et remplacez par vos propres identifiants :
```typescript
const ADMIN_USERNAME = 'votre-nouveau-username'
const ADMIN_PASSWORD = 'votre-nouveau-mot-de-passe-securise'
```

### Recommandations de sécurité

1. **Utilisez un mot de passe fort** : Au moins 12 caractères avec majuscules, minuscules, chiffres et symboles
2. **Ne partagez jamais vos identifiants**
3. **Déconnectez-vous** après chaque session d'administration
4. **Sauvegardez régulièrement** vos données

---

## 📱 Utilisation Mobile

L'interface administrateur est responsive et fonctionne parfaitement sur mobile et tablette.

---

## 🆘 Problèmes Courants

### "Je ne peux pas me connecter"
- Vérifiez que vous utilisez les bons identifiants
- Videz le cache de votre navigateur
- Essayez en navigation privée

### "Mes données ont disparu"
- Les données sont stockées dans le navigateur
- Si vous changez de navigateur ou d'appareil, les données ne seront pas là
- Utilisez la fonction d'export/import pour transférer vos données

### "L'interface est lente"
- Trop de données peuvent ralentir l'interface
- Supprimez les anciens projets/biens non nécessaires
- Exportez et archivez les anciennes données

---

## 📞 Support

Pour toute question ou problème technique, contactez :
- **Email :** contact@staybliss.com
- **Téléphone :** +33 1 23 45 67 89

---

## 🚀 Mise à Jour du Site Public

Les projets et biens que vous ajoutez dans l'administration apparaissent automatiquement sur le site public :

- **Projets IT :** Visibles dans la section "Portfolio IT" de la page d'accueil
- **Biens Conciergerie :** Visibles dans la section "Nos Biens" de la page Conciergerie

Aucune action supplémentaire n'est requise après l'ajout !
