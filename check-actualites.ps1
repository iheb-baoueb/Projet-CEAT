# Script de verification - Section Actualites CEAT (Windows PowerShell)
# Utilisation: .\check-actualites.ps1

Write-Host "======================================" -ForegroundColor Cyan
Write-Host "Verification de l'implementation Actualites" -ForegroundColor Cyan
Write-Host "======================================" -ForegroundColor Cyan
Write-Host ""

# Counters
$passed = 0
$failed = 0

# Fonction de test pour fichiers
function Check-File($path) {
    $name = Split-Path $path -Leaf
    if (Test-Path $path) {
        Write-Host "OK - $name" -ForegroundColor Green
        return $true
    } else {
        Write-Host "MANQUANT - $name" -ForegroundColor Red
        return $false
    }
}

# Fonction de test pour dossiers
function Check-Folder($path) {
    $name = Split-Path $path -Leaf
    if (Test-Path $path) {
        $count = (Get-ChildItem $path -File -Include *.jpg, *.jpeg, *.png, *.gif -ErrorAction SilentlyContinue).Count
        Write-Host "OK - $name ($count images)" -ForegroundColor Green
        return $true
    } else {
        Write-Host "MANQUANT - $name" -ForegroundColor Red
        return $false
    }
}

# Check des fichiers implementes
Write-Host "Fichiers crees/modifies:" -ForegroundColor Yellow
if (Check-File "index.html") { $passed++ } else { $failed++ }
if (Check-File "css/actualites.css") { $passed++ } else { $failed++ }
if (Check-File "js/actualites.js") { $passed++ } else { $failed++ }
if (Check-File "php/get-actualites.php") { $passed++ } else { $failed++ }
if (Check-File "test-actualites.html") { $passed++ } else { $failed++ }
if (Check-File "ACTUALITES_DOCUMENTATION.md") { $passed++ } else { $failed++ }
if (Check-File "ACTUALITES_DEPLOYMENT_GUIDE.md") { $passed++ } else { $failed++ }

Write-Host ""
Write-Host "Dossiers d'actualites:" -ForegroundColor Yellow
if (Check-Folder "img/ACTUALITES/FOYER IBN RACHIK") { $passed++ } else { $failed++ }
if (Check-Folder "img/ACTUALITES/IMMEUBLE RUSPINA SNIT") { $passed++ } else { $failed++ }
if (Check-Folder "img/ACTUALITES/MATERNITE DE BIZERTE") { $passed++ } else { $failed++ }
if (Check-Folder "img/ACTUALITES/PISCINE MUNICIPALE") { $passed++ } else { $failed++ }
if (Check-Folder "img/ACTUALITES/TRIBUNAL BOUHAJLA") { $passed++ } else { $failed++ }
if (Check-Folder "img/ACTUALITES/USINE CUIRE LAAZIB") { $passed++ } else { $failed++ }

Write-Host ""
Write-Host "Verification des liens HTML:" -ForegroundColor Yellow

$htmlContent = Get-Content "index.html" -Raw

if ($htmlContent -match "css/actualites\.css") {
    Write-Host "OK - Lien CSS: actualites.css" -ForegroundColor Green
    $passed++
} else {
    Write-Host "MANQUANT - Lien CSS: actualites.css" -ForegroundColor Red
    $failed++
}

if ($htmlContent -match "js/actualites\.js") {
    Write-Host "OK - Lien JS: actualites.js" -ForegroundColor Green
    $passed++
} else {
    Write-Host "MANQUANT - Lien JS: actualites.js" -ForegroundColor Red
    $failed++
}

Write-Host ""
Write-Host "Statistiques:" -ForegroundColor Yellow
Write-Host "Reussi: $passed"
Write-Host "Echec: $failed"
Write-Host ""

if ($failed -eq 0) {
    Write-Host "SUCCES - Tous les fichiers sont presents!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Prochaines etapes:" -ForegroundColor Cyan
    Write-Host "1. Lancer le serveur PHP: php -S localhost:8000"
    Write-Host "2. Acceder au site: http://localhost:8000/index.html"
    Write-Host "3. Tester l'API: http://localhost:8000/test-actualites.html"
    Write-Host ""
} else {
    Write-Host "ERREUR - Il manque des fichiers!" -ForegroundColor Red
    Write-Host "Verifiez que vous etes dans le bon repertoire." -ForegroundColor Red
}
