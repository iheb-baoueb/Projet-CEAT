#!/bin/bash
# Script de vérification - Section Actualités CEAT
# Utilisation: bash check-actualites.sh

echo "==============================================="
echo "✓ Vérification de l'implémentation Actualités"
echo "==============================================="
echo ""

# Couleurs
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m'

# Counters
PASSED=0
FAILED=0

# Fonction de test
check_file() {
    if [ -f "$1" ]; then
        echo -e "${GREEN}✓${NC} $1"
        ((PASSED++))
    else
        echo -e "${RED}✗${NC} $1 (MANQUANT)"
        ((FAILED++))
    fi
}

check_folder() {
    if [ -d "$1" ]; then
        local count=$(ls -1 "$1" 2>/dev/null | grep -E '\.(jpg|jpeg|png|gif)$' | wc -l)
        echo -e "${GREEN}✓${NC} $1 ($count images)"
        ((PASSED++))
    else
        echo -e "${RED}✗${NC} $1 (MANQUANT)"
        ((FAILED++))
    fi
}

# Check des fichiers implémentés
echo "📁 Fichiers créés/modifiés:"
check_file "index.html"
check_file "css/actualites.css"
check_file "js/actualites.js"
check_file "php/get-actualites.php"
check_file "test-actualites.html"
check_file "ACTUALITES_DOCUMENTATION.md"
check_file "ACTUALITES_DEPLOYMENT_GUIDE.md"

echo ""
echo "🖼️  Dossiers d'actualités:"
check_folder "img/ACTUALITES/FOYER IBN RACHIK"
check_folder "img/ACTUALITES/IMMEUBLE RUSPINA SNIT"
check_folder "img/ACTUALITES/MATERNITE DE BIZERTE"
check_folder "img/ACTUALITES/PISCINE MUNICIPALE"
check_folder "img/ACTUALITES/TRIBUNAL BOUHAJLA"
check_folder "img/ACTUALITES/USINE CUIRE LAAZIB"

echo ""
echo "🔗 Vérification des liens HTML:"

# Check si les liens CSS/JS sont présents dans index.html
if grep -q "css/actualites.css" index.html; then
    echo -e "${GREEN}✓${NC} Lien CSS: actualites.css"
    ((PASSED++))
else
    echo -e "${RED}✗${NC} Lien CSS: actualites.css (MANQUANT)"
    ((FAILED++))
fi

if grep -q "js/actualites.js" index.html; then
    echo -e "${GREEN}✓${NC} Lien JS: actualites.js"
    ((PASSED++))
else
    echo -e "${RED}✗${NC} Lien JS: actualites.js (MANQUANT)"
    ((FAILED++))
fi

echo ""
echo "📊 Statistiques:"
echo "✓ Réussi: $PASSED"
echo "✗ Échoué: $FAILED"
echo ""

if [ $FAILED -eq 0 ]; then
    echo -e "${GREEN}✓ Tous les fichiers sont présents!${NC}"
    echo ""
    echo "🚀 Prochaines étapes:"
    echo "1. Lancer le serveur PHP: php -S localhost:8000"
    echo "2. Accéder au site: http://localhost:8000/index.html"
    echo "3. Tester l'API: http://localhost:8000/test-actualites.html"
    echo ""
else
    echo -e "${RED}✗ Il manque des fichiers!${NC}"
    echo "Vérifiez que vous êtes dans le bon répertoire."
fi
