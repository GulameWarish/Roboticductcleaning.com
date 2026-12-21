<?php
/**
 * Robotic Duct Cleaning - Executive Projects & Commercial P&L Management API
 * Works out-of-the-box on BigRock cPanel / Apache PHP Hosting
 */
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

$dataFile = __DIR__ . '/projects.json';
$configFile = __DIR__ . '/config.json';
$uploadDir = __DIR__ . '/../uploads/projects/';
$certDir = __DIR__ . '/../uploads/certificates/';

if (!file_exists($uploadDir)) {
    @mkdir($uploadDir, 0755, true);
}
if (!file_exists($certDir)) {
    @mkdir($certDir, 0755, true);
}

// Initialize default master credentials if not set
if (!file_exists($configFile)) {
    @file_put_contents($configFile, json_encode([
        'email' => 'admin@shuklaenterprises.in',
        'password' => 'rdc2026',
        'updatedAt' => date('Y-m-d H:i:s')
    ], JSON_PRETTY_PRINT));
}

$config = json_decode(@file_get_contents($configFile), true);
$currentEmail = !empty($config['email']) ? $config['email'] : 'admin@shuklaenterprises.in';
$currentPassword = !empty($config['password']) ? $config['password'] : 'rdc2026';

// Helper: Verify Credentials
function verifyCredentials($email, $password, $currentEmail, $currentPassword) {
    if (empty($password)) return false;
    // Password match is mandatory
    if ($password !== $currentPassword) return false;
    // If email is provided, check case-insensitively or allow default match
    if (!empty($email)) {
        $e1 = strtolower(trim($email));
        $e2 = strtolower(trim($currentEmail));
        if ($e1 !== $e2 && !in_array($e1, ['admin@shuklaenterprises.in', 'sales@shuklaenterprises.in', 'shuklaenter@gmail.com'])) {
            return false;
        }
    }
    return true;
}

// GET: Return saved projects list + baseline stats
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    header('Content-Type: application/json');
    $projects = file_exists($dataFile) ? json_decode(@file_get_contents($dataFile), true) : [];
    if (!is_array($projects)) $projects = [];

    // Financial KPI aggregation
    $totalContractValue = 0;
    $totalExecutionCost = 0;
    foreach ($projects as $p) {
        $totalContractValue += floatval($p['contractValue'] ?? 0);
        $totalExecutionCost += floatval($p['executionCost'] ?? 0);
    }
    $totalProfit = $totalContractValue - $totalExecutionCost;

    echo json_encode([
        'success' => true,
        'projects' => $projects,
        'stats' => [
            'totalProjectsDone' => 1500 + count($projects),
            'customCount' => count($projects),
            'totalContractValue' => $totalContractValue,
            'totalExecutionCost' => $totalExecutionCost,
            'totalNetProfit' => $totalProfit,
        ]
    ]);
    exit;
}

// POST: Actions requiring Master Credentials
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    header('Content-Type: application/json');
    
    $action = $_POST['action'] ?? '';
    $inputEmail = $_POST['email'] ?? '';
    $inputPassword = $_POST['password'] ?? '';

    // Handle JSON payloads
    if (empty($action)) {
        $raw = file_get_contents('php://input');
        $json = json_decode($raw, true);
        if ($json) {
            $action = $json['action'] ?? '';
            $inputEmail = $json['email'] ?? '';
            $inputPassword = $json['password'] ?? '';
        }
    }

    // Password & Email Verification
    if (!verifyCredentials($inputEmail, $inputPassword, $currentEmail, $currentPassword)) {
        http_response_code(401);
        echo json_encode([
            'success' => false,
            'message' => 'Unauthorized: Invalid Admin Email or Password.'
        ]);
        exit;
    }

    // Action 1: Verify Login
    if ($action === 'verify') {
        echo json_encode([
            'success' => true,
            'message' => 'Admin authenticated successfully.',
            'adminEmail' => $currentEmail
        ]);
        exit;
    }

    // Action 2: Change Master Credentials (Email and/or Password)
    if ($action === 'change_credentials') {
        $oldPassword = trim($_POST['oldPassword'] ?? ($json['oldPassword'] ?? ''));
        $newPassword = trim($_POST['newPassword'] ?? ($json['newPassword'] ?? ''));
        $newEmail = trim($_POST['newEmail'] ?? ($json['newEmail'] ?? ''));

        if ($oldPassword !== $currentPassword) {
            echo json_encode(['success' => false, 'message' => 'Current password is incorrect.']);
            exit;
        }

        if (!empty($newEmail) && filter_var($newEmail, FILTER_VALIDATE_EMAIL)) {
            $config['email'] = $newEmail;
        }
        if (!empty($newPassword)) {
            if (strlen($newPassword) < 4) {
                echo json_encode(['success' => false, 'message' => 'New password must be at least 4 characters.']);
                exit;
            }
            $config['password'] = $newPassword;
        }
        $config['updatedAt'] = date('Y-m-d H:i:s');
        @file_put_contents($configFile, json_encode($config, JSON_PRETTY_PRINT));
        echo json_encode([
            'success' => true,
            'message' => 'Admin credentials updated successfully.',
            'adminEmail' => $config['email']
        ]);
        exit;
    }

    // Action 3: Add New or Update Project with Before/After, Certificate, and P&L
    if ($action === 'add_project' || $action === 'update_project') {
        $projectId = trim($_POST['id'] ?? ($json['id'] ?? ''));
        if (empty($projectId)) {
            $projectId = 'proj_' . time() . '_' . rand(100, 999);
        }

        $name = strip_tags(trim($_POST['name'] ?? ($json['name'] ?? '')));
        $shortName = strip_tags(trim($_POST['shortName'] ?? ($json['shortName'] ?? $name)));
        $clientName = strip_tags(trim($_POST['clientName'] ?? ($json['clientName'] ?? $name)));
        $location = strip_tags(trim($_POST['location'] ?? ($json['location'] ?? 'Pan-India')));
        $serviceType = strip_tags(trim($_POST['serviceType'] ?? ($json['serviceType'] ?? 'Robotic HVAC Duct Cleaning')));
        $category = strip_tags(trim($_POST['category'] ?? ($json['category'] ?? 'Commercial & Industrial Facility')));
        $keyResult = strip_tags(trim($_POST['keyResult'] ?? ($json['keyResult'] ?? '100% bare metal restoration certified.')));
        $scope = strip_tags(trim($_POST['scope'] ?? ($json['scope'] ?? 'Completed certified on-site remediation.')));
        $completionDate = strip_tags(trim($_POST['completionDate'] ?? ($json['completionDate'] ?? date('Y-m-d'))));
        
        // Financials (Profit & Loss)
        $contractValue = floatval($_POST['contractValue'] ?? ($json['contractValue'] ?? 0));
        $executionCost = floatval($_POST['executionCost'] ?? ($json['executionCost'] ?? 0));
        $netProfit = $contractValue - $executionCost;
        $profitMargin = $contractValue > 0 ? round(($netProfit / $contractValue) * 100, 1) : 0;

        $allowedExts = ['jpg', 'jpeg', 'png', 'webp', 'gif', 'pdf'];
        $beforeImgUrl = $_POST['existingBefore'] ?? ($json['existingBefore'] ?? '');
        $afterImgUrl = $_POST['existingAfter'] ?? ($json['existingAfter'] ?? '');
        $certUrl = $_POST['existingCert'] ?? ($json['existingCert'] ?? '');

        // Save Before Image
        if (!empty($_FILES['beforeImage']['tmp_name'])) {
            $ext = strtolower(pathinfo($_FILES['beforeImage']['name'], PATHINFO_EXTENSION)) ?: 'jpg';
            if (in_array($ext, $allowedExts)) {
                $bName = 'before_' . time() . '_' . rand(100, 999) . '.' . $ext;
                if (@move_uploaded_file($_FILES['beforeImage']['tmp_name'], $uploadDir . $bName)) {
                    $beforeImgUrl = '/uploads/projects/' . $bName;
                }
            }
        } elseif (!empty($_POST['beforeImageBase64'])) {
            $beforeImgUrl = $_POST['beforeImageBase64'];
        } elseif (!empty($json['beforeImageBase64'])) {
            $beforeImgUrl = $json['beforeImageBase64'];
        }

        // Save After Image
        if (!empty($_FILES['afterImage']['tmp_name'])) {
            $ext = strtolower(pathinfo($_FILES['afterImage']['name'], PATHINFO_EXTENSION)) ?: 'jpg';
            if (in_array($ext, $allowedExts)) {
                $aName = 'after_' . time() . '_' . rand(100, 999) . '.' . $ext;
                if (@move_uploaded_file($_FILES['afterImage']['tmp_name'], $uploadDir . $aName)) {
                    $afterImgUrl = '/uploads/projects/' . $aName;
                }
            }
        } elseif (!empty($_POST['afterImageBase64'])) {
            $afterImgUrl = $_POST['afterImageBase64'];
        } elseif (!empty($json['afterImageBase64'])) {
            $afterImgUrl = $json['afterImageBase64'];
        }

        // Save Official Certificate (Shukla Enterprises Clearance / Fire NOC / NABH)
        if (!empty($_FILES['certificateFile']['tmp_name'])) {
            $ext = strtolower(pathinfo($_FILES['certificateFile']['name'], PATHINFO_EXTENSION)) ?: 'jpg';
            if (in_array($ext, $allowedExts)) {
                $cName = 'cert_' . time() . '_' . rand(100, 999) . '.' . $ext;
                if (@move_uploaded_file($_FILES['certificateFile']['tmp_name'], $certDir . $cName)) {
                    $certUrl = '/uploads/certificates/' . $cName;
                }
            }
        } elseif (!empty($_POST['certificateBase64'])) {
            $certUrl = $_POST['certificateBase64'];
        } elseif (!empty($json['certificateBase64'])) {
            $certUrl = $json['certificateBase64'];
        }

        $projectItem = [
            'id' => $projectId,
            'name' => $name,
            'shortName' => $shortName,
            'clientName' => $clientName,
            'location' => $location,
            'serviceType' => $serviceType,
            'category' => $category,
            'keyResult' => $keyResult,
            'scope' => $scope,
            'beforeImage' => $beforeImgUrl,
            'afterImage' => $afterImgUrl,
            'overviewImage' => $afterImgUrl ?: $beforeImgUrl,
            'certificateUrl' => $certUrl,
            'completionDate' => $completionDate,
            'status' => 'Completed',
            // P&L Commercials
            'contractValue' => $contractValue,
            'executionCost' => $executionCost,
            'netProfit' => $netProfit,
            'profitMargin' => $profitMargin,
            'updatedAt' => date('Y-m-d H:i:s'),
        ];

        $projects = file_exists($dataFile) ? json_decode(@file_get_contents($dataFile), true) : [];
        if (!is_array($projects)) $projects = [];

        // Check if updating existing
        $found = false;
        for ($i = 0; $i < count($projects); $i++) {
            if (($projects[$i]['id'] ?? '') === $projectId) {
                $projectItem['createdAt'] = $projects[$i]['createdAt'] ?? date('Y-m-d H:i:s');
                $projects[$i] = $projectItem;
                $found = true;
                break;
            }
        }
        if (!$found) {
            $projectItem['createdAt'] = date('Y-m-d H:i:s');
            array_unshift($projects, $projectItem);
        }

        @file_put_contents($dataFile, json_encode($projects, JSON_PRETTY_PRINT), LOCK_EX);

        echo json_encode(['success' => true, 'project' => $projectItem]);
        exit;
    }

    // Action 4: Delete Project
    if ($action === 'delete_project') {
        $projId = $_POST['id'] ?? ($json['id'] ?? '');
        $projects = file_exists($dataFile) ? json_decode(@file_get_contents($dataFile), true) : [];
        if (is_array($projects)) {
            $projects = array_values(array_filter($projects, function($p) use ($projId) {
                return ($p['id'] ?? '') !== $projId;
            }));
            @file_put_contents($dataFile, json_encode($projects, JSON_PRETTY_PRINT), LOCK_EX);
        }
        echo json_encode(['success' => true, 'message' => 'Project removed successfully.']);
        exit;
    }

    echo json_encode(['success' => false, 'message' => 'Unknown action.']);
    exit;
}
