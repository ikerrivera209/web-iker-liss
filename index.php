<?php
require_once __DIR__ . '/auth.php';
$currentUser = require_login();
?>
<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Nosotros — iker &amp; liss</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@300;400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="styles.css">
</head>
<body>

<!-- ===================== NAV ===================== -->
<nav class="nav">
  <div class="nav__mark">I&amp;L</div>
  <ul class="nav__links">
    <li><a href="#inicio">Inicio</a></li>
    <li><a href="#contador">Contador</a></li>
    <li><a href="#cancion">Canción</a></li>
    <li><a href="#calendario">Calendario</a></li>
    <li><a href="#aniversario">Aniversario</a></li>
    <li><a href="#historia">Historia</a></li>
    <li><a href="#linea-tiempo">Momentos</a></li>
    <li><a href="#cartas">Cartas</a></li>
    <li><a href="#razones">Razones</a></li>
    <li><a href="#galeria">Galería</a></li>
    <li><a href="adviento.php" class="nav__advent">Adviento</a></li>
  </ul>
  <div class="nav__session">
    <span class="nav__user"><?= htmlspecialchars($currentUser['name'], ENT_QUOTES, 'UTF-8') ?></span>
    <a href="logout.php" class="nav__logout">Salir</a>
  </div>
  <button class="nav__toggle" id="navToggle" aria-label="Abrir menú">
    <span></span><span></span><span></span>
  </button>
</nav>

<!-- ===================== HERO ===================== -->
<header class="hero" id="inicio">
  <div class="hero__media">
    <div class="hero__slides" id="heroSlides">
      <img src="foto inicio.jpeg" alt="Foto de portada de la pareja" class="hero__slide is-active">
    </div>
    <div class="hero__overlay"></div>
  </div>
  <button type="button" class="hero__arrow hero__arrow--prev" id="heroPrev" aria-label="Foto anterior">&#8249;</button>
  <button type="button" class="hero__arrow hero__arrow--next" id="heroNext" aria-label="Foto siguiente">&#8250;</button>
  <div class="hero__content">
    <p class="eyebrow">nuestra historia</p>
    <h1 class="hero__title"><span data-name="1">IKER</span> <em>&amp;</em> <span data-name="2">LISS</span></h1>
    <p class="hero__date">Desde el <span id="startDateLabel">02 de febrero, 2026</span></p>
    <div class="hero__dots" id="heroDots" role="tablist" aria-label="Seleccionar foto de portada"></div>
    <a href="#contador" class="scroll-cue" aria-label="Bajar a la siguiente sección">
      <span></span>
    </a>
  </div>
</header>

<!-- ===================== CONTADOR ===================== -->
<section class="counter" id="contador">
  <p class="eyebrow eyebrow--center">tiempo juntos</p>
  <h2 class="section-title">Cada día cuenta</h2>

  <div class="counter__hero">
    <span class="counter__hero-number" id="daysTogether">0</span>
    <span class="counter__hero-label">días juntos</span>
  </div>

  <div class="counter__grid">
    <div class="counter__item">
      <span class="counter__number" id="yearsCount">0</span>
      <span class="counter__label">Años</span>
    </div>
    <div class="counter__item">
      <span class="counter__number" id="monthsCount">0</span>
      <span class="counter__label">Meses</span>
    </div>
    <div class="counter__item">
      <span class="counter__number" id="weeksCount">0</span>
      <span class="counter__label">Semanas</span>
    </div>
    <div class="counter__item">
      <span class="counter__number" id="hoursCount">0</span>
      <span class="counter__label">Horas</span>
    </div>
  </div>

  <div class="divider" aria-hidden="true">
    <svg viewBox="0 0 200 24" class="divider__svg"><path d="M0 12 C 40 -6, 60 30, 100 12 S 160 -6, 200 12" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>
  </div>

  <div class="next-milestone">
    <p class="eyebrow eyebrow--center">próximo aniversario mensual</p>
    <div class="countdown" id="countdown">
      <div class="countdown__block">
        <span class="countdown__num" id="cdDays">00</span>
        <span class="countdown__lbl">días</span>
      </div>
      <div class="countdown__block">
        <span class="countdown__num" id="cdHours">00</span>
        <span class="countdown__lbl">horas</span>
      </div>
      <div class="countdown__block">
        <span class="countdown__num" id="cdMinutes">00</span>
        <span class="countdown__lbl">min</span>
      </div>
      <div class="countdown__block">
        <span class="countdown__num" id="cdSeconds">00</span>
        <span class="countdown__lbl">seg</span>
      </div>
    </div>
  </div>
</section>

<!-- ===================== NUESTRA CANCIÓN ===================== -->
<section class="song" id="cancion">
  <p class="eyebrow eyebrow--center">nuestra canción</p>
  <h2 class="section-title">My One And Only Love</h2>
  <p class="song__credit">Mon Laferte, Natalia Lafourcade &amp; Silvana Estrada</p>

  <div class="song__player">
    <iframe
      title="Spotify — My One And Only Love"
      src="https://open.spotify.com/embed/track/0ILCaNMr4s5CZdF1Km09Ln?theme=0"
      width="100%"
      height="152"
      frameborder="0"
      allowfullscreen=""
      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      loading="lazy">
    </iframe>
  </div>
</section>

<!-- ===================== CALENDARIO ===================== -->
<section class="calendar-section" id="calendario">
  <p class="eyebrow eyebrow--center">nuestra fecha</p>
  <h2 class="section-title">Calendario</h2>

  <div class="calendar-card">
    <div class="calendar-card__header">
      <button class="calendar-card__nav" id="calPrev" aria-label="Mes anterior">&#8249;</button>
      <div class="calendar-card__month" id="calMonthLabel">Febrero 2026</div>
      <button class="calendar-card__nav" id="calNext" aria-label="Mes siguiente">&#8250;</button>
    </div>
    <div class="calendar-card__weekdays">
      <span>D</span><span>L</span><span>M</span><span>M</span><span>J</span><span>V</span><span>S</span>
    </div>
    <div class="calendar-card__grid" id="calGrid">
      <!-- los días se generan con JS -->
    </div>
    <p class="calendar-card__note">Cada <strong>2</strong> celebramos un mes más juntos <span aria-hidden="true">🤍</span></p>
  </div>
</section>

<!-- ===================== ANIVERSARIO ANUAL ===================== -->
<section class="anniversary" id="aniversario">
  <div class="anniversary__inner">
    <p class="eyebrow eyebrow--center">nuestro aniversario</p>
    <h2 class="section-title" id="anniversaryTitle">02 de Febrero</h2>
    <p class="anniversary__subtitle" id="anniversarySubtitle">Camino a nuestro 1er aniversario</p>

    <div class="anniversary__layout">
      <div class="anniversary__countdown-card">
        <p class="anniversary__card-eyebrow" id="anniversaryCountdownLabel">Faltan para nuestro aniversario</p>
        <div class="countdown anniversary__countdown" id="anniversaryCountdown">
          <div class="countdown__block">
            <span class="countdown__num" id="annivDays">00</span>
            <span class="countdown__lbl">días</span>
          </div>
          <div class="countdown__block">
            <span class="countdown__num" id="annivHours">00</span>
            <span class="countdown__lbl">horas</span>
          </div>
          <div class="countdown__block">
            <span class="countdown__num" id="annivMinutes">00</span>
            <span class="countdown__lbl">min</span>
          </div>
          <div class="countdown__block">
            <span class="countdown__num" id="annivSeconds">00</span>
            <span class="countdown__lbl">seg</span>
          </div>
        </div>

        <div class="anniversary__progress-wrap">
          <div class="anniversary__progress-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" id="annivProgressBar">
            <div class="anniversary__progress-fill" id="annivProgressFill"></div>
          </div>
          <p class="anniversary__progress-text" id="annivProgressText">0% del año recorrido</p>
        </div>

        <p class="anniversary__date-badge" id="anniversaryDateBadge">02 de febrero, 2027</p>
      </div>

      <div class="anniversary-cal">
        <div class="anniversary-cal__ribbon" id="annivCalBadge">1er Aniversario</div>
        <div class="anniversary-cal__header">
          <button class="calendar-card__nav" id="annivCalPrev" aria-label="Año anterior">&#8249;</button>
          <div class="calendar-card__month" id="annivCalMonthLabel">Febrero 2027</div>
          <button class="calendar-card__nav" id="annivCalNext" aria-label="Año siguiente">&#8250;</button>
        </div>
        <div class="calendar-card__weekdays">
          <span>D</span><span>L</span><span>M</span><span>M</span><span>J</span><span>V</span><span>S</span>
        </div>
        <div class="calendar-card__grid" id="annivCalGrid">
          <!-- los días del mes de aniversario se generan con JS -->
        </div>
        <p class="anniversary-cal__note" id="annivCalNote">El <strong>2 de febrero</strong> celebramos 1 año juntos <span aria-hidden="true">&#10084;</span></p>
      </div>
    </div>

    <div class="advent-promo">
      <p class="advent-promo__text">Especial de diciembre: descubre una frase nueva cada día rumbo a Navidad.</p>
      <a href="adviento.php" class="advent-promo__btn">Abrir Calendario de Adviento &#8594;</a>
    </div>
  </div>
</section>

<!-- ===================== HISTORIA ===================== -->
<section class="story" id="historia">
  <div class="story__media">
    <!-- foto para la sección de historia -->
    <img src="foto parque ecologico.jpeg" alt="Foto de la pareja">
  </div>
  <div class="story__content">
    <p class="eyebrow">cómo empezó</p>
    <h2 class="section-title section-title--left">Nuestra historia</h2>
    <p class="story__text">
      nos conocimos en la secundaria, pasamos de ser mejores amigos a ser novios y esa fue la mejor idea que pudimmos tomar
      ya que desde entonces hemos estado juntos, somos felices y nos amamos mucho, nos apoyamos en todo 
      y siempre estamos juntos, somos el uno para el otro y eso es lo que nos hace felices.



    </p>
    <p class="story__text">
      TE AMO Y MAS DE LO QUE PUEDAS IMAGINAR!!!!
      eres la mejor amiga y la mejor novia del mundo, eres la persona que me hace feliz y me hace sentir amado,
       eres mi todo y no me imagino una vida sin ti.
    </p>
  </div>
</section>

<!-- ===================== LÍNEA DE TIEMPO ===================== -->
<section class="timeline" id="linea-tiempo">
  <p class="eyebrow eyebrow--center">momentos especiales</p>
  <h2 class="section-title">Nuestra línea de tiempo</h2>

  <div class="timeline__list">
    <article class="timeline__item">
      <div class="timeline__dot"></div>
      <div class="timeline__card">
        <span class="timeline__date">2022</span>
        <h3 class="timeline__title">Nos conocimos</h3>
        <p class="timeline__text">en secuuuuu (casi no hablabamos JAJA).</p>
      </div>
    </article>

    <article class="timeline__item">
      <div class="timeline__dot"></div>
      <div class="timeline__card">
        <span class="timeline__date">2024 & 2025</span>
        <h3 class="timeline__title">fuimos bffs</h3>
        <p class="timeline__text">llevamos una amistad muy bonita (ya me gustabas JAJA).</p>
      </div>
    </article>

    <article class="timeline__item">
      <div class="timeline__dot"></div>
      <div class="timeline__card">
        <span class="timeline__date">febrero 2026</span>
        <h3 class="timeline__title">Nos hicimos novios</h3>
        <p class="timeline__text">despues de mucho tiempo siendo amigos, nos volvimos novios.</p>
      </div>
    </article>

    <!-- agrega más artículos .timeline__item según los momentos que quieran incluir -->
  </div>
</section>

<!-- ===================== CARTAS ===================== -->
<section class="letters" id="cartas">
  <p class="eyebrow eyebrow--center">cada mes, una carta</p>
  <h2 class="section-title">Nuestras cartas</h2>

  <div class="letters__toolbar">
    <div class="letters__identity" role="group" aria-label="Selecciona quién eres">
      <span class="letters__identity-label">Soy:</span>
      <button type="button" class="letters__person-btn is-active" data-person="iker" id="personBtn1">Iker</button>
      <button type="button" class="letters__person-btn" data-person="liss" id="personBtn2">Liss</button>
    </div>
    <p class="letters__status" id="lettersDbStatus">Conectando...</p>
  </div>

  <form class="letter-form" id="letterForm">
    <p class="letter-form__direction" id="letterDirection">De <strong>Iker</strong> para <strong>Liss</strong></p>
    <div class="letter-form__row">
      <input type="text" id="letterMonth" class="letter-form__input" placeholder="Mes y año (ej. Diciembre 2026)" required>
      <input type="text" id="letterTitle" class="letter-form__input" placeholder="Título de la carta" required>
    </div>
    <textarea id="letterText" class="letter-form__textarea" rows="6" placeholder="Escribe aquí tu carta para la otra persona... (cada línea nueva se convierte en un párrafo)" required></textarea>
    <button type="submit" class="letter-form__submit" id="letterSubmitBtn">Enviar carta</button>
    <p class="letter-form__feedback" id="letterFormFeedback" aria-live="polite"></p>
  </form>

  <div class="letters__filters" role="tablist" aria-label="Filtrar cartas">
    <button type="button" class="letters__filter is-active" data-filter="all">Todas</button>
    <button type="button" class="letters__filter" data-filter="received">
      Recibidas <span class="letters__unread-count" id="unreadCountBadge" hidden>0</span>
    </button>
    <button type="button" class="letters__filter" data-filter="sent">Enviadas</button>
  </div>

  <div class="letters__grid" id="lettersGrid">
    <!-- las cartas guardadas aparecen aquí automáticamente -->
  </div>
</section>

<!-- Modal para leer la carta completa -->
<div class="letter-modal" id="letterModal">
  <div class="letter-modal__paper">
    <button class="letter-modal__close" id="letterModalClose" aria-label="Cerrar">&times;</button>
    <span class="letter-modal__seal">✉</span>
    <p class="letter-modal__meta" id="letterModalMeta"></p>
    <p class="letter-modal__month" id="letterModalMonth"></p>
    <h3 class="letter-modal__title" id="letterModalTitle"></h3>
    <div class="letter-modal__body" id="letterModalBody"></div>
  </div>
</div>

<!-- Notificación cuando llega una carta nueva -->
<div class="letter-toast" id="letterToast" role="status" aria-live="polite" hidden>
  <span class="letter-toast__icon" aria-hidden="true">✉</span>
  <div class="letter-toast__content">
    <p class="letter-toast__title" id="letterToastTitle">Nueva carta</p>
    <p class="letter-toast__sub" id="letterToastSub"></p>
  </div>
  <button type="button" class="letter-toast__btn" id="letterToastOpen">Leer</button>
  <button type="button" class="letter-toast__close" id="letterToastClose" aria-label="Cerrar aviso">&times;</button>
</div>


<!-- ===================== 100 RAZONES ===================== -->
<section class="reasons" id="razones">
  <p class="eyebrow eyebrow--center">100 razones</p>
  <h2 class="section-title">Por las que te amo</h2>

  <div class="reasons__card">
    <span class="reasons__quote-mark" aria-hidden="true">&#10084;</span>
    <p class="reasons__text" id="reasonText">Dale click al corazón para descubrir una razón. te amuuu.</p>
    <button class="reasons__button" id="reasonButton">
      <span aria-hidden="true">&#10084;</span> Dame una razón
    </button>
    <p class="reasons__progress" id="reasonProgress">0 de 100 razones descubiertas</p>
  </div>
</section>


<!-- ===================== GALERÍA ===================== -->
<section class="gallery" id="galeria">
  <p class="eyebrow eyebrow--center">galería</p>
  <h2 class="section-title">Momentos juntos</h2>

  <div class="gallery__grid">
    <button class="gallery__item" data-caption="TE AMO">
      <img src="foto 1.jpeg" alt="Foto de la pareja 1">
    </button>
    <button class="gallery__item" data-caption="TE ADORO">
      <img src="foto 2.jpeg" alt="Foto de la pareja 2">
    </button>
    <button class="gallery__item" data-caption="TE QUIERO">
      <img src="foto 3.jpeg" alt="Foto de la pareja 3">
    </button>
    <button class="gallery__item" data-caption="TE RESPETO">
      <img src="foto 4.jpeg" alt="Foto de la pareja 4">
    </button>
    <button class="gallery__item" data-caption="TE ELIJO">
      <img src="foto 5.jpeg" alt="Foto de la pareja 5">
    </button>
    <button class="gallery__item" data-caption="TE AMUUUU">
      <img src="foto 6.jpeg" alt="Foto de la pareja 6">
    </button>
  </div>
</section>

<!-- Lightbox para ampliar fotos de la galería -->
<div class="lightbox" id="lightbox">
  <button class="lightbox__close" id="lightboxClose" aria-label="Cerrar">&times;</button>
  <img class="lightbox__img" id="lightboxImg" src="" alt="">
  <p class="lightbox__caption" id="lightboxCaption"></p>
</div>

<!-- ===================== FOOTER ===================== -->
<footer class="footer">
  <p class="footer__mark">I &amp; L</p>
  <p class="footer__text">Hecho con cariño — TE AMUUU.</p>
</footer>


<?php
$heroFolderFiles = glob(__DIR__ . '/fotos-inicio/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', GLOB_BRACE) ?: [];
$heroFolderImages = array_map(
    static fn(string $path): string => 'fotos-inicio/' . basename($path),
    $heroFolderFiles
);
sort($heroFolderImages);
?>
<script>
window.CURRENT_COUPLE_USER = <?= json_encode($currentUser['username'], JSON_HEX_TAG | JSON_HEX_AMP) ?>;
window.HERO_FOLDER_IMAGES = <?= json_encode($heroFolderImages, JSON_HEX_TAG | JSON_HEX_AMP | JSON_UNESCAPED_SLASHES) ?>;
</script>
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
<script src="supabase-config.js"></script>
<script src="letters-db.js"></script>
<script src="script.js"></script>
</body>
</html>
