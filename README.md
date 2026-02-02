# Paradopamine - Site Web E-Commerce

Site web professionnel pour la boutique Instagram **Paradopamine** spécialisée dans les compléments alimentaires premium.

## 🎨 Design

- **Couleurs principales**: 
  - Vert olive: `#9eba72`
  - Beige pêche: `#ffe8d6`
  - Gris clair et blanc
- **Style**: Moderne, responsive, inspiré de beauty-care.ma
- **Identité**: Alignée avec la page Instagram @paradopamine

## 🌟 Fonctionnalités

### Pour les Clients
- ✅ Navigation fluide et intuitive
- ✅ Présentation des marques (NOW, California Gold, Life Extension, Natrol, produits coréens et japonais)
- ✅ Catalogue de produits par catégorie
- ✅ Formulaire de commande complet
- ✅ Design responsive (mobile, tablette, desktop)
- ✅ Animations et transitions élégantes

### Pour le Gérant
- ✅ **Sauvegarde automatique des commandes en CSV**
- ✅ Téléchargement automatique à chaque commande
- ✅ Sauvegarde de secours dans le navigateur (localStorage)
- ✅ Export de toutes les commandes en un seul fichier

## 📋 Informations Collectées

Chaque commande enregistre :
- Date et heure
- Nom complet
- Téléphone
- Ville
- Adresse
- Produit(s) commandé(s)
- Quantité

## 🚀 Installation et Utilisation

### Méthode 1: Ouverture Simple
1. Double-cliquez sur `index.html`
2. Le site s'ouvrira dans votre navigateur par défaut

### Méthode 2: Serveur Local (Recommandé)
```bash
# Si vous avez Python installé
python -m http.server 8000

# Puis ouvrez: http://localhost:8000
```

### Méthode 3: Live Server (VSCode)
1. Installez l'extension "Live Server" dans VSCode
2. Clic droit sur `index.html` → "Open with Live Server"

## 📊 Gestion des Commandes

### Téléchargement Automatique
- Chaque commande génère automatiquement un fichier CSV
- Format: `commande_paradopamine_[timestamp].csv`
- Compatible avec Excel et Google Sheets

### Export de Toutes les Commandes
Deux méthodes pour exporter toutes les commandes :

**Méthode 1: Raccourci Clavier**
- Appuyez sur `Ctrl + Shift + E`

**Méthode 2: Console du Navigateur**
1. Ouvrez la console (F12)
2. Tapez: `exportAllOrders()`
3. Appuyez sur Entrée

### Ouvrir les Fichiers CSV
- **Excel**: Double-clic sur le fichier
- **Google Sheets**: Fichier → Importer → Télécharger le fichier
- Les caractères spéciaux (français) sont correctement encodés

## 📁 Structure du Projet

```
paradopamine/
│
├── index.html          # Page principale
├── styles.css          # Styles et design
├── script.js           # Fonctionnalités JavaScript
└── README.md           # Ce fichier
```

## 🎯 Sections du Site

1. **Accueil**: Hero section avec appel à l'action
2. **À Propos**: Présentation de Paradopamine
3. **Marques**: Les 6 marques principales
4. **Produits**: Catégories de produits
5. **Commander**: Formulaire de commande
6. **Contact**: Informations de contact et Instagram

## 🔧 Personnalisation

### Modifier les Couleurs
Éditez les variables CSS dans `styles.css`:
```css
:root {
    --primary-color: #9eba72;
    --secondary-color: #ffe8d6;
    --light-gray: #f5f5f5;
    --dark-gray: #333;
    --white: #ffffff;
}
```

### Ajouter des Produits
Modifiez la section "Produits" dans `index.html`:
```html
<div class="product-card">
    <div class="product-image">
        <i class="fas fa-icon-name"></i>
    </div>
    <h3>Nom du Produit</h3>
    <p>Description</p>
</div>
```

### Modifier les Informations de Contact
Éditez la section "Contact" dans `index.html`

## 📱 Responsive Design

Le site s'adapte automatiquement à tous les écrans :
- 📱 Mobile (< 480px)
- 📱 Tablette (480px - 768px)
- 💻 Desktop (> 768px)

## 🔒 Sécurité des Données

- Les commandes sont sauvegardées localement dans le navigateur
- Aucune donnée n'est envoyée à des serveurs externes
- Les fichiers CSV sont stockés sur votre ordinateur
- Recommandation: Sauvegardez régulièrement les fichiers CSV

## 🌐 Liens Importants

- **Instagram**: [@paradopamine](https://www.instagram.com/paradopamine/)
- **Inspiration Design**: [beauty-care.ma](https://www.beauty-care.ma/)

## 💡 Conseils d'Utilisation

1. **Testez le formulaire** avant de partager le site
2. **Vérifiez les fichiers CSV** pour vous assurer qu'ils s'ouvrent correctement
3. **Sauvegardez régulièrement** les commandes exportées
4. **Personnalisez** les textes selon vos besoins
5. **Ajoutez vos propres images** de produits si nécessaire

## 🆘 Support

Pour toute question ou problème :
1. Vérifiez que tous les fichiers sont dans le même dossier
2. Utilisez un navigateur moderne (Chrome, Firefox, Edge)
3. Vérifiez la console du navigateur (F12) pour les erreurs

## 📝 Notes Importantes

- Les commandes sont sauvegardées même si vous fermez le navigateur
- Utilisez `exportAllOrders()` régulièrement pour sauvegarder toutes les commandes
- Les fichiers CSV utilisent l'encodage UTF-8 pour les caractères français
- Le site fonctionne 100% hors ligne (pas besoin d'internet après le premier chargement)

## 🎉 Prêt à Utiliser !

Votre site est maintenant prêt. Ouvrez `index.html` dans votre navigateur et commencez à recevoir des commandes !

---

**Développé pour Paradopamine** 🌿
*Compléments Alimentaires Premium*
