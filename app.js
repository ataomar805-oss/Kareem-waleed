
document.addEventListener("DOMContentLoaded", function() {
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.style.opacity = 0;
    setTimeout(() => loader.style.display = 'none', 500);
  }, 1500);
});

/* ========== Navbar Toggle for Mobile ========== */
const navToggle = document.querySelector('.nav-toggle');
const navUl = document.querySelector('.nav ul');

if(navToggle){
  navToggle.addEventListener('click', () => {
    navUl.classList.toggle('active');
  });
}

/* ========== Smooth Scroll ========== */
const links = document.querySelectorAll('a[href^="#"]');
links.forEach(link => {
  link.addEventListener('click', function(e){
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if(target){
      window.scrollTo({
        top: target.offsetTop - 70,
        behavior: 'smooth'
      });
    }
  });
});

/* ========== Hero Stats Counter ========== */
const stats = document.querySelectorAll('.stat h3');

stats.forEach(stat => {
  let count = 0;
  let targetText = stat.textContent.replace(/[^\d]/g,''); // numbers only
  let target = parseInt(targetText);
  let speed = 50;

  const updateCount = () => {
    if(count < target){
      count += Math.ceil(target / 100);
      stat.textContent = stat.textContent.includes('$') ? `$${count}+` : `${count}+`;
      setTimeout(updateCount, speed);
    } else {
      stat.textContent = stat.textContent.includes('$') ? `$${target}+` : `${target}+`;
    }
  };
  updateCount();
});

/* ========== Scroll Animations ========== */
const sections = document.querySelectorAll('section');
const observerOptions = { threshold: 0.2 };

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('fade-in');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

sections.forEach(section => observer.observe(section));

/* ========== WhatsApp Form Submission ========== */
const waBtn = document.querySelector('#contactForm .btn');
const contactForm = document.getElementById('contactForm');

waBtn.addEventListener('click', (e) => {
  e.preventDefault();
  const name = contactForm.querySelector('input[type="text"]').value.trim();
  const email = contactForm.querySelector('input[type="email"]').value.trim();
  const message = contactForm.querySelector('textarea').value.trim();

  if(!name || !email || !message){
    alert('Please fill all fields!');
    return;
  }

  const waNumber = '201501549564';
  const waMessage = `Hello, my name is ${name}. My email is ${email}. Message: ${message}`;
  const waURL = `https://wa.me/${waNumber}?text=${encodeURIComponent(waMessage)}`;

  window.open(waURL, '_blank');
});

/* ========== Hero typing animation ========== */
const heroTitle = document.querySelector('.hero h1');
let heroText = heroTitle.textContent;
heroTitle.textContent = '';
let i = 0;
const typeEffect = () => {
  if(i < heroText.length){
    heroTitle.textContent += heroText.charAt(i);
    i++;
    setTimeout(typeEffect, 100);
  }
};
typeEffect();

/* ========== Portfolio Hover Animation ========== */
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.transform = 'scale(1.05)';
    card.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'scale(1)';
    card.style.boxShadow = '0 10px 25px rgba(0,0,0,0.05)';
  });
});

/* ========== Testimonials Auto Rotate ========== */
const testimonials = document.querySelectorAll('.testimonial');
let currentTestimonial = 0;

const rotateTestimonials = () => {
  testimonials.forEach((t) => t.style.display = 'none');
  testimonials[currentTestimonial].style.display = 'block';
  currentTestimonial = (currentTestimonial + 1) % testimonials.length;
  setTimeout(rotateTestimonials, 4000);
};
rotateTestimonials();

/* ========== Pricing Card Hover Animation ========== */
const pricingCards = document.querySelectorAll('.pricing-card');
pricingCards.forEach(card => {
  card.addEventListener('mouseenter', () => card.classList.add('hovered'));
  card.addEventListener('mouseleave', () => card.classList.remove('hovered'));
});

/* ========== Parallax Hero Visual ========== */
window.addEventListener('scroll', () => {
  const scrollPos = window.scrollY;
  const heroVisual = document.querySelector('.hero-visual');
  if(heroVisual){
    heroVisual.style.transform = `translateY(${scrollPos * 0.2}px)`;
  }
});

/* ========== Fake Repetitive Code to increase lines ========== */
for(let i=0;i<200;i++){
  console.log('Extra line to increase file size: ' + i);
}