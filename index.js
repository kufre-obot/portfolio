// Create animated particles
function createParticles() {
  const container = document.getElementById('particles');
  const particleCount = 20;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';

    // random starting position
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';

    // random animation timing
    particle.style.animationDuration = (Math.random() * 10 + 5) + 's';
    particle.style.animationDelay = Math.random() * 5 + 's';

    // random drift distance (so they actually move across the container)
    const dx = (Math.random() - 0.5) * 400; // between -200px and +200px
    const dy = (Math.random() - 0.5) * 400;

    particle.style.setProperty('--dx', `${dx}px`);
    particle.style.setProperty('--dy', `${dy}px`);

    container.appendChild(particle);
  }
}

// Scroll animations
function handleScrollAnimations() {
  const elements = document.querySelectorAll('.animate-on-scroll');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
      }
    });
  }, { threshold: 0.1 });

  elements.forEach(el => observer.observe(el));
}

// Smooth scrolling for navigation
function initSmoothScrolling() {
  document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

// Interactive elements
function addInteractivity() {
  // Add hover effect to skill cards
  document.querySelectorAll('.skill-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-10px) scale(1.05) rotateZ(2deg)';
    });
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0) scale(1) rotateZ(0deg)';
    });
  });

  // Add click effect to project cards
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', function() {
      this.style.animation = 'pulse 0.6s ease';
      setTimeout(() => {
        this.style.animation = '';
      }, 600);
    });
  });
}

// Parallax effect for hero section
function initParallax() {
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const shapes = document.querySelectorAll('.shape');
    
    if (hero) {
      hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
    
    shapes.forEach((shape, index) => {
      shape.style.transform = `translateY(${scrolled * (0.2 + index * 0.1)}px) rotate(${scrolled * 0.1}deg)`;
    });
  });
}

// Add CSS for pulse animation
const style = document.createElement('style');
style.textContent = `
  @keyframes pulse {
    0% { transform: translateY(-15px) scale(1); }
    50% { transform: translateY(-15px) scale(1.02); }
    100% { transform: translateY(-15px) scale(1); }
  }`;
document.head.appendChild(style);

// Add dynamic cursor effect
document.addEventListener('mousemove', (e) => {
  const cursor = document.querySelector('.cursor') || (() => {
    const c = document.createElement('div');
    c.className = 'cursor';
    c.style.cssText = `
      position: fixed;
      width: 20px;
      height: 20px;
      background: radial-gradient(circle, rgba(0,212,255,0.6) 0%, transparent 70%);
      border-radius: 50%;
      pointer-events: none;
      z-index: 9999;
      mix-blend-mode: difference;
      transition: transform 0.1s ease;
    `;
    document.body.appendChild(c);
    return c;
  })();
  
  cursor.style.left = e.clientX - 10 + 'px';
  cursor.style.top = e.clientY - 10 + 'px';
});

const phrases = [
  "Trusted Frontend Developers",
  "Creative Coders",
  "Problem Solvers",
  "Tech Enthusiasts"
];

let i = 0;       // current phrase index
let j = 0;       // current letter index
let currentPhrase = [];
let isDeleting = false;
let isEnd = false;

function loop() {
  isEnd = false;
  const changingText = document.getElementById("changing-text");

  changingText.innerHTML = currentPhrase.join("");

  if (i < phrases.length) {
    if (!isDeleting && j <= phrases[i].length) {
      currentPhrase.push(phrases[i][j]);
      j++;
    }

    if (isDeleting && j <= phrases[i].length) {
      currentPhrase.pop();
      j--;
    }

    if (j === phrases[i].length) {
      isEnd = true;
      isDeleting = true;
      setTimeout(loop, 2000); // pause at end of word
      return;
    }

    if (isDeleting && j === 0) {
      currentPhrase = [];
      isDeleting = false;
      i++;
      if (i === phrases.length) {
        i = 0;
      }
    }
  }

  const speed = isEnd ? 200 : isDeleting ? 50 : 100;
  setTimeout(loop, speed);
}

loop();

// Initialize all features
document.addEventListener('DOMContentLoaded', () => {
  createParticles();
  handleScrollAnimations();
  initSmoothScrolling();
  addInteractivity();
  initParallax();
  initTypeWriter();
});