<?php

$errorMSG = "";

// NAME
if (empty($_POST["name"])) {
    $errorMSG = "Le nom est requis. ";
} else {
    $name = $_POST["name"];
}

// COMPANY
if (empty($_POST["company"])) {
    $errorMSG .= "L'entreprise est requise. ";
} else {
    $company = $_POST["company"];
}

// EMAIL
if (empty($_POST["email"])) {
    $errorMSG .= "L'e-mail est requis. ";
} else {
    $email = $_POST["email"];
}

// PHONE
if (empty($_POST["phone"])) {
    $errorMSG .= "Le téléphone est requis. ";
} else {
    $phone = $_POST["phone"];
}

// MESSAGE
if (empty($_POST["message"])) {
    $errorMSG .= "Le message est requis. ";
} else {
    $message = $_POST["message"];
}

$EmailTo = "contact@ceat-baouab.com";
$Subject = "Nouvelle demande de contact - Site CEAT";

// prepare email body text
$Body = "";
$Body .= "Nom & Prénom: $name\n";
$Body .= "Entreprise: $company\n";
$Body .= "Email: $email\n";
$Body .= "Téléphone: $phone\n\n";
$Body .= "Message:\n$message\n";

// headers
$headers = "MIME-Version: 1.0" . "\r\n";
$headers .= "Content-type:text/plain;charset=UTF-8" . "\r\n";
$headers .= "From: Site Web CEAT <contact@ceat-baouab.com>" . "\r\n";
$headers .= "Reply-To: $email" . "\r\n";

// send email
$success = mail($EmailTo, $Subject, $Body, $headers);

// response to AJAX
if ($success && $errorMSG == "") {
    echo "success";
} else {
    if ($errorMSG == "") {
        echo "Une erreur est survenue lors de l'envoi.";
    } else {
        echo $errorMSG;
    }
}

?>