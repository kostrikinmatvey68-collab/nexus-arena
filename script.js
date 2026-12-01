м/* =============================================
   SCROLL TO CONTACT FUNCTION
============================================= */
function scrollToContact() {
  const contactSection = document.getElementById('contact');
  if (contactSection) {
    const headerHeight = 80;
    const elementPosition = contactSection.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerHeight;
    
    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  }
}

// =============================================
// NAVIGATION
// =============================================
const navbar = document.getElementById('navbar');
const navbarMenu = document.getElementById('navbarMenu');
const navbarToggle = document.getElementById('navbarToggle');

// Navbar scroll effect
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Mobile menu toggle
navbarToggle.addEventListener('click', () => {
  navbarMenu.classList.toggle('open');
  navbarToggle.classList.toggle('open');
});

// Close mobile menu when clicking a link
navbarMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navbarMenu.classList.remove('open');
    navbarToggle.classList.remove('open');
  });
});

// Smooth scroll for anchor links with offset
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const headerHeight = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerHeight;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// =============================================
// HERO PARALLAX
// =============================================
const heroBlob1 = document.querySelector('.hero__blob--1');
const heroBlob2 = document.querySelector('.hero__blob--2');
const heroBlob3 = document.querySelector('.hero__blob--3');
const heroBlob4 = document.querySelector('.hero__blob--4');

window.addEventListener('mousemove', (e) => {
  const x = e.clientX / window.innerWidth;
  const y = e.clientY / window.innerHeight;
  
  heroBlob1.style.transform = `translate(${x * 20}px, ${y * 20}px)`;
  heroBlob2.style.transform = `translate(${-x * 30}px, ${-y * 30}px)`;
  heroBlob3.style.transform = `translate(${x * 15}px, ${-y * 15}px)`;
  heroBlob4.style.transform = `translate(${-x * 25}px, ${y * 25}px)`;
});

// =============================================
// COUNT ANIMATION
// =============================================
function animateCounter(element) {
  // Get target from attribute or default to empty (no animation)
  const targetAttr = element.getAttribute('data-target');
  const suffix = element.getAttribute('data-suffix') || '';
  
  // If no target attribute, just show the static content
  if (!targetAttr) {
    return;
  }
  
  const target = parseInt(targetAttr);
  if (isNaN(target)) {
    return;
  }
  
  const duration = 2000;
  const start = performance.now();
  const startValue = 0;
  
  function animate(currentTime) {
    const elapsed = currentTime - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    
    const current = Math.floor(startValue + (target - startValue) * ease);
    element.textContent = current.toLocaleString('ru-RU') + suffix;
    
    if (progress < 1) {
      requestAnimationFrame(animate);
    } else {
      element.textContent = target.toLocaleString('ru-RU') + suffix;
    }
  }
  
  requestAnimationFrame(animate);
}

// =============================================
// INTERSECTION OBSERVER
// =============================================
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      
      // Animate counters when they become visible
      const counters = entry.target.querySelectorAll('.stat-number');
      counters.forEach(counter => {
        if (!counter.classList.contains('animated')) {
          counter.classList.add('animated');
          animateCounter(counter);
        }
      });
      
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe sections with fade-in class
document.querySelectorAll('.fade-in').forEach(section => {
  observer.observe(section);
});

// =============================================
// FORM HANDLING - WITH VALIDATION AND HONEST FEEDBACK
// =============================================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();
    
    // Validation
    let isValid = true;
    let errorMsg = '';
    
    if (name.length < 2) {
      errorMsg = 'Пожалуйста, введите имя длиной более 2 символов';
      isValid = false;
    }
    
    if (!email.includes('@') || !email.includes('.')) {
      errorMsg = 'Пожалуйста, введите корректный email';
      isValid = false;
    }
    
    if (subject.length < 5) {
      errorMsg = 'Пожалуйста, укажите тему сообщения';
      isValid = false;
    }
    
    if (message.length < 10) {
      errorMsg = 'Пожалуйста, опишите ваш проект подробнее (минимум 10 символов)';
      isValid = false;
    }
    
    if (!isValid) {
      alert(errorMsg);
      return;
    }
    
    // Get submit button
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    
    // Show loading state
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Отправка...';
    submitBtn.disabled = true;
    
    // Simulate form submission
    setTimeout(() => {
      // Reset form
      contactForm.reset();
      
      // Show success state
      submitBtn.textContent = '✓ Отправлено!';
      submitBtn.style.background = '#10b981';
      
      setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.style.background = '';
        submitBtn.disabled = false;
        
        // Show that this is a demo
        alert('Спасибо! Это демонстрационная форма. В реальном проекте сообщение было бы отправлено на почту lenixk1ro@gmail.com');
      }, 3000);
    }, 1500);
  });
}

// =============================================
// SCROLL PROGRESS
// =============================================
function updateScrollProgress() {
  const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrolled = (window.scrollY / windowHeight) * 100;
  
  let progress = document.querySelector('.scroll-progress');
  if (!progress) {
    progress = document.createElement('div');
    progress.className = 'scroll-progress';
    progress.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      height: 4px;
      background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
      z-index: 9999;
      transition: width 0.1s ease;
    `;
    document.body.appendChild(progress);
  }
  
  progress.style.width = `${scrolled}%`;
}

window.addEventListener('scroll', updateScrollProgress);

// =============================================
// PRELOAD ANIMATIONS
// =============================================
window.addEventListener('load', () => {
  document.body.classList.add('loaded');
});

// =============================================
// MENU ACTIVE LINK
// =============================================
function setActiveLink() {
  const sections = document.querySelectorAll('section');
  const scrollY = window.pageYOffset;
  
  sections.forEach(section => {
    const height = section.offsetHeight;
    const offsetTop = section.offsetTop - 100;
    const id = section.getAttribute('id');
    const link = document.querySelector(`.nav-link[href="#${id}"]`);
    
    if (link && scrollY > offsetTop && scrollY <= offsetTop + height) {
      document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', setActiveLink);

// =============================================
// ADDITIONAL INTERACTIONS
// =============================================
// Service cards hover effect
document.querySelectorAll('.service-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.transform = 'translateY(-12px) scale(1.02)';
  });
  
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'translateY(0) scale(1)';
  });
});

// Contact items hover
document.querySelectorAll('.contact-item').forEach(item => {
  item.addEventListener('mouseenter', () => {
    item.style.background = 'rgba(255, 255, 255, 0.05)';
  });
  
  item.addEventListener('mouseleave', () => {
    item.style.background = 'rgba(255, 255, 255, 0.03)';
  });
});

// Hero cards parallax
const heroCard1 = document.querySelector('.hero-card--1');
const heroCard2 = document.querySelector('.hero-card--2');
const heroCard3 = document.querySelector('.hero-card--3');

window.addEventListener('mousemove', (e) => {
  const x = e.clientX / window.innerWidth;
  const y = e.clientY / window.innerHeight;
  
  if (heroCard1) {
    heroCard1.style.transform = `translateX(${x * 30}px) rotateY(${x * 10}deg)`;
  }
  if (heroCard2) {
    heroCard2.style.transform = `translateX(${-x * 30}px) rotateY(${-x * 10}deg)`;
  }
  if (heroCard3) {
    heroCard3.style.transform = `rotateY(${-x * 10}deg)`;
  }
});
