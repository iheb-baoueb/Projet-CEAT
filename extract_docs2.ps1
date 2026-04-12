Add-Type -AssemblyName WindowsBase
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

$base = 'c:\Users\pc\Desktop\Projet Afif\Template-Projet-CEAT\img'

# Find all docx files under img\références
$docxFiles = Get-ChildItem -Path $base -Recurse -Filter "*.docx"

foreach ($file in $docxFiles) {
    Write-Host "=== $($file.FullName) ==="
    try {
        # Copy to a temp path without accents
        $tempPath = "$env:TEMP\temp_doc_$([System.IO.Path]::GetRandomFileName()).docx"
        Copy-Item -LiteralPath $file.FullName -Destination $tempPath -Force
        
        $zip = [System.IO.Packaging.Package]::Open($tempPath, [System.IO.FileMode]::Open, [System.IO.FileAccess]::Read)
        $uri = New-Object System.Uri('/word/document.xml', [System.UriKind]::Relative)
        $part = $zip.GetPart($uri)
        $stream = $part.GetStream()
        $reader = New-Object System.IO.StreamReader($stream)
        $xml = $reader.ReadToEnd()
        $reader.Close()
        $zip.Close()
        
        Remove-Item $tempPath -Force
        
        $text = [System.Text.RegularExpressions.Regex]::Replace($xml, '<[^>]+>', ' ')
        $text = [System.Text.RegularExpressions.Regex]::Replace($text, '\s+', ' ')
        Write-Host $text.Trim()
    } catch {
        Write-Host "ERROR: $($_.Exception.Message)"
    }
    Write-Host "---END---"
    Write-Host ""
}
