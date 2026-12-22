<?php

header("Content-Type: text/plain; charset=UTF-8");

$fields = array(
    "name" => "Le nom est requis.",
    "company" => "L'entreprise est requise.",
    "email" => "L'e-mail est requis.",
    "phone" => "Le téléphone est requis.",
    "message" => "Le message est requis."
);
$values = array();
$errors = array();

foreach ($fields as $field => $error) {
    $value = isset($_POST[$field]) && is_string($_POST[$field]) ? trim($_POST[$field]) : "";
    $values[$field] = $value;
    if ($value === "") {
        $errors[] = $error;
    }
}

if (!empty($values["email"]) && !filter_var($values["email"], FILTER_VALIDATE_EMAIL)) {
    $errors[] = "L'adresse e-mail n'est pas valide.";
}

if (!empty($errors)) {
    http_response_code(400);
    echo implode(" ", $errors);
    exit;
}

$email = str_replace(array("\r", "\n"), "", $values["email"]);
$body = "Nom & Prénom: " . $values["name"] . "\n";
$body .= "Entreprise: " . $values["company"] . "\n";
$body .= "Email: " . $email . "\n";
$body .= "Téléphone: " . $values["phone"] . "\n\n";
$body .= "Message:\n" . $values["message"] . "\n";

$recipient = "contact@ceat-baouab.com";
function getMailSetting($name)
{
    $value = getenv($name);
    if ($value !== false && $value !== "") {
        return $value;
    }

    return isset($_ENV[$name]) && is_string($_ENV[$name]) ? $_ENV[$name] : "";
}

$smtpSettings = array(
    "CEAT_SMTP_HOST" => getMailSetting("CEAT_SMTP_HOST"),
    "CEAT_SMTP_PORT" => getMailSetting("CEAT_SMTP_PORT"),
    "CEAT_SMTP_USERNAME" => getMailSetting("CEAT_SMTP_USERNAME"),
    "CEAT_SMTP_PASSWORD" => getMailSetting("CEAT_SMTP_PASSWORD"),
    "CEAT_SMTP_ENCRYPTION" => strtolower(getMailSetting("CEAT_SMTP_ENCRYPTION")),
    "CEAT_MAIL_FROM" => getMailSetting("CEAT_MAIL_FROM")
);

$missingSettings = array();
foreach ($smtpSettings as $name => $value) {
    if ($value === "") {
        $missingSettings[] = $name;
    }
}

$port = filter_var($smtpSettings["CEAT_SMTP_PORT"], FILTER_VALIDATE_INT, array(
    "options" => array("min_range" => 1, "max_range" => 65535)
));
$encryption = $smtpSettings["CEAT_SMTP_ENCRYPTION"];

if ($port === false || !in_array($encryption, array("tls", "ssl"), true) ||
    !filter_var($smtpSettings["CEAT_MAIL_FROM"], FILTER_VALIDATE_EMAIL)) {
    $missingSettings[] = "paramètres SMTP invalides";
}

$autoloadPath = dirname(__DIR__) . "/vendor/autoload.php";
if (!is_file($autoloadPath)) {
    $missingSettings[] = "dépendances Composer (vendor/autoload.php)";
}

if (!empty($missingSettings)) {
    error_log("Contact SMTP is not configured. Missing or invalid: " . implode(", ", $missingSettings));
    http_response_code(503);
    echo "Une erreur est survenue lors de l'envoi du mail. Veuillez réessayer plus tard.";
    exit;
}

require_once $autoloadPath;

try {
    $mailer = new \PHPMailer\PHPMailer\PHPMailer(true);
    $mailer->isSMTP();
    $mailer->Host = $smtpSettings["CEAT_SMTP_HOST"];
    $mailer->Port = $port;
    $mailer->SMTPAuth = true;
    $mailer->Username = $smtpSettings["CEAT_SMTP_USERNAME"];
    $mailer->Password = $smtpSettings["CEAT_SMTP_PASSWORD"];
    $mailer->SMTPSecure = $encryption === "ssl"
        ? \PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_SMTPS
        : \PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_STARTTLS;
    $mailer->Timeout = 15;
    $mailer->CharSet = \PHPMailer\PHPMailer\PHPMailer::CHARSET_UTF8;
    $mailer->setFrom($smtpSettings["CEAT_MAIL_FROM"], "CEAT Baouab");
    $mailer->addAddress($recipient);
    $mailer->addReplyTo($email);
    $mailer->Subject = "Nouvelle demande de contact - Site CEAT";
    $mailer->Body = $body;
    $mailer->isHTML(false);
    $mailer->send();
    echo "success";
} catch (\PHPMailer\PHPMailer\Exception $exception) {
    error_log("Contact SMTP delivery failed: " . $exception->getMessage());
    http_response_code(500);
    echo "L'envoi a échoué. Vérifiez le service SMTP et ses identifiants.";
}

?>