/* ================================================================
   KONFIGURASI MUDAH DIGANTI — ROMANTIC ANNIVERSARY WEBSITE
   Ubah nilai di bawah ini untuk menyesuaikan nama, tanggal,
   foto, cerita, alasan cinta, pesan penutup, dan musik latar.
   ================================================================ */
const CONFIG = {
  coupleName: 'You & Me ♡',
  heroTitle: 'Happy Anniversary',
  heroSubtitle: 'My Love',
  heroQuote: '“Terima kasih sudah selalu ada, di setiap saat.” ♡',

  // Tanggal jadian (format YYYY-MM-DD dipakai untuk hitung otomatis jumlah hari)
  anniversaryISO: '2026-12-30',
  anniversaryDateLabel: '30 Desember 2026',

  // Section 2: Our Story
  storyTitle: 'Our Story',
  storyText:
    'Dari sekian banyak orang di dunia, aku bersyukur semesta mempertemukan kita.',
  storyPhoto: 'assets/story-couple.jpg',
  storyCaption: 'You & Me ♡',
  secretLetter:
    'Setiap hari bersamamu terasa seperti halaman cerita favorit yang tak pernah bosan kubaca ulang. Terima kasih sudah menggenggam tanganku, menertawakan hal-hal kecil bersamaku, dan selalu menjadi tempat terbaik untuk pulang.',
  secretLetterSign: 'Selamanya milikmu ♡',

  // Section 3: Our Memories (Galeri Polaroid)
  memoriesTitle: 'Our Memories',
  memoriesSubtitle: 'Kumpulan kenangan indah kita... ♡',
  memories: [
    {
      src: 'assets/memory-hands.jpg',
      caption: 'Kenangan kita berdua ♡',
      date: 'poto ketika botak',
      rotation: -4,
    },
    {
      src: 'assets/memory-bear-bow.jpg',
      caption: 'Kenangan kita berdua ♡',
      date: 'momen penuh cinta',
      rotation: 3,
    },
    {
      src: 'assets/memory-sunset.jpg',
      caption: 'Kenangan kita berdua ♡',
      date: 'Momen tenang favorit',
      rotation: -2,
    },
    {
      src: 'assets/memory-bouquet.jpg',
      caption: 'Kenangan kita berdua ♡',
      date: 'Selalu ingin buatmu tersenyum',
      rotation: 4,
    },
    {
      src: 'assets/memory-bear-heart.jpg',
      caption: 'Kenangan kita berdua ♡',
      date: 'Nyaman bersamamu',
      rotation: -3,
    },
  ],

  // Section 4: Why I Love You (4 Kartu Flip)
  whyTitle: 'Why I Love You',
  whySubtitle: 'Karena mu... ♡',
  reasons: [
    {
      icon: 'heart',
      front: 'Karena senyummu yang selalu buatku bahagia ♡',
      backTitle: 'Senyummu',
      back: 'Bahkan di hari paling melelahkan, satu senyum darimu langsung bikin duniaku terasa hangat lagi.',
      rotation: -1.5,
    },
    {
      icon: 'star',
      front: ' sabar menghadapiku, dan selalu berusaha merubah sikap menjadi lebih baik ♡',
      backTitle: 'Kesabaranmu',
      back: 'Terima kasih tidak pernah lelah mengerti aku dan tetap menemani ku dengan sepenuh hati.',
      rotation: 1.4,
    },
    {
      icon: 'bow',
      front: 'Karena mu membuat hari biasa jadi istimewa ♡',
      backTitle: 'Momen Kecil',
      back: 'Ngobrol santai atau sekadar jalan sore bareng kamu selalu jadi kenangan yang paling kurindukan.',
      rotation: -1.2,
    },
    {
      icon: 'home',
      front: 'Karena mu adalah rumah ternyaman ku ♡',
      backTitle: 'Rumahku',
      back: 'Sejauh apa pun aku melangkah, berada di dekatmu selalu membuatku merasa tenang dan pulang.',
      rotation: 1.5,
    },
  ],

  // Section 5: Forever With You
  foreverTitle: 'Forever With You',
  foreverMessage:
    'Aku nggak tahu bagaimana masa depan kita nanti, tapi aku berharap masih bisa merayakan banyak anniversary bersamamu.',
  foreverBannerSmall: 'Thank you for being part of my life.',
  foreverBannerBig: 'I love you! ♡',
  foreverButtonText: 'Always Together ♡',

  // Musik latar: isi path file MP3 (contoh: 'assets/music.mp3'),
  // atau biarkan kosong '' untuk menggunakan melodi music box romantis otomatis!
  musicUrl: 'assets/music.mp3',
};

/* ================================================================
   INISIALISASI KONTEN DARI CONFIG
   ================================================================ */
const ICONS = {
  heart:
    '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M12 21s-7.2-4.6-9.5-9.1C.8 8.3 2.8 4.8 6.4 4.8c2 0 3.6 1.1 4.6 2.6h2c1-1.5 2.6-2.6 4.6-2.6 3.6 0 5.6 3.5 3.9 7.1C19.2 16.4 12 21 12 21z"/></svg>',
  star:
    '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M12 2l2.9 6.2 6.8.8-5 4.7 1.3 6.7L12 17l-6 3.4 1.3-6.7-5-4.7 6.8-.8L12 2z"/></svg>',
  bow:
    '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 11C9 7 4 6 4 10c0 3 4 3 8 1z" fill="currentColor" fill-opacity="0.35"/><path d="M12 11c3-4 8-5 8-1 0 3-4 3-8 1z" fill="currentColor" fill-opacity="0.35"/><path d="M10 13l-3 7 3-2 2-4m2-1l3 7-3-2-2-4" stroke-linecap="round"/><circle cx="12" cy="11.5" r="2.1" fill="currentColor"/></svg>',
  home:
    '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M12 3.2l8.5 7.2-1.4 1.6L18 11.1V20h-4.5v-5.2h-3V20H6v-8.9l-1.1.9-1.4-1.6L12 3.2z"/></svg>',
};

function applyConfig() {
  document.title = `${CONFIG.heroTitle} ♡ ${CONFIG.heroSubtitle}`;
  setText('heroTitleText', CONFIG.heroTitle);
  setText('heroSubtitleText', CONFIG.heroSubtitle);
  setText('heroQuoteText', CONFIG.heroQuote);

  setText('storyTitleText', CONFIG.storyTitle);
  setText('storyText', CONFIG.storyText);
  setText('anniversaryDateText', CONFIG.anniversaryDateLabel);
  setText('storyCaptionText', CONFIG.storyCaption);
  setText('letterBodyText', CONFIG.secretLetter);
  setText('letterSignText', CONFIG.secretLetterSign);

  const storyImg = document.getElementById('storyPhotoImg');
  if (storyImg) storyImg.src = CONFIG.storyPhoto;

  // Hitung hari sejak tanggal jadian
  const start = new Date(`${CONFIG.anniversaryISO}T00:00:00`);
  const now = new Date();
  if (!Number.isNaN(start.getTime())) {
    const diffDays = Math.floor((now - start) / (1000 * 60 * 60 * 24));
    const counter = document.getElementById('daysCounterText');
    if (counter) {
      if (diffDays >= 0) {
        counter.textContent = `${diffDays.toLocaleString('id-ID')} hari indah bersama ♡`;
      } else {
        counter.textContent = `Menghitung mundur menuju hari spesial kita ♡`;
      }
    }
  }

  setText('memoriesTitleText', CONFIG.memoriesTitle);
  setText('memoriesSubtitleText', CONFIG.memoriesSubtitle);

  setText('whyTitleText', CONFIG.whyTitle);
  setText('whySubtitleText', CONFIG.whySubtitle);

  setText('foreverTitleText', CONFIG.foreverTitle);
  setText('foreverMessageText', CONFIG.foreverMessage);
  setText('foreverBannerSmall', CONFIG.foreverBannerSmall);
  setText('foreverBannerBig', CONFIG.foreverBannerBig);
  setText('foreverButtonText', CONFIG.foreverButtonText);

  const audio = document.getElementById('bgAudio');
  if (audio && CONFIG.musicUrl) {
    audio.src = CONFIG.musicUrl;
  }
}

function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

/* ================================================================
   DEKORASI BINTANG, HATI MELAYANG, DAN KELOPAK SAKURA
   ================================================================ */
function populateSkyEffects(starsId, heartsId, starCount, heartCount) {
  const starsLayer = document.getElementById(starsId);
  if (starsLayer) {
    for (let i = 0; i < starCount; i++) {
      const s = document.createElement('span');
      s.className = 'twinkle-star';
      const size = (Math.random() * 2.6 + 1.4).toFixed(1);
      s.style.width = `${size}px`;
      s.style.height = `${size}px`;
      s.style.left = `${(Math.random() * 100).toFixed(2)}%`;
      s.style.top = `${(Math.random() * 72).toFixed(2)}%`;
      s.style.setProperty('--dur', `${(Math.random() * 2.8 + 1.8).toFixed(2)}s`);
      s.style.setProperty('--delay', `${(Math.random() * 3).toFixed(2)}s`);
      starsLayer.appendChild(s);
    }
  }

  const heartsLayer = document.getElementById(heartsId);
  if (heartsLayer) {
    for (let i = 0; i < heartCount; i++) {
      const h = document.createElement('span');
      h.className = 'floating-heart';
      h.textContent = '♡';
      h.style.left = `${(Math.random() * 92 + 4).toFixed(2)}%`;
      h.style.top = `${(Math.random() * 68 + 10).toFixed(2)}%`;
      h.style.fontSize = `${(Math.random() * 1.1 + 0.85).toFixed(2)}rem`;
      h.style.setProperty('--dur', `${(Math.random() * 3.5 + 4).toFixed(2)}s`);
      h.style.setProperty('--delay', `${(Math.random() * 2.8).toFixed(2)}s`);
      heartsLayer.appendChild(h);
    }
  }
}

function populatePetals() {
  const layer = document.getElementById('heroPetals');
  if (!layer) return;
  for (let i = 0; i < 14; i++) {
    const p = document.createElement('span');
    p.className = 'sakura-petal';
    p.style.left = `${(Math.random() * 65 - 5).toFixed(2)}%`;
    p.style.setProperty('--sz', `${(Math.random() * 8 + 7).toFixed(1)}px`);
    p.style.setProperty('--dur', `${(Math.random() * 6 + 7).toFixed(2)}s`);
    p.style.setProperty('--delay', `${(Math.random() * 6).toFixed(2)}s`);
    layer.appendChild(p);
  }
}

/* ================================================================
   OUR MEMORIES — CAROUSEL & LIGHTBOX
   ================================================================ */
let memIndex = 0;
let activeLightboxIdx = 0;

function renderMemories() {
  const track = document.getElementById('memoriesTrack');
  if (!track) return;
  track.innerHTML = '';

  CONFIG.memories.forEach((item, idx) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'memory-polaroid';
    card.style.setProperty('--rot', `${item.rotation || 0}deg`);
    card.setAttribute('aria-label', `Perbesar foto: ${item.caption}`);
    card.innerHTML = `
      <div class="polaroid-img-wrap">
        <img src="${item.src}" alt="${item.caption}" loading="lazy" />
      </div>
      <span class="polaroid-caption">${item.caption}</span>
    `;
    card.addEventListener('click', () => openLightbox(idx));
    track.appendChild(card);
  });

  updateCarousel();
}

function getVisibleCardsCount() {
  const w = window.innerWidth;
  if (w <= 600) return 2;
  if (w <= 768) return 2;
  if (w <= 1024) return 3;
  return 4;
}

function updateCarousel() {
  const track = document.getElementById('memoriesTrack');
  const prevBtn = document.getElementById('prevMemBtn');
  const nextBtn = document.getElementById('nextMemBtn');
  const dotsWrap = document.getElementById('carouselDots');
  if (!track || !dotsWrap) return;

  const cards = track.querySelectorAll('.memory-polaroid');
  const visible = getVisibleCardsCount();
  const maxIndex = Math.max(0, cards.length - visible);
  if (memIndex > maxIndex) memIndex = maxIndex;
  if (memIndex < 0) memIndex = 0;

  if (cards.length > 0) {
    const cardStyle = window.getComputedStyle(track);
    const gap = parseFloat(cardStyle.gap) || 20;
    const step = cards[0].getBoundingClientRect().width + gap;
    track.style.transform = `translateX(${-memIndex * step}px)`;
  }

  if (prevBtn) prevBtn.disabled = memIndex === 0;
  if (nextBtn) nextBtn.disabled = memIndex >= maxIndex;

  // Render pagination dots
  dotsWrap.innerHTML = '';
  for (let i = 0; i <= maxIndex; i++) {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = `carousel-dot${i === memIndex ? ' is-active' : ''}`;
    dot.setAttribute('aria-label', `Tampilkan halaman kenangan ${i + 1}`);
    dot.addEventListener('click', () => {
      memIndex = i;
      updateCarousel();
    });
    dotsWrap.appendChild(dot);
  }
}

function openLightbox(idx) {
  const lightbox = document.getElementById('lightbox');
  const img = document.getElementById('lightboxImg');
  const cap = document.getElementById('lightboxCaption');
  const date = document.getElementById('lightboxDate');
  if (!lightbox || !img || !cap || !date) return;

  activeLightboxIdx = ((idx % CONFIG.memories.length) + CONFIG.memories.length) % CONFIG.memories.length;
  const item = CONFIG.memories[activeLightboxIdx];
  img.src = item.src;
  img.alt = item.caption;
  cap.textContent = item.caption;
  date.textContent = item.date || '';
  lightbox.hidden = false;
  document.body.style.overflow = 'hidden';
}

function openCustomLightbox(src, caption, dateText) {
  const lightbox = document.getElementById('lightbox');
  const img = document.getElementById('lightboxImg');
  const cap = document.getElementById('lightboxCaption');
  const date = document.getElementById('lightboxDate');
  if (!lightbox || !img || !cap || !date) return;
  img.src = src;
  img.alt = caption;
  cap.textContent = caption;
  date.textContent = dateText || '';
  lightbox.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const lightbox = document.getElementById('lightbox');
  if (lightbox) lightbox.hidden = true;
  document.body.style.overflow = '';
}

/* ================================================================
   WHY I LOVE YOU — 4 FLIP CARDS
   ================================================================ */
function renderReasons() {
  const grid = document.getElementById('reasonsGrid');
  if (!grid) return;
  grid.innerHTML = '';

  CONFIG.reasons.forEach((reason, idx) => {
    const card = document.createElement('div');
    card.className = 'flip-card reveal-item';
    card.style.setProperty('--card-rot', `${reason.rotation || 0}deg`);
    card.style.transitionDelay = `${idx * 0.12}s`;
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-pressed', 'false');
    card.setAttribute('aria-label', `Kartu alasan ${idx + 1}: ${reason.front}`);

    const iconSvg = ICONS[reason.icon] || ICONS.heart;
    card.innerHTML = `
      <div class="flip-card-inner">
        <div class="flip-face flip-front">
          <span class="reason-badge badge-${reason.icon}">${iconSvg}</span>
          <p>${reason.front}</p>
        </div>
        <div class="flip-face flip-back">
          <span class="flip-back-label">${reason.backTitle} ♡</span>
          <p>${reason.back}</p>
        </div>
      </div>
    `;

    const toggle = () => {
      const flipped = card.classList.toggle('is-flipped');
      card.setAttribute('aria-pressed', String(flipped));
      if (flipped) {
        const rect = card.getBoundingClientRect();
        spawnHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 12);
      }
    };

    card.addEventListener('click', toggle);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggle();
      }
    });

    grid.appendChild(card);
  });
}

/* ================================================================
   SCROLL REVEAL (INTERSECTION OBSERVER) & PARALLAX
   ================================================================ */
function setupScrollReveal() {
  const items = document.querySelectorAll('.reveal-item');
  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  items.forEach((el) => observer.observe(el));
}

function setupParallaxAndBackToTop() {
  const layers = document.querySelectorAll('.parallax-layer');
  const backBtn = document.getElementById('backToTopBtn');
  let ticking = false;

  const update = () => {
    const y = window.scrollY;
    layers.forEach((layer) => {
      const speed = parseFloat(layer.dataset.speed) || 0.18;
      const parentRect = layer.parentElement.getBoundingClientRect();
      const offset = -parentRect.top * speed;
      layer.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
    });

    if (backBtn) {
      backBtn.classList.toggle('is-visible', y > 420);
    }
    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    },
    { passive: true }
  );

  if (backBtn) {
    backBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

/* ================================================================
   ROMANTIC BACKGROUND MUSIC (CUSTOM MP3 OR WEB AUDIO MUSIC BOX)
   ================================================================ */
let isPlaying = false;
let audioCtx = null;
let musicTimer = null;
let melodyStep = 0;

// Soft romantic music box chord/melody (F major lullaby)
const MELODY_NOTES = [
  523.25, 659.25, 783.99, 659.25,
  587.33, 698.46, 880.0, 698.46,
  523.25, 659.25, 783.99, 1046.5,
  880.0, 783.99, 698.46, 659.25,
];

function playMusicBoxNote(freq) {
  if (!audioCtx) return;
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.065, now + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.35);

  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(now);
  osc.stop(now + 1.4);
}

function toggleMusic() {
  const btn = document.getElementById('musicBtn');
  const label = btn ? btn.querySelector('.music-label') : null;
  const audio = document.getElementById('bgAudio');

  if (!isPlaying) {
    if (CONFIG.musicUrl && audio) {
      audio.play().catch(() => {
        showToast('Gagal memutar file musik — menggunakan melodi otomatis ♡');
        startMusicBox();
      });
    } else {
      startMusicBox();
    }
    isPlaying = true;
    if (btn) {
      btn.classList.add('is-playing');
      btn.setAttribute('aria-pressed', 'true');
    }
    if (label) label.textContent = 'Pause Music';
    showToast('Musik romantis diputar ♪');
  } else {
    stopMusic();
    isPlaying = false;
    if (btn) {
      btn.classList.remove('is-playing');
      btn.setAttribute('aria-pressed', 'false');
    }
    if (label) label.textContent = 'Play Music';
    showToast('Musik dihentikan');
  }
}

function startMusicBox() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  if (!audioCtx) audioCtx = new AudioCtx();
  if (audioCtx.state === 'suspended') audioCtx.resume();
  clearInterval(musicTimer);
  playMusicBoxNote(MELODY_NOTES[melodyStep % MELODY_NOTES.length]);
  melodyStep++;
  musicTimer = setInterval(() => {
    playMusicBoxNote(MELODY_NOTES[melodyStep % MELODY_NOTES.length]);
    melodyStep++;
  }, 560);
}

function stopMusic() {
  const audio = document.getElementById('bgAudio');
  if (audio) {
    audio.pause();
  }
  clearInterval(musicTimer);
  musicTimer = null;
}

/* ================================================================
   FIREWORKS & HEART PARTICLES CANVAS
   ================================================================ */
const fxCanvas = document.getElementById('fxCanvas');
const fxCtx = fxCanvas ? fxCanvas.getContext('2d') : null;
let particles = [];
let fxRafId = null;

function resizeFxCanvas() {
  if (!fxCanvas) return;
  fxCanvas.width = window.innerWidth;
  fxCanvas.height = window.innerHeight;
}

function drawHeartShape(ctx, x, y, size, color, alpha) {
  ctx.save();
  ctx.globalAlpha = Math.max(0, alpha);
  ctx.fillStyle = color;
  ctx.translate(x, y);
  ctx.beginPath();
  const s = size * 0.5;
  ctx.moveTo(0, s * 0.35);
  ctx.bezierCurveTo(-s, -s * 0.45, -s * 1.4, s * 0.7, 0, s * 1.45);
  ctx.bezierCurveTo(s * 1.4, s * 0.7, s, -s * 0.45, 0, s * 0.35);
  ctx.fill();
  ctx.restore();
}

function spawnHeartBurst(x, y, count = 24) {
  const colors = ['#ff85c0', '#ffc2e2', '#d4a5ff', '#fff0f7', '#ff5ea3'];
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
    const speed = Math.random() * 4.2 + 1.8;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 1.2,
      size: Math.random() * 11 + 8,
      color: colors[i % colors.length],
      alpha: 1,
      life: Math.random() * 0.015 + 0.013,
      type: i % 3 === 0 ? 'spark' : 'heart',
    });
  }
  ensureFxLoop();
}

function launchFireworksShow() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const spots = [
    [w * 0.25, h * 0.32],
    [w * 0.75, h * 0.28],
    [w * 0.5, h * 0.38],
    [w * 0.35, h * 0.55],
    [w * 0.65, h * 0.52],
  ];
  spots.forEach(([x, y], i) => {
    setTimeout(() => spawnHeartBurst(x, y, 28), i * 210);
  });
}

function ensureFxLoop() {
  if (fxRafId || !fxCtx || !fxCanvas) return;
  const tick = () => {
    fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
    particles = particles.filter((p) => p.alpha > 0.02);

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.045;
      p.alpha -= p.life;

      if (p.type === 'heart') {
        drawHeartShape(fxCtx, p.x, p.y, p.size, p.color, p.alpha);
      } else {
        fxCtx.save();
        fxCtx.globalAlpha = Math.max(0, p.alpha);
        fxCtx.fillStyle = p.color;
        fxCtx.beginPath();
        fxCtx.arc(p.x, p.y, p.size * 0.24, 0, Math.PI * 2);
        fxCtx.fill();
        fxCtx.restore();
      }
    }

    if (particles.length > 0) {
      fxRafId = requestAnimationFrame(tick);
    } else {
      fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
      fxRafId = null;
    }
  };
  fxRafId = requestAnimationFrame(tick);
}

/* ================================================================
   TOAST NOTIFICATION
   ================================================================ */
let toastTimer = null;
function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('is-show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-show'), 2800);
}

/* ================================================================
   EVENT LISTENERS & STARTUP
   ================================================================ */
document.addEventListener('DOMContentLoaded', () => {
  applyConfig();
  populateSkyEffects('heroStars', 'heroHearts', 42, 12);
  populateSkyEffects('foreverStars', 'foreverHearts', 38, 10);
  populatePetals();
  renderMemories();
  renderReasons();
  setupScrollReveal();
  setupParallaxAndBackToTop();
  resizeFxCanvas();

  window.addEventListener('resize', () => {
    resizeFxCanvas();
    updateCarousel();
  });

  // Music button
  document.getElementById('musicBtn')?.addEventListener('click', toggleMusic);

  // Story Polaroid click to enlarge
  document.getElementById('storyPolaroidBtn')?.addEventListener('click', () => {
    openCustomLightbox(CONFIG.storyPhoto, CONFIG.storyCaption, CONFIG.anniversaryDateLabel);
  });

  // Envelope secret letter modal
  const letterModal = document.getElementById('letterModal');
  document.getElementById('envelopeBtn')?.addEventListener('click', () => {
    if (letterModal) {
      letterModal.hidden = false;
      document.body.style.overflow = 'hidden';
      spawnHeartBurst(window.innerWidth / 2, window.innerHeight / 2, 18);
    }
  });
  document.getElementById('letterClose')?.addEventListener('click', () => {
    if (letterModal) letterModal.hidden = true;
    document.body.style.overflow = '';
  });
  letterModal?.addEventListener('click', (e) => {
    if (e.target === letterModal) {
      letterModal.hidden = true;
      document.body.style.overflow = '';
    }
  });

  // Memories carousel navigation
  document.getElementById('prevMemBtn')?.addEventListener('click', () => {
    memIndex--;
    updateCarousel();
  });
  document.getElementById('nextMemBtn')?.addEventListener('click', () => {
    memIndex++;
    updateCarousel();
  });

  // Geser dengan jari (galeri & pratinjau foto)
  const onSwipe = (el, go) => {
    let x = 0, y = 0;
    el?.addEventListener('touchstart', (e) => {
      x = e.touches[0].clientX;
      y = e.touches[0].clientY;
    }, { passive: true });
    el?.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - x;
      const dy = e.changedTouches[0].clientY - y;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
    }, { passive: true });
  };
  onSwipe(document.getElementById('memoriesViewport'), (dir) => {
    memIndex += dir;
    updateCarousel();
  });
  onSwipe(document.querySelector('.lightbox-card'), (dir) => openLightbox(activeLightboxIdx + dir));

  // Lightbox controls
  const lightbox = document.getElementById('lightbox');
  document.getElementById('lightboxClose')?.addEventListener('click', closeLightbox);
  document.getElementById('lightboxPrev')?.addEventListener('click', () => openLightbox(activeLightboxIdx - 1));
  document.getElementById('lightboxNext')?.addEventListener('click', () => openLightbox(activeLightboxIdx + 1));
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      if (letterModal) letterModal.hidden = true;
      document.body.style.overflow = '';
    }
  });

  // Forever "Always Together ♡" fireworks trigger
  document.getElementById('alwaysTogetherBtn')?.addEventListener('click', (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    spawnHeartBurst(rect.left + rect.width / 2, rect.top, 26);
    launchFireworksShow();
    showToast('Always together, forever with you! ♡');
  });
});

/* HP: kecilkan isi slide jika layarnya terlalu pendek */
function fitSlides() {
  const slideMode = window.matchMedia('(max-width: 600px) and (orientation: portrait)').matches;
  document.querySelectorAll('#our-story, #why-love').forEach((section) => {
    const parts = section.querySelectorAll(':scope > .container');
    parts.forEach((el) => (el.style.zoom = ''));
    if (!slideMode) return;
    const style = getComputedStyle(section);
    const room = window.innerHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
    let need = 0;
    parts.forEach((el) => {
      need += el.offsetHeight + parseFloat(getComputedStyle(el).marginBottom);
    });
    if (need > room) parts.forEach((el) => (el.style.zoom = Math.max(0.7, room / need)));
  });
}
window.addEventListener('load', fitSlides);
window.addEventListener('resize', fitSlides);
