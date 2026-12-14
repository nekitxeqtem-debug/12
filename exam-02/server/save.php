<?php
header('Content-Type: application/json; charset=utf-8');
require_once 'db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Метод не поддерживается'], JSON_UNESCAPED_UNICODE);
    exit;
}

$data = json_decode(file_get_contents('php://input'), true);

$fio = trim($data['fio'] ?? '');
$phone = trim($data['phone'] ?? '');
$email = trim($data['email'] ?? '');
$course = trim($data['course'] ?? '');
$agree = !empty($data['agree']) ? 1 : 0;

if ($fio === '' || $phone === '' || $email === '' || $course === '') {
    echo json_encode(['ok' => false, 'error' => 'Заполните все поля'], JSON_UNESCAPED_UNICODE);
    exit;
}

if ($agree !== 1) {
    echo json_encode(['ok' => false, 'error' => 'Нужно поставить согласие'], JSON_UNESCAPED_UNICODE);
    exit;
}

$stmt = $conn->prepare(
    'INSERT INTO applications (fio, phone, email, course, agreed) VALUES (?, ?, ?, ?, ?)'
);
$stmt->bind_param('ssssi', $fio, $phone, $email, $course, $agree);

if ($stmt->execute()) {
    echo json_encode([
        'ok' => true,
        'message' => "Заявка сохранена: $fio, курс — $course"
    ], JSON_UNESCAPED_UNICODE);
} else {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Не удалось сохранить заявку'], JSON_UNESCAPED_UNICODE);
}

$stmt->close();
$conn->close();