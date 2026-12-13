<?php
require_once __DIR__ . '/auth.php';

if (get_logged_in_user() !== null) {
    header('Location: index.php');
    exit;
}

$error = '';
$selectedUser = 'iker';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $selectedUser = strtolower(trim((string)($_POST['username'] ?? 'iker')));
    $password = (string)($_POST['password'] ?? '');
    $csrf = $_POST['csrf_token'] ?? null;

    if (!verify_csrf_token($csrf)) {
        $error = 'La sesión del formulario expiró. Recarga la página e intenta de nuevo.';
    } else {
        $result = attempt_login($selectedUser, $password);
        if ($result['ok']) {
            header('Location: index.php');
            exit;
        }
        $error = $result['error'];
    }
}

$csrfToken = get_csrf_token();
$users = get_auth_users();
?>
<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Acceso privado — Iker &amp; Liss</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@300;400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="styles.css">
</head>
<body class="login-page">
  <main class="login-shell">
    <div class="login-card">
      <p class="login-card__monogram">I &amp; L</p>
      <p class="eyebrow eyebrow--center">espacio privado</p>
      <h1 class="login-card__title">Nuestra historia</h1>
      <p class="login-card__subtitle">Solo nosotros dos tenemos la llave de este lugar.</p>

      <?php if ($error !== ''): ?>
        <p class="login-card__error" role="alert"><?= htmlspecialchars($error, ENT_QUOTES, 'UTF-8') ?></p>
      <?php endif; ?>

      <form method="post" action="login.php" class="login-form" autocomplete="on">
        <input type="hidden" name="csrf_token" value="<?= htmlspecialchars($csrfToken, ENT_QUOTES, 'UTF-8') ?>">

        <div class="login-form__users" role="group" aria-label="Selecciona tu usuario">
          <?php foreach ($users as $key => $info): ?>
            <?php $isChecked = ($selectedUser === $key); ?>
            <label class="login-user-pill">
              <input
                type="radio"
                name="username"
                value="<?= htmlspecialchars($key, ENT_QUOTES, 'UTF-8') ?>"
                <?= $isChecked ? 'checked' : '' ?>
              >
              <span><?= htmlspecialchars($info['name'] ?? ucfirst($key), ENT_QUOTES, 'UTF-8') ?></span>
            </label>
          <?php endforeach; ?>
        </div>

        <div class="login-form__field">
          <label for="loginPassword" class="login-form__label">Contraseña</label>
          <div class="login-form__password-wrap">
            <input
              type="password"
              id="loginPassword"
              name="password"
              class="login-form__input"
              placeholder="Escribe tu contraseña"
              autocomplete="current-password"
              required
              autofocus
            >
            <button type="button" class="login-form__toggle" id="togglePasswordBtn" aria-label="Mostrar contraseña">Ver</button>
          </div>
        </div>

        <button type="submit" class="login-form__submit">Entrar</button>
      </form>
    </div>
  </main>

  <script>
    (function () {
      const btn = document.getElementById('togglePasswordBtn');
      const input = document.getElementById('loginPassword');
      if (!btn || !input) return;
      btn.addEventListener('click', function () {
        const showing = input.type === 'text';
        input.type = showing ? 'password' : 'text';
        btn.textContent = showing ? 'Ver' : 'Ocultar';
      });
    })();
  </script>
</body>
</html>
