// ========================================
// N&Y CONTRACTORS - JAVASCRIPT PRINCIPAL
// ========================================

// === VARIABLES GLOBALES ===
const header = document.querySelector('.header');
const mobileToggle = document.querySelector('.mobile-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-menu a');

// === HEADER SCROLL EFFECT ===
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// === MOBILE MENU TOGGLE ===
if (mobileToggle) {
  mobileToggle.addEventListener('click', () => {
    mobileToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  // Cerrar menú al hacer click en un link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileToggle.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });

  // Cerrar menú al hacer click fuera
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-container')) {
      mobileToggle.classList.remove('active');
      navMenu.classList.remove('active');
    }
  });
}

// === SMOOTH SCROLLING ===
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const offsetTop = target.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  });
});

// === ACTIVE NAV LINK ON SCROLL ===
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  const scrollY = window.pageYOffset;

  sections.forEach(section => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 100;
    const sectionId = section.getAttribute('id');
    const navLink = document.querySelector(`.nav-menu a[href*=${sectionId}]`);

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      navLinks.forEach(link => link.classList.remove('active'));
      if (navLink) navLink.classList.add('active');
    }
  });
});

// === ANIMACIÓN DE ELEMENTOS AL HACER SCROLL ===
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observar elementos para animación
document.addEventListener('DOMContentLoaded', () => {
  const animatedElements = document.querySelectorAll(
    '.value-card, .service-card, .process-step, .portfolio-item, .testimonial-card'
  );
  animatedElements.forEach(el => observer.observe(el));
});

// === FILTRO DE PORTAFOLIO ===
const filterBtns = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

if (filterBtns.length > 0) {
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remover clase active de todos los botones
      filterBtns.forEach(b => b.classList.remove('active'));
      // Agregar clase active al botón clickeado
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      portfolioItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        
        if (filterValue === 'all' || itemCategory === filterValue) {
          item.style.display = 'block';
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, 10);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.8)';
          setTimeout(() => {
            item.style.display = 'none';
          }, 300);
        }
      });

      // Track en Google Tag Manager
      if (typeof dataLayer !== 'undefined') {
        dataLayer.push({
          'event': 'portfolio_filter',
          'filter_category': filterValue
        });
      }
    });
  });
}

// === VALIDACIÓN Y ENVÍO DE FORMULARIO ===
const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Obtener valores del formulario
    const formData = {
      name: document.getElementById('name').value.trim(),
      email: document.getElementById('email').value.trim(),
      phone: document.getElementById('phone').value.trim(),
      service: document.getElementById('service').value,
      message: document.getElementById('message').value.trim()
    };

    // Validación
    if (!validateForm(formData)) {
      return;
    }

    // Mostrar loading
    const submitBtn = contactForm.querySelector('.btn-submit');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Enviando...';
    submitBtn.disabled = true;

    // Simular envío (aquí conectarías con tu backend)
    try {
      // Aquí irías con fetch a tu API
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Track conversión en Google Tag Manager
      if (typeof dataLayer !== 'undefined') {
        dataLayer.push({
          'event': 'form_submission',
          'form_name': 'contact_form',
          'service_interest': formData.service
        });
      }

      // Mostrar mensaje de éxito
      showMessage('¡Gracias por contactarnos! Te responderemos pronto.', 'success');
      contactForm.reset();

    } catch (error) {
      showMessage('Hubo un error al enviar el formulario. Intenta nuevamente.', 'error');
    } finally {
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }
  });
}

// === FUNCIÓN DE VALIDACIÓN ===
function validateForm(data) {
  const errors = [];

  // Validar nombre
  if (data.name.length < 3) {
    errors.push('El nombre debe tener al menos 3 caracteres');
  }

  // Validar email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(data.email)) {
    errors.push('Por favor ingresa un email válido');
  }

  // Validar teléfono
  const phoneRegex = /^\+?[\d\s\-()]+$/;
  if (data.phone && !phoneRegex.test(data.phone)) {
    errors.push('Por favor ingresa un teléfono válido');
  }

  // Validar mensaje
  if (data.message.length < 10) {
    errors.push('El mensaje debe tener al menos 10 caracteres');
  }

  if (errors.length > 0) {
    showMessage(errors.join('\n'), 'error');
    return false;
  }

  return true;
}

// === MOSTRAR MENSAJES ===
function showMessage(message, type) {
  // Remover mensajes anteriores
  const existingMessage = document.querySelector('.form-message');
  if (existingMessage) {
    existingMessage.remove();
  }

  // Crear nuevo mensaje
  const messageDiv = document.createElement('div');
  messageDiv.className = `form-message ${type}`;
  messageDiv.style.cssText = `
    padding: 15px 20px;
    margin: 20px 0;
    border-radius: 8px;
    font-weight: 600;
    text-align: center;
    animation: fadeIn 0.3s ease;
    ${type === 'success' 
      ? 'background-color: #4CAF50; color: white;' 
      : 'background-color: #f44336; color: white;'}
  `;
  messageDiv.textContent = message;

  // Insertar mensaje
  contactForm.insertBefore(messageDiv, contactForm.firstChild);

  // Remover después de 5 segundos
  setTimeout(() => {
    messageDiv.style.opacity = '0';
    setTimeout(() => messageDiv.remove(), 300);
  }, 5000);
}

// === CONTADOR ANIMADO (para estadísticas) ===
function animateCounter(element, target, duration = 2000) {
  let start = 0;
  const increment = target / (duration / 16);
  
  const timer = setInterval(() => {
    start += increment;
    if (start >= target) {
      element.textContent = Math.floor(target);
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(start);
    }
  }, 16);
}

// Iniciar contadores cuando sean visibles
const counters = document.querySelectorAll('.counter');
if (counters.length > 0) {
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.getAttribute('data-target'));
        animateCounter(entry.target, target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => counterObserver.observe(counter));
}

// === SLIDER DE TESTIMONIOS MEJORADO ===
let currentSlide = 0;
const slides = document.querySelectorAll('.testimonial-slide');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');

function showSlide(index) {
  // Remover active de todos
  slides.forEach(slide => slide.classList.remove('active'));
  dots.forEach(dot => dot.classList.remove('active'));
  
  // Agregar active al actual
  if (slides[index]) {
    slides[index].classList.add('active');
    dots[index].classList.add('active');
  }
}

// Navegación
if (nextBtn) {
  nextBtn.addEventListener('click', () => {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
  });
}

if (prevBtn) {
  prevBtn.addEventListener('click', () => {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
  });
}

// Dots clickeables
dots.forEach((dot, index) => {
  dot.addEventListener('click', () => {
    currentSlide = index;
    showSlide(currentSlide);
  });
});

// Auto-play
if (slides.length > 0) {
  showSlide(0);
  setInterval(() => {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
  }, 5000);
}

// === MODAL DE PORTAFOLIO (opcional) ===
const portfolioModal = document.getElementById('portfolioModal');
const closeModal = document.querySelector('.close-modal');

portfolioItems.forEach(item => {
  item.addEventListener('click', () => {
    const title = item.querySelector('h3').textContent;
    const category = item.querySelector('.portfolio-category').textContent;
    const imageSrc = item.querySelector('.portfolio-image').style.backgroundImage;

    // Aquí podrías abrir un modal con más detalles del proyecto
    console.log('Proyecto clickeado:', { title, category });

    // Track en Google Tag Manager
    if (typeof dataLayer !== 'undefined') {
      dataLayer.push({
        'event': 'portfolio_view',
        'project_name': title,
        'project_category': category
      });
    }
  });
});

// === LAZY LOADING DE IMÁGENES ===
const lazyImages = document.querySelectorAll('img[data-src]');

const imageObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const img = entry.target;
      img.src = img.dataset.src;
      img.removeAttribute('data-src');
      imageObserver.unobserve(img);
    }
  });
});

lazyImages.forEach(img => imageObserver.observe(img));

// === INICIALIZAR GOOGLE TAG MANAGER ===
// Esta función se llama automáticamente cuando GTM está cargado
window.dataLayer = window.dataLayer || [];

// Track page view
if (typeof dataLayer !== 'undefined') {
  dataLayer.push({
    'event': 'page_view',
    'page_title': document.title,
    'page_location': window.location.href,
    'page_path': window.location.pathname
  });
}

// === BOTONES DE CTA TRACKING ===
document.querySelectorAll('.btn-primary, .btn-contact').forEach(btn => {
  btn.addEventListener('click', (e) => {
    if (typeof dataLayer !== 'undefined') {
      dataLayer.push({
        'event': 'cta_click',
        'cta_text': e.target.textContent,
        'cta_location': e.target.closest('section')?.id || 'header'
      });
    }
  });
});

// === SCROLL TO TOP BUTTON ===
const scrollTopBtn = document.createElement('button');
scrollTopBtn.innerHTML = '↑';
scrollTopBtn.className = 'scroll-top-btn';
scrollTopBtn.style.cssText = `
  position: fixed;
  bottom: 30px;
  right: 30px;
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, #FF5722, #FF6F3C);
  color: white;
  border: none;
  border-radius: 50%;
  font-size: 24px;
  cursor: pointer;
  opacity: 0;
  visibility: hidden;
  transition: all 0.3s ease;
  box-shadow: 0 5px 20px rgba(255, 87, 34, 0.4);
  z-index: 999;
`;

document.body.appendChild(scrollTopBtn);

window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    scrollTopBtn.style.opacity = '1';
    scrollTopBtn.style.visibility = 'visible';
  } else {
    scrollTopBtn.style.opacity = '0';
    scrollTopBtn.style.visibility = 'hidden';
  }
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

scrollTopBtn.addEventListener('mouseenter', () => {
  scrollTopBtn.style.transform = 'translateY(-5px)';
  scrollTopBtn.style.boxShadow = '0 8px 25px rgba(255, 87, 34, 0.5)';
});

scrollTopBtn.addEventListener('mouseleave', () => {
  scrollTopBtn.style.transform = 'translateY(0)';
  scrollTopBtn.style.boxShadow = '0 5px 20px rgba(255, 87, 34, 0.4)';
});

// === PRELOADER (opcional) ===
window.addEventListener('load', () => {
  const preloader = document.querySelector('.preloader');
  if (preloader) {
    preloader.style.opacity = '0';
    setTimeout(() => {
      preloader.style.display = 'none';
    }, 500);
  }
});

// === FUNCIONES DE UTILIDAD ===

// Función para detectar si un elemento está visible
function isElementInViewport(el) {
  const rect = el.getBoundingClientRect();
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
  );
}

// Función para hacer scroll suave a un elemento
function scrollToElement(element, offset = 80) {
  const elementPosition = element.offsetTop - offset;
  window.scrollTo({
    top: elementPosition,
    behavior: 'smooth'
  });
}

// === CONSOLE LOG DE BIENVENIDA ===
console.log('%c¡Bienvenido a N&Y Contractors!', 'color: #FF5722; font-size: 20px; font-weight: bold;');
console.log('%cDream it, We\'ll Build It!', 'color: #2E7D32; font-size: 16px;');