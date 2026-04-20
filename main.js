import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

// Initialize GSAP
gsap.registerPlugin(ScrollTrigger);

// Initialize Lenis Smooth Scroll
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  orientation: 'vertical',
  gestureOrientation: 'vertical',
  smoothWheel: true,
  wheelMultiplier: 1,
  smoothTouch: false,
  touchMultiplier: 2,
  infinite: false,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

// Hero Animations
const heroTl = gsap.timeline();

gsap.set('.hero-content h1, .hero-content p, .hero-content .hero-btns', { opacity: 0, y: 50 });

heroTl.to('.hero-content', {
  opacity: 1,
  duration: 0.1
}).to('.hero-content h1', {
  opacity: 1,
  y: 0,
  duration: 1.2,
  ease: 'power4.out',
  delay: 0.2
}).to('.hero-content p', {
  opacity: 1,
  y: 0,
  duration: 1,
  ease: 'power3.out'
}, "-=0.8").to('.hero-content .hero-btns', {
  opacity: 1,
  y: 0,
  duration: 1.2,
  ease: 'elastic.out(1, 0.7)'
}, "-=0.6");

// Parallax for Hero Image
gsap.to('.hero-bg img', {
  yPercent: 30,
  ease: 'none',
  scrollTrigger: {
    trigger: '.hero',
    start: 'top top',
    end: 'bottom top',
    scrub: true
  }
});

// Advanced Scroll Reveal
gsap.set('.animate-reveal', { opacity: 0, y: 60, scale: 0.95 });

ScrollTrigger.batch('.animate-reveal', {
  interval: 0.1,
  batchMax: 3,
  onEnter: batch => gsap.to(batch, {
    opacity: 1, 
    y: 0, 
    scale: 1, 
    stagger: 0.15, 
    overwrite: true, 
    duration: 1.2, 
    ease: 'power4.out'
  }),
  start: 'top 85%',
});

// Gallery Hover Parallax Effect
const galleryItems = document.querySelectorAll('.gallery-item');

galleryItems.forEach((item) => {
  const img = item.querySelector('img');
  
  item.addEventListener('mousemove', (e) => {
    const { width, height, left, top } = item.getBoundingClientRect();
    const x = e.clientX - left;
    const y = e.clientY - top;
    
    const xPercent = (x / width - 0.5) * 20;
    const yPercent = (y / height - 0.5) * 20;
    
    gsap.to(img, {
      xPercent: xPercent,
      yPercent: yPercent,
      duration: 0.6,
      ease: 'power2.out'
    });
  });
  
  item.addEventListener('mouseleave', () => {
    gsap.to(img, {
      xPercent: 0,
      yPercent: 0,
      duration: 0.6,
      ease: 'power2.out'
    });
  });
});

// Image Scale Scrub Parallax
gsap.fromTo('#about img, .gallery-item img', 
  { scale: 1.15 },
  {
    scale: 1,
    ease: "none",
    scrollTrigger: {
      trigger: '#about', // approximate trigger zone
      start: "top bottom",
      end: "bottom top",
      scrub: 1
    }
  }
);

// Magnetic Buttons
const premiumBtns = document.querySelectorAll('.btn-premium');
premiumBtns.forEach(btn => {
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    gsap.to(btn, {
      x: x * 0.35,
      y: y * 0.35,
      duration: 0.4,
      ease: 'power2.out'
    });
  });
  
  btn.addEventListener('mouseleave', () => {
    gsap.to(btn, {
      x: 0,
      y: 0,
      duration: 0.8,
      ease: 'elastic.out(1, 0.3)'
    });
  });
});

// Glass Card Glow Effect
const glassCards = document.querySelectorAll('.glass');

glassCards.forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const { left, top } = card.getBoundingClientRect();
    const x = e.clientX - left;
    const y = e.clientY - top;
    
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  });
});

// Modal Logic
const modal = document.getElementById('donation-modal');
const modalClose = document.getElementById('modal-close');
const modalAmount = document.getElementById('modal-amount');
const modalTierName = document.getElementById('modal-tier-name');
const modalConfirm = document.getElementById('modal-confirm');
const tierButtons = document.querySelectorAll('.tier-card .btn-premium');

tierButtons.forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const card = btn.closest('.tier-card');
    const tierName = card.querySelector('h3').innerText;
    const amount = card.querySelector('.tier-price').innerText;
    
    modalTierName.innerText = `Support as ${tierName}`;
    modalAmount.innerText = amount;
    
    modal.classList.add('active');
    lenis.stop(); // Stop smooth scrolling when modal is open
    
    gsap.from('.modal-card', {
      y: 50,
      opacity: 0,
      duration: 0.8,
      ease: 'power4.out'
    });
  });
});

const closeModal = () => {
  modal.classList.remove('active');
  lenis.start(); // Resume scrolling
};

modalClose.addEventListener('click', closeModal);
modalConfirm.addEventListener('click', () => {
  alert('Thank you for your support! Our team will verify the transaction shortly.');
  closeModal();
});

modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});

// Console Signature
console.log('%c VINDEE OFFICIAL %c Designed for Excellence ', 
  'background: #8B5CF6; color: white; padding: 5px 10px; border-radius: 5px 0 0 5px;', 
  'background: #F59E0B; color: black; padding: 5px 10px; border-radius: 0 5px 5px 0;'
);
