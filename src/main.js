import './style.css'

document.addEventListener('DOMContentLoaded', () => {
  // Intersection Observer for scroll reveal
  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Target cards for reveal
  document.querySelectorAll('.ranking-card').forEach((card, index) => {
    // Initial state set in JS to ensure progressive enhancement (if JS fails, CSS default might show or hide)
    // Actually best to set initial state in CSS classes or here.
    card.style.opacity = '0';
    card.style.transform = 'translateY(50px) scale(0.95)';
    card.style.transition = 'opacity 0.8s cubic-bezier(0.19, 1, 0.22, 1), transform 0.8s cubic-bezier(0.19, 1, 0.22, 1)';

    // Stagger delays slightly based on index is tricky with scroll, just observe.
    observer.observe(card);
  });

  // also observe the hero intro
  const heroPanel = document.querySelector('.intro-panel');
  if (heroPanel) {
    heroPanel.style.opacity = '0';
    heroPanel.style.transform = 'translateY(20px)';
    heroPanel.style.transition = 'all 1s ease-out';
    observer.observe(heroPanel);
  }

  // Inject visible class styles dynamically or rely on inline style accumulation? 
  // Better to use a class.
  const style = document.createElement('style');
  style.innerHTML = `
    .visible {
      opacity: 1 !important;
      transform: translateY(0) scale(1) !important;
    }
  `;
  document.head.appendChild(style);

  // Parallax Effect for Background Shapes
  const shapes = document.querySelectorAll('.floating-shapes .shape');
  document.addEventListener('mousemove', (e) => {
    const x = (window.innerWidth - e.pageX * 2) / 100;
    const y = (window.innerHeight - e.pageY * 2) / 100;

    shapes.forEach((shape, index) => {
      const speed = (index + 1) * 2;
      shape.style.transform = `translateX(${x * speed}px) translateY(${y * speed}px)`;
    });
  });

  // Glitch Effect Random Trigger
  const glitchText = document.querySelector('.glitch-text');
  if (glitchText) {
    setInterval(() => {
      glitchText.classList.add('glitch-active');
      setTimeout(() => glitchText.classList.remove('glitch-active'), 200);
    }, 3000 + Math.random() * 5000);
  }
});
