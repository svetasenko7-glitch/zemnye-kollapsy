const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

document.addEventListener('DOMContentLoaded', () => {
  document.body.classList.add('is-loaded');
  initHero();
  initTunnel();
  initFatal();
  initEpochs();
  initTech();
  initSteps();
  initGeo();
  initReviews();
  initOffer();
  initFaq();
  initFoot();
  initBookingModal();
  initGotoGeo();
});


function initHero() {
  const label = document.querySelector('.hero__label');
  if (label) typeText(label, 20, 300);

  document.querySelectorAll('.metrics__name').forEach((el, i) => {
    typeText(el, 14, 600 + i * 350);
  });

  document.querySelectorAll('.metrics__value').forEach((el, i) => {
    countValue(el, 900 + i * 350);
  });
}

function typeText(el, speed, delay) {
  const full = el.textContent;
  el.textContent = '';
  setTimeout(() => {
    let i = 0;
    const timer = setInterval(() => {
      el.textContent = full.slice(0, ++i);
      if (i >= full.length) clearInterval(timer);
    }, speed);
  }, delay);
}

function countValue(el, delay) {
  const target = parseInt(el.textContent, 10) || 0;
  const from = target === 0 ? 100 : 0;
  setTimeout(() => {
    const duration = 900;
    const start = performance.now();
    const step = (now) => {
      const p = Math.max(0, Math.min((now - start) / duration, 1));
      el.textContent = Math.round(from + (target - from) * p) + '%';
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, delay);
}


function initTunnel() {
  const videos = document.querySelectorAll('.tunnel');
  if (!videos.length) return;

  const first = videos[0];
  const showFirst = () => first.classList.add('is-live');
  requestAnimationFrame(() => requestAnimationFrame(showFirst));
  setTimeout(showFirst, 150); 

  if (videos.length < 2 || REDUCED) return;

  let active = 0;

  setInterval(() => {
    const current = videos[active];
    const next = videos[1 - active];

    current.classList.remove('is-live');
    current.classList.add('is-sink');

    next.classList.remove('is-sink');
    next.offsetWidth; 
    next.classList.add('is-live');

    active = 1 - active;
  }, 5000);
}

const SLIDE_STATE = { name: 'КРУШЕНИЕ_ТИТАНИКА' };

function initBookingModal() {
  const modal = document.getElementById('booking-modal');
  if (!modal) return;
  const form = modal.querySelector('.bk__form');
  const nameEl = modal.querySelector('.js-bk-name');
  const success = modal.querySelector('.modal__success');

  function open() {
    nameEl.textContent = SLIDE_STATE.name;
    form.hidden = false;
    success.hidden = true;
    form.reset();
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function close() {
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  modal.querySelectorAll('[data-bk-close]').forEach(el => el.addEventListener('click', close));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) close();
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;
    form.querySelectorAll('.modal__input').forEach(input => {
      const bad = !input.value.trim() || (input.type === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(input.value));
      input.classList.toggle('is-error', bad);
      if (bad) valid = false;
    });
    if (!valid) return;
    form.hidden = true;
    success.hidden = false;
  });

  document.querySelectorAll('[data-booking]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      open();
    });
  });
}

function initGotoGeo() {
  document.querySelectorAll('[data-goto-geo]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const map = document.querySelector('.geo__map');
      if (map) map.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'start' });
    });
  });
}


function initFatal() {
  const section = document.querySelector('.fatal');
  if (!section) return;

  const SLIDES = [
    { name: 'КРУШЕНИЕ_ТИТАНИКА_1912',           offer: 'КРУШЕНИЕ ТИТАНИКА', img: 'assets/titanic.png' },
    { name: 'АВАРИЯ_НА_ЧЕРНОБЫЛЬСКОЙ_АЭС_1986', offer: 'АВАРИЯ ЧЕРНОБЫЛЬСКОЙ АЭС',         img: 'assets/cher.png' },
    { name: 'ТЕРАКТ_11_СЕНТЯБРЯ_2001',          offer: 'ТЕРАКТ 11 СЕНТЯБРЯ',         img: 'assets/11.png' },
    { name: 'ТАНШАНЬСКОЕ_ЗЕМЛЯТРЯСЕНИЕ_1976',   offer: 'ТАНШАНЬСКОЕ ЗЕМЛЕТРЯСЕНИЕ',         img: 'assets/zeml.png' },
    { name: 'ГИБЕЛЬ_ЧЕЛЛЕНДЖЕРА_1986',          offer: 'ГИБЕЛЬ ЧЕЛЛЕНДЖЕРА',         img: 'assets/shatl.png' },
  ];

  const AIM = [
    [64, 51],
    [66, 42],
    [55, 60],
    [38, 62],
    [62, 20],
  ];


  const TICKS = [
    [[0, 684, 31, 31], [236, 774, 31, 31], [566, 777, 31, 31], [535, 746, 31, 31], [0, 314, 31, 31], [0, 283, 62, 31]],
    [[0, 420, 31, 31], [300, 760, 31, 31], [587, 690, 31, 31], [505, 735, 31, 31], [0, 180, 31, 31], [0, 149, 62, 31]],
    [[0, 120, 31, 31], [180, 755, 31, 31], [560, 720, 31, 31], [585, 770, 31, 31], [0, 240, 31, 31], [0, 209, 62, 31]],
    [[0, 60, 31, 31], [420, 765, 31, 31], [575, 745, 31, 31], [480, 715, 31, 31], [0, 420, 31, 31], [0, 0, 62, 31]],
    [[0, 150, 31, 31], [260, 780, 31, 31], [545, 700, 31, 31], [595, 735, 31, 31], [0, 120, 31, 31], [0, 89, 62, 31]],
  ];

  const BARCODES = [
    [7, 14, 14, 25, 7, 7, 7, 14, 7, 14, 26, 7, 7],
    [14, 7, 21, 7, 14, 7, 26, 7, 14, 25, 7, 14, 7],
    [7, 25, 7, 14, 21, 7, 14, 7, 26, 7, 14, 7, 21],
    [21, 7, 14, 7, 26, 14, 7, 25, 7, 14, 7, 21, 7],
    [14, 26, 7, 21, 7, 25, 7, 14, 21, 7, 26, 14, 7],
  ];

  const OFFER_SHIFT = [0, -57, 57, 114, 57];

  const img = section.querySelector('.js-slide-img');
  const nameEl = section.querySelector('.js-slide-name');
  const offerEl = section.querySelector('.js-offer-name');
  const offerPanel = section.querySelector('.offer');
  const crosshair = section.querySelector('.js-crosshair');
  const ticks = section.querySelectorAll('.tick');
  const bars = section.querySelectorAll('.barcode span');
  const dotsBox = section.querySelector('.js-dots');
  const prevBtn = section.querySelector('.js-prev');
  const nextBtn = section.querySelector('.js-next');

  let current = 0;

  SLIDES.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'dot';
    dot.setAttribute('aria-label', 'Слайд ' + (i + 1));
    dot.addEventListener('click', () => setSlide(i));
    dotsBox.appendChild(dot);
  });

  function setSlide(i) {
    current = (i + SLIDES.length) % SLIDES.length;

    img.classList.add('is-fading');
    setTimeout(() => {
      img.src = SLIDES[current].img;
      img.classList.remove('is-fading');
    }, 150);

    nameEl.textContent = SLIDES[current].name;
    offerEl.textContent = SLIDES[current].offer;
    SLIDE_STATE.name = SLIDES[current].name;

    offerPanel.classList.remove('is-anim');
    void offerPanel.offsetWidth;
    offerPanel.classList.add('is-anim');
    section.style.setProperty('--offer-shift', OFFER_SHIFT[current] + 'px');

    const [x, y] = AIM[current];
    crosshair.style.left = x + '%';
    crosshair.style.top = y + '%';

    const set = TICKS[current];
    ticks.forEach((tick, k) => {
      const [tx, ty, tw, th] = set[k];
      tick.style.left = (tx / 721 * 100) + '%';
      tick.style.top = (ty / 808 * 100) + '%';
      tick.style.width = (tw / 721 * 100) + '%';
      tick.style.height = (th / 808 * 100) + '%';
    });

    const code = BARCODES[current];
    bars.forEach((bar, k) => {
      bar.style.height = code[k] + 'px';
    });

    dotsBox.querySelectorAll('.dot').forEach((dot, k) => {
      dot.classList.toggle('is-active', k <= current);
    });
  }

  prevBtn.addEventListener('click', () => setSlide(current - 1));
  nextBtn.addEventListener('click', () => setSlide(current + 1));

  const observer = new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting) return;
    section.classList.add('is-revealed');
    document.body.classList.add('fatal-on');
    setTimeout(() => section.classList.add('slider-on'), 1900);
    setTimeout(() => section.classList.add('offer-free'), 1700);
    observer.disconnect();
  }, { threshold: 0.25 });
  observer.observe(section);

  setSlide(current);
}

function initEpochs() {
  const section = document.querySelector('.epochs');
  if (!section) return;

  const SLIDES = [
    {
      era: 'Древность',
      title: 'Эпоха древности',
      img: 'assets/ep-1.jpg',
      text: 'Первые точки фиксации. Империи, извержения, падения городов. Минимум данных, максимум необратимости.'
    },
    {
      era: 'Средневековье',
      img: 'assets/ep-2.jpg',
      text: 'Эпидемии, осады, пожары. Эпоха, где смерть была нормой, а&nbsp;время — неточным. Высокая плотность событий.'
    },
    {
      era: 'Новое время',
      img: 'assets/ep-3.jpg',
      text: 'Великие крушения, колониальные катастрофы, первые техногенные аварии. Эпоха, когда человек начал фиксировать свою гибель.'
    },
    {
      era: 'XX век',
      img: 'assets/ep-4.jpg',
      text: 'Мировые войны, промышленные аварии, ядерные инциденты. Максимальная плотность катастроф на&nbsp;единицу времени.'
    },
    {
      era: 'Современность',
      img: 'assets/ep-5.jpg',
      text: 'Климатические аномалии, техногенные сбои, пандемии. Точки, которые ещё не&nbsp;остыли.'
    },
  ];

  const imgs = Array.from(section.querySelectorAll('.epochs__img'));
  const titleEl = section.querySelector('.epochs__title');
  const textEl = section.querySelector('.epochs__text');
  const dotsBox = section.querySelector('.epochs__dots');
  const prevBtn = section.querySelector('.epochs__arr.arrow--prev');
  const nextBtn = section.querySelector('.epochs__arr.arrow--next');
  const goBtn = section.querySelector('.js-epoch-go');
  const media = section.querySelector('.epochs__media');

  SLIDES.forEach(s => { const pre = new Image(); pre.src = s.img; });

  const dots = SLIDES.map((s, i) => {
    const d = document.createElement('button');
    d.type = 'button';
    d.className = 'dot';
    d.setAttribute('aria-label', 'Эпоха: ' + s.era);
    d.addEventListener('click', () => goTo(i));
    dotsBox.appendChild(d);
    return d;
  });

  let current = 0;
  let front = 0;
  let timer = null;

  function syncDots() {
    dots.forEach((d, i) => {
      d.classList.toggle('is-active', i === current);
      if (i === current) d.setAttribute('aria-current', 'true');
      else d.removeAttribute('aria-current');
    });
  }

  function goTo(i) {
    const n = SLIDES.length;
    const next = (i + n) % n;
    if (next === current) return;
    current = next;
    const s = SLIDES[current];
    const back = 1 - front;
    imgs[back].src = s.img;
    imgs[back].alt = s.era;
    imgs[back].classList.add('is-active');
    imgs[front].classList.remove('is-active');
    front = back;

    section.classList.add('is-switching');
    clearTimeout(timer);
    timer = setTimeout(() => {
      titleEl.textContent = s.title || s.era;
      textEl.textContent = s.text;
      section.classList.remove('is-switching');
    }, REDUCED ? 0 : 200);

    syncDots();
  }

  prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn.addEventListener('click', () => goTo(current + 1));

  let touchX = null;
  media.addEventListener('touchstart', (e) => {
    touchX = e.touches[0].clientX;
  }, { passive: true });
  media.addEventListener('touchend', (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    touchX = null;
    if (Math.abs(dx) > 40) goTo(current + (dx < 0 ? 1 : -1));
  }, { passive: true });

  goBtn.addEventListener('click', () => {
    const era = SLIDES[current].era;
    const eraRoot = document.querySelector('#geo [data-filter="era"]');
    if (eraRoot) {
      const opt = Array.from(eraRoot.querySelectorAll('.filter__option'))
        .find(btn => btn.dataset.id === era);
      if (opt && !opt.classList.contains('is-active')) opt.click();
    }
    const map = document.querySelector('.geo__map') || document.querySelector('.geo');
    if (map) map.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'start' });
  });

  syncDots();

  const observer = new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting) return;
    section.classList.add('is-revealed');
    observer.disconnect();
  }, { threshold: 0.2 });
  observer.observe(section);
}

function initTech() {
  const section = document.querySelector('.tech');
  if (!section) return;

  const observer = new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting) return;
    section.classList.add('is-revealed');
    observer.disconnect();
  }, { threshold: 0.2 });
  observer.observe(section);
}

function initSteps() {
  const section = document.querySelector('.steps');
  if (!section) return;

  const observer = new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting) return;
    section.classList.add('is-revealed');
    observer.disconnect();
  }, { threshold: 0.2 });
  observer.observe(section);
}


function initGeo() {
  const section = document.querySelector('.geo');
  if (!section) return;

  const ERAS = ['Древность', 'Средневековье', 'Новое время', 'XX век', 'Современность'];
  const LEVELS = [
    { id: '1-2', label: 'Критичность I-II',  test: l => l <= 2 },
    { id: '3-4', label: 'Критичность III-IV', test: l => l >= 3 && l <= 4 },
    { id: '5',   label: 'Критичность V',      test: l => l === 5 },
  ];
  const ROMAN = ['I', 'II', 'III', 'IV', 'V'];

  const PINS = [
    { id: 'alaska',    name: 'Аляска и северо-запад',  x: 12, y: 30 },
    { id: 'canada',    name: 'Канада',                 x: 22, y: 30 },
    { id: 'nam-west',  name: 'Запад США',              x: 16, y: 42 },
    { id: 'nam-east',  name: 'Восток США и Карибы',    x: 27, y: 45 },
    { id: 'greenland', name: 'Гренландия',             x: 30, y: 17 },
    { id: 'sam-north', name: 'Северная Андская зона',  x: 30, y: 62 },
    { id: 'sam-south', name: 'Чили и Аргентина',       x: 33, y: 78 },
    { id: 'atlantic',  name: 'Атлантика',              x: 44, y: 40 },
    { id: 'eur-north', name: 'Северная Европа',        x: 50, y: 24 },
    { id: 'eur-south', name: 'Средиземноморье',        x: 51, y: 33 },
    { id: 'afr-north', name: 'Северная Африка',        x: 54, y: 45 },
    { id: 'afr-centr', name: 'Центральная Африка',     x: 55, y: 60 },
    { id: 'afr-south', name: 'Южная Африка',           x: 57, y: 74 },
    { id: 'mideast',   name: 'Ближний Восток',         x: 60, y: 40 },
    { id: 'india',     name: 'Индия и Гималаи',        x: 66, y: 48 },
    { id: 'asia-centr',name: 'Центральная Азия',       x: 68, y: 34 },
    { id: 'asia-east', name: 'Китай и Япония',         x: 76, y: 38 },
    { id: 'siberia',   name: 'Сибирь',                 x: 81, y: 22 },
    { id: 'seasia',    name: 'Юго-Восточная Азия',     x: 77, y: 52 },
    { id: 'pacific',   name: 'Тихоокеанская зона',     x: 88, y: 56 },
    { id: 'australia', name: 'Австралия',              x: 85, y: 74 },
    { id: 'nz',        name: 'Новая Зеландия',         x: 92, y: 82 },
  ];

  const EVENTS = [
    /* ---- Древность ---- */
    { pin: 'eur-south', name: 'Извержение Везувия. Помпеи, 79',        era: 'Древность',     level: 1 },
    { pin: 'eur-south', name: 'Извержение Теры (Санторини), ~1600 до н.э.', era: 'Древность', level: 2 },
    { pin: 'eur-south', name: 'Великий пожар Рима, 64',                era: 'Древность',     level: 5 },
    { pin: 'eur-south', name: 'Разрушение Карфагена, 146 до н.э.',     era: 'Древность',     level: 4 },
    { pin: 'afr-north', name: 'Землетрясение в Александрии, 365',      era: 'Древность',     level: 4 },
    { pin: 'mideast',   name: 'Антиохийское землетрясение, 526',       era: 'Древность',     level: 5 },
    { pin: 'eur-south', name: 'Юстинианова чума, 541',                 era: 'Древность',     level: 5 },
    { pin: 'asia-east', name: 'Землетрясение в Ганьсу, 143 до н.э.',   era: 'Древность',     level: 3 },

    /* ---- Средневековье ---- */
    { pin: 'eur-north', name: 'Чёрная смерть, 1347',                   era: 'Средневековье', level: 2 },
    { pin: 'eur-north', name: 'Голод в Европе, 1315–1317',             era: 'Средневековье', level: 4 },
    { pin: 'greenland', name: 'Великий морской шторм, 1362',           era: 'Средневековье', level: 5 },
    { pin: 'mideast',   name: 'Землетрясение в Средиземном море, 1202', era: 'Средневековье', level: 3 },
    { pin: 'asia-east', name: 'Землетрясение в Камакуре, 1293',        era: 'Средневековье', level: 4 },
    { pin: 'asia-east', name: 'Землетрясение в Шанси, 1556',           era: 'Средневековье', level: 2 },
    { pin: 'eur-south', name: 'Эпидемия чумы в Константинополе, 542',    era: 'Средневековье', level: 5 },

    /* ---- Новое время ---- */
    { pin: 'atlantic',  name: 'Лиссабонское землетрясение, 1755',      era: 'Новое время',   level: 3 },
    { pin: 'seasia',    name: 'Извержение Кракатау, 1883',             era: 'Новое время',   level: 2 },
    { pin: 'seasia',    name: 'Извержение Тамбора, 1815',              era: 'Новое время',   level: 1 },
    { pin: 'eur-north', name: 'Пожар Лондона, 1666',                   era: 'Новое время',   level: 4 },
    { pin: 'eur-south', name: 'Извержение Везувия, 1631',              era: 'Новое время',   level: 3 },
    { pin: 'eur-south', name: 'Землетрясение в Калабрии, 1783',        era: 'Новое время',   level: 3 },
    { pin: 'eur-north', name: 'Ирландский голод, 1845–1849',          era: 'Новое время',   level: 5 },
    { pin: 'nam-east',  name: 'Джонстаунский потоп, 1889',             era: 'Новое время',   level: 4 },
    { pin: 'nam-east',  name: 'Чикагский пожар, 1871',                 era: 'Новое время',   level: 4 },

    /* ---- XX век ---- */
    { pin: 'siberia',   name: 'Тунгусский метеорит, 1908',             era: 'XX век',        level: 4 },
    { pin: 'nam-west',  name: 'Землетрясение в Сан-Франциско, 1906',   era: 'XX век',        level: 4 },
    { pin: 'nam-west',  name: 'Землетрясение в Лонг-Бич, 1933',        era: 'XX век',        level: 3 },
    { pin: 'nam-west',  name: 'Пожары в Калифорнии, 2018',              era: 'Современность', level: 4 },
    { pin: 'atlantic',  name: 'Крушение Титаника, 1912',               era: 'XX век',        level: 4 },
    { pin: 'nam-east',  name: 'Извержение Мон-Пеле, 1902',             era: 'XX век',        level: 3 },
    { pin: 'nam-east',  name: 'Ураган Галвестон, 1900',                era: 'XX век',        level: 3 },
    { pin: 'nam-east',  name: 'Ураган Эндрю, 1992',                    era: 'XX век',        level: 3 },
    { pin: 'nam-east',  name: 'Гибель Челленджера, 1986',              era: 'XX век',        level: 3 },
    { pin: 'asia-east', name: 'Землетрясение в Токио, 1923',           era: 'XX век',        level: 2 },
    { pin: 'asia-east', name: 'Землетрясение в Таншае, 1976',           era: 'XX век',        level: 1 },
    { pin: 'asia-east', name: 'Авария на Чернобыльской АЭС, 1986',     era: 'XX век',        level: 2 },
    { pin: 'eur-north', name: 'Чернобыльская авария (европейская зона)', era: 'XX век',        level: 3 },
    { pin: 'india',     name: 'Землетрясение в Непале, 1934',          era: 'XX век',        level: 3 },
    { pin: 'india',     name: 'Циклон Бхола, 1970',                    era: 'XX век',        level: 2 },
    { pin: 'asia-centr',name: 'Землетрясение в Армении, 1988',          era: 'XX век',        level: 3 },
    { pin: 'sam-south', name: 'Великое землетрясение в Чили, 1960',    era: 'XX век',        level: 2 },
    { pin: 'sam-north', name: 'Извержение Руис. Армеро, 1985',         era: 'XX век',        level: 3 },
    { pin: 'australia', name: 'Циклон Трейси, 1974',                   era: 'XX век',        level: 4 },
    { pin: 'canada',    name: 'Североамериканские пожары, 1910',       era: 'XX век',        level: 4 },
    { pin: 'canada',    name: 'Ураган Хейзел, 1954',                   era: 'XX век',        level: 3 },
    { pin: 'alaska',    name: 'Извержение Новарупта (Катмай), 1912',   era: 'XX век',        level: 3 },
    { pin: 'eur-south', name: 'Потоп в Венеции, 1966',                 era: 'XX век',        level: 4 },
    { pin: 'eur-south', name: 'Землетрясение в Скопье, 1963',          era: 'XX век',        level: 3 },
    { pin: 'afr-north', name: 'Землетрясение в Агадире, 1960',          era: 'XX век',        level: 3 },
    { pin: 'afr-centr', name: 'Извержение Ньирагонго, 1977',           era: 'XX век',        level: 3 },
    { pin: 'afr-centr', name: 'Голод в Эфиопии, 1984',                 era: 'XX век',        level: 5 },
    { pin: 'seasia',    name: 'Извержение Пинатубо, 1991',             era: 'XX век',        level: 3 },
    { pin: 'pacific',   name: 'Извержение Монтсерара, 1995',           era: 'XX век',        level: 4 },
    { pin: 'nz',        name: 'Землетрясение в Хоторе, 1931',            era: 'XX век',        level: 3 },

    /* ---- Современность ---- */
    { pin: 'nam-east',  name: 'Теракт 11 сентября, 2001',              era: 'Современность', level: 2 },
    { pin: 'nam-east',  name: 'Ураган Катрина, 2005',                  era: 'Современность', level: 3 },
    { pin: 'nam-east',  name: 'Землетрясение на Гаити, 2010',          era: 'Современность', level: 1 },
    { pin: 'nam-east',  name: 'Ураган Ирма, 2017',                     era: 'Современность', level: 3 },
    { pin: 'nam-east',  name: 'Землетрясение в Гватемале, 1976',       era: 'XX век',        level: 3 },
    { pin: 'seasia',    name: 'Цунами в Индийском океане, 2004',       era: 'Современность', level: 1 },
    { pin: 'asia-east', name: 'Авария на Фукусиме, 2011',              era: 'Современность', level: 2 },
    { pin: 'asia-east', name: 'Пандемия COVID-19, 2020',               era: 'Современность', level: 1 },
    { pin: 'sam-south', name: 'Извержение Кальбуко, 2015',             era: 'Современность', level: 4 },
    { pin: 'australia', name: 'Пожары Чёрное лето, 2019–2020',         era: 'Современность', level: 3 },
    { pin: 'greenland', name: 'Обвал ледника Якобсхавн, 2019',           era: 'Современность', level: 4 },
    { pin: 'atlantic',  name: 'Извержение Кумбре-Вьеха, 2021',          era: 'Современность', level: 4 },
    { pin: 'mideast',   name: 'Землетрясение в Турции, 2023',          era: 'Современность', level: 2 },
    { pin: 'india',     name: 'Паводок в Пакистане, 2022',             era: 'Современность', level: 3 },
    { pin: 'india',     name: 'Землетрясение в Непале, 2015',          era: 'Современность', level: 2 },
    { pin: 'pacific',   name: 'Извержение Хунга-Тонга, 2022',          era: 'Современность', level: 3 },
    { pin: 'siberia',   name: 'Пожары в Сибири, 2021',                 era: 'Современность', level: 4 },
    { pin: 'afr-north', name: 'Землетрясение в Марокко, 2023',         era: 'Современность', level: 2 },
    { pin: 'afr-north', name: 'Наводнение в Дерне, 2023',              era: 'Современность', level: 1 },
    { pin: 'afr-centr', name: 'Извержение Ньирагонго, 2002',           era: 'Современность', level: 3 },
    { pin: 'afr-south', name: 'Циклон Фриди, 2023',                    era: 'Современность', level: 2 },
    { pin: 'eur-south', name: 'Извержение Этны, 2021',                 era: 'Современность', level: 4 },
    { pin: 'seasia',    name: 'Извержение Таала, 2020',                era: 'Современность', level: 3 },
  ];

  const state = { era: null, level: null };

  const matches = ev => {
    if (state.era && ev.era !== state.era) return false;
    if (state.level && !LEVELS.find(l => l.id === state.level).test(ev.level)) return false;
    return true;
  };

  const filters = {
    era:   section.querySelector('[data-filter="era"]'),
    level: section.querySelector('[data-filter="level"]'),
  };

  function optionsFor(type) {
    return type === 'era'
      ? ERAS.map(e => ({ id: e, label: e }))
      : LEVELS.map(l => ({ id: l.id, label: l.label }));
  }

  Object.entries(filters).forEach(([type, root]) => {
    const list = root.querySelector('.filter__list');
    optionsFor(type).forEach(opt => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'filter__option';
      btn.dataset.id = opt.id;
      btn.textContent = opt.label;
      btn.addEventListener('click', () => {
        state[type] = state[type] === opt.id ? null : opt.id;
        syncFilters();
        renderPins();
      });
      li.appendChild(btn);
      list.appendChild(li);
    });

    root.querySelector('.filter__toggle').addEventListener('click', () => {
      const willOpen = !root.classList.contains('is-open');
      closeFilters();
      if (willOpen) root.classList.add('is-open');
    });
  });

  function closeFilters() {
    Object.values(filters).forEach(f => f.classList.remove('is-open'));
  }

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.filter')) closeFilters();
  });

  function syncFilters() {
    Object.entries(filters).forEach(([type, root]) => {
      const selected = state[type];
      root.querySelectorAll('.filter__option').forEach(btn => {
        btn.classList.toggle('is-active', btn.dataset.id === selected);
      });
      const label = root.querySelector('.filter__label');
      const opt = optionsFor(type).find(o => o.id === selected);
      label.textContent = opt ? opt.label : (type === 'era' ? 'Выберите эпоху' : 'Выберите уровень критичности');
    });


    const eraAvail = new Set(
      EVENTS.filter(ev => !state.level || LEVELS.find(l => l.id === state.level).test(ev.level))
            .map(ev => ev.era)
    );
    const levelAvail = new Set(
      EVENTS.filter(ev => !state.era || ev.era === state.era)
            .map(ev => LEVELS.find(l => l.test(ev.level)).id)
    );

    filters.era.querySelectorAll('.filter__option')
      .forEach(btn => btn.classList.toggle('is-disabled', !eraAvail.has(btn.dataset.id)));
    filters.level.querySelectorAll('.filter__option')
      .forEach(btn => btn.classList.toggle('is-disabled', !levelAvail.has(btn.dataset.id)));

 
    resetBtn.disabled = !state.era && !state.level;
  }


  const pinsBox = section.querySelector('.map__pins');

  function renderPins() {
    pinsBox.innerHTML = '';
    PINS.forEach((pin, i) => {
      const all = EVENTS.filter(e => e.pin === pin.id);
      const evs = all.filter(matches);
      const minLevel = Math.min(...all.map(e => e.level));

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pin' + (minLevel <= 2 ? ' pin--red' : minLevel <= 4 ? ' pin--light' : ' pin--gray');
      btn.style.left = pin.x + '%';
      btn.style.top = pin.y + '%';
      btn.style.setProperty('--i', i);
      btn.innerHTML = '<span class="pin__count">[' + evs.length + ']</span>';
      btn.setAttribute('aria-label', pin.name + ', катастроф: ' + evs.length);

      if (!evs.length) btn.hidden = true;

      btn.addEventListener('click', () => openModal(pin, evs.length ? evs : []));
      pinsBox.appendChild(btn);
    });
  }


  const viewport = section.querySelector('.map__viewport');
  const world = section.querySelector('.map__world');
  let scale = 1, tx = 0, ty = 0, dragMoved = false;

  function clampPan() {
    const slack = 60;
    const maxX = Math.max(0, (world.offsetWidth * scale - viewport.clientWidth) / 2 + slack);
    const maxY = Math.max(0, (world.offsetHeight * scale - viewport.clientHeight) / 2 + slack);
    tx = Math.min(maxX, Math.max(-maxX, tx));
    ty = Math.min(maxY, Math.max(-maxY, ty));
  }

  function applyTransform() {
    world.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + scale + ')';
    world.style.setProperty('--pin-scale', (1 / scale).toFixed(4));
  }

  let dragging = false, startX = 0, startY = 0, startTx = 0, startTy = 0;

  viewport.addEventListener('pointerdown', (e) => {
    dragMoved = false;
    if (e.target.closest('.pin')) return;
    dragging = true;
    startX = e.clientX; startY = e.clientY;
    startTx = tx; startTy = ty;
    viewport.classList.add('is-dragging');
    try { viewport.setPointerCapture(e.pointerId); } catch (err) { /* синтетические события */ }
  });

  viewport.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - startX, dy = e.clientY - startY;
    if (Math.abs(dx) + Math.abs(dy) > 5) dragMoved = true;
    tx = startTx + dx;
    ty = startTy + dy;
    clampPan();
    applyTransform();
  });

  function endDrag() {
    dragging = false;
    viewport.classList.remove('is-dragging');
  }

  viewport.addEventListener('pointerup', endDrag);
  viewport.addEventListener('pointercancel', endDrag);

  pinsBox.addEventListener('click', (e) => {
    if (dragMoved) {
      e.stopPropagation();
      e.preventDefault();
    }
  }, true);

  section.querySelector('.map__zoom-in').addEventListener('click', () => {
    scale = Math.min(3.5, scale * 1.3);
    clampPan();
    applyTransform();
  });

  section.querySelector('.map__zoom-out').addEventListener('click', () => {
    scale = Math.max(1, scale / 1.3);
    clampPan();
    applyTransform();
  });


  const modal = section.querySelector('.geo__modal');
  const modalTitle = modal.querySelector('.modal__title');
  const modalList = modal.querySelector('.modal__list');
  const modalForm = modal.querySelector('.modal__form');
  const modalSuccess = modal.querySelector('.modal__success');
  let selectedEvent = null;

  function openModal(pin, events) {
    modalTitle.textContent = pin ? pin.name : 'Все катастрофы';
    modalList.innerHTML = '';
    selectedEvent = null;
    modalForm.hidden = true;
    modalForm.reset();
    modalSuccess.hidden = true;

    if (!events.length) {
      const li = document.createElement('li');
      li.className = 'modal__empty';
      li.textContent = 'Нет катастроф по выбранным фильтрам.';
      modalList.appendChild(li);
    }

    events.forEach(ev => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'modal__item';
      btn.innerHTML = '<span>' + ev.name + '</span>' +
        '<span class="modal__item-meta">' + ev.era + ' · критичность ' + ROMAN[ev.level - 1] + '</span>';
      btn.addEventListener('click', () => {
        modalList.querySelectorAll('.modal__item').forEach(i => i.classList.remove('is-active'));
        btn.classList.add('is-active');
        selectedEvent = ev;
        modalSuccess.hidden = true;
        modalForm.hidden = false;
      });
      li.appendChild(btn);
      modalList.appendChild(li);
    });

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  modal.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', closeModal));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });

  modalForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!selectedEvent) return;
    let valid = true;
    modalForm.querySelectorAll('.modal__input').forEach(input => {
      const bad = !input.value.trim();
      input.classList.toggle('is-error', bad);
      if (bad) valid = false;
    });
    if (!valid) return;
    modalForm.hidden = true;
    modalSuccess.hidden = false;
  });

  // Сброс фильтров
  const resetBtn = section.querySelector('.geo__reset');
  resetBtn.addEventListener('click', () => {
    state.era = null;
    state.level = null;
    syncFilters();
    renderPins();
    closeFilters();
  });

  syncFilters();
  renderPins();
  applyTransform();

  const observer = new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting) return;
    section.classList.add('is-revealed');
    observer.disconnect();
  }, { threshold: 0.15 });
  observer.observe(section);
}


const REVIEW_ERAS = ['Древность', 'Средневековье', 'Новое время', 'XX век', 'Современность'];

const RV_T1 = 'Пирокластический поток увидел вблизи. Шампанское на фоне апокалипсиса вызывает бомбические чувства. Персонал эвакуировал нас за три секунды до того, как стало по-настоящему жарко. Лучший день рождения за последние двести лет.';
const RV_T2 = 'Сначала показалось, что это overrated, но когда лава пошла по улицам — понял, что деньги потрачены не зря. Гид рассказывал о каждом слое пепла, будто читал лекцию в универе. Беру второй тур, уже с семьёй.';
const RV_T3 = 'Организация на высоте: скафандр подогнали по фигуре, дозиметр откалибровали при мне. Облако пепла над кратером неописуемо, фото не передаёт и десятой доли. Единственный минус — пепел в ботинках до сих пор.';
const RV_T4 = 'Брал пакет «всё включено»: рукопожатие с паникой, селфи на фоне тектонического разлома, ужин при свечах во время отключения электричества. Десять из десяти, рекомендую всем, кто устал от пляжей.';
const RV_T5 = 'Встретили рассвет на краю кальдеры. Гид оказался бывшим вулканологом и рассказал столько, что закончилась плёнка в дозиметре. Дорого, но это того стоило. Вернусь на следующее извержение обязательно.';
const RV_T6 = 'Тур короткий, но концентрированный: гул земли под ногами, запах озона, и это ощущение, что планета дышит прямо под тобой. Дети были в восторге, жена взяла паузу в соцсетях на целых два дня.';
const RV_T7 = 'Пережил циклон. Штормовой набат в наушниках, ветер отрывает слова — атмосфера кино блокбастера. Еда в походной столовой суровая, как и положено. Приеду ещё раз, но возьму более тёплую куртку.';
const RV_T8 = 'Признаюсь, боялся. Но инструкторы держат ситуацию под контролем на каждом метре маршрута. Финал — стена огня на горизонте и тишина. Никакие слова не передают этот момент, это надо видеть самому.';

const REVIEWS = [
  // ---------- Древность ----------
  { era: 'Древность', name: 'Клиент_007',  rating: 5, img: 'assets/review-9.png',  text: RV_T1 },
  { era: 'Древность', name: 'Клиент_010',  rating: 4, img: false, text: RV_T2 },
  { era: 'Древность', name: 'Клиент_028',  rating: 5, img: 'assets/review-2.png',  text: RV_T3 },
  { era: 'Древность', name: 'Клиент_152',  rating: 3, img: false, text: RV_T4 },
  { era: 'Древность', name: 'Клиент_399',  rating: 4, img: false, text: RV_T5 },
  { era: 'Древность', name: 'Клиент_441',  rating: 4, img: false, text: RV_T6 },
  { era: 'Древность', name: 'Клиент_512',  rating: 5, img: false, text: RV_T7 },
  { era: 'Древность', name: 'Клиент_640',  rating: 3, img: false,  text: RV_T8 },
  { era: 'Древность', name: 'Клиент_777',  rating: 5, img: 'assets/review-12.png',  text: RV_T1 },
  { era: 'Древность', name: 'Клиент_813',  rating: 4, img: false, text: RV_T2 },
  { era: 'Древность', name: 'Клиент_902',  rating: 4, img: false, text: RV_T3 },
  // ---------- Средневековье ----------
  { era: 'Средневековье', name: 'Клиент_021',  rating: 5, img: 'assets/review-14.png',  text: RV_T4 },
  { era: 'Средневековье', name: 'Клиент_034',  rating: 3, img: false, text: RV_T5 },
  { era: 'Средневековье', name: 'Клиент_187',  rating: 5, img: 'assets/review-10.png',  text: RV_T6 },
  { era: 'Средневековье', name: 'Клиент_205',  rating: 4, img: false, text: RV_T7 },
  { era: 'Средневековье', name: 'Клиент_316',  rating: 4, img: false, text: RV_T8 },
  { era: 'Средневековье', name: 'Клиент_428',  rating: 5, img: false, text: RV_T1 },
  { era: 'Средневековье', name: 'Клиент_530',  rating: 4, img: false, text: RV_T2 },
  { era: 'Средневековье', name: 'Клиент_611',  rating: 3, img: false,  text: RV_T3 },
  { era: 'Средневековье', name: 'Клиент_722',  rating: 5, img: 'assets/review-13.png',  text: RV_T4 },
  { era: 'Средневековье', name: 'Клиент_845',  rating: 4, img: false, text: RV_T5 },
  { era: 'Средневековье', name: 'Клиент_960',  rating: 3, img: false, text: RV_T6 },
  // ---------- Новое время ----------
  { era: 'Новое время', name: 'Клиент_012',  rating: 4, img: 'assets/review-7.png',  text: RV_T7 },
  { era: 'Новое время', name: 'Клиент_047',  rating: 5, img: false, text: RV_T8 },
  { era: 'Новое время', name: 'Клиент_159',  rating: 5, img: 'assets/review-8.png',  text: RV_T1 },
  { era: 'Новое время', name: 'Клиент_263',  rating: 3, img: false, text: RV_T2 },
  { era: 'Новое время', name: 'Клиент_348',  rating: 4, img: false, text: RV_T3 },
  { era: 'Новое время', name: 'Клиент_455',  rating: 4, img: false, text: RV_T4 },
  { era: 'Новое время', name: 'Клиент_569',  rating: 5, img: false, text: RV_T5 },
  { era: 'Новое время', name: 'Клиент_671',  rating: 3, img: false,  text: RV_T6 },
  { era: 'Новое время', name: 'Клиент_786',  rating: 5, img: 'assets/review-1.png',  text: RV_T7 },
  { era: 'Новое время', name: 'Клиент_890',  rating: 4, img: false, text: RV_T8 },
  { era: 'Новое время', name: 'Клиент_978',  rating: 4, img: false, text: RV_T1 },
  // ---------- XX век ----------
  { era: 'XX век', name: 'Клиент_033',  rating: 5, img: 'assets/review-12.png',  text: RV_T2 },
  { era: 'XX век', name: 'Клиент_089',  rating: 4, img: false, text: RV_T3 },
  { era: 'XX век', name: 'Клиент_191',  rating: 5, img: 'assets/review-3.png',  text: RV_T4 },
  { era: 'XX век', name: 'Клиент_254',  rating: 3, img: false, text: RV_T5 },
  { era: 'XX век', name: 'Клиент_367',  rating: 5, img: false, text: RV_T6 },
  { era: 'XX век', name: 'Клиент_472',  rating: 4, img: false, text: RV_T7 },
  { era: 'XX век', name: 'Клиент_588',  rating: 5, img: false, text: RV_T8 },
  { era: 'XX век', name: 'Клиент_693',  rating: 4, img: false,  text: RV_T1 },
  { era: 'XX век', name: 'Клиент_714',  rating: 3, img: 'assets/review-4.png',  text: RV_T2 },
  { era: 'XX век', name: 'Клиент_836',  rating: 5, img: false, text: RV_T3 },
  { era: 'XX век', name: 'Клиент_951',  rating: 4, img: false, text: RV_T4 },
  // ---------- Современность ----------
  { era: 'Современность', name: 'Клиент_015',  rating: 4, img: 'assets/review-11.png',  text: RV_T5 },
  { era: 'Современность', name: 'Клиент_058',  rating: 5, img: false, text: RV_T6 },
  { era: 'Современность', name: 'Клиент_173',  rating: 5, img: 'assets/review-6.png',  text: RV_T7 },
  { era: 'Современность', name: 'Клиент_284',  rating: 3, img: false, text: RV_T8 },
  { era: 'Современность', name: 'Клиент_392',  rating: 4, img: false, text: RV_T1 },
  { era: 'Современность', name: 'Клиент_486',  rating: 4, img: false, text: RV_T2 },
  { era: 'Современность', name: 'Клиент_597',  rating: 5, img: false, text: RV_T3 },
  { era: 'Современность', name: 'Клиент_668',  rating: 3, img: false,  text: RV_T4 },
  { era: 'Современность', name: 'Клиент_779',  rating: 5, img: 'assets/review-9.png',  text: RV_T5 },
  { era: 'Современность', name: 'Клиент_884',  rating: 4, img: false, text: RV_T6 },
  { era: 'Современность', name: 'Клиент_990',  rating: 4, img: false, text: RV_T7 },
];

function initReviews() {
  const section = document.querySelector('.reviews');
  if (!section) return;

  const grid = section.querySelector('.reviews__grid');
  const moreBtn = section.querySelector('.reviews__more');
  const modal = section.querySelector('.reviews__modal');
  const filterRoot = section.querySelector('[data-rv-filter]');
  const RV_IMG = 'assets/review-2.png';

  let era = null;

  let shown = 4;


  const list = filterRoot.querySelector('.filter__list');
  REVIEW_ERAS.forEach(eraName => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'filter__option';
    btn.dataset.id = eraName;
    btn.textContent = eraName;
    btn.addEventListener('click', () => {
      era = era === eraName ? null : eraName;
      syncFilter();
      render(true);
    });
    li.appendChild(btn);
    list.appendChild(li);
  });

  filterRoot.querySelector('.filter__toggle').addEventListener('click', () => {
    const willOpen = !filterRoot.classList.contains('is-open');
    closeFilter();
    if (willOpen) filterRoot.classList.add('is-open');
  });

  function closeFilter() {
    filterRoot.classList.remove('is-open');
  }

  document.addEventListener('click', (e) => {
    if (!e.target.closest('[data-rv-filter]')) closeFilter();
  });

  function syncFilter() {
    filterRoot.querySelectorAll('.filter__option').forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.id === era);
    });
    filterRoot.querySelector('.filter__label').textContent = era || 'Выберите эпоху';
  }


  function rateSq(rating) {
    const box = document.createElement('div');
    box.className = 'rv-rate';
    for (let i = 1; i <= 5; i++) {
      const sq = document.createElement('span');
      sq.className = 'rv-rate__sq' + (i <= rating ? ' is-on' : '');
      box.appendChild(sq);
    }
    return box;
  }

  function cardEl(r, i) {
    const card = document.createElement('article');
    card.className = 'rv-card' + (r.img ? ' rv-card--img' : '');
    card.style.setProperty('--i', i);

    const src = typeof r.img === 'string' ? r.img : (r.img ? RV_IMG : null);
    if (src) {
      const img = document.createElement('img');
      img.className = 'rv-card__img';
      img.src = src;
      img.alt = '';
      card.appendChild(img);
    }

    const name = document.createElement('p');
    name.className = 'rv-card__name';
    name.textContent = r.name;
    card.appendChild(name);

    const textbox = document.createElement('div');
    textbox.className = 'rv-card__textbox';
    const text = document.createElement('p');
    text.className = 'rv-card__text';
    text.textContent = r.text;
    const more = document.createElement('button');
    more.type = 'button';
    more.className = 'rv-card__more';
    more.textContent = 'Развернуть';
    more.addEventListener('click', () => openModal(r));
    textbox.appendChild(text);
    textbox.appendChild(more);
    card.appendChild(textbox);

    const foot = document.createElement('div');
    foot.className = 'rv-card__foot';
    foot.appendChild(rateSq(r.rating));
    const date = document.createElement('span');
    date.className = 'rv-date';
    date.textContent = r.date || '12.12.26';
    foot.appendChild(date);
    card.appendChild(foot);
    return card;
  }

  function filtered() {
    return era ? REVIEWS.filter(r => r.era === era) : REVIEWS;
  }

  function render(reset) {
    if (reset) shown = 4;
    const items = filtered();
    grid.innerHTML = '';
    items.slice(0, shown).forEach((r, i) => grid.appendChild(cardEl(r, i)));
    grid.querySelectorAll('.rv-card').forEach(card => {
      const t = card.querySelector('.rv-card__text');
      if (t.scrollHeight > t.clientHeight + 4) card.classList.add('is-clamped');
    });
    moreBtn.hidden = shown >= items.length;
  }

  moreBtn.addEventListener('click', () => {
    shown = shown < 7 ? 7 : shown + 4;
    render(false);
  });

  function openModal(r) {
    modal.querySelector('.modal__title').textContent = r.name;
    const img = modal.querySelector('.rv-modal__img');
    const src = typeof r.img === 'string' ? r.img : (r.img ? RV_IMG : null);
    img.hidden = !src;
    if (src) img.src = src;
    modal.querySelector('.rv-modal__text').textContent = r.text;
    const rate = modal.querySelector('.rv-rate');
    rate.innerHTML = '';
    for (let i = 1; i <= 5; i++) {
      const sq = document.createElement('span');
      sq.className = 'rv-rate__sq' + (i <= r.rating ? ' is-on' : '');
      rate.appendChild(sq);
    }
    modal.querySelector('.rv-modal__date').textContent = r.date || '12.12.26';
    modal.hidden = false;
  }

  function closeModal() {
    modal.hidden = true;
  }

  modal.querySelectorAll('[data-rv-close]').forEach(el => {
    el.addEventListener('click', closeModal);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });


  syncFilter();
  render(true);

  const observer = new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting) return;
    section.classList.add('is-revealed');
    observer.disconnect();
  }, { threshold: 0.1 });
  observer.observe(section);
}

function initOffer() {
  const section = document.querySelector('.o8');
  if (!section) return;

  const observer = new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting) return;
    section.classList.add('is-revealed');
    observer.disconnect();
  }, { threshold: 0.2 });
  observer.observe(section);


  const modals = section.querySelectorAll('.o8__modal');

  modals.forEach((modal) => {
    const close = () => {
      modal.hidden = true;
      document.body.style.overflow = '';
    };
    modal.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', close));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hidden) close();
    });
  });

  const [howModal, applyModal] = modals;

  const howBtn = section.querySelector('.js-how');
  if (howBtn && howModal) {
    howBtn.addEventListener('click', () => {
      howModal.hidden = false;
      document.body.style.overflow = 'hidden';
    });
  }

  /* Заявка на экспедицию */
  const form = applyModal ? applyModal.querySelector('.o8__form') : null;
  const success = applyModal ? applyModal.querySelector('.modal__success') : null;
  const applyBtn = section.querySelector('.js-apply');

  if (applyBtn && applyModal && form) {
    applyBtn.addEventListener('click', () => {
      form.hidden = false;
      success.hidden = true;
      form.reset();
      applyModal.hidden = false;
      document.body.style.overflow = 'hidden';
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;
      form.querySelectorAll('.modal__input').forEach(input => {
        const bad = !input.value.trim() || (input.type === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(input.value));
        input.classList.toggle('is-error', bad);
        if (bad) valid = false;
      });
      if (!valid) return;
      // Заявка фиктивная — никуда не отправляем
      form.hidden = true;
      success.hidden = false;
    });
  }
}

function initFaq() {
  const section = document.querySelector('.faq');
  if (!section) return;

  const items = section.querySelectorAll('.faq__item');

  items.forEach((item) => {
    const btn = item.querySelector('.faq__q');
    btn.addEventListener('click', () => {
      const wasOpen = item.classList.contains('is-open');
      items.forEach((it) => {
        it.classList.remove('is-open');
        it.querySelector('.faq__q').setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });


  const observer = new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting) return;
    section.classList.add('is-revealed');
    observer.disconnect();
  }, { threshold: 0.2 });
  observer.observe(section);
}

function initFoot() {
  const section = document.querySelector('.foot');
  if (!section) return;

  const form = section.querySelector('.foot__form');
  if (form) {
    const fields = form.querySelector('.foot__fields');
    const ok = form.querySelector('.foot__ok');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      fields.hidden = true;
      ok.hidden = false;
    });
  }

  const topBtn = document.querySelector('.foot__top');
  if (topBtn) {
    topBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: REDUCED ? 'auto' : 'smooth' });
    });

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      topBtn.classList.toggle('is-visible', max > 0 && window.scrollY > max * 0.3);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }


  const footBottom = document.querySelector('.foot-bottom');
  const targets = [section, footBottom].filter(Boolean);
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-revealed');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.2 });
  targets.forEach((t) => observer.observe(t));
}
