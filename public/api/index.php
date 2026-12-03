<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

// Determine secure storage directory outside public_html when possible
$docRoot = rtrim($_SERVER['DOCUMENT_ROOT'] ?? dirname(__DIR__), '/');
$parentDir = dirname($docRoot);
$dataDir = is_writable($parentDir) ? ($parentDir . '/wtg-data') : ($docRoot . '/wtg-data');
$backupDir = $dataDir . '/backups';
$sessionDir = $dataDir . '/sessions';
$uploadsDir = $docRoot . '/uploads';

foreach ([$dataDir, $backupDir, $sessionDir, $uploadsDir] as $dir) {
    if (!is_dir($dir)) {
        @mkdir($dir, 0755, true);
    }
}

// Protect fallback directory inside webroot if ever used
$htProtect = $dataDir . '/.htaccess';
if ($dataDir === $docRoot . '/wtg-data' && !file_exists($htProtect)) {
    @file_put_contents($htProtect, "Require all denied\n");
}

$storeFile = $dataDir . '/store.json';

function jsonResponse(array $payload, int $status = 200): void {
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

function getJsonBody(): array {
    $raw = file_get_contents('php://input');
    if (!$raw) return [];
    $decoded = json_decode($raw, true);
    return is_array($decoded) ? $decoded : [];
}

function defaultStore(): array {
    $now = gmdate('c');
    return [
        'siteSettings' => [
            'homepage' => [
                'eyebrow' => 'PURE GOA EXPERIENCES · GAME OF TRIPS',
                'heroTitle' => 'Goa, Curated the Way Locals Live It.',
                'heroSubtitle' => 'From Grand Island scuba reefs and Dudhsagar jungle safaris to Fontainhas heritage walks and luxury sunset yachts.',
                'heroImage' => '/images/goa-gallery/beach-huts.webp',
                'ctaPrimaryText' => 'Explore Goa Packages',
                'ctaSecondaryText' => 'Help Me Pick',
                'packagesSectionEyebrow' => 'GOA COMPLETE PACKAGES',
                'packagesSectionTitle' => 'All-Inclusive Goa Holiday Packages',
                'packagesSectionSubtitle' => 'Curated North & South Goa stays, airport transfers, and sightseeing bundled together.',
                'activitiesSectionEyebrow' => 'GOA ACTIVITY PACKAGES',
                'activitiesSectionTitle' => 'Top Goa Water Sports, Cruises & Trails',
                'activitiesSectionSubtitle' => 'Direct jetty prices, verified Goa operators, and instant online booking.',
                'regionsTitle' => 'Explore Pure Goa Regions',
                'regionsSubtitle' => 'Every corner of Goa — coastal parties, heritage lanes, coral islands & serene south.',
                'regions' => [
                    [
                        'id' => 'north-goa',
                        'title' => 'North Goa Coast',
                        'subtitle' => 'Aguada, Chapora, Baga, Anjuna & Vagator',
                        'image' => '/images/goa-gallery/fort-aguada-aerial.webp',
                        'filterRegion' => 'North Goa',
                    ],
                    [
                        'id' => 'south-goa',
                        'title' => 'South Goa & Dudhsagar',
                        'subtitle' => 'Old Goa cathedrals, Colva, Palolem & waterfalls',
                        'image' => '/images/goa-gallery/dudhsagar-falls.webp',
                        'filterRegion' => 'South Goa',
                    ],
                    [
                        'id' => 'islands-sea',
                        'title' => 'Grand Island & Water Sports',
                        'subtitle' => 'Scuba diving, parasailing, yachts & river cruises',
                        'image' => '/images/goa-gallery/scuba.webp',
                        'filterRegion' => 'Islands & Sea',
                    ],
                    [
                        'id' => 'offbeat-goa',
                        'title' => 'Offbeat & Heritage Goa',
                        'subtitle' => 'Fontainhas Latin Quarter, Divar Island & spice farms',
                        'image' => '/images/goa-gallery/bom-jesus.webp',
                        'filterRegion' => 'Offbeat Goa',
                    ],
                ],
                'trustStats' => [
                    ['value' => '45,000+', 'label' => 'Happy Goa Travellers'],
                    ['value' => '4.9 / 5', 'label' => 'Verified Guest Rating'],
                    ['value' => '100% GOA', 'label' => 'Pure Goa Specialists'],
                    ['value' => 'RAZORPAY', 'label' => 'Secure Online Booking'],
                ],
                'aboutHeadline' => 'Your Dedicated Pure-Goa Travel Partner',
                'aboutBody' => 'Way To Goa is the dedicated Goa experiences division of Game of Trips, connecting travellers directly with vetted Goa boat captains, PADI dive teams, heritage guides, and handpicked resorts.',
                'footerTagline' => 'Pure Goa complete holidays & activity packages powered by Game of Trips.',
            ],
            'theme' => [
                'presetId' => 'goan-sunset-obsidian',
                'primary' => '#0b0f14',
                'accent' => '#d99b26',
                'secondary' => '#0d5c63',
                'background' => '#faf9f6',
                'surface' => '#ffffff',
                'text' => '#1c2430',
            ],
            'contact' => [
                'brandName' => 'Way To Goa',
                'parentCompany' => 'Game of Trips',
                'parentUrl' => 'https://gameoftrips.in',
                'proprietor' => 'Vinay',
                'gstin' => '07ASTPV1560B2ZI',
                'phone' => '+91 96502 22355',
                'secondaryPhone' => '+91 999 777 8948',
                'supportPhone' => '+91 99534 20404',
                'whatsappNumber' => '919650222355',
                'mainWhatsappNumber' => '918851870062',
                'email' => 'admin@gameoftrips.in',
                'hours' => '10 AM – 8 PM IST · 24×7 On-Trip Support',
                'headOfficeTitle' => 'Head Office — Delhi',
                'headOfficeAddress' => 'Office 10, 1st Floor, RZ-121C, Opposite ICICI Bank, Sanjay Nagar, Sector 2, Rohini, Delhi 110085, India',
                'headOfficeMapsUrl' => 'https://www.google.com/maps/search/?api=1&query=RZ-121C+Sanjay+Nagar+Sector+2+Rohini+Delhi+110085',
                'branchOfficeTitle' => 'Branch Office — Surat',
                'branchOfficeAddress' => 'M-23, Hira Panna Shopping Centre, Opposite HDFC Bank, Beside Maheshwari Bhavan, City Light, Surat, Gujarat 395007, India',
                'branchOfficeMapsUrl' => 'https://www.google.com/maps/search/?api=1&query=Hira+Panna+Shopping+Centre+City+Light+Surat+395007',
                'goaDeskNote' => 'On-ground Goa operations desk coordinated via +91 96502 22355.',
            ],
            'payment' => [
                'razorpayMode' => 'test',
                'razorpayTestKeyId' => '',
                'razorpayTestKeySecret' => '',
                'razorpayLiveKeyId' => '',
                'razorpayLiveKeySecret' => '',
                'currency' => 'INR',
                'allowPartialDeposit' => true,
                'defaultDepositPercent' => 50,
                'allPackagesSellable' => true,
            ],
            'emailAlerts' => [
                'enabled' => true,
                'notifyEmail' => 'admin@gameoftrips.in',
                'ccEmail' => '',
                'fromName' => 'Way To Goa · Game of Trips',
                'subjectPrefix' => '[Way To Goa]',
                'notifyOnInquiry' => true,
                'notifyOnBooking' => true,
                'notifyOnPayment' => true,
            ],
            'whatsappAlerts' => [
                'enabled' => false,
                'provider' => 'meta_cloud',
                'apiUrl' => 'https://graph.facebook.com/v20.0/',
                'phoneNumberId' => '',
                'accessToken' => '',
                'adminAlertNumber' => '919650222355',
                'autoSendToCustomer' => true,
                'inquiryTemplate' => 'Hi {{name}}, thanks for enquiring with Way To Goa about {{package}}! Our Goa team will reach out shortly.',
                'bookingTemplate' => 'Confirmed! Booking {{ref}} for {{package}} on {{date}}. Paid: ₹{{paid}}. Support: +91 99534 20404.',
                'paymentTemplate' => 'Payment of ₹{{paid}} received for {{package}} ({{ref}}). Balance due at check-in: ₹{{balance}}.',
            ],
        ],
        'packages' => [],
        'promoCodes' => [],
        'users' => [
            [
                'id' => 'usr_super_1',
                'name' => 'Vinay (Founder)',
                'email' => 'admin@gameoftrips.in',
                'phone' => '+91 999 777 8948',
                'role' => 'super_admin',
                'department' => 'Management',
                'permissions' => ['packages', 'homepage', 'theme', 'promos', 'inquiries', 'payments', 'analytics', 'settings', 'team', 'backups', 'media'],
                'active' => true,
                'passwordHash' => password_hash('WayToGoa@2026', PASSWORD_DEFAULT),
                'createdAt' => $now,
            ],
        ],
        'inquiries' => [],
        'payments' => [],
        'analytics' => [
            'visitorIds' => [],
            'totalVisitors' => 0,
            'totalPageViews' => 0,
            'totalClicks' => 0,
            'acceptedCount' => 0,
            'daily' => [],
            'pageCounts' => [],
            'packageClicks' => [],
            'recentEvents' => [],
        ],
        'backupsMeta' => [],
    ];
}

function loadStore(string $storeFile): array {
    if (!file_exists($storeFile)) {
        $initial = defaultStore();
        saveStore($storeFile, $initial);
        return $initial;
    }
    $fp = fopen($storeFile, 'rb');
    if (!$fp) return defaultStore();
    flock($fp, LOCK_SH);
    $content = stream_get_contents($fp);
    flock($fp, LOCK_UN);
    fclose($fp);
    $decoded = json_decode((string)$content, true);
    return is_array($decoded) ? $decoded : defaultStore();
}

function saveStore(string $storeFile, array $data): void {
    $fp = fopen($storeFile, 'cb');
    if (!$fp) return;
    flock($fp, LOCK_EX);
    ftruncate($fp, 0);
    rewind($fp);
    fwrite($fp, json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE));
    fflush($fp);
    flock($fp, LOCK_UN);
    fclose($fp);
}

function listGoaMedia(string $docRoot): array {
    $urls = [];
    $scanDirs = [
        '/images/goa-gallery' => $docRoot . '/images/goa-gallery',
        '/images' => $docRoot . '/images',
        '/uploads' => $docRoot . '/uploads',
    ];
    foreach ($scanDirs as $prefix => $dir) {
        if (!is_dir($dir)) continue;
        $files = scandir($dir);
        if (!$files) continue;
        foreach ($files as $f) {
            if ($f === '.' || $f === '..') continue;
            $full = $dir . '/' . $f;
            if (!is_file($full)) continue;
            $ext = strtolower(pathinfo($f, PATHINFO_EXTENSION));
            if (in_array($ext, ['jpg', 'jpeg', 'png', 'webp'], true)) {
                $urls[] = $prefix . '/' . $f;
            }
        }
    }
    return array_values(array_unique($urls));
}

function getAuthToken(): string {
    $headers = function_exists('getallheaders') ? getallheaders() : [];
    foreach ($headers as $k => $v) {
        if (strtolower((string)$k) === 'x-auth-token') return trim((string)$v);
        if (strtolower((string)$k) === 'authorization' && stripos((string)$v, 'Bearer ') === 0) {
            return trim(substr((string)$v, 7));
        }
    }
    if (!empty($_SERVER['HTTP_X_AUTH_TOKEN'])) return trim((string)$_SERVER['HTTP_X_AUTH_TOKEN']);
    return trim((string)($_GET['token'] ?? ''));
}

function requireAuth(string $sessionDir, array $store): array {
    $token = getAuthToken();
    if ($token === '' || !preg_match('/^[a-f0-9]{32,128}$/', $token)) {
        jsonResponse(['ok' => false, 'error' => 'Unauthorized'], 401);
    }
    $sessFile = $sessionDir . '/' . $token . '.json';
    if (!file_exists($sessFile)) {
        jsonResponse(['ok' => false, 'error' => 'Session expired'], 401);
    }
    $sess = json_decode((string)file_get_contents($sessFile), true);
    if (!is_array($sess) || ($sess['expiresAt'] ?? 0) < time()) {
        @unlink($sessFile);
        jsonResponse(['ok' => false, 'error' => 'Session expired'], 401);
    }
    foreach ($store['users'] as $u) {
        if ($u['id'] === ($sess['userId'] ?? '') && !empty($u['active'])) {
            unset($u['passwordHash']);
            return $u;
        }
    }
    jsonResponse(['ok' => false, 'error' => 'Account disabled or missing'], 401);
}

function sendAlertEmail(array $settings, string $subject, string $body): void {
    $cfg = $settings['emailAlerts'] ?? [];
    if (empty($cfg['enabled']) || empty($cfg['notifyEmail'])) return;
    $to = $cfg['notifyEmail'];
    $prefix = trim((string)($cfg['subjectPrefix'] ?? '[Way To Goa]'));
    $fromName = trim((string)($cfg['fromName'] ?? 'Way To Goa'));
    $headers = "From: {$fromName} <noreply@way2goa.in>\r\nContent-Type: text/plain; charset=UTF-8\r\n";
    if (!empty($cfg['ccEmail'])) {
        $headers .= "Cc: {$cfg['ccEmail']}\r\n";
    }
    @mail($to, "{$prefix} {$subject}", $body, $headers);
}

function sanitizePublicSettings(array $settings): array {
    $pay = $settings['payment'] ?? [];
    $mode = ($pay['razorpayMode'] ?? 'test') === 'live' ? 'live' : 'test';
    $activeKeyId = $mode === 'live'
        ? (string)($pay['razorpayLiveKeyId'] ?? '')
        : (string)($pay['razorpayTestKeyId'] ?? '');

    return [
        'homepage' => $settings['homepage'],
        'theme' => $settings['theme'],
        'contact' => $settings['contact'],
        'paymentPublic' => [
            'razorpayMode' => $mode,
            'razorpayKeyId' => $activeKeyId,
            'currency' => $pay['currency'] ?? 'INR',
            'allowPartialDeposit' => !empty($pay['allowPartialDeposit']),
            'defaultDepositPercent' => (int)($pay['defaultDepositPercent'] ?? 50),
            'allPackagesSellable' => !empty($pay['allPackagesSellable']),
        ],
    ];
}

$action = (string)($_GET['action'] ?? 'public_bootstrap');
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$store = loadStore($storeFile);

// 1. Public Bootstrap
if ($action === 'public_bootstrap') {
    jsonResponse([
        'ok' => true,
        'settings' => sanitizePublicSettings($store['siteSettings']),
        'packages' => array_values($store['packages']),
        'media' => listGoaMedia($docRoot),
    ]);
}

// 2. Analytics Tracking
if ($action === 'track' && $method === 'POST') {
    $body = getJsonBody();
    $visitorId = trim((string)($body['visitorId'] ?? ''));
    $eventType = trim((string)($body['eventType'] ?? 'pageview'));
    $path = trim((string)($body['path'] ?? '/'));
    $label = trim((string)($body['label'] ?? ''));
    $dayKey = gmdate('Y-m-d');

    $an = &$store['analytics'];
    if (!isset($an['daily'][$dayKey])) {
        $an['daily'][$dayKey] = ['visitors' => 0, 'pageViews' => 0, 'clicks' => 0, 'accepted' => 0];
    }

    if ($visitorId !== '' && !in_array($visitorId, $an['visitorIds'], true)) {
        $an['visitorIds'][] = $visitorId;
        if (count($an['visitorIds']) > 5000) {
            $an['visitorIds'] = array_slice($an['visitorIds'], -5000);
        }
        $an['totalVisitors'] = (int)$an['totalVisitors'] + 1;
        $an['daily'][$dayKey]['visitors'] += 1;
    }

    if ($eventType === 'pageview') {
        $an['totalPageViews'] = (int)$an['totalPageViews'] + 1;
        $an['daily'][$dayKey]['pageViews'] += 1;
        $an['pageCounts'][$path] = (int)($an['pageCounts'][$path] ?? 0) + 1;
    } elseif ($eventType === 'click') {
        $an['totalClicks'] = (int)$an['totalClicks'] + 1;
        $an['daily'][$dayKey]['clicks'] += 1;
        if ($label !== '') {
            $an['packageClicks'][$label] = (int)($an['packageClicks'][$label] ?? 0) + 1;
        }
    } elseif ($eventType === 'accepted') {
        $an['acceptedCount'] = (int)$an['acceptedCount'] + 1;
        $an['daily'][$dayKey]['accepted'] += 1;
    }

    array_unshift($an['recentEvents'], [
        'time' => gmdate('c'),
        'type' => $eventType,
        'path' => $path,
        'label' => $label,
    ]);
    $an['recentEvents'] = array_slice($an['recentEvents'], 0, 50);

    saveStore($storeFile, $store);
    jsonResponse(['ok' => true]);
}

// 3. Validate Promo Code
if ($action === 'validate_promo' && $method === 'POST') {
    $body = getJsonBody();
    $code = strtoupper(trim((string)($body['code'] ?? '')));
    $subtotal = (float)($body['subtotal'] ?? 0);
    $packageType = (string)($body['packageType'] ?? 'all');

    foreach ($store['promoCodes'] as $p) {
        if (strtoupper((string)$p['code']) === $code && !empty($p['active'])) {
            if (!empty($p['expiresAt']) && strtotime((string)$p['expiresAt']) < time()) {
                jsonResponse(['ok' => false, 'error' => 'Promo code has expired'], 400);
            }
            if (($p['appliesTo'] ?? 'all') !== 'all' && $p['appliesTo'] !== $packageType) {
                jsonResponse(['ok' => false, 'error' => 'Promo code not valid for this package category'], 400);
            }
            if ($subtotal < (float)($p['minOrderAmount'] ?? 0)) {
                jsonResponse([
                    'ok' => false,
                    'error' => 'Minimum order ₹' . number_format((float)$p['minOrderAmount']),
                ], 400);
            }
            $disc = $p['discountType'] === 'percent'
                ? round($subtotal * ((float)$p['discountValue'] / 100))
                : (float)$p['discountValue'];
            if (!empty($p['maxDiscount']) && $disc > (float)$p['maxDiscount']) {
                $disc = (float)$p['maxDiscount'];
            }
            jsonResponse([
                'ok' => true,
                'promo' => $p,
                'discountAmount' => max(0, min($subtotal, $disc)),
            ]);
        }
    }
    jsonResponse(['ok' => false, 'error' => 'Invalid or inactive promo code'], 404);
}

// 4. Submit Inquiry
if ($action === 'submit_inquiry' && $method === 'POST') {
    $body = getJsonBody();
    $name = trim((string)($body['name'] ?? ''));
    $phone = trim((string)($body['phone'] ?? ''));
    $email = trim((string)($body['email'] ?? ''));
    if ($name === '' || ($phone === '' && $email === '')) {
        jsonResponse(['ok' => false, 'error' => 'Name and contact details are required'], 400);
    }

    $inquiry = [
        'id' => 'inq_' . bin2hex(random_bytes(5)),
        'name' => $name,
        'phone' => $phone,
        'email' => $email,
        'travelDate' => trim((string)($body['travelDate'] ?? '')),
        'guests' => trim((string)($body['guests'] ?? '')),
        'packageTitle' => trim((string)($body['packageTitle'] ?? 'General Goa Inquiry')),
        'source' => trim((string)($body['source'] ?? 'website')),
        'message' => trim((string)($body['message'] ?? '')),
        'status' => 'new',
        'assignedTo' => '',
        'notes' => '',
        'createdAt' => gmdate('c'),
    ];

    array_unshift($store['inquiries'], $inquiry);
    saveStore($storeFile, $store);

    if (!empty($store['siteSettings']['emailAlerts']['notifyOnInquiry'])) {
        sendAlertEmail(
            $store['siteSettings'],
            "New Inquiry from {$name}",
            "Name: {$name}\nPhone: {$phone}\nEmail: {$email}\nPackage: {$inquiry['packageTitle']}\nTravel Date: {$inquiry['travelDate']}\nMessage: {$inquiry['message']}\n"
        );
    }

    jsonResponse(['ok' => true, 'inquiry' => $inquiry]);
}

// 5. Create Razorpay Order (when Key ID + Secret exist)
if ($action === 'create_razorpay_order' && $method === 'POST') {
    $body = getJsonBody();
    $amountInr = (int)round((float)($body['amount'] ?? 0));
    if ($amountInr <= 0) {
        jsonResponse(['ok' => false, 'error' => 'Invalid payment amount'], 400);
    }
    $pay = $store['siteSettings']['payment'];
    $mode = ($pay['razorpayMode'] ?? 'test') === 'live' ? 'live' : 'test';
    $keyId = $mode === 'live' ? (string)$pay['razorpayLiveKeyId'] : (string)$pay['razorpayTestKeyId'];
    $secret = $mode === 'live' ? (string)$pay['razorpayLiveKeySecret'] : (string)$pay['razorpayTestKeySecret'];

    if ($keyId !== '' && $secret !== '' && function_exists('curl_init')) {
        $ch = curl_init('https://api.razorpay.com/v1/orders');
        curl_setopt_array($ch, [
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_POST => true,
            CURLOPT_USERPWD => $keyId . ':' . $secret,
            CURLOPT_HTTPHEADER => ['Content-Type: application/json'],
            CURLOPT_POSTFIELDS => json_encode([
                'amount' => $amountInr * 100,
                'currency' => $pay['currency'] ?? 'INR',
                'receipt' => 'wtg_' . time(),
            ]),
            CURLOPT_TIMEOUT => 15,
        ]);
        $resp = curl_exec($ch);
        $code = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);
        $parsed = json_decode((string)$resp, true);
        if ($code >= 200 && $code < 300 && !empty($parsed['id'])) {
            jsonResponse([
                'ok' => true,
                'orderId' => $parsed['id'],
                'amountPaise' => $amountInr * 100,
                'keyId' => $keyId,
                'mode' => $mode,
            ]);
        }
    }

    jsonResponse([
        'ok' => true,
        'orderId' => null,
        'amountPaise' => $amountInr * 100,
        'keyId' => $keyId,
        'mode' => $mode,
    ]);
}

// 6. Complete Booking / Payment Record
if ($action === 'complete_booking' && $method === 'POST') {
    $body = getJsonBody();
    $pay = $store['siteSettings']['payment'];
    $mode = ($pay['razorpayMode'] ?? 'test') === 'live' ? 'live' : 'test';
    $keyId = $mode === 'live' ? (string)$pay['razorpayLiveKeyId'] : (string)$pay['razorpayTestKeyId'];
    $secret = $mode === 'live' ? (string)$pay['razorpayLiveKeySecret'] : (string)$pay['razorpayTestKeySecret'];

    $rzpOrderId = trim((string)($body['razorpayOrderId'] ?? ''));
    $rzpPaymentId = trim((string)($body['razorpayPaymentId'] ?? ''));
    $rzpSignature = trim((string)($body['razorpaySignature'] ?? ''));

    if ($rzpOrderId !== '' && $rzpPaymentId !== '' && $rzpSignature !== '' && $secret !== '') {
        $expected = hash_hmac('sha256', $rzpOrderId . '|' . $rzpPaymentId, $secret);
        if (!hash_equals($expected, $rzpSignature)) {
            jsonResponse(['ok' => false, 'error' => 'Razorpay signature verification failed'], 400);
        }
    }

    $totalAmount = (float)($body['totalAmount'] ?? 0);
    $paidAmount = (float)($body['paidAmount'] ?? 0);
    $balanceAmount = max(0, $totalAmount - $paidAmount);
    $promoCode = strtoupper(trim((string)($body['promoCode'] ?? '')));

    if ($promoCode !== '') {
        foreach ($store['promoCodes'] as &$p) {
            if (strtoupper((string)$p['code']) === $promoCode) {
                $p['usageCount'] = (int)($p['usageCount'] ?? 0) + 1;
            }
        }
        unset($p);
    }

    $ref = 'WTG-' . strtoupper(substr(bin2hex(random_bytes(3)), 0, 6));
    $paymentRecord = [
        'id' => 'pay_' . bin2hex(random_bytes(5)),
        'bookingRef' => $ref,
        'packageId' => (string)($body['packageId'] ?? ''),
        'packageTitle' => (string)($body['packageTitle'] ?? ''),
        'packageType' => (string)($body['packageType'] ?? ''),
        'departureDate' => (string)($body['departureDate'] ?? ''),
        'guestsSummary' => (string)($body['guestsSummary'] ?? ''),
        'customerName' => trim((string)($body['customerName'] ?? '')),
        'customerEmail' => trim((string)($body['customerEmail'] ?? '')),
        'customerPhone' => trim((string)($body['customerPhone'] ?? '')),
        'specialRequests' => trim((string)($body['specialRequests'] ?? '')),
        'promoCode' => $promoCode,
        'discountAmount' => (float)($body['discountAmount'] ?? 0),
        'totalAmount' => $totalAmount,
        'paidAmount' => $paidAmount,
        'balanceAmount' => $balanceAmount,
        'paymentMode' => $mode,
        'razorpayKeyUsed' => $keyId !== '' ? substr($keyId, 0, 14) . '...' : 'Test Simulation',
        'razorpayPaymentId' => $rzpPaymentId !== '' ? $rzpPaymentId : ('test_pay_' . substr(bin2hex(random_bytes(4)), 0, 8)),
        'razorpayOrderId' => $rzpOrderId,
        'status' => $balanceAmount > 0 ? 'partial' : 'paid',
        'createdAt' => gmdate('c'),
    ];

    array_unshift($store['payments'], $paymentRecord);

    // Increment accepted metrics
    $dayKey = gmdate('Y-m-d');
    if (!isset($store['analytics']['daily'][$dayKey])) {
        $store['analytics']['daily'][$dayKey] = ['visitors' => 0, 'pageViews' => 0, 'clicks' => 0, 'accepted' => 0];
    }
    $store['analytics']['acceptedCount'] = (int)$store['analytics']['acceptedCount'] + 1;
    $store['analytics']['daily'][$dayKey]['accepted'] += 1;

    saveStore($storeFile, $store);

    if (!empty($store['siteSettings']['emailAlerts']['notifyOnPayment'])) {
        sendAlertEmail(
            $store['siteSettings'],
            "Payment Received ({$ref}) - ₹{$paidAmount}",
            "Booking Ref: {$ref}\nCustomer: {$paymentRecord['customerName']} ({$paymentRecord['customerPhone']})\nPackage: {$paymentRecord['packageTitle']}\nDate: {$paymentRecord['departureDate']}\nPaid: ₹{$paidAmount} / Total: ₹{$totalAmount}\nMode: {$mode}\nRazorpay ID: {$paymentRecord['razorpayPaymentId']}\n"
        );
    }

    jsonResponse(['ok' => true, 'booking' => $paymentRecord]);
}

// 7. Login / Logout / Me
if ($action === 'login' && $method === 'POST') {
    $body = getJsonBody();
    $email = strtolower(trim((string)($body['email'] ?? '')));
    $password = (string)($body['password'] ?? '');

    foreach ($store['users'] as $u) {
        if (strtolower((string)$u['email']) === $email) {
            if (empty($u['active'])) {
                jsonResponse(['ok' => false, 'error' => 'Account is disabled'], 403);
            }
            if (!password_verify($password, (string)$u['passwordHash'])) {
                jsonResponse(['ok' => false, 'error' => 'Invalid credentials'], 401);
            }
            $token = bin2hex(random_bytes(32));
            file_put_contents($sessionDir . '/' . $token . '.json', json_encode([
                'userId' => $u['id'],
                'expiresAt' => time() + 86400 * 7,
            ]));
            unset($u['passwordHash']);
            jsonResponse(['ok' => true, 'token' => $token, 'user' => $u]);
        }
    }
    jsonResponse(['ok' => false, 'error' => 'Invalid credentials'], 401);
}

if ($action === 'logout') {
    $token = getAuthToken();
    if ($token !== '' && preg_match('/^[a-f0-9]{32,128}$/', $token)) {
        @unlink($sessionDir . '/' . $token . '.json');
    }
    jsonResponse(['ok' => true]);
}

if ($action === 'me') {
    $user = requireAuth($sessionDir, $store);
    jsonResponse(['ok' => true, 'user' => $user]);
}

// 8. Admin Dashboard Full State
if ($action === 'admin_dashboard') {
    $user = requireAuth($sessionDir, $store);
    $safeUsers = array_map(static function ($u) {
        unset($u['passwordHash']);
        return $u;
    }, $store['users']);

    $analyticsOut = $store['analytics'];
    unset($analyticsOut['visitorIds']);

    jsonResponse([
        'ok' => true,
        'currentUser' => $user,
        'siteSettings' => $store['siteSettings'],
        'packages' => array_values($store['packages']),
        'promoCodes' => array_values($store['promoCodes']),
        'users' => $safeUsers,
        'inquiries' => array_values($store['inquiries']),
        'payments' => array_values($store['payments']),
        'analytics' => $analyticsOut,
        'backups' => array_values($store['backupsMeta'] ?? []),
        'media' => listGoaMedia($docRoot),
    ]);
}

// 9. Packages CRUD (Goa Complete Packages & Goa Activity Packages)
if ($action === 'save_package' && $method === 'POST') {
    requireAuth($sessionDir, $store);
    $body = getJsonBody();
    $pkg = $body['package'] ?? null;
    if (!is_array($pkg) || empty($pkg['title'])) {
        jsonResponse(['ok' => false, 'error' => 'Package title is required'], 400);
    }
    if (empty($pkg['id'])) {
        $pkg['id'] = 'pkg_' . bin2hex(random_bytes(5));
        $pkg['createdAt'] = gmdate('c');
    }
    if (empty($pkg['slug'])) {
        $slug = strtolower(trim((string)preg_replace('/[^a-zA-Z0-9]+/', '-', (string)$pkg['title']), '-'));
        $pkg['slug'] = $slug . '-' . substr((string)$pkg['id'], -4);
    }

    $updated = false;
    foreach ($store['packages'] as $idx => $existing) {
        if ($existing['id'] === $pkg['id']) {
            $store['packages'][$idx] = $pkg;
            $updated = true;
            break;
        }
    }
    if (!$updated) {
        array_unshift($store['packages'], $pkg);
    }
    saveStore($storeFile, $store);
    jsonResponse(['ok' => true, 'package' => $pkg, 'packages' => array_values($store['packages'])]);
}

if ($action === 'delete_package' && $method === 'POST') {
    requireAuth($sessionDir, $store);
    $body = getJsonBody();
    $id = (string)($body['id'] ?? '');
    $store['packages'] = array_values(array_filter($store['packages'], static fn($p) => $p['id'] !== $id));
    saveStore($storeFile, $store);
    jsonResponse(['ok' => true, 'packages' => $store['packages']]);
}

// 10. Promo Codes CRUD
if ($action === 'save_promo' && $method === 'POST') {
    requireAuth($sessionDir, $store);
    $body = getJsonBody();
    $promo = $body['promo'] ?? null;
    if (!is_array($promo) || empty($promo['code'])) {
        jsonResponse(['ok' => false, 'error' => 'Promo code is required'], 400);
    }
    $promo['code'] = strtoupper(trim((string)$promo['code']));
    if (empty($promo['id'])) {
        $promo['id'] = 'prm_' . bin2hex(random_bytes(4));
        $promo['usageCount'] = 0;
    }
    $updated = false;
    foreach ($store['promoCodes'] as $idx => $existing) {
        if ($existing['id'] === $promo['id']) {
            $store['promoCodes'][$idx] = $promo;
            $updated = true;
            break;
        }
    }
    if (!$updated) {
        array_unshift($store['promoCodes'], $promo);
    }
    saveStore($storeFile, $store);
    jsonResponse(['ok' => true, 'promoCodes' => array_values($store['promoCodes'])]);
}

if ($action === 'delete_promo' && $method === 'POST') {
    requireAuth($sessionDir, $store);
    $body = getJsonBody();
    $id = (string)($body['id'] ?? '');
    $store['promoCodes'] = array_values(array_filter($store['promoCodes'], static fn($p) => $p['id'] !== $id));
    saveStore($storeFile, $store);
    jsonResponse(['ok' => true, 'promoCodes' => $store['promoCodes']]);
}

// 11. Site Settings Save (Homepage, Theme, Contact, Payment, Email, WhatsApp)
if ($action === 'save_settings' && $method === 'POST') {
    requireAuth($sessionDir, $store);
    $body = getJsonBody();
    foreach (['homepage', 'theme', 'contact', 'payment', 'emailAlerts', 'whatsappAlerts'] as $section) {
        if (isset($body[$section]) && is_array($body[$section])) {
            $store['siteSettings'][$section] = array_merge($store['siteSettings'][$section] ?? [], $body[$section]);
        }
    }
    saveStore($storeFile, $store);
    jsonResponse(['ok' => true, 'siteSettings' => $store['siteSettings']]);
}

// 12. Admins & Employees CRUD
if ($action === 'save_user' && $method === 'POST') {
    $actor = requireAuth($sessionDir, $store);
    $body = getJsonBody();
    $u = $body['user'] ?? null;
    if (!is_array($u) || empty($u['name']) || empty($u['email'])) {
        jsonResponse(['ok' => false, 'error' => 'Name and email are required'], 400);
    }
    $newPassword = trim((string)($u['password'] ?? ''));
    unset($u['password']);

    if (empty($u['id'])) {
        if ($newPassword === '') {
            jsonResponse(['ok' => false, 'error' => 'Password is required for a new user'], 400);
        }
        foreach ($store['users'] as $existing) {
            if (strtolower((string)$existing['email']) === strtolower((string)$u['email'])) {
                jsonResponse(['ok' => false, 'error' => 'Email already exists'], 400);
            }
        }
        $u['id'] = 'usr_' . bin2hex(random_bytes(5));
        $u['passwordHash'] = password_hash($newPassword, PASSWORD_DEFAULT);
        $u['createdAt'] = gmdate('c');
        $store['users'][] = $u;
    } else {
        foreach ($store['users'] as $idx => $existing) {
            if ($existing['id'] === $u['id']) {
                $u['passwordHash'] = $newPassword !== ''
                    ? password_hash($newPassword, PASSWORD_DEFAULT)
                    : $existing['passwordHash'];
                $u['createdAt'] = $existing['createdAt'] ?? gmdate('c');
                $store['users'][$idx] = $u;
                break;
            }
        }
    }

    saveStore($storeFile, $store);
    $safeUsers = array_map(static function ($row) {
        unset($row['passwordHash']);
        return $row;
    }, $store['users']);
    jsonResponse(['ok' => true, 'users' => $safeUsers, 'actorId' => $actor['id']]);
}

if ($action === 'delete_user' && $method === 'POST') {
    $actor = requireAuth($sessionDir, $store);
    $body = getJsonBody();
    $id = (string)($body['id'] ?? '');
    if ($id === $actor['id']) {
        jsonResponse(['ok' => false, 'error' => 'You cannot delete your own active account'], 400);
    }
    $store['users'] = array_values(array_filter($store['users'], static fn($u) => $u['id'] !== $id));
    saveStore($storeFile, $store);
    $safeUsers = array_map(static function ($row) {
        unset($row['passwordHash']);
        return $row;
    }, $store['users']);
    jsonResponse(['ok' => true, 'users' => $safeUsers]);
}

// 13. Inquiries & Payments Status Updates
if ($action === 'update_inquiry' && $method === 'POST') {
    requireAuth($sessionDir, $store);
    $body = getJsonBody();
    $id = (string)($body['id'] ?? '');
    foreach ($store['inquiries'] as $idx => $inq) {
        if ($inq['id'] === $id) {
            $prevStatus = $inq['status'] ?? 'new';
            $newStatus = (string)($body['status'] ?? $prevStatus);
            $store['inquiries'][$idx]['status'] = $newStatus;
            if (isset($body['assignedTo'])) $store['inquiries'][$idx]['assignedTo'] = (string)$body['assignedTo'];
            if (isset($body['notes'])) $store['inquiries'][$idx]['notes'] = (string)$body['notes'];

            if ($prevStatus !== 'accepted' && $newStatus === 'accepted') {
                $dayKey = gmdate('Y-m-d');
                if (!isset($store['analytics']['daily'][$dayKey])) {
                    $store['analytics']['daily'][$dayKey] = ['visitors' => 0, 'pageViews' => 0, 'clicks' => 0, 'accepted' => 0];
                }
                $store['analytics']['acceptedCount'] = (int)$store['analytics']['acceptedCount'] + 1;
                $store['analytics']['daily'][$dayKey]['accepted'] += 1;
            }
            break;
        }
    }
    saveStore($storeFile, $store);
    jsonResponse(['ok' => true, 'inquiries' => array_values($store['inquiries'])]);
}

if ($action === 'update_payment' && $method === 'POST') {
    requireAuth($sessionDir, $store);
    $body = getJsonBody();
    $id = (string)($body['id'] ?? '');
    foreach ($store['payments'] as $idx => $p) {
        if ($p['id'] === $id && isset($body['status'])) {
            $store['payments'][$idx]['status'] = (string)$body['status'];
            break;
        }
    }
    saveStore($storeFile, $store);
    jsonResponse(['ok' => true, 'payments' => array_values($store['payments'])]);
}

// 14. Media Image Upload
if ($action === 'upload_image' && $method === 'POST') {
    requireAuth($sessionDir, $store);
    if (!empty($_FILES['file']['tmp_name'])) {
        $origName = (string)$_FILES['file']['name'];
        $ext = strtolower(pathinfo($origName, PATHINFO_EXTENSION));
        if (!in_array($ext, ['jpg', 'jpeg', 'png', 'webp'], true)) {
            jsonResponse(['ok' => false, 'error' => 'Only JPG, PNG, and WebP images allowed'], 400);
        }
        if ((int)$_FILES['file']['size'] > 6 * 1024 * 1024) {
            jsonResponse(['ok' => false, 'error' => 'File must be under 6 MB'], 400);
        }
        $safeBase = preg_replace('/[^a-zA-Z0-9_-]+/', '-', pathinfo($origName, PATHINFO_FILENAME));
        $destName = strtolower(trim((string)$safeBase, '-')) . '-' . substr(bin2hex(random_bytes(3)), 0, 6) . '.' . $ext;
        if (!move_uploaded_file($_FILES['file']['tmp_name'], $uploadsDir . '/' . $destName)) {
            jsonResponse(['ok' => false, 'error' => 'Failed to save uploaded image'], 500);
        }
        jsonResponse(['ok' => true, 'url' => '/uploads/' . $destName, 'media' => listGoaMedia($docRoot)]);
    }
    jsonResponse(['ok' => false, 'error' => 'No image file provided'], 400);
}

// 15. Backups & Restore
if ($action === 'create_backup' && $method === 'POST') {
    $actor = requireAuth($sessionDir, $store);
    $body = getJsonBody();
    $label = trim((string)($body['label'] ?? 'Manual Snapshot'));
    $id = 'bkp_' . gmdate('Ymd_His') . '_' . substr(bin2hex(random_bytes(2)), 0, 4);
    $file = $backupDir . '/' . $id . '.json';
    $payload = json_encode($store, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    file_put_contents($file, $payload);

    array_unshift($store['backupsMeta'], [
        'id' => $id,
        'label' => $label,
        'createdAt' => gmdate('c'),
        'createdBy' => $actor['name'],
        'packageCount' => count($store['packages']),
        'sizeBytes' => strlen((string)$payload),
    ]);
    $store['backupsMeta'] = array_slice($store['backupsMeta'], 0, 25);
    saveStore($storeFile, $store);

    jsonResponse(['ok' => true, 'backups' => $store['backupsMeta'], 'latestId' => $id]);
}

if ($action === 'download_backup') {
    requireAuth($sessionDir, $store);
    $id = preg_replace('/[^a-zA-Z0-9_-]/', '', (string)($_GET['id'] ?? ''));
    $file = $backupDir . '/' . $id . '.json';
    if ($id === '' || !file_exists($file)) {
        jsonResponse(['ok' => false, 'error' => 'Backup not found'], 404);
    }
    header('Content-Disposition: attachment; filename="waytogoa-' . $id . '.json"');
    readfile($file);
    exit;
}

if ($action === 'restore_backup' && $method === 'POST') {
    $actor = requireAuth($sessionDir, $store);
    $body = getJsonBody();
    $snapshot = null;

    if (!empty($body['backupId'])) {
        $id = preg_replace('/[^a-zA-Z0-9_-]/', '', (string)$body['backupId']);
        $file = $backupDir . '/' . $id . '.json';
        if (!file_exists($file)) {
            jsonResponse(['ok' => false, 'error' => 'Backup snapshot not found'], 404);
        }
        $snapshot = json_decode((string)file_get_contents($file), true);
    } elseif (!empty($body['snapshot']) && is_array($body['snapshot'])) {
        $snapshot = $body['snapshot'];
    }

    if (!is_array($snapshot) || !isset($snapshot['siteSettings'])) {
        jsonResponse(['ok' => false, 'error' => 'Invalid backup structure'], 400);
    }

    // Create automatic safety snapshot before overwriting
    $safetyId = 'bkp_prerestore_' . gmdate('Ymd_His');
    file_put_contents($backupDir . '/' . $safetyId . '.json', json_encode($store, JSON_PRETTY_PRINT));
    $existingMeta = $store['backupsMeta'] ?? [];
    array_unshift($existingMeta, [
        'id' => $safetyId,
        'label' => 'Auto-Backup Before Restore',
        'createdAt' => gmdate('c'),
        'createdBy' => $actor['name'],
        'packageCount' => count($store['packages']),
        'sizeBytes' => filesize($backupDir . '/' . $safetyId . '.json') ?: 0,
    ]);

    $snapshot['backupsMeta'] = array_slice($existingMeta, 0, 25);
    saveStore($storeFile, $snapshot);
    jsonResponse(['ok' => true, 'message' => 'Restored successfully (pre-restore safety backup saved)']);
}

jsonResponse(['ok' => false, 'error' => 'Unknown endpoint'], 404);
