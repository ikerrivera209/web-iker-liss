<?php
require_once __DIR__ . '/auth.php';
$currentUser = require_login();
?>
<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Calendario de Adviento — Iker &amp; Liss</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@300;400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="styles.css">
</head>
<body class="advent-page">

<!-- ===================== NAV ===================== -->
<nav class="nav scrolled">
  <div class="nav__mark">I&amp;L</div>
  <div class="advent-nav__actions">
    <a href="index.php" class="advent-nav__back">&#8592; Volver a nuestra historia</a>
    <div class="nav__session">
      <span class="nav__user"><?= htmlspecialchars($currentUser['name'], ENT_QUOTES, 'UTF-8') ?></span>
      <a href="logout.php" class="nav__logout">Salir</a>
    </div>
  </div>
</nav>

<!-- ===================== HERO ADVIENTO ===================== -->
<header class="advent-hero">
  <div class="advent-snow" aria-hidden="true">
    <span>*</span><span>*</span><span>*</span><span>*</span><span>*</span><span>*</span>
  </div>
  <div class="advent-hero__inner">
    <p class="eyebrow eyebrow--center">nuestra primera navidad juntos</p>
    <h1 class="advent-hero__title">Calendario de Adviento</h1>
    <p class="advent-hero__subtitle">
      25 días de diciembre, 25 frases pensadas para recordarte cuánto te amo.
    </p>
    <div class="advent-stats">
      <span class="advent-stat-pill" id="adventProgressPill">0 de 25 días abiertos</span>
      <span class="advent-stat-pill advent-stat-pill--gold" id="adventCountdownPill">Rumbo al 25 de diciembre</span>
    </div>
  </div>
</header>

<!-- ===================== CUADRÍCULA 1 AL 25 ===================== -->
<main class="advent-main">
  <div class="advent-grid" id="adventGrid" aria-label="Días del calendario de adviento">
    <!-- las 25 casillas se generan con adviento.js -->
  </div>
  <p class="advent-hint" id="adventHint">
    Toca los días disponibles para descubrir la frase de hoy. Los días futuros se desbloquean cada medianoche.
  </p>
</main>

<!-- ===================== MODAL DE FRASE ===================== -->
<div class="advent-modal" id="adventModal" role="dialog" aria-modal="true" aria-labelledby="adventModalTitle">
  <div class="advent-modal__card">
    <button type="button" class="advent-modal__close" id="adventModalClose" aria-label="Cerrar">&times;</button>
    <span class="advent-modal__ornament" aria-hidden="true">&#10052;</span>
    <p class="advent-modal__day" id="adventModalDay">Día 1 de diciembre</p>
    <h2 class="advent-modal__title" id="adventModalTitle">Para nosotros</h2>
    <p class="advent-modal__quote" id="adventModalQuote"></p>
    <p class="advent-modal__footer">Con todo mi amor — Iker &amp; Liss</p>
  </div>
</div>

<footer class="footer">
  <p class="footer__mark">I &amp; L</p>
  <p class="footer__text">Feliz Navidad — nuestra primera de muchas.</p>
</footer>

<script>
window.CURRENT_COUPLE_USER = <?= json_encode($currentUser['username'], JSON_HEX_TAG | JSON_HEX_AMP) ?>;
</script>
<script src="adviento.js"></script>
</body>
</html>
