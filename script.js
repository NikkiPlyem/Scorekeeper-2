const STORAGE_KEY = 'scoreKeeper2Scores';

function getScoreElement(team) {
  return document.getElementById('score' + team);
}

function getScore(team) {
  const el = getScoreElement(team);
  if (!el) return 0;
  return parseInt(el.textContent, 10) || 0;
}

function setScore(team, value) {
  const el = getScoreElement(team);
  if (!el) return;
  el.textContent = String(value);
}

function saveScores() {
  try {
    const data = { A: getScore('A'), B: getScore('B') };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (_err) {
    /* storage unavailable or blocked */
  }
}

function loadScores() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const data = JSON.parse(raw);
    if (typeof data.A === 'number' && Number.isFinite(data.A)) {
      setScore('A', Math.trunc(data.A));
    }
    if (typeof data.B === 'number' && Number.isFinite(data.B)) {
      setScore('B', Math.trunc(data.B));
    }
  } catch (_err) {
    /* ignore invalid stored data */
  }
}

const CONFETTI_GOLDS = [
  'var(--confetti-gold)',
  'var(--confetti-gold-light)',
  'var(--confetti-gold-deep)',
];
const CONFETTI_SILVERS = [
  'var(--confetti-silver)',
  'var(--confetti-silver-light)',
  'var(--confetti-silver-deep)',
];

const GREY_CONFETTI = ['#6e6e6e', '#8a8a8a', '#555', '#a3a3a3', '#767676', '#9e9e9e', '#4a4a4a'];

function attachRiseCleanup(el) {
  function cleanup() {
    el.removeEventListener('animationend', cleanup);
    el.remove();
  }
  el.addEventListener('animationend', cleanup);
}

function burstRiseFromBottom() {
  const root = document.getElementById('confetti-backdrop');
  if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  const rectCount = 44;
  for (let i = 0; i < rectCount; i += 1) {
    const el = document.createElement('div');
    el.className = 'rise-piece';
    el.style.background = GREY_CONFETTI[Math.floor(Math.random() * GREY_CONFETTI.length)];
    el.style.left = `${Math.random() * 100}%`;
    el.style.width = `${5 + Math.random() * 9}px`;
    el.style.height = `${6 + Math.random() * 11}px`;
    el.style.animationDuration = `${2 + Math.random() * 1.4}s`;
    el.style.animationDelay = `${Math.random() * 0.2}s`;
    el.style.setProperty('--drift', `${(Math.random() - 0.5) * 180}px`);
    el.style.setProperty('--spin', `${(Math.random() - 0.5) * 540}deg`);
    attachRiseCleanup(el);
    root.appendChild(el);
  }

  const skullCount = 16;
  for (let j = 0; j < skullCount; j += 1) {
    const el = document.createElement('span');
    el.className = 'rise-skull';
    el.textContent = '\u{1F480}';
    el.setAttribute('aria-hidden', 'true');
    el.style.left = `${Math.random() * 100}%`;
    el.style.fontSize = `${1.1 + Math.random() * 1.35}rem`;
    el.style.animationDuration = `${2.1 + Math.random() * 1.5}s`;
    el.style.animationDelay = `${Math.random() * 0.25}s`;
    el.style.setProperty('--drift', `${(Math.random() - 0.5) * 200}px`);
    el.style.setProperty('--spin', `${(Math.random() - 0.5) * 360}deg`);
    attachRiseCleanup(el);
    root.appendChild(el);
  }
}

function triggerMascotJump() {
  document.querySelectorAll('.josie-mascot-svg, .pussy-cats-mascot-svg').forEach(function (img) {
    img.classList.remove('mascot-jump');
    void img.offsetWidth;
    img.classList.add('mascot-jump');
    function done() {
      img.removeEventListener('animationend', done);
      img.classList.remove('mascot-jump');
    }
    img.addEventListener('animationend', done);
  });
}

function burstConfetti() {
  const root = document.getElementById('confetti-backdrop');
  if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  triggerMascotJump();

  const count = 52;
  for (let i = 0; i < count; i += 1) {
    const el = document.createElement('div');
    const useGold = Math.random() < 0.5;
    el.className = useGold ? 'confetti-piece confetti-gold' : 'confetti-piece confetti-silver';
    const palette = useGold ? CONFETTI_GOLDS : CONFETTI_SILVERS;
    el.style.background = palette[Math.floor(Math.random() * palette.length)];
    el.style.left = `${Math.random() * 100}%`;
    el.style.width = `${5 + Math.random() * 8}px`;
    el.style.height = `${6 + Math.random() * 10}px`;
    el.style.animationDuration = `${1.75 + Math.random() * 1.35}s`;
    el.style.animationDelay = `${Math.random() * 0.12}s`;
    el.style.setProperty('--drift', `${(Math.random() - 0.5) * 220}px`);
    el.style.setProperty('--spin', `${(Math.random() - 0.5) * 720}deg`);

    function cleanup() {
      el.removeEventListener('animationend', cleanup);
      el.remove();
    }
    el.addEventListener('animationend', cleanup);
    root.appendChild(el);
  }
}

function increment(team) {
  setScore(team, getScore(team) + 1);
  saveScores();
  burstConfetti();
}

function decrement(team) {
  setScore(team, getScore(team) - 1);
  saveScores();
  burstRiseFromBottom();
}

/* Inline onclick="increment('A')" looks these up on window — assign explicitly. */
window.increment = increment;
window.decrement = decrement;

loadScores();
