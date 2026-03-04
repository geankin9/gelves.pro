// ===== SPLASH SCREEN =====
window.addEventListener('load', () => {
  setTimeout(() => {
    document.querySelector('.splash').classList.add('hide');
  }, 1800);
});

// ===== NAVIGATION =====
const nav = document.querySelector('.nav');
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);
});

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const spans = navToggle.querySelectorAll('span');
  if (navLinks.classList.contains('open')) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans[0].style.transform = 'none';
    spans[1].style.opacity = '1';
    spans[2].style.transform = 'none';
  }
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    const spans = navToggle.querySelectorAll('span');
    spans[0].style.transform = 'none';
    spans[1].style.opacity = '1';
    spans[2].style.transform = 'none';
  });
});

// ===== ROTATING WORDS =====
const words = ['Designer', 'Developer', 'Creator', 'Visionary'];
const wordEl = document.getElementById('rotating-word');
let wordIndex = 0;

function rotateWord() {
  wordEl.style.opacity = 0;
  wordEl.style.transform = 'translateY(-15px)';
  setTimeout(() => {
    wordIndex = (wordIndex + 1) % words.length;
    wordEl.textContent = words[wordIndex];
    wordEl.style.opacity = 1;
    wordEl.style.transform = 'translateY(0)';
  }, 400);
}
setInterval(rotateWord, 2500);

// ===== GRADIENT MESH CANVAS (Hero Background) =====
const canvas = document.getElementById('hero-canvas');
const ctx = canvas.getContext('2d');
let animFrame;
let blobs = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

class Blob {
  constructor(x, y, radius, color, speed) {
    this.x = x; this.y = y;
    this.baseX = x; this.baseY = y;
    this.radius = radius; this.color = color;
    this.speed = speed;
    this.angle = Math.random() * Math.PI * 2;
    this.range = 80 + Math.random() * 120;
  }
  update() {
    this.angle += this.speed;
    this.x = this.baseX + Math.cos(this.angle) * this.range;
    this.y = this.baseY + Math.sin(this.angle * 0.7) * this.range;
  }
  draw() {
    const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.radius);
    gradient.addColorStop(0, this.color);
    gradient.addColorStop(1, 'transparent');
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
  }
}

function initBlobs() {
  const w = canvas.width; const h = canvas.height;
  blobs = [
    new Blob(w * 0.2, h * 0.3, 350, 'rgba(123,47,255,0.25)', 0.008),
    new Blob(w * 0.8, h * 0.2, 300, 'rgba(255,107,107,0.2)', 0.01),
    new Blob(w * 0.5, h * 0.7, 400, 'rgba(34,211,238,0.15)', 0.006),
    new Blob(w * 0.7, h * 0.8, 280, 'rgba(57,255,20,0.1)', 0.012),
    new Blob(w * 0.3, h * 0.6, 320, 'rgba(236,72,153,0.18)', 0.009),
    new Blob(w * 0.9, h * 0.5, 260, 'rgba(255,140,66,0.15)', 0.011),
  ];
}

function animateCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  blobs.forEach(b => { b.update(); b.draw(); });
  animFrame = requestAnimationFrame(animateCanvas);
}

resizeCanvas();
initBlobs();
animateCanvas();
window.addEventListener('resize', () => { resizeCanvas(); initBlobs(); });

// ===== CURSOR GLOW =====
const cursorGlow = document.querySelector('.cursor-glow');
if (window.matchMedia('(pointer: fine)').matches) {
  document.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
  });
} else {
  cursorGlow.style.display = 'none';
}

// ===== INTERSECTION OBSERVER (Reveal on Scroll) =====
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });
revealEls.forEach(el => revealObserver.observe(el));

// ===== PORTFOLIO FILTER =====
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    projectCards.forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.style.display = 'block';
        setTimeout(() => { card.style.opacity = 1; card.style.transform = 'scale(1)'; }, 50);
      } else {
        card.style.opacity = 0;
        card.style.transform = 'scale(0.95)';
        setTimeout(() => { card.style.display = 'none'; }, 300);
      }
    });
  });
});

// ===== CONTACT FORM =====
document.getElementById('contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = e.target.querySelector('button');
  const originalText = btn.innerHTML;
  btn.innerHTML = '✓ Message Sent!';
  btn.style.background = 'linear-gradient(135deg, #34D399, #22D3EE)';
  setTimeout(() => {
    btn.innerHTML = originalText;
    btn.style.background = '';
    e.target.reset();
  }, 3000);
});

// ===== SMOOTH ANCHOR SCROLLING =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});
