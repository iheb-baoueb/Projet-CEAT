<?php
/**
 * API to get actualités images
 * Returns JSON with image paths for each project
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

$actualitesPath = __DIR__ . '/../img/ACTUALITES/';

$projects = [
    'foyer-ibn-rachik' => 'FOYER IBN RACHIK',
    'immeuble-ruspina' => 'IMMEUBLE RUSPINA SNIT',
    'maternite-bizerte' => 'MATERNITE DE BIZERTE',
    'piscine-municipale' => 'PISCINE MUNICIPALE',
    'tribunal-bouhajla' => 'TRIBUNAL BOUHAJLA',
    'usine-cuire' => 'USINE CUIRE LAAZIB'
];

$response = [];

foreach ($projects as $id => $folder) {
    $folderPath = $actualitesPath . $folder;
    
    if (is_dir($folderPath)) {
        $images = [];
        $files = scandir($folderPath);
        
        foreach ($files as $file) {
            if ($file === '.' || $file === '..') continue;
            
            $ext = strtolower(pathinfo($file, PATHINFO_EXTENSION));
            if (in_array($ext, ['jpg', 'jpeg', 'png', 'gif', 'webp'])) {
                // Build the image path with proper URL encoding
                $imagePath = 'img/ACTUALITES/' . rawurlencode($folder) . '/' . rawurlencode($file);
                $images[] = $imagePath;
            }
        }
        
        // Sort images alphabetically
        sort($images);
        
        $response[$id] = [
            'id' => $id,
            'title' => $folder,
            'images' => $images,
            'count' => count($images)
        ];
    }
}

// Return JSON response
echo json_encode($response, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);
?>
