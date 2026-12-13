<?php
if (basename($_SERVER['PHP_SELF'] ?? '') === basename(__FILE__)) {
    http_response_code(403);
    exit('Acceso denegado.');
}

$isHttps = (
    (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ||
    (($_SERVER['SERVER_PORT'] ?? null) == 443) ||
    (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https')
);

if (session_status() === PHP_SESSION_NONE) {
    session_set_cookie_params([
        'lifetime' => 60 * 60 * 24 * 14, // 14 días
        'path' => '/',
        'secure' => $isHttps,
        'httponly' => true,
        'samesite' => 'Lax',
    ]);
    session_start();
}

function get_auth_users(): array
{
    $users = require __DIR__ . '/auth-config.php';
    return is_array($users) ? $users : [];
}

function get_csrf_token(): string
{
    if (empty($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['csrf_token'];
}

function verify_csrf_token(?string $token): bool
{
    return is_string($token)
        && !empty($_SESSION['csrf_token'])
        && hash_equals($_SESSION['csrf_token'], $token);
}

function get_logged_in_user(): ?array
{
    $username = $_SESSION['auth_user'] ?? null;
    if (!is_string($username) || $username === '') {
        return null;
    }
    $users = get_auth_users();
    if (!isset($users[$username])) {
        return null;
    }
    return [
        'username' => $username,
        'name' => $users[$username]['name'] ?? ucfirst($username),
    ];
}

function require_login(): array
{
    $user = get_logged_in_user();
    if ($user === null) {
        header('Location: login.php');
        exit;
    }
    return $user;
}

function verify_user_password(array $userRecord, string $password): bool
{
    if (!empty($userRecord['password_hash'])) {
        return password_verify($password, (string)$userRecord['password_hash']);
    }
    if (isset($userRecord['password']) && $userRecord['password'] !== '') {
        return hash_equals((string)$userRecord['password'], $password);
    }
    return false;
}

function attempt_login(string $username, string $password): array
{
    $now = time();
    $attempts = $_SESSION['login_attempts'] ?? ['count' => 0, 'locked_until' => 0];

    if (($attempts['locked_until'] ?? 0) > $now) {
        $wait = (int)$attempts['locked_until'] - $now;
        return ['ok' => false, 'error' => "Demasiados intentos. Espera {$wait} segundos e intenta de nuevo."];
    }

    $normalized = strtolower(trim($username));
    $users = get_auth_users();

    if (isset($users[$normalized]) && verify_user_password($users[$normalized], $password)) {
        session_regenerate_id(true);
        $_SESSION['auth_user'] = $normalized;
        $_SESSION['login_attempts'] = ['count' => 0, 'locked_until' => 0];
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
        return ['ok' => true, 'error' => ''];
    }

    $count = (int)($attempts['count'] ?? 0) + 1;
    $lockedUntil = $count >= 5 ? $now + 60 : 0;
    $_SESSION['login_attempts'] = [
        'count' => $count >= 5 ? 0 : $count,
        'locked_until' => $lockedUntil,
    ];

    return ['ok' => false, 'error' => 'Usuario o contraseña incorrectos.'];
}

function logout_user(): void
{
    $_SESSION = [];
    if (ini_get('session.use_cookies')) {
        $params = session_get_cookie_params();
        setcookie(
            session_name(),
            '',
            time() - 42000,
            $params['path'],
            $params['domain'],
            $params['secure'],
            $params['httponly']
        );
    }
    session_destroy();
}
