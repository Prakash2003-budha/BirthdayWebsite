/* ==========================================================
   EASY EDITS — everything you'll actually want to change lives
   in the three sections marked with ✏️ below.
   ========================================================== */

/* ✏️ 1. THE REASONS (flip cards) — edit, add, or remove freely */
const REASONS = [
  "The way you laugh at your own jokes before you even finish telling them.",
  "You remember the little things I mention once, weeks later.",
  "Your terrible taste in [insert inside joke here] and how proud you are of it.",
  "The way everything feels lighter after five minutes with you.",
  "How you make ordinary days feel like an occasion.",
  "You give the best hugs the kind that fix a whole bad day.",
  "How endlessly kind you are, even when no one's watching.",
  "The way your eyes do that thing when you're about to tease me.",
  "You believe in me even on the days I don't believe in myself.",
  "Basically everything. But especially that.",
];

const PHOTOS = [
  { src: "images/photo1.jpg",  caption: "Our First Date" },
  { src: "images/photo2.jpg",  caption: "that day" },
  { src: "images/photo3.jpg",  caption: "Love this one" },
  { src: "images/photo4.jpg",  caption: "Cute G" },
  { src: "images/photo5.jpg",  caption: "somewhere good" },
  { src: "images/photo6.jpg",  caption: "a good one" },
  { src: "images/photo7.jpg",  caption: "unplanned & perfect" },
  { src: "images/photo8.jpg",  caption: "still my favorite view" },
  { src: "images/photo9.jpg",  caption: "keep this one forever" },
  { src: "images/photo10.jpg", caption: "that trip" },
  { src: "images/photo11.jpg", caption: "just because" },
  { src: "images/photo12.jpg", caption: "and this one too" },
];

/* ✏️ 3. THE LETTER — this is the big reveal. Make it yours. */
const LETTER = `Happy birthday, Melina.

I wanted to make you something instead of just buying you something — partly because you're impossible to shop for, but mostly because I wanted you to have a place that's just... us. Every card above is true, and there are a hundred more I didn't have room for.

Whatever this next year holds, I'm glad I get to spend it next to you. Thank you for being exactly who you are.

I love you. Happy birthday.`;

/* ========================================================== */
/* Below this line is the mechanism — no need to touch it.     */
/* ========================================================== */

/* ---------- Countdown to Aug 18 ---------- */
(function countdown(){
  const target = getNextAug18();
  const els = {
    d: document.getElementById('cd-days'),
    h: document.getElementById('cd-hours'),
    m: document.getElementById('cd-mins'),
    s: document.getElementById('cd-secs'),
  };
  const label = document.getElementById('countdown-label');
  const box = document.getElementById('countdown');

  function getNextAug18(){
    const now = new Date();
    let year = now.getFullYear();
    let target = new Date(year, 7, 18, 0, 0, 0); // month 7 = August
    if (target.getTime() <= now.getTime()){
      target = new Date(year + 1, 7, 18, 0, 0, 0);
    }
    return target;
  }

  function tick(){
    const now = new Date();
    let diff = target - now;
    if (diff <= 0){
      els.d.textContent = els.h.textContent = els.m.textContent = els.s.textContent = '00';
      label.textContent = "it's her birthday! 🎉";
      box.classList.add('arrived');
      clearInterval(timer);
      return;
    }
    const day = Math.floor(diff / 86400000);
    diff -= day * 86400000;
    const hr = Math.floor(diff / 3600000);
    diff -= hr * 3600000;
    const min = Math.floor(diff / 60000);
    diff -= min * 60000;
    const sec = Math.floor(diff / 1000);

    els.d.textContent = String(day).padStart(2,'0');
    els.h.textContent = String(hr).padStart(2,'0');
    els.m.textContent = String(min).padStart(2,'0');
    els.s.textContent = String(sec).padStart(2,'0');
  }
  tick();
  const timer = setInterval(tick, 1000);
})();

/* ---------- Site shell: nav toggle, CTA wiring, and RSVP handling ---------- */
/* ---------- Site shell: nav toggle, CTA wiring, and RSVP handling ---------- */
/* This site originally shipped without a header/navigation. The interactive
   behaviors below were added experimentally; restoring original core logic. */

/* ---------- Flip cards ---------- */
(function cards(){
  const wrap = document.getElementById('cards');
  const shuffleBtn = document.getElementById('shuffle-btn');
  let pool = [];

  function refillPool(){
    pool = REASONS.map((_, i) => i);
    // shuffle
    for (let i = pool.length - 1; i > 0; i--){
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
  }
  refillPool();

  function nextIndex(){
    if (pool.length === 0) refillPool();
    return pool.pop();
  }

  function makeCard(){
    const card = document.createElement('div');
    card.className = 'card';
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', 'Tap to reveal a reason');
    const idx = nextIndex();
    card.dataset.reason = idx;
    card.innerHTML = `
      <div class="card-inner">
        <div class="card-face card-front">tap to reveal</div>
        <div class="card-face card-back">${REASONS[idx]}</div>
      </div>`;
    const flip = () => card.classList.toggle('flipped');
    card.addEventListener('click', flip);
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); flip(); }
    });
    return card;
  }

  function render(count){
    wrap.innerHTML = '';
    for (let i = 0; i < count; i++) wrap.appendChild(makeCard());
  }

  render(Math.min(6, REASONS.length));

  shuffleBtn.addEventListener('click', () => render(Math.min(6, REASONS.length)));
})();

/* ---------- Gallery ---------- */
(function gallery(){
  const wrap = document.getElementById('polaroids');
  const lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.innerHTML = `<button class="lightbox-close" aria-label="Close">&times;</button><img alt="">`;
  document.body.appendChild(lightbox);
  const lightboxImg = lightbox.querySelector('img');

  function openLightbox(src, alt){
    lightboxImg.src = src;
    lightboxImg.alt = alt;
    lightbox.classList.add('open');
  }
  lightbox.addEventListener('click', e => {
    if (e.target === lightbox || e.target.classList.contains('lightbox-close')){
      lightbox.classList.remove('open');
    }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') lightbox.classList.remove('open');
  });

  PHOTOS.forEach((p, i) => {
    const fig = document.createElement('figure');
    fig.className = 'poly';
    fig.style.setProperty('--r', `${(i % 2 === 0 ? -1 : 1) * (2 + (i % 3) * 1.4)}deg`);
    fig.style.setProperty('--d', `${(i % 6) * 0.08}s`);
    fig.tabIndex = 0;
    fig.innerHTML = `<img src="${p.src}" alt="${p.caption || 'photo of us'}" loading="lazy">${p.caption ? `<figcaption>${p.caption}</figcaption>` : ''}`;
    fig.addEventListener('click', () => openLightbox(p.src, p.caption || ''));
    fig.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); openLightbox(p.src, p.caption || ''); }
    });
    wrap.appendChild(fig);
  });
})();

/* ---------- Gift box + letter + confetti ---------- */
(function gift(){
  const btn = document.getElementById('gift-btn');
  const closed = document.getElementById('gift-closed');
  const letter = document.getElementById('letter');
  const letterBody = document.getElementById('letter-body');
  let opened = false;

  btn.addEventListener('click', () => {
    if (opened) return;
    opened = true;
    btn.classList.add('opening');
    burstConfetti();
    setTimeout(() => {
      closed.style.display = 'none';
      letter.hidden = false;
      typewriter(letterBody, LETTER);
    }, 450);
  });

  function typewriter(el, text){
    el.textContent = '';
    let i = 0;
    const speed = 18;
    (function step(){
      if (i <= text.length){
        el.textContent = text.slice(0, i);
        i++;
        setTimeout(step, speed);
      }
    })();
  }
})();

/* ---------- Confetti burst ---------- */
function burstConfetti(){
  const canvas = document.getElementById('confetti');
  const ctx = canvas.getContext('2d');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  canvas.style.width = window.innerWidth + 'px';
  canvas.style.height = window.innerHeight + 'px';
  ctx.scale(dpr, dpr);

  const colors = ['#F2937B', '#E8B86D', '#C9B6E4', '#F4C6D0', '#4A2545'];
  const pieces = Array.from({length: 140}, () => ({
    x: window.innerWidth / 2,
    y: window.innerHeight / 2,
    vx: (Math.random() - 0.5) * 14,
    vy: (Math.random() - 1.6) * 14,
    size: 5 + Math.random() * 6,
    color: colors[Math.floor(Math.random() * colors.length)],
    rot: Math.random() * Math.PI * 2,
    vr: (Math.random() - 0.5) * 0.3,
    shape: Math.random() > 0.5 ? 'rect' : 'circle',
  }));

  let frame = 0;
  const maxFrames = 160;

  function draw(){
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    pieces.forEach(p => {
      p.vy += 0.28;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      if (p.shape === 'rect'){
        ctx.fillRect(-p.size/2, -p.size/2, p.size, p.size * 0.6);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size/2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    });
    frame++;
    if (frame < maxFrames){
      requestAnimationFrame(draw);
    } else {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }
  draw();
}

/* ---------- Ambient floating petals/hearts (background) ---------- */
(function petals(){
  const canvas = document.getElementById('petals');
  const ctx = canvas.getContext('2d');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W, H, dpr;

  function resize(){
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = document.documentElement.scrollHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    canvas.style.width = W + 'px';
    canvas.style.height = H + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  const colors = ['#F2937B', '#E8B86D', '#C9B6E4', '#F4C6D0'];
  const N = reduced ? 0 : 26;
  const items = Array.from({length: N}, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    size: 6 + Math.random() * 8,
    speed: 0.25 + Math.random() * 0.5,
    drift: (Math.random() - 0.5) * 0.6,
    sway: Math.random() * Math.PI * 2,
    color: colors[Math.floor(Math.random() * colors.length)],
  }));

  function heart(ctx, x, y, size, color){
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(size / 20, size / 20);
    ctx.fillStyle = color;
    ctx.globalAlpha = 0.55;
    ctx.beginPath();
    ctx.moveTo(0, 4);
    ctx.bezierCurveTo(0, -2, -10, -2, -10, 6);
    ctx.bezierCurveTo(-10, 13, 0, 17, 0, 22);
    ctx.bezierCurveTo(0, 17, 10, 13, 10, 6);
    ctx.bezierCurveTo(10, -2, 0, -2, 0, 4);
    ctx.fill();
    ctx.restore();
  }

  function loop(){
    ctx.clearRect(0, 0, W, H);
    items.forEach(p => {
      p.sway += 0.02;
      p.y += p.speed;
      p.x += p.drift + Math.sin(p.sway) * 0.3;
      if (p.y > H + 20){ p.y = -20; p.x = Math.random() * W; }
      if (p.x > W + 20) p.x = -20;
      if (p.x < -20) p.x = W + 20;
      heart(ctx, p.x, p.y, p.size, p.color);
    });
    if (!reduced) requestAnimationFrame(loop);
  }
  loop();

  // recompute height after images load / layout settles
  window.addEventListener('load', resize);
  setTimeout(resize, 800);
})();
