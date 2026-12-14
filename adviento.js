/* =====================================================
   Calendario de Adviento — 25 frases para Iker & Liss
===================================================== */
(function () {
  const ADVENT_DAYS = [
    {
      day: 1,
      title: 'El inicio de diciembre',
      quote: 'Llegó diciembre y lo más bonito de este año entero sigue siendo haber empezado nuestra historia aquel 2 de febrero.'
    },
    {
      day: 2,
      title: 'Otro 2 juntos',
      quote: 'Cada día 2 confirmo que pasar de mejores amigos a novios fue la decisión más bonita de mi vida.'
    },
    {
      day: 3,
      title: 'Mi lugar seguro',
      quote: 'No importa qué tan frío se ponga diciembre, contigo siempre encuentro el lugar más cálido del mundo.'
    },
    {
      day: 4,
      title: 'Tu sonrisa',
      quote: 'Si pudiera pedir un deseo antes de Navidad, sería seguir viendo esa sonrisa tuya todos los días de mi vida.'
    },
    {
      day: 5,
      title: 'Recuerdos que guardo',
      quote: 'Desde la secundaria hasta hoy, cada risa y cada plática contigo se ha vuelto uno de mis tesoros favoritos.'
    },
    {
      day: 6,
      title: 'Pequeños detalles',
      quote: 'No hace falta hacer algo enorme para ser feliz; me basta escuchar tu voz o caminar de tu mano un ratito.'
    },
    {
      day: 7,
      title: 'Nuestro equipo',
      quote: 'Me encanta saber que somos cómplices, mejores amigos y pareja al mismo tiempo. Contigo todo es más fácil.'
    },
    {
      day: 8,
      title: 'Tu forma de ser',
      quote: 'Admiro el corazón tan grande que tienes y la manera en que iluminas la vida de quienes te rodean.'
    },
    {
      day: 9,
      title: 'Paz contigo',
      quote: 'Cuando estoy contigo siento una tranquilidad que no sé explicar, como si todo estuviera exactamente en su lugar.'
    },
    {
      day: 10,
      title: 'Mirarnos sin prisa',
      quote: 'Cuando estamos juntos el tiempo se pasa volando, y aun así siempre me quedo con ganas de abrazarte un minuto más.'
    },
    {
      day: 11,
      title: 'Nuestro futuro',
      quote: 'Esta es apenas nuestra primera Navidad como novios, y ya me emociona imaginar todas las que todavía nos esperan.'
    },
    {
      day: 12,
      title: 'Gracias por existir',
      quote: 'Gracias por escucharme, por apoyarme y por hacerme sentir tan querido cada día sin siquiera intentarlo.'
    },
    {
      day: 13,
      title: 'Mitad de camino',
      quote: 'Entre millones de personas tuve la suerte de coincidir contigo, y hoy no cambiaría nuestra historia por nada del mundo.'
    },
    {
      day: 14,
      title: 'Tu risa',
      quote: 'Tu risa es mi sonido favorito en cualquier época del año; escucharla siempre me alegra el corazón.'
    },
    {
      day: 15,
      title: 'En las buenas y malas',
      quote: 'Quiero seguir celebrando cada uno de tus logros y sostenerte la mano cuando algún día se vuelva difícil.'
    },
    {
      day: 16,
      title: 'Nuestras bromas',
      quote: 'Amo esos chistes y momentos que solo nosotros entendemos; son nuestro idioma secreto favorito.'
    },
    {
      day: 17,
      title: 'Lo que inspiras',
      quote: 'Contigo dan ganas de cuidar cada detalle, de dar lo mejor de mí y de seguir creciendo juntos.'
    },
    {
      day: 18,
      title: 'Cada mensaje tuyo',
      quote: 'Incluso un mensaje sencillo tuyo en medio del día basta para sacarme una sonrisa inmediata.'
    },
    {
      day: 19,
      title: 'Orgulloso de ti',
      quote: 'Estoy muy orgulloso de la persona que eres y de todo lo que te esfuerzas cada día por tus metas.'
    },
    {
      day: 20,
      title: 'Falta poquito',
      quote: 'Se acerca Navidad y ya tengo el mejor regalo desde febrero: poder llamarte mi persona favorita.'
    },
    {
      day: 21,
      title: 'Invierno bonito',
      quote: 'Aunque haga frío afuera, pensarte siempre me llena de calor y de ganas de verte pronto.'
    },
    {
      day: 22,
      title: 'Te elijo hoy',
      quote: 'Después de todo lo que hemos vivido, te volvería a elegir mil veces más con todo mi corazón.'
    },
    {
      day: 23,
      title: 'Casi Nochebuena',
      quote: 'Que nunca nos falten los abrazos largos, las pláticas interminables y las ganas de seguir cuidando lo nuestro.'
    },
    {
      day: 24,
      title: 'Nochebuena',
      quote: 'Esta Nochebuena solo doy gracias por tenerte en mi vida, por nuestra amistad que creció y por este amor tan bonito.'
    },
    {
      day: 25,
      title: '¡Feliz Navidad!',
      quote: 'Feliz primera Navidad juntos, amor. Que esta fecha sea solo el comienzo de una vida entera llena de recuerdos a tu lado. Te amo.'
    }
  ];

  const START_YEAR = 2026;
  const user = typeof window.CURRENT_COUPLE_USER === 'string' && window.CURRENT_COUPLE_USER
    ? window.CURRENT_COUPLE_USER.toLowerCase()
    : 'pareja';
  const STORAGE_KEY = `pareja-web-adviento-${user}`;

  const grid = document.getElementById('adventGrid');
  const progressPill = document.getElementById('adventProgressPill');
  const countdownPill = document.getElementById('adventCountdownPill');
  const hintEl = document.getElementById('adventHint');

  const modal = document.getElementById('adventModal');
  const modalDay = document.getElementById('adventModalDay');
  const modalTitle = document.getElementById('adventModalTitle');
  const modalQuote = document.getElementById('adventModalQuote');
  const modalClose = document.getElementById('adventModalClose');

  if (!grid) return;

  function loadOpenedDays() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(parsed) ? parsed : []);
    } catch (e) {
      return new Set();
    }
  }

  function saveOpenedDays(set) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(set)));
  }

  function isDayUnlocked(day, now) {
    const year = now.getFullYear();
    const month = now.getMonth(); // 11 = diciembre
    if (year > START_YEAR) return true;
    if (year < START_YEAR) return false;
    if (month < 11) return false;
    return day <= now.getDate();
  }

  function updateHeaderStats(opened, now) {
    if (progressPill) {
      progressPill.textContent = `${opened.size} de ${ADVENT_DAYS.length} días abiertos`;
    }

    if (countdownPill) {
      const christmas = new Date(START_YEAR, 11, 25, 0, 0, 0);
      const isChristmasDay = now.getFullYear() === START_YEAR && now.getMonth() === 11 && now.getDate() === 25;
      if (isChristmasDay) {
        countdownPill.textContent = '¡Hoy es Navidad!';
      } else if (now > christmas) {
        countdownPill.textContent = 'Navidad 2026 completada';
      } else {
        const diffDays = Math.ceil((christmas - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / (1000 * 60 * 60 * 24));
        countdownPill.textContent = diffDays === 1
          ? 'Falta 1 día para Navidad'
          : `Faltan ${diffDays} días para Navidad`;
      }
    }
  }

  function openQuoteModal(entry) {
    if (!modal) return;
    modalDay.textContent = `Día ${entry.day} de diciembre`;
    modalTitle.textContent = entry.title;
    modalQuote.textContent = `“${entry.quote}”`;
    modal.classList.add('open');
  }

  function closeModal() {
    modal?.classList.remove('open');
  }

  let openedDays = loadOpenedDays();

  function renderGrid() {
    const now = new Date();
    grid.innerHTML = '';
    updateHeaderStats(openedDays, now);

    ADVENT_DAYS.forEach((entry) => {
      const unlocked = isDayUnlocked(entry.day, now);
      const isOpened = unlocked && openedDays.has(entry.day);
      const isToday = now.getFullYear() === START_YEAR && now.getMonth() === 11 && now.getDate() === entry.day;

      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'advent-door';
      if (unlocked) card.classList.add('is-unlocked');
      else card.classList.add('is-locked');
      if (isOpened) card.classList.add('is-opened');
      if (isToday) card.classList.add('is-today');
      if (entry.day === 25) card.classList.add('is-christmas');

      card.setAttribute(
        'aria-label',
        unlocked
          ? `Día ${entry.day} de diciembre: ${entry.title}`
          : `Día ${entry.day} de diciembre, disponible el ${entry.day} de diciembre`
      );

      const badge = document.createElement('span');
      badge.className = 'advent-door__status';
      if (!unlocked) {
        badge.textContent = `Dic ${entry.day}`;
      } else if (isOpened) {
        badge.textContent = 'Abierto';
      } else if (isToday) {
        badge.textContent = 'Hoy';
      } else {
        badge.textContent = 'Abrir';
      }

      const num = document.createElement('span');
      num.className = 'advent-door__num';
      num.textContent = String(entry.day);

      const sub = document.createElement('span');
      sub.className = 'advent-door__label';
      sub.textContent = !unlocked
        ? 'Disponible pronto'
        : isOpened
          ? entry.title
          : 'Toca para abrir';

      card.append(badge, num, sub);

      card.addEventListener('click', () => {
        if (!unlocked) {
          card.classList.remove('is-shaking');
          void card.offsetWidth;
          card.classList.add('is-shaking');
          if (hintEl) {
            hintEl.textContent = `El día ${entry.day} se desbloquea el ${entry.day} de diciembre.`;
          }
          return;
        }

        if (!openedDays.has(entry.day)) {
          openedDays.add(entry.day);
          saveOpenedDays(openedDays);
          renderGrid();
        }
        openQuoteModal(entry);
      });

      grid.appendChild(card);
    });
  }

  modalClose?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  renderGrid();
})();
