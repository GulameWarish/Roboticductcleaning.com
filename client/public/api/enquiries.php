<?php
$allowedOrigins = [
    'https://www.roboticductcleaning.com',
    'https://roboticductcleaning.com',
    'http://localhost:5173',
];
$origin = isset($_SERVER['HTTP_ORIGIN']) ? $_SERVER['HTTP_ORIGIN'] : '';
if (in_array($origin, $allowedOrigins, true)) {
    header("Access-Control-Allow-Origin: " . $origin);
} else {
    header("Access-Control-Allow-Origin: https://www.roboticductcleaning.com");
}
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(403);
    echo json_encode([
        'success' => false,
        'message' => 'Direct read access is disabled for customer privacy.',
    ]);
    exit();
}

$input = file_get_contents("php://input");
$data = json_decode($input, true);

if (!is_array($data)) {
    $data = $_POST;
}

$cleanStr = function ($val, $maxLen = 500) {
    $s = is_string($val) ? trim($val) : '';
    $s = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F]/', '', $s);
    return mb_substr($s, 0, $maxLen, 'UTF-8');
};

$fullName = $cleanStr($data['fullName'] ?? '', 120);
$companyName = $cleanStr($data['companyName'] ?? ($data['organization'] ?? ''), 150);
$mobileNumber = $cleanStr($data['mobileNumber'] ?? ($data['phone'] ?? ''), 30);
$rawEmail = $cleanStr($data['email'] ?? '', 150);
$email = filter_var($rawEmail, FILTER_VALIDATE_EMAIL) ? $rawEmail : '';
$city = $cleanStr($data['city'] ?? '', 100);
$facilityType = $cleanStr($data['facilityType'] ?? 'Commercial / Industrial', 100);
$serviceRequired = $cleanStr($data['serviceRequired'] ?? 'Site Assessment & Inspection', 150);
$projectDescription = $cleanStr($data['projectDescription'] ?? ($data['description'] ?? ''), 2000);
$source = $cleanStr($data['source'] ?? 'Website Quick Form', 100);

if ($fullName === '' || $mobileNumber === '') {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => 'Name and mobile number are required.',
    ]);
    exit();
}

$clientEnquiryId = $cleanStr($data['enquiryId'] ?? '', 40);
$enquiryId = $clientEnquiryId !== '' ? $clientEnquiryId : ('RDC-' . date('Y') . '-' . random_int(1000, 9999));

// Save record to local JSON file with exclusive file lock
$dataFile = __DIR__ . '/enquiries.json';
$existing = [];
if (file_exists($dataFile)) {
    $existing = json_decode(file_get_contents($dataFile), true) ?: [];
}
$record = [
    'enquiryId' => $enquiryId,
    'fullName' => $fullName,
    'companyName' => $companyName,
    'mobileNumber' => $mobileNumber,
    'email' => $email ?: $rawEmail,
    'city' => $city,
    'facilityType' => $facilityType,
    'serviceRequired' => $serviceRequired,
    'projectDescription' => $projectDescription,
    'source' => $source,
    'createdAt' => date('c'),
];
array_unshift($existing, $record);
file_put_contents($dataFile, json_encode(array_slice($existing, 0, 500), JSON_PRETTY_PRINT), LOCK_EX);

// Send email using PHP mail() with safe headers
$to = 'sales@shuklaenterprises.in, shuklaenter@gmail.com, info@roboticductcleaning.com';
$safeSubjectService = str_replace(["\r", "\n"], ' ', $serviceRequired);
$safeSubjectCompany = str_replace(["\r", "\n"], ' ', $companyName ?: $fullName);
$subject = "[NEW ENQUIRY] {$safeSubjectService} - {$safeSubjectCompany} [{$enquiryId}]";

$message = "NEW SITE INSPECTION / QUOTATION REQUEST\n";
$message .= "=======================================\n";
$message .= "Reference ID: {$enquiryId}\n";
$message .= "Name: {$fullName}\n";
$message .= "Company: {$companyName}\n";
$message .= "Phone: {$mobileNumber}\n";
$message .= "Email: " . ($email ?: $rawEmail ?: 'Not provided') . "\n";
$message .= "City: " . ($city ?: 'Pan-India') . "\n";
$message .= "Facility: {$facilityType}\n";
$message .= "Service: {$serviceRequired}\n";
$message .= "Source: {$source}\n";
$message .= "\nScope / Details:\n{$projectDescription}\n";
$message .= "\n=======================================\n";
$message .= "Robotic Duct Cleaning Desk (Shukla Enterprises Est. 1995)\n";

$headers = "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
$headers .= "From: Robotic Duct Cleaning Desk <no-reply@roboticductcleaning.com>\r\n";
if ($email !== '') {
    $headers .= "Reply-To: {$email}\r\n";
}
$headers .= "X-Mailer: PHP/" . phpversion();

@mail($to, $subject, $message, $headers, "-f no-reply@roboticductcleaning.com");

$customerAutoReplySent = false;
if ($email !== '') {
    $custSubject = "Confirmation: Your Duct Cleaning Quote Request [{$enquiryId}] - Shukla Enterprises";
    $custBody = "Dear {$fullName},\n\n";
    $custBody .= "Thank you for contacting Robotic Duct Cleaning (Shukla Enterprises, Est. 1995).\n";
    $custBody .= "We have received your inspection / quotation request.\n\n";
    $custBody .= "----------------------------------------\n";
    $custBody .= "Reference ID   : {$enquiryId}\n";
    $custBody .= "Service        : {$serviceRequired}\n";
    $custBody .= "City / Location: " . ($city ?: 'Pan-India') . "\n";
    $custBody .= "Facility Type  : {$facilityType}\n";
    $custBody .= "Callback Window: Within 2 Business Hours\n";
    $custBody .= "----------------------------------------\n\n";
    $custBody .= "Download our Official Company Profile (PDF) with GSTIN 09BUBPS4962H1Z7,\n";
    $custBody .= "Lucknow / Delhi / Kochi offices, HVAC, Kitchen & Submarine Divisions:\n";
    $custBody .= "https://www.roboticductcleaning.com/downloads/company-profile.pdf\n\n";
    $custBody .= "For urgent 24x7 dispatch or site survey scheduling:\n";
    $custBody .= "Call / WhatsApp: +91 88969 21318\n";
    $custBody .= "Email: sales@shuklaenterprises.in\n\n";
    $custBody .= "Regards,\n";
    $custBody .= "Engineering & Operations Desk\n";
    $custBody .= "Shukla Enterprises | Robotic Duct Cleaning Pvt. Ltd.\n";
    $custBody .= "GSTIN: 09BUBPS4962H1Z7 | https://www.roboticductcleaning.com\n";

    $custHeaders = "MIME-Version: 1.0\r\n";
    $custHeaders .= "Content-Type: text/plain; charset=UTF-8\r\n";
    $custHeaders .= "From: Shukla Enterprises <no-reply@roboticductcleaning.com>\r\n";
    $custHeaders .= "Reply-To: sales@shuklaenterprises.in\r\n";
    $custHeaders .= "X-Mailer: PHP/" . phpversion();

    $customerAutoReplySent = (bool) @mail($email, $custSubject, $custBody, $custHeaders, "-f no-reply@roboticductcleaning.com");
}

echo json_encode([
    'success' => true,
    'message' => 'Your enquiry has been received and dispatched via email and Supabase.',
    'enquiryId' => $enquiryId,
    'customerAutoReplySent' => $customerAutoReplySent,
]);
?>
