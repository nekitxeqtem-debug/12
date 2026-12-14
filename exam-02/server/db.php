<?php
$host = 'localhost';
$dbname = 'language_school';
$user = 'root';
$pass = '';

$conn = new mysqli($host, $user, $pass, $dbname);

if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Ошибка подключения к БД'], JSON_UNESCAPED_UNICODE);
    exit;
}

$conn->set_charset('utf8mb4');