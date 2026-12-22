🚀 DÉMARRAGE RAPIDE - Section Actualités CEAT
=============================================

## ⚡ Quick Start (5 minutes)

### 1️⃣ Vérifier les fichiers
```powershell
cd "c:\Users\pc\Desktop\Projet Afif\Projet-CEAT"
powershell -ExecutionPolicy Bypass -File check-actualites.ps1
```

✅ Tous les fichiers doivent être "OK"

### 2️⃣ Lancer le serveur PHP
```powershell
# Option 1: Depuis le dossier du projet
php -S localhost:8000

# Option 2: Depuis n'importe où
php -S localhost:8000 -t "c:\Users\pc\Desktop\Projet Afif\Projet-CEAT"
```

Vous devriez voir:
```
Listening on http://localhost:8000
```

### 3️⃣ Accéder au site
Ouvrez votre navigateur:
```
http://localhost:8000/index.html
```

### 4️⃣ Tester la section Actualités
✓ Scroll down pour voir les cartes
✓ Les cartes doivent avoir une animation drop-down
✓ Les images doivent être visibles
✓ Au survol, les cartes se soulèvent
✓ Cliquer sur une carte → Modal s'ouvre
✓ Modal montre des images du projet
✓ Utiliser flèches pour naviguer
✓ Appuyer sur Échap pour fermer

### 5️⃣ Tester l'API (optionnel)
```
http://localhost:8000/test-actualites.html
```

Vous devriez voir:
- Liste de tous les projets
- Nombre d'images par projet
- Aperçu des images

---

## 🎯 Ce que vous devez voir

### À l'ouverture du site
```
┌─────────────────────────────────────────┐
│  Section Hero (background slider)       │
│  avec titre CEAT                        │
└─────────────────────────────────────────┘
         ↓ scroll down ↓
┌─────────────────────────────────────────┐
│          ACTUALITÉS                     │
│  (Titre avec underline gradien)         │
│  Derniers projets réalisés              │
└─────────────────────────────────────────┘
         ↓ scroll down ↓
┌───────────────┬───────────────┬───────────────┐
│ Foyer Ibn     │ Immeuble      │ Maternité     │
│ Rachik        │ Ruspina       │ Bizerte       │
│ [Image]       │ [Image]       │ [Image]       │
│ Voir détails  │ Voir détails  │ Voir détails  │
└───────────────┴───────────────┴───────────────┘
├───────────────┬───────────────┬───────────────┤
│ Piscine       │ Tribunal      │ Usine Cuire   │
│ Municipale    │ Bouhajla      │ Laazib        │
│ [Image]       │ [Image]       │ [Image]       │
│ Voir détails  │ Voir détails  │ Voir détails  │
└───────────────┴───────────────┴───────────────┘
```

### Au clic sur une carte
```
┌─────────────────────────────────────────┐
│        [X] Fermer                       │
│                                         │
│ ┌───────────────────────────────────┐  │
│ │ TITRE DU PROJET                   │  │
│ └───────────────────────────────────┘  │
│                                         │
│ ┌───────────────────────────────────┐  │
│ │                                   │  │
│ │        IMAGE DU PROJET            │  │
│ │     (avec flèches navigation)     │  │
│ │                                   │  │
│ └───────────────────────────────────┘  │
│    [●] [○] [○]  Points indicateurs     │
│                                         │
└─────────────────────────────────────────┘
```

---

## 🎨 Animations à voir

### Drop Down (au chargement)
Les cartes apparaissent avec un effet de chute progressive
(chaque carte avec un délai pour effet stagger)

### Hover Effects
Au survol d'une carte:
- La carte monte légèrement
- L'ombre augmente
- L'image se zoom
- Un overlay gradient apparaît
- Le bouton "Voir détails" fade in

### Modal Transition
Quand on clique:
- Modal slide up depuis le bas
- Arrière-plan s'obscurcit (blur)
- Images du carousel se chargent

### Carousel Navigation
- Flèches fonctionnent (← →)
- Points indicateurs se colorient
- Clavier supporte (arrow keys)
- Scroll smooth entre images

---

## 📱 Tester la Responsivité

### Desktop (1200px+)
```
powershell: F12 > Responsive Mode > Desktop
→ Grille 3 colonnes
→ Images 260px hauteur
```

### Tablet (768px - 1199px)
```
powershell: F12 > Responsive Mode > iPad
→ Grille 2 colonnes
→ Images 200px hauteur
```

### Mobile (< 768px)
```
powershell: F12 > Responsive Mode > iPhone
→ Grille 1 colonne
→ Images 180px hauteur
→ Modal full width
```

---

## ⌨️ Contrôles Clavier

| Touche | Action |
|--------|--------|
| ← (gauche) | Image précédente |
| → (droite) | Image suivante |
| Échap | Fermer modal |
| Clic | Carte = ouvrir modal |
| Clic | Dehors = fermer modal |

---

## 📊 Fichiers à Consulter

### Pour comprendre le code
```
css/actualites.css      → Tous les styles et animations
js/actualites.js        → Logique JavaScript
php/get-actualites.php  → API de chargement
```

### Pour la documentation
```
ACTUALITES_DOCUMENTATION.md    → Détails techniques
ACTUALITES_DEPLOYMENT_GUIDE.md → Guide complet
IMPLEMENTATION_SUMMARY.md      → Résumé final
```

---

## 🐛 Troubleshooting Rapide

### Les cartes n'apparaissent pas
```
✓ Vérifier: index.html a la section actualités
✓ Vérifier: css/actualites.css est chargé
✓ Vérifier: F12 > Console pour erreurs
```

### Les images ne se chargent pas
```
✓ Vérifier: Les dossiers existent dans img/ACTUALITES/
✓ Tester: test-actualites.html pour l'API
✓ Vérifier: PHP est bien lancé (php -S localhost:8000)
```

### Le modal ne s'ouvre pas
```
✓ Vérifier: js/actualites.js est chargé
✓ Vérifier: F12 > Network pour confirmer
✓ Vérifier: Console pour erreurs JS
```

### Les animations sont saccadées
```
✓ Fermer onglets inutiles
✓ Rafraîchir la page (Ctrl+F5)
✓ Essayer autre navigateur
```

---

## ✨ Tips & Tricks

### Voir les animations en ralenti
F12 → Sources → Animations → Ralentir vitesse

### Inspecter les styles
F12 → Elements → Sélectionner élément → voir CSS

### Déboguer JavaScript
F12 → Console → Taper en console:
```javascript
// Voir tous les projets
console.log(window.actualitesManager.projectsData)

// Ouvrir un projet manuellement
window.actualitesManager.openModal('foyer-ibn-rachik')
```

---

## 🎉 Vous êtes prêt!

Si vous voyez:
✅ Cartes avec animations
✅ Images de couverture
✅ Modal qui s'ouvre
✅ Carousel qui fonctionne

→ C'est un succès! 🎊

---

## 💡 Prochains Pas

1. Personnaliser les couleurs (ACTUALITES_DEPLOYMENT_GUIDE.md)
2. Ajouter plus de projets
3. Adapter descriptions/métadonnées
4. Tester sur tous les navigateurs
5. Déployer sur serveur production

---

**Happy testing! 🚀**

Si vous avez des questions, consultez la documentation détaillée:
- ACTUALITES_DOCUMENTATION.md
- ACTUALITES_DEPLOYMENT_GUIDE.md
- IMPLEMENTATION_SUMMARY.md
