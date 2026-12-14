/* =====================================================
   CONFIGURACIÓN — cambia esto con sus datos reales
===================================================== */
const START_DATE = new Date('2026-02-02T00:00:00'); // fecha en que empezaron
const NAME_1 = 'iker';
const NAME_2 = 'liss';

// Fotos del carrusel principal (puedes agregar o quitar nombres de archivo aquí,
// o simplemente soltar fotos nuevas dentro de la carpeta "fotos-inicio/")
const HERO_IMAGES = [
  'foto inicio.jpeg',
  'foto parque ecologico.jpeg',
  'foto 1.jpeg',
  'foto 2.jpeg',
  'foto 3.jpeg',
  'foto 4.jpeg',
  'foto 5.jpeg',
  'foto 6.jpeg',
  // 'foto 5.jpeg',
  // 'foto 6.jpeg',
];
const HERO_SLIDE_INTERVAL_MS = 5000;

/* =====================================================
   Utilidades de fecha
===================================================== */
function formatStartDate(date){
  return date.toLocaleDateString('es-MX', { day: '2-digit', month: 'long', year: 'numeric' });
}

function pad(n){ return String(n).padStart(2, '0'); }

/* =====================================================
   Contador principal (días / años / meses / semanas / horas)
===================================================== */
function updateMainCounters(){
  const now = new Date();
  const diffMs = now - START_DATE;

  const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const totalHours = Math.floor(diffMs / (1000 * 60 * 60));
  const totalWeeks = Math.floor(totalDays / 7);

  // años y meses completos desde START_DATE
  let years = now.getFullYear() - START_DATE.getFullYear();
  let months = now.getMonth() - START_DATE.getMonth();
  if (now.getDate() < START_DATE.getDate()) months -= 1;
  if (months < 0){ years -= 1; months += 12; }

  const totalMonths = years * 12 + months;

  document.getElementById('daysTogether').textContent = totalDays.toLocaleString('es-MX');
  document.getElementById('yearsCount').textContent = years;
  document.getElementById('monthsCount').textContent = totalMonths;
  document.getElementById('weeksCount').textContent = totalWeeks.toLocaleString('es-MX');
  document.getElementById('hoursCount').textContent = totalHours.toLocaleString('es-MX');
}

/* =====================================================
   Cuenta regresiva al próximo "mesiversario"
===================================================== */
function getNextMonthiversary(now){
  const day = START_DATE.getDate();
  let next = new Date(now.getFullYear(), now.getMonth(), day, 0, 0, 0);
  if (next <= now){
    next = new Date(now.getFullYear(), now.getMonth() + 1, day, 0, 0, 0);
  }
  return next;
}

function updateCountdown(){
  const now = new Date();
  const next = getNextMonthiversary(now);
  const diff = next - now;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById('cdDays').textContent = pad(days);
  document.getElementById('cdHours').textContent = pad(hours);
  document.getElementById('cdMinutes').textContent = pad(minutes);
  document.getElementById('cdSeconds').textContent = pad(seconds);
}

/* =====================================================
   Nav: fondo al hacer scroll + menú móvil
===================================================== */
function initNav(){
  const nav = document.querySelector('.nav');
  const toggle = document.getElementById('navToggle');
  const links = document.querySelector('.nav__links');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  });

  toggle.addEventListener('click', () => {
    links.classList.toggle('open');
  });

  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => links.classList.remove('open'));
  });
}

/* =====================================================
   Cartas compartidas con base de datos y tiempo real
===================================================== */
const USER_KEY = 'pareja-web-usuario';

function capitalizeName(name){
  return name ? name.charAt(0).toUpperCase() + name.slice(1) : '';
}

function getPersonLabel(id){
  if (id === NAME_2.toLowerCase()) return capitalizeName(NAME_2);
  return capitalizeName(NAME_1);
}

function getOtherPerson(id){
  const n1 = NAME_1.toLowerCase();
  const n2 = NAME_2.toLowerCase();
  return id === n1 ? n2 : n1;
}

function renderLetters(letters, grid, { currentUser, filter }){
  grid.innerHTML = '';

  const filtered = letters.filter((letter) => {
    if (filter === 'received') return letter.recipient === currentUser;
    if (filter === 'sent') return letter.sender === currentUser;
    return true;
  });

  if (filtered.length === 0){
    const empty = document.createElement('p');
    empty.className = 'letters__empty';
    empty.textContent = filter === 'received'
      ? `Aún no tienes cartas recibidas para ${getPersonLabel(currentUser)} ✉`
      : filter === 'sent'
        ? `Aún no has enviado cartas como ${getPersonLabel(currentUser)} ✉`
        : 'Aún no hay cartas guardadas. Escribe la primera arriba ✉';
    grid.appendChild(empty);
    return;
  }

  filtered.forEach((letter) => {
    const card = document.createElement('article');
    card.className = 'letter-card';

    const delBtn = document.createElement('button');
    delBtn.className = 'letter-card__delete';
    delBtn.type = 'button';
    delBtn.dataset.id = letter.id;
    delBtn.setAttribute('aria-label', 'Borrar carta');
    delBtn.innerHTML = '&times;';

    const openBtn = document.createElement('button');
    openBtn.className = 'letter-card__open';
    openBtn.type = 'button';
    openBtn.dataset.id = letter.id;

    if (letter.recipient === currentUser && !letter.is_read){
      const badge = document.createElement('span');
      badge.className = 'letter-card__badge';
      badge.textContent = 'Nueva';
      openBtn.appendChild(badge);
    }

    const icon = document.createElement('span');
    icon.className = 'letter-card__icon';
    icon.textContent = '✉';

    const route = document.createElement('span');
    route.className = 'letter-card__route';
    route.textContent = `De ${getPersonLabel(letter.sender)} para ${getPersonLabel(letter.recipient)}`;

    const month = document.createElement('span');
    month.className = 'letter-card__month';
    month.textContent = letter.month;

    const title = document.createElement('span');
    title.className = 'letter-card__title';
    title.textContent = letter.title;

    const cue = document.createElement('span');
    cue.className = 'letter-card__cue';
    cue.textContent = 'Leer carta';

    openBtn.append(icon, route, month, title, cue);
    card.append(delBtn, openBtn);
    grid.appendChild(card);
  });
}

async function initLetters(){
  const form = document.getElementById('letterForm');
  const monthInput = document.getElementById('letterMonth');
  const titleInput = document.getElementById('letterTitle');
  const textInput = document.getElementById('letterText');
  const submitBtn = document.getElementById('letterSubmitBtn');
  const feedbackEl = document.getElementById('letterFormFeedback');
  const directionEl = document.getElementById('letterDirection');
  const grid = document.getElementById('lettersGrid');

  const statusEl = document.getElementById('lettersDbStatus');
  const personBtn1 = document.getElementById('personBtn1');
  const personBtn2 = document.getElementById('personBtn2');
  const filterBtns = document.querySelectorAll('.letters__filter');
  const unreadBadge = document.getElementById('unreadCountBadge');

  const modal = document.getElementById('letterModal');
  const modalMeta = document.getElementById('letterModalMeta');
  const modalMonth = document.getElementById('letterModalMonth');
  const modalTitle = document.getElementById('letterModalTitle');
  const modalBody = document.getElementById('letterModalBody');
  const closeBtn = document.getElementById('letterModalClose');

  const toast = document.getElementById('letterToast');
  const toastTitle = document.getElementById('letterToastTitle');
  const toastSub = document.getElementById('letterToastSub');
  const toastOpenBtn = document.getElementById('letterToastOpen');
  const toastCloseBtn = document.getElementById('letterToastClose');

  if (!form || !grid || !window.LettersDB) return;

  const person1 = NAME_1.toLowerCase();
  const person2 = NAME_2.toLowerCase();
  if (personBtn1){
    personBtn1.dataset.person = person1;
    personBtn1.textContent = capitalizeName(NAME_1);
  }
  if (personBtn2){
    personBtn2.dataset.person = person2;
    personBtn2.textContent = capitalizeName(NAME_2);
  }

  const authUser = typeof window.CURRENT_COUPLE_USER === 'string'
    ? window.CURRENT_COUPLE_USER.toLowerCase()
    : '';
  const isAuthLocked = authUser === person1 || authUser === person2;

  let currentUser = isAuthLocked ? authUser : localStorage.getItem(USER_KEY);
  if (currentUser !== person1 && currentUser !== person2){
    currentUser = person1;
  }
  if (isAuthLocked){
    const identityLabel = document.querySelector('.letters__identity-label');
    if (identityLabel) identityLabel.textContent = 'Sesión:';
    [personBtn1, personBtn2].forEach((btn) => {
      if (!btn) return;
      if (btn.dataset.person !== currentUser){
        btn.hidden = true;
      } else {
        btn.disabled = true;
      }
    });
  }
  let activeFilter = 'all';
  let letters = [];
  let pendingToastLetterId = null;

  const isCloud = window.LettersDB.isCloudEnabled();
  if (statusEl){
    statusEl.classList.toggle('is-online', isCloud);
    statusEl.textContent = isCloud
      ? 'Conectado en tiempo real · Cartas compartidas'
      : 'Modo local · Configura supabase-config.js para enviar entre dispositivos';
  }

  function updateIdentityUI(){
    [personBtn1, personBtn2].forEach((btn) => {
      if (!btn) return;
      btn.classList.toggle('is-active', btn.dataset.person === currentUser);
    });
    const recipient = getOtherPerson(currentUser);
    if (directionEl){
      directionEl.innerHTML = '';
      const fromStrong = document.createElement('strong');
      fromStrong.textContent = getPersonLabel(currentUser);
      const toStrong = document.createElement('strong');
      toStrong.textContent = getPersonLabel(recipient);
      directionEl.append('De ', fromStrong, ' para ', toStrong);
    }
  }

  function updateUnreadBadge(){
    if (!unreadBadge) return;
    const count = letters.filter((l) => l.recipient === currentUser && !l.is_read).length;
    unreadBadge.textContent = String(count);
    unreadBadge.hidden = count === 0;
  }

  function refreshView(){
    updateUnreadBadge();
    renderLetters(letters, grid, { currentUser, filter: activeFilter });
  }

  async function openLetterModal(letter){
    if (!letter) return;
    if (modalMeta){
      modalMeta.textContent = `De ${getPersonLabel(letter.sender)} para ${getPersonLabel(letter.recipient)}`;
    }
    modalMonth.textContent = letter.month;
    modalTitle.textContent = letter.title;

    modalBody.innerHTML = '';
    letter.content
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line.length > 0)
      .forEach((line) => {
        const p = document.createElement('p');
        p.textContent = line;
        modalBody.appendChild(p);
      });

    modal.classList.add('open');

    if (letter.recipient === currentUser && !letter.is_read){
      letter.is_read = true;
      refreshView();
      try{
        await window.LettersDB.markAsRead(letter.id);
      }catch(err){
        console.error('No se pudo marcar como leída:', err);
      }
    }
  }

  function showToastForLetter(letter){
    if (!toast) return;
    pendingToastLetterId = letter.id;
    toastTitle.textContent = `Nueva carta de ${getPersonLabel(letter.sender)}`;
    toastSub.textContent = letter.title;
    toast.hidden = false;
  }

  updateIdentityUI();

  if (!isAuthLocked){
    [personBtn1, personBtn2].forEach((btn) => {
      btn?.addEventListener('click', () => {
        currentUser = btn.dataset.person;
        localStorage.setItem(USER_KEY, currentUser);
        updateIdentityUI();
        refreshView();
      });
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter || 'all';
      filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      refreshView();
    });
  });

  function close(){ modal.classList.remove('open'); }
  closeBtn.addEventListener('click', close);
  modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });

  // Enviar nueva carta a la base de datos
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const recipient = getOtherPerson(currentUser);
    submitBtn.disabled = true;
    submitBtn.textContent = 'Enviando...';
    if (feedbackEl) feedbackEl.textContent = '';

    try{
      const created = await window.LettersDB.sendLetter({
        sender: currentUser,
        recipient,
        month: monthInput.value,
        title: titleInput.value,
        content: textInput.value
      });

      if (!letters.some((item) => item.id === created.id)){
        letters.unshift(created);
      }
      refreshView();
      form.reset();
      monthInput.focus();
      if (feedbackEl){
        feedbackEl.textContent = `Carta enviada para ${getPersonLabel(recipient)} ✉`;
      }
    }catch(err){
      console.error('Error enviando carta:', err);
      if (feedbackEl){
        feedbackEl.textContent = 'No se pudo enviar la carta. Verifica tu conexión y configuración de Supabase.';
      }
    }finally{
      submitBtn.disabled = false;
      submitBtn.textContent = 'Enviar carta';
    }
  });

  // Abrir / borrar cartas
  grid.addEventListener('click', async (e) => {
    const openBtn = e.target.closest('.letter-card__open');
    const deleteBtn = e.target.closest('.letter-card__delete');

    if (deleteBtn){
      const id = deleteBtn.dataset.id;
      try{
        await window.LettersDB.deleteLetter(id);
        letters = letters.filter((item) => item.id !== id);
        refreshView();
      }catch(err){
        console.error('Error borrando carta:', err);
      }
      return;
    }

    if (openBtn){
      const id = openBtn.dataset.id;
      const letter = letters.find((item) => item.id === id);
      await openLetterModal(letter);
    }
  });

  // Sincronización en tiempo real cuando la otra persona envía o lee una carta
  window.LettersDB.subscribe({
    onInsert(newLetter){
      if (letters.some((item) => item.id === newLetter.id)) return;
      letters.unshift(newLetter);
      refreshView();
      if (newLetter.recipient === currentUser){
        showToastForLetter(newLetter);
      }
    },
    onUpdate(updated){
      const idx = letters.findIndex((item) => item.id === updated.id);
      if (idx !== -1){
        letters[idx] = updated;
        refreshView();
      }
    },
    onDelete(deletedId){
      if (!deletedId) return;
      letters = letters.filter((item) => item.id !== deletedId);
      refreshView();
    },
    onSync(syncedLetters){
      const prevIds = new Set(letters.map((l) => l.id));
      const newlyReceived = syncedLetters.find((l) => !prevIds.has(l.id) && l.recipient === currentUser);
      letters = syncedLetters;
      refreshView();
      if (newlyReceived) showToastForLetter(newlyReceived);
    }
  });

  toastOpenBtn?.addEventListener('click', async () => {
    if (toast) toast.hidden = true;
    const letter = letters.find((item) => item.id === pendingToastLetterId);
    document.getElementById('cartas')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    await openLetterModal(letter);
  });
  toastCloseBtn?.addEventListener('click', () => {
    if (toast) toast.hidden = true;
  });

  try{
    letters = await window.LettersDB.fetchLetters();
    refreshView();
  }catch(err){
    console.error('Error cargando cartas:', err);
    grid.innerHTML = '<p class="letters__empty">No se pudieron cargar las cartas de la base de datos. Revisa tu configuración en supabase-config.js.</p>';
  }
}


/* =====================================================
   Galería con lightbox
===================================================== */
function initGallery(){
  const items = document.querySelectorAll('.gallery__item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const closeBtn = document.getElementById('lightboxClose');

  const heartSVG = `<svg class="gallery__heart" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 21s-6.716-4.35-9.428-8.09C.86 10.31 1.2 6.9 3.6 5.02c2.1-1.65 4.86-1.2 6.4.66L12 7.9l2-2.22c1.54-1.86 4.3-2.31 6.4-.66 2.4 1.88 2.74 5.29 1.03 7.89C18.716 16.65 12 21 12 21z"/>
    </svg>`;

  items.forEach(item => {
    // Overlay de descripción + corazón animado (se inyectan una sola vez)
    const overlay = document.createElement('div');
    overlay.className = 'gallery__caption-overlay';
    overlay.innerHTML = `<span>${item.dataset.caption || ''}</span>`;
    item.appendChild(overlay);
    item.insertAdjacentHTML('beforeend', heartSVG);

    // Animación al tocar/hacer click (funciona igual en móvil que en escritorio)
    item.addEventListener('pointerdown', () => {
      item.classList.remove('is-active');
      // reinicia la animación aunque se toque rápido varias veces
      void item.offsetWidth;
      item.classList.add('is-active');
    });
    item.addEventListener('pointerleave', () => {
      setTimeout(() => item.classList.remove('is-active'), 500);
    });

    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxCaption.textContent = item.dataset.caption || '';
      lightbox.classList.add('open');
    });
  });

  function close(){ lightbox.classList.remove('open'); }
  closeBtn.addEventListener('click', close);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });

  // Aparición suave de cada foto al entrar en la pantalla
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  items.forEach(item => observer.observe(item));
}
/* =====================================================
   Nombres, fecha de inicio y carrusel en el hero
===================================================== */
function initHeroText(){
  const nameEls = document.querySelectorAll('[data-name]');
  if (nameEls[0]) nameEls[0].textContent = NAME_1;
  if (nameEls[1]) nameEls[1].textContent = NAME_2;

  const startLabel = document.getElementById('startDateLabel');
  if (startLabel) startLabel.textContent = formatStartDate(START_DATE);

  document.title = `Nosotros — ${NAME_1} & ${NAME_2}`;
}

function initHeroCarousel(){
  const slidesEl = document.getElementById('heroSlides');
  const dotsEl = document.getElementById('heroDots');
  const prevBtn = document.getElementById('heroPrev');
  const nextBtn = document.getElementById('heroNext');
  const heroEl = document.getElementById('inicio');
  if (!slidesEl) return;

  const folderImages = Array.isArray(window.HERO_FOLDER_IMAGES) ? window.HERO_FOLDER_IMAGES : [];
  const images = Array.from(new Set([...HERO_IMAGES, ...folderImages])).filter(Boolean);
  if (images.length === 0) return;

  slidesEl.innerHTML = '';
  if (dotsEl) dotsEl.innerHTML = '';

  const slideEls = images.map((src, idx) => {
    const img = document.createElement('img');
    img.src = src;
    img.alt = `Foto de portada de la pareja ${idx + 1}`;
    img.className = idx === 0 ? 'hero__slide is-active' : 'hero__slide';
    slidesEl.appendChild(img);
    return img;
  });

  if (images.length <= 1){
    if (prevBtn) prevBtn.hidden = true;
    if (nextBtn) nextBtn.hidden = true;
    if (dotsEl) dotsEl.hidden = true;
    return;
  }

  let current = 0;
  let timer = null;
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const dotEls = images.map((_, idx) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = idx === 0 ? 'hero__dot is-active' : 'hero__dot';
    dot.setAttribute('aria-label', `Ver foto ${idx + 1} de ${images.length}`);
    dot.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
    dot.addEventListener('click', () => {
      goTo(idx);
      restartTimer();
    });
    dotsEl?.appendChild(dot);
    return dot;
  });

  function goTo(index){
    const nextIdx = (index + slideEls.length) % slideEls.length;
    if (nextIdx === current) return;

    slideEls[current].classList.remove('is-active');
    dotEls[current]?.classList.remove('is-active');
    dotEls[current]?.setAttribute('aria-selected', 'false');

    current = nextIdx;
    slideEls[current].classList.add('is-active');
    dotEls[current]?.classList.add('is-active');
    dotEls[current]?.setAttribute('aria-selected', 'true');
  }

  function startTimer(){
    if (prefersReduced || timer !== null) return;
    timer = setInterval(() => goTo(current + 1), HERO_SLIDE_INTERVAL_MS);
  }

  function stopTimer(){
    if (timer !== null){
      clearInterval(timer);
      timer = null;
    }
  }

  function restartTimer(){
    stopTimer();
    startTimer();
  }

  prevBtn?.addEventListener('click', () => {
    goTo(current - 1);
    restartTimer();
  });

  nextBtn?.addEventListener('click', () => {
    goTo(current + 1);
    restartTimer();
  });

  // Deslizar con el dedo en móvil
  let touchStartX = null;
  heroEl?.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0]?.clientX ?? null;
  }, { passive: true });
  heroEl?.addEventListener('touchend', (e) => {
    if (touchStartX === null) return;
    const dx = (e.changedTouches[0]?.clientX ?? touchStartX) - touchStartX;
    touchStartX = null;
    if (Math.abs(dx) > 45){
      goTo(dx < 0 ? current + 1 : current - 1);
      restartTimer();
    }
  }, { passive: true });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopTimer();
    else startTimer();
  });

  startTimer();
}

/* =====================================================
   Calendarios compartidos y calendario mensual
===================================================== */
function renderMonthGrid({ grid, year, month, specialDay, specialClass, specialTitle, onSpecialClick }){
  const firstDayIndex = new Date(year, month, 1).getDay(); // 0 = domingo
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date();

  grid.innerHTML = '';

  for (let i = 0; i < firstDayIndex; i++){
    const empty = document.createElement('div');
    empty.className = 'calendar-card__day is-empty';
    grid.appendChild(empty);
  }

  for (let day = 1; day <= daysInMonth; day++){
    const cell = document.createElement('div');
    cell.className = 'calendar-card__day';

    const isToday = day === today.getDate() && month === today.getMonth() && year === today.getFullYear();
    if (isToday) cell.classList.add('is-today');

    if (day === specialDay){
      cell.classList.add(specialClass);
      if (specialTitle) cell.title = specialTitle;
      cell.innerHTML = `<span class="calendar-card__heart">${day}</span>`;
      if (onSpecialClick){
        cell.addEventListener('click', onSpecialClick);
      }
    } else {
      cell.textContent = day;
    }

    grid.appendChild(cell);
  }
}

function initCalendar(){
  const monthLabel = document.getElementById('calMonthLabel');
  const grid = document.getElementById('calGrid');
  const prevBtn = document.getElementById('calPrev');
  const nextBtn = document.getElementById('calNext');
  if (!grid) return;

  const SPECIAL_DAY = START_DATE.getDate(); // el día del mes que se celebra (ej. 2)
  let viewDate = new Date(); // arranca en el mes actual

  function renderCalendar(){
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();

    const label = viewDate.toLocaleDateString('es-MX', { month: 'long', year: 'numeric' });
    monthLabel.textContent = label.charAt(0).toUpperCase() + label.slice(1);

    renderMonthGrid({
      grid,
      year,
      month,
      specialDay: SPECIAL_DAY,
      specialClass: 'is-special',
      onSpecialClick: () => {
        document.getElementById('cartas')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  prevBtn.addEventListener('click', () => {
    viewDate.setMonth(viewDate.getMonth() - 1);
    renderCalendar();
  });
  nextBtn.addEventListener('click', () => {
    viewDate.setMonth(viewDate.getMonth() + 1);
    renderCalendar();
  });

  renderCalendar();
}

/* =====================================================
   Aniversario anual: cuenta regresiva y calendario
===================================================== */
function formatOrdinal(num){
  const map = { 1: '1er', 2: '2do', 3: '3er', 4: '4to', 5: '5to', 6: '6to', 7: '7mo', 8: '8vo', 9: '9no', 10: '10mo' };
  return map[num] || `${num}º`;
}

function getAnniversaryStatus(now){
  const startYear = START_DATE.getFullYear();
  const annivMonth = START_DATE.getMonth();
  const annivDay = START_DATE.getDate();

  const isTodayAnniversary =
    now.getFullYear() > startYear &&
    now.getMonth() === annivMonth &&
    now.getDate() === annivDay;

  if (isTodayAnniversary){
    const targetYear = now.getFullYear();
    return {
      targetYear,
      anniversaryNumber: targetYear - startYear,
      targetDate: new Date(targetYear, annivMonth, annivDay, 0, 0, 0),
      progress: 100,
      isCelebratingToday: true
    };
  }

  const thisYearAnniv = new Date(now.getFullYear(), annivMonth, annivDay, 0, 0, 0);
  let targetYear = now < thisYearAnniv ? now.getFullYear() : now.getFullYear() + 1;
  targetYear = Math.max(targetYear, startYear + 1);

  const targetDate = new Date(targetYear, annivMonth, annivDay, 0, 0, 0);
  const prevDate = new Date(targetYear - 1, annivMonth, annivDay, 0, 0, 0);
  const progress = Math.min(100, Math.max(0, ((now - prevDate) / (targetDate - prevDate)) * 100));

  return {
    targetYear,
    anniversaryNumber: targetYear - startYear,
    targetDate,
    progress,
    isCelebratingToday: false
  };
}

function initAnniversary(){
  const grid = document.getElementById('annivCalGrid');
  if (!grid) return;

  const titleEl = document.getElementById('anniversaryTitle');
  const subtitleEl = document.getElementById('anniversarySubtitle');
  const countdownLabelEl = document.getElementById('anniversaryCountdownLabel');
  const dateBadgeEl = document.getElementById('anniversaryDateBadge');
  const daysEl = document.getElementById('annivDays');
  const hoursEl = document.getElementById('annivHours');
  const minutesEl = document.getElementById('annivMinutes');
  const secondsEl = document.getElementById('annivSeconds');
  const progressBarEl = document.getElementById('annivProgressBar');
  const progressFillEl = document.getElementById('annivProgressFill');
  const progressTextEl = document.getElementById('annivProgressText');

  const monthLabelEl = document.getElementById('annivCalMonthLabel');
  const ribbonEl = document.getElementById('annivCalBadge');
  const noteEl = document.getElementById('annivCalNote');
  const prevBtn = document.getElementById('annivCalPrev');
  const nextBtn = document.getElementById('annivCalNext');

  const startYear = START_DATE.getFullYear();
  const annivMonth = START_DATE.getMonth();
  const annivDay = START_DATE.getDate();

  let status = getAnniversaryStatus(new Date());
  let viewYear = status.targetYear;
  let lastTargetYear = status.targetYear;

  const annivMonthName = START_DATE.toLocaleDateString('es-MX', { month: 'long' });
  const capitalizedMonth = annivMonthName.charAt(0).toUpperCase() + annivMonthName.slice(1);
  if (titleEl) titleEl.textContent = `${pad(annivDay)} de ${capitalizedMonth}`;

  function renderAnniversaryCalendar(){
    const label = new Date(viewYear, annivMonth, 1).toLocaleDateString('es-MX', { month: 'long', year: 'numeric' });
    monthLabelEl.textContent = label.charAt(0).toUpperCase() + label.slice(1);
    prevBtn.disabled = viewYear <= startYear;

    const years = viewYear - startYear;
    const isStartYear = years === 0;
    const badgeText = isStartYear ? 'Nuestro inicio' : `${formatOrdinal(years)} Aniversario`;

    ribbonEl.textContent = badgeText;
    if (isStartYear){
      noteEl.innerHTML = `El <strong>${annivDay} de ${START_DATE.toLocaleDateString('es-MX', { month: 'long' })}</strong> de ${startYear} comenzó nuestra historia <span aria-hidden="true">&#10084;</span>`;
    } else {
      const yearWord = years === 1 ? 'año' : 'años';
      noteEl.innerHTML = `El <strong>${annivDay} de ${START_DATE.toLocaleDateString('es-MX', { month: 'long' })}</strong> celebramos ${years} ${yearWord} juntos <span aria-hidden="true">&#10084;</span>`;
    }

    renderMonthGrid({
      grid,
      year: viewYear,
      month: annivMonth,
      specialDay: annivDay,
      specialClass: 'is-anniversary',
      specialTitle: `${badgeText} — ${formatStartDate(new Date(viewYear, annivMonth, annivDay))}`
    });
  }

  function updateAnniversaryCountdown(){
    const now = new Date();
    status = getAnniversaryStatus(now);
    const ordinal = formatOrdinal(status.anniversaryNumber);

    if (status.targetYear !== lastTargetYear){
      lastTargetYear = status.targetYear;
      viewYear = status.targetYear;
      renderAnniversaryCalendar();
    }

    dateBadgeEl.textContent = formatStartDate(status.targetDate);

    if (status.isCelebratingToday){
      subtitleEl.textContent = `¡Feliz ${ordinal} aniversario!`;
      countdownLabelEl.textContent = 'Hoy celebramos nuestro día';
      daysEl.textContent = '00';
      hoursEl.textContent = '00';
      minutesEl.textContent = '00';
      secondsEl.textContent = '00';
      progressFillEl.style.width = '100%';
      progressBarEl.setAttribute('aria-valuenow', '100');
      progressTextEl.textContent = '100% del año completado';
      return;
    }

    subtitleEl.textContent = `Camino a nuestro ${ordinal} aniversario`;
    countdownLabelEl.textContent = 'Faltan para nuestro aniversario';

    const diff = Math.max(0, status.targetDate - now);
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    daysEl.textContent = pad(days);
    hoursEl.textContent = pad(hours);
    minutesEl.textContent = pad(minutes);
    secondsEl.textContent = pad(seconds);

    const pct = Math.round(status.progress);
    progressFillEl.style.width = `${status.progress.toFixed(1)}%`;
    progressBarEl.setAttribute('aria-valuenow', String(pct));
    progressTextEl.textContent = `${pct}% del año recorrido`;
  }

  prevBtn.addEventListener('click', () => {
    if (viewYear <= startYear) return;
    viewYear -= 1;
    renderAnniversaryCalendar();
  });

  nextBtn.addEventListener('click', () => {
    viewYear += 1;
    renderAnniversaryCalendar();
  });

  renderAnniversaryCalendar();
  updateAnniversaryCountdown();
  return updateAnniversaryCountdown;
}

/* =====================================================
   100 razones — cambia/agrega las tuyas aquí
===================================================== */
const REASONS = [
 'Porque desde que llegaste a mi vida, muchas cosas se sienten diferentes.',
'Porque contigo puedo ser completamente yo.',
'Porque haces que mis días sean más bonitos.',
'Porque tu sonrisa tiene una forma especial de alegrarme.',
'Porque me encanta la manera en que me miras.',
'Porque contigo puedo hablar de cualquier cosa.',
'Porque siempre encuentro paz cuando estoy contigo.',
'Porque me haces sentir querido.',
'Porque me haces sentir importante.',
'Porque me escuchas incluso cuando no sé cómo explicar lo que siento.',
'Porque sabes hacerme sonreír cuando menos lo espero.',
'Porque me encanta tu forma de ser.',
'Porque admiro la persona que eres.',
'Porque tienes un corazón enorme.',
'Porque me encanta cómo te preocupas por las personas que quieres.',
'Porque contigo los momentos más sencillos se vuelven especiales.',
'Porque hasta una conversación cualquiera contigo puede convertirse en uno de mis momentos favoritos.',
'Porque me gusta escuchar tu voz.',
'Porque me encanta cuando te emocionas contando algo.',
'Porque me gusta conocer cada pequeña parte de ti.',
'Porque cada día descubro algo nuevo que me encanta de ti.',
'Porque me haces sentir acompañado.',
'Porque no tengo que fingir estar bien cuando estoy contigo.',
'Porque puedo confiar en ti.',
'Porque me das razones para sonreír.',
'Porque haces que quiera ser una mejor persona.',
'Porque me inspiras.',
'Porque admiro tu forma de enfrentar las cosas.',
'Porque me encanta tu manera de pensar.',
'Porque me gusta escuchar tus opiniones.',
'Porque incluso nuestras pequeñas conversaciones significan mucho para mí.',
'Porque me encanta compartir mis cosas contigo.',
'Porque me gusta saber cómo estuvo tu día.',
'Porque me importa cómo te sientes.',
'Porque tu felicidad también se volvió importante para mí.',
'Porque me gusta verte feliz.',
'Porque tu risa es de mis sonidos favoritos.',
'Porque me encanta cuando te ríes por alguna tontería.',
'Porque haces que quiera guardar nuestros momentos para siempre.',
'Porque contigo he creado recuerdos que jamás quiero olvidar.',
'Porque cada mes a tu lado se siente especial.',
'Porque me gusta recordar cómo empezó nuestra historia.',
'Porque me encanta pensar en todo lo que hemos vivido juntos.',
'Porque todavía hay muchísimas cosas que quiero vivir contigo.',
'Porque quiero seguir conociéndote.',
'Porque quiero seguir escuchando tus historias.',
'Porque quiero seguir celebrando tus logros.',
'Porque quiero estar ahí cuando cumplas tus sueños.',
'Porque quiero apoyarte cuando las cosas no salgan como esperabas.',
'Porque quiero ser alguien en quien puedas confiar.',
'Porque me haces sentir afortunado.',
'Porque tenerte en mi vida es algo que valoro muchísimo.',
'Porque no necesito que hagamos algo extraordinario para disfrutar estar contigo.',
'Porque simplemente tu compañía me hace feliz.',
'Porque me encanta cuando podemos pasar horas hablando.',
'Porque me gusta cuando hacemos nuestras propias bromas.',
'Porque tenemos momentos que solamente nosotros entendemos.',
'Porque me encanta tener recuerdos que son únicamente nuestros.',
'Porque contigo puedo reírme de cualquier tontería.',
'Porque haces que el tiempo pase demasiado rápido.',
'Porque cuando estoy contigo siempre quisiera que el momento durara un poquito más.',
'Porque me gusta extrañarte, incluso aunque a veces duela.',
'Porque cuando te vuelvo a ver siento esa emoción de siempre.',
'Porque cada vez que pienso en ti se me escapa una sonrisa.',
'Porque tienes una manera muy especial de hacerme sentir.',
'Porque me gusta la tranquilidad que encuentro contigo.',
'Porque me encanta sentir que somos un equipo.',
'Porque me gusta apoyarte y que tú también me apoyes.',
'Porque juntos podemos superar momentos difíciles.',
'Porque me gusta saber que puedo contar contigo.',
'Porque quiero que sepas que tú también puedes contar conmigo.',
'Porque me importa cada una de tus metas.',
'Porque quiero verte cumplir todo aquello que sueñas.',
'Porque me gusta verte crecer como persona.',
'Porque me siento orgulloso de ti.',
'Porque admiro tus esfuerzos, incluso aquellos que nadie más ve.',
'Porque valoro cada detalle que tienes conmigo.',
'Porque nunca voy a olvidar las pequeñas cosas que has hecho por mí.',
'Porque me haces sentir especial sin siquiera intentarlo.',
'Porque contigo he aprendido que el amor también está en los pequeños detalles.',
'Porque eres una persona que quiero cuidar y valorar.',
'Porque quiero seguir construyendo recuerdos contigo.',
'Porque me gusta imaginar todas las aventuras que todavía nos faltan.',
'Porque quiero seguir riéndome contigo.',
'Porque quiero seguir aprendiendo de ti.',
'Porque quiero seguir compartiendo mis sueños contigo.',
'Porque quiero que conozcas todas las partes de mí.',
'Porque quiero conocer todas las partes de ti.',
'Porque incluso cuando tenemos días difíciles, sigues siendo alguien muy importante para mí.',
'Porque nuestro amor no depende de que todos los días sean perfectos.',
'Porque me gusta lo que somos juntos.',
'Porque me gusta nuestra historia.',
'Porque me encanta poder llamarte mi novia.',
'Porque entre millones de personas, tuve la suerte de encontrarte.',
'Porque llegaste a mi vida y dejaste una huella que no cambiaría por nada.',
'Porque contigo entendí que una persona puede convertirse en un lugar seguro.',
'Porque eres mi persona favorita para compartir mis alegrías.',
'Porque también quiero estar contigo en los días difíciles.',
'Porque después de todo lo que hemos vivido, todavía sigo eligiéndote con todo mi corazón.',
'Porque te amo. Y aunque pudiera escribir mil razones más, ninguna alcanzaría para explicar completamente todo lo que siento por ti.'
];

/* =====================================================
   Módulo de razones (sin repetir hasta verlas todas)
===================================================== */
function initReasons(){
  const textEl = document.getElementById('reasonText');
  const button = document.getElementById('reasonButton');
  const progressEl = document.getElementById('reasonProgress');
  if (!button) return;

  let shown = new Set();

  function pickReason(){
    if (shown.size >= REASONS.length){
      shown = new Set(); // ya se vieron todas, se reinicia el ciclo
    }
    let index;
    do {
      index = Math.floor(Math.random() * REASONS.length);
    } while (shown.has(index) && shown.size < REASONS.length);

    shown.add(index);
    return REASONS[index];
  }

  button.addEventListener('click', () => {
    textEl.classList.add('is-changing');

    setTimeout(() => {
      textEl.textContent = pickReason();
      progressEl.textContent = `${shown.size} de ${REASONS.length} razones descubiertas`;
      textEl.classList.remove('is-changing');
    }, 220);
  });
}

/* =====================================================
   Init
===================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initHeroText();
  initHeroCarousel();
  initNav();
  initGallery();
  initLetters();
  initCalendar();
  const updateAnniversaryCountdown = initAnniversary();
  initReasons();

  updateMainCounters();
  updateCountdown();

  setInterval(updateMainCounters, 60 * 1000); // refresca cada minuto
  setInterval(() => {
    updateCountdown();
    if (updateAnniversaryCountdown) updateAnniversaryCountdown();
  }, 1000); // refresca cada segundo
});
