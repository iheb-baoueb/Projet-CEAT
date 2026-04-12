Add-Type -AssemblyName WindowsBase

$base = 'c:\Users\pc\Desktop\Projet Afif\Template-Projet-CEAT'
$docFiles = @(
    'img\références\1-Projets Bâtiments Civils\BIBLIOTHEQUE\FICHE DE PROJET 1.docx',
    'img\références\1-Projets Bâtiments Civils\COLLEGE PILOTE\fche de projet.docx',
    'img\références\1-Projets Bâtiments Civils\Centre de visite technique ATTT\fiche de projet.docx',
    "img\références\1-Projets Bâtiments Civils\Cyber parc Monastir\fiche de projet.docx",
    "img\références\1-Projets Bâtiments Civils\Ecole d'ingénieur monastir\fiche de projet.docx",
    'img\références\1-Projets Bâtiments Civils\Fiscalite Kairouan\fiche de projet.docx',
    'img\références\1-Projets Bâtiments Civils\INSTM\fiche de projet.docx',
    'img\références\1-Projets Bâtiments Civils\Sidi Thabet\fiche de projet.docx',
    'img\références\1-Projets Bâtiments Civils\Tribunal bouhajla\fiche de projet.docx',
    'img\références\2-Projets Hospitalier\references HOSPITALIER.docx',
    'img\références\3-Projets Indistruels\REFERENCES INDISTRUEL.docx',
    'img\références\4-Projets Residentiels\REFERENCES RESIDENTIEL.docx'
)

foreach ($f in $docFiles) {
    $fullPath = Join-Path $base $f
    Write-Host "=== $f ==="
    try {
        $zip = [System.IO.Packaging.Package]::Open($fullPath, [System.IO.FileMode]::Open, [System.IO.FileAccess]::Read)
        $uri = New-Object System.Uri('/word/document.xml', [System.UriKind]::Relative)
        $part = $zip.GetPart($uri)
        $stream = $part.GetStream()
        $reader = New-Object System.IO.StreamReader($stream)
        $xml = $reader.ReadToEnd()
        $reader.Close()
        $zip.Close()
        $text = [System.Text.RegularExpressions.Regex]::Replace($xml, '<[^>]+>', ' ')
        $text = [System.Text.RegularExpressions.Regex]::Replace($text, '\s+', ' ')
        Write-Host $text.Trim()
    } catch {
        Write-Host "ERROR: $($_.Exception.Message)"
    }
    Write-Host ""
}
