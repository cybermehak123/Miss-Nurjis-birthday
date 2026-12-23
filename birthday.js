'use strict';

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));
const random = (min, max) => Math.random() * (max - min) + min;
const pick = (list) => list[Math.floor(Math.random() * list.length)];
const COLORS = ['#5b2a86', '#c9b6e4', '#f8a5c2', '#d4af6a', '#ffd700', '#ffdab9', '#ffffff'];

/* ---------- Page navigation ---------- */
const pages = $$('.page');
let current = 0;

for (let i = 1; i <= 8; i++) $('#dots').appendChild(document.createElement('span'));

function showPage(index) {
  current = Math.max(0, Math.min(index, pages.length - 1));
  pages.forEach((page, i) => page.classList.toggle('active', i === current));

  $('#progress').classList.toggle('hidden', current === 0);
  $('#barFill').style.width = (current / 8) * 100 + '%';
  $$('#dots span').forEach((dot, i) => dot.classList.toggle('done', i < current));
  $('#stepText').textContent = 'Page ' + current + ' of 8';
  window.scrollTo(0, 0);

  clearEffects();
  if (current === 7) setupScratch();
  if (current === 8) startFinale();
}

$$('.next').forEach((button) => button.addEventListener('click', () => showPage(current + 1)));
$$('.prev').forEach((button) => button.addEventListener('click', () => showPage(current - 1)));
$('#restartBtn').addEventListener('click', () => showPage(0));

/* ---------- Floating hearts and sparkles ---------- */
for (let i = 0; i < 28; i++) {
  const item = document.createElement('span');
  item.textContent = pick(['💜', '💖', '✨', '🌸', '✦', '🤍']);
  item.style.left = random(0, 100) + '%';
  item.style.fontSize = random(10, 24) + 'px';
  item.style.animationDuration = random(9, 20) + 's';
  item.style.animationDelay = random(-20, 0) + 's';
  $('#floaties').appendChild(item);
}

/* ---------- Page 1: Calendar ---------- */
(function buildCalendar() {
  const now = new Date();
  // Shows December of the current year
  const year = now.getFullYear();
  const firstDay = new Date(year, 11, 1).getDay();
  const days = $('#days');
  $('.month').textContent = 'December ' + year;

  for (let i = 0; i < firstDay; i++) days.appendChild(document.createElement('span'));
  for (let day = 1; day <= 31; day++) {
    const cell = document.createElement('span');
    cell.textContent = day;
    if (day === 24) {
      cell.className = 'special';
      cell.title = "Aunty Narjis's Birthday";
    }
    days.appendChild(cell);
  }
})();

/* ---------- Confetti and fireworks ---------- */
const fx = $('#fx');
const fxContext = fx.getContext('2d');
let particles = [];
let fxFrame = null;
let fireworkTimer = null;

function resizeFx() {
  fx.width = window.innerWidth;
  fx.height = window.innerHeight;
}
resizeFx();
window.addEventListener('resize', resizeFx);

function confetti(amount) {
  for (let i = 0; i < amount; i++) {
    particles.push({
      type: 'confetti',
      x: random(0, fx.width), y: random(-fx.height * 0.6, 0),
      vx: random(-1.5, 1.5), vy: random(2, 5),
      size: random(5, 10), angle: random(0, 6), spin: random(-0.2, 0.2),
      color: pick(COLORS), life: 300
    });
  }
  runFx();
}

function firework() {
  const x = random(fx.width * 0.1, fx.width * 0.9);
  const y = random(fx.height * 0.1, fx.height * 0.5);
  const color = pick(['#ffd700', '#ff6fa8', '#a56cf0', '#ffffff', '#ffb48a']);
  for (let i = 0; i < 46; i++) {
    const angle = (Math.PI * 2 * i) / 46;
    const speed = random(1.5, 5);
    particles.push({
      type: 'spark', x, y,
      vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
      size: random(2, 3.5), color, life: random(45, 75)
    });
  }
  runFx();
}

function runFx() {
  if (fxFrame === null) fxFrame = requestAnimationFrame(animateFx);
}

function animateFx() {
  fxContext.clearRect(0, 0, fx.width, fx.height);
  particles = particles.filter((p) => p.life > 0 && p.y < fx.height + 20);

  particles.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    p.life -= 1;
    fxContext.fillStyle = p.color;
    fxContext.globalAlpha = Math.min(1, p.life / 40);

    if (p.type === 'confetti') {
      p.angle += p.spin;
      fxContext.save();
      fxContext.translate(p.x, p.y);
      fxContext.rotate(p.angle);
      fxContext.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      fxContext.restore();
    } else {
      p.vy += 0.05;
      p.vx *= 0.98;
      fxContext.beginPath();
      fxContext.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      fxContext.fill();
    }
  });
  fxContext.globalAlpha = 1;

  if (particles.length) {
    fxFrame = requestAnimationFrame(animateFx);
  } else {
    fxContext.clearRect(0, 0, fx.width, fx.height);
    fxFrame = null;
  }
}

function clearEffects() {
  clearInterval(fireworkTimer);
  particles = [];
  fxContext.clearRect(0, 0, fx.width, fx.height);
}

/* ---------- Page 2: Cake ---------- */
$('#blowBtn').addEventListener('click', () => {
  const blownOut = $('#cake').classList.toggle('out');
  $('#blowBtn').textContent = blownOut ? 'Light the Candles Again 🕯️' : 'Blow the Candles 🌬️';
  $('#wishText').textContent = blownOut
    ? 'Happy Birthday, Aunty Narjis! May every wish in your heart come true, and may your days be as sweet as this cake. 🎂'
    : '';
  if (blownOut) confetti(220);
});

/* ---------- Page 3: Spin wheel ---------- */
const prizes = [
  { label: 'Kind Heart 💖', message: 'Your kind heart makes the world a softer, warmer place.' },
  { label: 'Big Smile 😊', message: 'Your smile can brighten even the dullest day.' },
  { label: 'Success 🏆', message: 'Surprise! A year full of success and proud moments is wished for you.' },
  { label: 'Good Health 🌿', message: 'May you enjoy strength, good health and peace all year long.' },
  { label: 'Royalty 👑', message: 'You carry yourself with grace. Today, the crown is yours!' },
  { label: 'Joy 🎉', message: 'Surprise! May unexpected happiness find you again and again.' },
  { label: 'Wisdom 📚', message: 'Your wisdom and patience truly inspire those around you.' },
  { label: 'Blessings ✨', message: 'May Allah shower you and your family with endless blessings.' }
];
const sliceSize = 360 / prizes.length;
let rotation = 0;

(function drawWheel() {
  const canvas = $('#wheel');
  const ctx = canvas.getContext('2d');
  const center = canvas.width / 2;
  const sliceRadians = (sliceSize * Math.PI) / 180;
  const fills = ['#5b2a86', '#f8c8dc', '#d4af6a', '#c9b6e4', '#8b55c4', '#ffdab9', '#b98f45', '#fffaf0'];
  const darkFills = ['#5b2a86', '#8b55c4'];

  prizes.forEach((prize, i) => {
    const start = -Math.PI / 2 + i * sliceRadians;
    ctx.beginPath();
    ctx.moveTo(center, center);
    ctx.arc(center, center, center, start, start + sliceRadians);
    ctx.fillStyle = fills[i];
    ctx.fill();

    ctx.save();
    ctx.translate(center, center);
    ctx.rotate(start + sliceRadians / 2);
    ctx.fillStyle = darkFills.includes(fills[i]) ? '#ffffff' : '#3b1a55';
    ctx.font = '600 27px Poppins, Segoe UI, sans-serif';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(prize.label, center - 22, 0);
    ctx.restore();
  });

  ctx.beginPath();
  ctx.arc(center, center, 46, 0, Math.PI * 2);
  ctx.fillStyle = '#e8c878';
  ctx.fill();
  ctx.font = '44px serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('🎂', center, center + 3);
})();

$('#spinBtn').addEventListener('click', () => {
  const button = $('#spinBtn');
  const index = Math.floor(Math.random() * prizes.length);
  const target = 360 - (index * sliceSize + sliceSize / 2);
  rotation += 360 * 6 + ((target - (rotation % 360) + 360) % 360);

  button.disabled = true;
  $('#wheelText').textContent = 'Spinning... ✨';
  $('#wheel').style.transform = 'rotate(' + rotation + 'deg)';

  setTimeout(() => {
    button.disabled = false;
    $('#wheelText').textContent = prizes[index].label + ': ' + prizes[index].message;
    if (current === 3) confetti(90);
  }, 4600);
});

/* ---------- Page 4: Jar of blessings ---------- */
const blessings = [
  'May Allah bless you with a long, healthy and joyful life. 🤲',
  'May every door of success open for you with ease. 🌟',
  'You are appreciated more than words can say. 💜',
  'May your heart always be full of peace. 🕊️',
  'May your smile never fade. 🌸',
  'Your kindness is a gift to everyone who knows you. 🎁',
  'May your dreams turn into beautiful realities. ✨',
  'May Allah protect you and your loved ones always. 🤍',
  'You inspire others simply by being yourself. 👑',
  'May this new year of your life be your best one yet. 🎂',
  'May your hard work be rewarded abundantly. 🏆',
  'May happiness follow you wherever you go. 🦋'
];
const slipColors = ['#f8c8dc', '#c9b6e4', '#ffdab9', '#f3d99a', '#bfe3d0', '#bcd7f5'];

blessings.forEach((text, i) => {
  const slip = document.createElement('button');
  slip.className = 'slip';
  slip.textContent = '💌';
  slip.style.background = slipColors[i % slipColors.length];
  slip.style.transform = 'rotate(' + random(-18, 18) + 'deg)';
  slip.setAttribute('aria-label', 'Open blessing ' + (i + 1));
  slip.addEventListener('click', () => {
    $$('.slip').forEach((s) => s.classList.remove('opened'));
    slip.classList.add('opened');
    const box = $('#blessing');
    box.textContent = text;
    box.classList.remove('pop');
    void box.offsetWidth; // restarts the animation
    box.classList.add('pop');
  });
  $('#jar').appendChild(slip);
});

/* ---------- Page 5: Gallery and lightbox ---------- */
$$('.polaroid').forEach((card) => {
  const image = card.querySelector('img');
  const frame = card.querySelector('.photo');

  function marking() {
    frame.classList.add('missing');
    frame.dataset.missing = 'Add ' + image.getAttribute('src');
  }
  image.addEventListener('error', markMissing);
  if (image.complete && image.naturalWidth === 0) markMissing();

  function open() {
    if (frame.classList.contains('missing')) return;
    $('#lightboxImg').src = image.getAttribute('src');
    $('#lightboxImg').alt = image.alt;
    $('#lightboxCap').textContent = card.querySelector('figcaption').textContent;
    $('#lightbox').classList.add('open');
    $('#closeLightbox').focus();
  }
  card.addEventListener('click', open);
  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      open();
    }
  });
});

function closeLightbox() {
  $('#lightbox').classList.remove('open');
}
$('#closeLightbox').addEventListener('click', closeLightbox);
$('#lightbox').addEventListener('click', (event) => {
  if (event.target === $('#lightbox')) closeLightbox();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeLightbox();
});

/* ---------- Page 6: Envelope and letter ---------- */
let letterTimer = null;

$('#letterBtn').addEventListener('click', () => {
  const open = $('#envelope').classList.toggle('open');
  $('#letterBtn').textContent = open ? 'Close Letter' : 'Open Your Letter';
  clearTimeout(letterTimer);
  if (open) {
    letterTimer = setTimeout(() => {
      $('#letter').classList.add('show');
      $('#letter').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 1300);
  } else {
    $('#letter').classList.remove('show');
  }
});

/* ---------- Page 7: Scratch card ---------- */
const scratch = $('#scratch');
const scratchContext = scratch.getContext('2d', { willReadFrequently: true });
let scratching = false;
let revealed = false;
let lastPoint = null;
let scratchReady = false;

function setupScratch(force) {
  if (scratchReady && !force) return;
  const width = scratch.clientWidth;
  const height = scratch.clientHeight;
  if (!width || !height) return;
  scratch.width = width;
  scratch.height = height;

  const gradient = scratchContext.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, '#b98f45');
  gradient.addColorStop(0.5, '#f3d99a');
  gradient.addColorStop(1, '#8b55c4');
  scratchContext.globalCompositeOperation = 'source-over';
  scratchContext.fillStyle = gradient;
  scratchContext.fillRect(0, 0, width, height);
  scratchContext.fillStyle = '#3b1a55';
  scratchContext.font = '600 20px Poppins, Segoe UI, sans-serif';
  scratchContext.textAlign = 'center';
  scratchContext.fillText('✨ Scratch Here ✨', width / 2, height / 2);

  scratch.classList.remove('done');
  revealed = false;
  scratchReady = true;
  $('#scratchText').textContent = 'Use your finger or mouse to scratch.';
}

function getPoint(event) {
  const box = scratch.getBoundingClientRect();
  return {
    x: (event.clientX - box.left) * (scratch.width / box.width),
    y: (event.clientY - box.top) * (scratch.height / box.height)
  };
}

function scratchTo(point) {
  scratchContext.globalCompositeOperation = 'destination-out';
  scratchContext.lineWidth = 44;
  scratchContext.lineCap = 'round';
  scratchContext.lineJoin = 'round';
  scratchContext.beginPath();
  scratchContext.moveTo(lastPoint.x, lastPoint.y);
  scratchContext.lineTo(point.x + 0.1, point.y);
  scratchContext.stroke();
  lastPoint = point;
}

function checkScratch() {
  if (revealed) return;
  const data = scratchContext.getImageData(0, 0, scratch.width, scratch.height).data;
  let clear = 0;
  let total = 0;
  for (let i = 3; i < data.length; i += 32) {
    total++;
    if (data[i] === 0) clear++;
  }
  if (clear / total > 0.45) {
    revealed = true;
    scratch.classList.add('done');
    $('#scratchText').textContent = 'Surprise revealed! 🎉';
    confetti(160);
  }
}

scratch.addEventListener('pointerdown', (event) => {
  event.preventDefault();
  scratching = true;
  lastPoint = getPoint(event);
  scratch.setPointerCapture(event.pointerId);
  scratchTo(lastPoint);
});
scratch.addEventListener('pointermove', (event) => {
  if (scratching) scratchTo(getPoint(event));
});
function stopScratch() {
  if (!scratching) return;
  scratching = false;
  checkScratch();
}
scratch.addEventListener('pointerup', stopScratch);
scratch.addEventListener('pointercancel', stopScratch);
$('#resetScratch').addEventListener('click', () => setupScratch(true));

/* ---------- Page 8: Grand finale ---------- */
function startFinale() {
  clearEffects();
  confetti(250);
  firework();
  setTimeout(() => { if (current === 8) firework(); }, 400);
  fireworkTimer = setInterval(() => {
    if (document.hidden) return;
    firework();
    if (Math.random() < 0.3) confetti(60);
  }, 1100);
}
$('#celebrateBtn').addEventListener('click', startFinale);