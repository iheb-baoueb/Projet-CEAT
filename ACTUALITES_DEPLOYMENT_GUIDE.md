# 🚀 Guide de Déploiement - Section Actualités CEAT

## 📋 Résumé de l'implémentation

### ✅ Éléments créés/modifiés

| Fichier | Type | Description |
|---------|------|-------------|
| `index.html` | Modifié | Ajout section actualités + liens CSS/JS |
| `css/actualites.css` | Créé | Styles + animations modernes |
| `js/actualites.js` | Créé | Logique interactive + gestion modal/carousel |
| `php/get-actualites.php` | Créé | API pour charger images dynamiquement |
| `test-actualites.html` | Créé | Page de test de l'API |

## 🎯 Fonctionnalités implémentées

### Section Actualités
- ✅ Grille responsive de 6 projets
- ✅ Images de couverture haute qualité
- ✅ Cartes animées avec effet "parachute"
- ✅ Overlay avec bouton "Voir détails"

### Modal Fullscreen
- ✅ Ouverture au clic sur une actualité
- ✅ Carousel d'images pour chaque projet
- ✅ Navigation par flèches/points/clavier
- ✅ Fermeture par croix/Échap/clic dehors

### Animations (voir `css/actualites.css`)
```css
1. Drop Down Animation (0-0.8s)
   - Rotation + Scale + Opacity
   - Délai décalé par carte (stagger)
   
2. Hover Effects
   - translateY(-12px) scale(1.02)
   - Image zoom 1.08x
   - Overlay gradient fade in
   
3. Modal Slide Up (0.4s)
   - slideUpModal keyframe
   - Cubic bezier pour effet élastique
   
4. Carousel Smooth Transition (0.5s)
   - Opacity fade between images
   - Points indicateurs animés
```

## 📱 Design Responsive

### Desktop (1200px+)
```
Grid: 3 colonnes
Image height: 260px
Modal width: 900px
Carousel height: 500px
```

### Tablet (768px - 1199px)
```
Grid: 2 colonnes
Image height: 200px
Carousel height: 350px
```

### Mobile (< 768px)
```
Grid: 1 colonne
Image height: 180px
Carousel height: 280px
Modal width: 100%
```

## 🔧 Installation et Configuration

### Prérequis
- Serveur web avec support PHP
- Navigateur moderne (Chrome, Firefox, Safari, Edge)
- Dossiers `img/ACTUALITES/` avec images

### Étapes de déploiement

1. **Vérifier la structure des dossiers**
   ```
   img/ACTUALITES/
   ├── FOYER IBN RACHIK/          (8 images)
   ├── IMMEUBLE RUSPINA SNIT/     (3 images)
   ├── MATERNITE DE BIZERTE/      (5 images)
   ├── PISCINE MUNICIPALE/        (8 images)
   ├── TRIBUNAL BOUHAJLA/         (6 images)
   └── USINE CUIRE LAAZIB/        (10 images)
   ```

2. **Tester avec serveur PHP local**
   ```bash
   # Dans le dossier du projet
   php -S localhost:8000
   
   # Puis accéder à
   http://localhost:8000/index.html
   ```

3. **Tester l'API**
   ```bash
   # Accéder à la page de test
   http://localhost:8000/test-actualites.html
   
   # Vérifier que toutes les images se chargent
   ```

## ✅ Checklist de test

### Test visuel
- [ ] Les cartes s'affichent en grille
- [ ] Les images de couverture se chargent
- [ ] Les animations de drop fonctionnent
- [ ] Hover effects actifs (scale, shadow, overlay)
- [ ] Responsive: tester sur mobile/tablette/desktop

### Test interactif
- [ ] Clic sur une carte ouvre le modal
- [ ] Modal affiche le titre du projet
- [ ] Images se chargent dans le carousel
- [ ] Flèches prev/next fonctionnent
- [ ] Points indicateurs fonctionnent
- [ ] Navigation clavier (← → Échap) fonctionne
- [ ] Bouton X ferme le modal
- [ ] Clic dehors ferme le modal

### Test responsive
- [ ] Mobile (375px): 1 colonne, images réduites
- [ ] Tablette (768px): 2 colonnes
- [ ] Desktop (1200px): 3 colonnes
- [ ] Modal s'adapte à la taille d'écran
- [ ] Carousel hauteur réduite sur mobile

### Test de performance
- [ ] Pas de lag lors des animations
- [ ] Images chargent rapidement
- [ ] API répond en < 100ms

## 🔄 Ajouter une nouvelle actualité

### Méthode 1: Automatique (recommandée)
1. Créer un dossier dans `img/ACTUALITES/`
   ```
   img/ACTUALITES/NOM_DU_PROJET/
   └── (images jpg/png)
   ```

2. Ajouter une ligne dans `php/get-actualites.php`
   ```php
   'id-unique' => 'NOM_DU_PROJET',
   ```

3. Ajouter une carte dans `index.html`
   ```html
   <div class="actualite-card" data-actualite="id-unique">
     <div class="actualite-image-wrapper">
       <img src="img/ACTUALITES/NOM_DU_PROJET/première-image.jpg" alt="...">
       <!-- ... -->
     </div>
   </div>
   ```

### Méthode 2: Avec images pré-encodées
- Utiliser `rawurlencode()` pour les noms avec espaces
- Exemple: `"WhatsApp Image.jpg"` → `"WhatsApp%20Image.jpg"`

## 🐛 Dépannage

### Problème: Les images ne se chargent pas
**Solution:**
- Vérifier les noms de fichiers (sensibilité casse)
- Vérifier que les dossiers existent
- Tester avec `test-actualites.html`
- Vérifier les erreurs console (F12 > Console)

### Problème: Le modal ne s'ouvre pas
**Solution:**
- Vérifier que `actualites.js` se charge (F12 > Network)
- Vérifier que les cartes ont `data-actualite`
- Vérifier que le modal HTML existe
- Consulter la console pour les erreurs

### Problème: L'API PHP retourne une erreur
**Solution:**
- Vérifier que PHP est activé sur le serveur
- Tester directement: `http://localhost:8000/php/get-actualites.php`
- Vérifier les logs PHP
- Essayer le fallback statique dans le JS

### Problème: Les animations sont saccadées
**Solution:**
- Activer GPU acceleration: `transform: translate3d(0,0,0)`
- Réduire le nombre d'éléments
- Tester sur un navigateur plus récent
- Fermer les onglets inutiles

## 📊 Statistiques

| Métrique | Valeur |
|----------|--------|
| Taille CSS | ~20 KB |
| Taille JS | ~8 KB |
| Taille PHP | ~2 KB |
| Nombre d'animations | 8+ |
| Nombre de breakpoints | 3 |
| Images chargées | 40+ |
| Projets supportés | 6 |

## 🎨 Personnalisation

### Changer les couleurs
Modifier dans `css/actualites.css`:
```css
/* Bleu principal */
.actualites-title { color: #1a46b4; }

/* Vert accent */
.actualite-card:hover .actualite-project-title { color: #61D2B4; }

/* Gradient */
background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
```

### Changer les animations
Modifier dans `css/actualites.css`:
```css
/* Durée du drop animation */
animation: dropDown 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);

/* Délai du hover */
transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
```

### Changer le nombre de colonnes
Modifier dans `css/actualites.css`:
```css
.actualites-grid {
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); /* Ajuster minmax */
}
```

## 📞 Support

Pour tout problème:
1. Consulter la documentation (`ACTUALITES_DOCUMENTATION.md`)
2. Tester avec `test-actualites.html`
3. Vérifier les erreurs console (F12)
4. Vérifier les logs serveur (PHP)

---

**Version:** 1.0
**Date:** 2026-05-17
**Auteur:** GitHub Copilot
