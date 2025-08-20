// Enhanced Project data with multiple images
const projectsData = [
  {
    title: "Potato Leaf Disease Classification",
    subtitle: "Image Classification using Deep Learning",
    description: "This deep learning project focuses on building a Convolutional Neural Network (CNN) to classify potato leaf diseases using image data. The goal is to automate disease detection in crops and support farmers/agronomists with fast, accurate diagnosis.",
    techStack: ["Python", "TensorFlow", "Keras", "Matplotlib"],
    achievements: ["Test Accuracy: 92%", "Automated disease detection", "Support for agricultural diagnosis"],
    github: "https://github.com/abhisheksharmas/plant-disease",
    type: "Machine Learning / Deep Learning",
    images: [
      {
        url: "assets/plant.jpg",
        caption: "CNN model for potato disease classification"
      },
      
    ]
  },
  {
    title: "Revenue Insights Power BI",
    subtitle: "Business Intelligence Dashboard",
    description: "Developed a dynamic Power BI dashboard to analyze and visualize key revenue streams for a hospitality business, enabling a clear view of financial performance across different properties and time periods.",
    techStack: ["Power BI", "Data Analysis"],
    achievements: ["Interactive dashboard creation", "Business insights generation", "Data-driven decision support"],
    github: "https://github.com/abhisheksharmas/Revenue-Insights",
    type: "Data Analysis / Business Intelligence",
    images: [
      {
        url: "assets/ss1.png",
        caption: "Sales analysis Power BI dashboard"
      },
      {
        url: "assets/ss2.png",
        caption: "Business intelligence KPIs and metrics"
      },
      
    ]
  },
  {
    title: "Employee Attrition EDA and Prediction",
    subtitle: "Predictive Analytics for HR",
    description: "This project analyzes employee attrition by leveraging Exploratory Data Analysis (EDA) and machine learning models. The goal is to identify key factors driving employee turnover and build a predictive model to help HR teams take proactive retention measures.",
    techStack: ["Python", "Pandas", "NumPy", "Scikit-learn", "Random Forest"],
    achievements: ["Model Accuracy: 87%", "Key attrition factors identified", "Proactive HR decision support"],
    github: "https://github.com/abhisheksharmas/Employee-Attrition",
    type: "Machine Learning / Data Science",
    images: [
      {
        url: "assets/emp1.jpg",
        caption: "Random forest classifier visualization"
      },
      {
        url: "assets/emp2.jpg",
        caption: "Random Forest algorithm training process"
      },
      
    ]
  }
];

// DOM Elements
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const modal = document.getElementById('project-modal');
const modalClose = document.getElementById('modal-close');
const modalOverlay = document.getElementById('modal-overlay');
const contactForm = document.getElementById('contact-form');
const typewriterElement = document.getElementById('typewriter');

// Gallery elements - will be initialized after DOM is loaded
let mainImage, mainImageCaption, galleryThumbnails, galleryCounter, prevImageBtn, nextImageBtn;

// Gallery state
let currentImageIndex = 0;
let currentProjectImages = [];

// Typewriter Effect
const typewriterTexts = ["Aspiring Data Analyst,Data Scientist"];
let currentTextIndex = 0;
let currentCharIndex = 0;
let isDeleting = false;

function typewriterEffect() {
  const currentText = typewriterTexts[currentTextIndex];
  
  if (isDeleting) {
    typewriterElement.textContent = currentText.substring(0, currentCharIndex - 1);
    currentCharIndex--;
  } else {
    typewriterElement.textContent = currentText.substring(0, currentCharIndex + 1);
    currentCharIndex++;
  }

  let typeSpeed = isDeleting ? 50 : 100;

  if (!isDeleting && currentCharIndex === currentText.length) {
    typeSpeed = 2000; // Pause at end
    isDeleting = true;
  } else if (isDeleting && currentCharIndex === 0) {
    isDeleting = false;
    currentTextIndex = (currentTextIndex + 1) % typewriterTexts.length;
    typeSpeed = 500; // Pause before next word
  }

  setTimeout(typewriterEffect, typeSpeed);
}

// Enhanced Gallery Functions
function updateMainImage(index) {
  if (currentProjectImages.length === 0) return;
  
  currentImageIndex = index;
  const image = currentProjectImages[index];
  
  if (mainImage && mainImageCaption && galleryCounter) {
    mainImage.src = image.url;
    mainImage.alt = image.caption;
    mainImageCaption.textContent = image.caption;
    
    // Update gallery counter
    galleryCounter.textContent = `${index + 1} / ${currentProjectImages.length}`;
    
    // Update thumbnail active state
    if (galleryThumbnails) {
      const thumbnails = galleryThumbnails.querySelectorAll('.thumbnail');
      thumbnails.forEach((thumb, i) => {
        thumb.classList.toggle('active', i === index);
      });
    }
    
    // Update navigation buttons
    if (prevImageBtn && nextImageBtn) {
      prevImageBtn.disabled = index === 0;
      nextImageBtn.disabled = index === currentProjectImages.length - 1;
    }
  }
}

function createThumbnails(images) {
  if (!galleryThumbnails) return;
  
  galleryThumbnails.innerHTML = '';
  
  images.forEach((image, index) => {
    const thumbnail = document.createElement('img');
    thumbnail.src = image.url;
    thumbnail.alt = image.caption;
    thumbnail.className = 'thumbnail';
    thumbnail.addEventListener('click', () => updateMainImage(index));
    galleryThumbnails.appendChild(thumbnail);
  });
}

function initializeGallery(images) {
  currentProjectImages = images;
  currentImageIndex = 0;
  
  createThumbnails(images);
  updateMainImage(0);
}

// Enhanced Project Modal Functionality
function openProjectModal(projectIndex) {
  const project = projectsData[projectIndex];
  
  // Populate modal content
  document.getElementById('modal-title').textContent = project.title;
  document.getElementById('modal-subtitle').textContent = project.subtitle;
  document.getElementById('modal-description').textContent = project.description;
  
  // Set GitHub link
  const githubLink = document.getElementById('modal-github');
  githubLink.href = project.github;
  githubLink.target = "_blank";
  
  // Initialize gallery with project images
  initializeGallery(project.images);
  
  // Populate tech stack
  const techContainer = document.getElementById('modal-tech');
  techContainer.innerHTML = '';
  project.techStack.forEach(tech => {
    const techTag = document.createElement('span');
    techTag.className = 'tech-tag';
    techTag.textContent = tech;
    techContainer.appendChild(techTag);
  });
  
  // Populate achievements
  const achievementsContainer = document.getElementById('modal-achievements');
  achievementsContainer.innerHTML = '';
  project.achievements.forEach(achievement => {
    const li = document.createElement('li');
    li.textContent = achievement;
    achievementsContainer.appendChild(li);
  });
  
  // Show modal
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
  modal.classList.add('hidden');
  document.body.style.overflow = 'auto';
  currentProjectImages = [];
  currentImageIndex = 0;
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  // Initialize gallery elements
  mainImage = document.getElementById('modal-main-image');
  mainImageCaption = document.getElementById('main-image-caption');
  galleryThumbnails = document.getElementById('gallery-thumbnails');
  galleryCounter = document.getElementById('gallery-counter');
  prevImageBtn = document.getElementById('prev-image');
  nextImageBtn = document.getElementById('next-image');
  
  // Gallery navigation event listeners
  if (prevImageBtn) {
    prevImageBtn.addEventListener('click', () => {
      if (currentImageIndex > 0) {
        updateMainImage(currentImageIndex - 1);
      }
    });
  }
  
  if (nextImageBtn) {
    nextImageBtn.addEventListener('click', () => {
      if (currentImageIndex < currentProjectImages.length - 1) {
        updateMainImage(currentImageIndex + 1);
      }
    });
  }
  
  // Project button event listeners
  const projectBtns = document.querySelectorAll('.project-btn');
  projectBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const projectIndex = parseInt(btn.getAttribute('data-project'));
      openProjectModal(projectIndex);
    });
  });

  // Project card click handlers
  document.querySelectorAll('.project-card').forEach((card) => {
    card.addEventListener('click', () => {
      const projectIndex = parseInt(card.getAttribute('data-project'));
      openProjectModal(projectIndex);
    });
  });
  
  // Start typewriter effect
  typewriterEffect();
  
  // Initialize animations
  initializeAnimations();
});

// Mobile Navigation Toggle
if (navToggle) {
  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });
}

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
  });
});

// Smooth Scrolling for Navigation Links
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = link.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    
    if (targetSection) {
      const offsetTop = targetSection.offsetTop - 70; // Account for fixed navbar
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  });
});

// Smooth scrolling for hero buttons
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');
    if (href.startsWith('#') && href !== '#') {
      e.preventDefault();
      const targetSection = document.querySelector(href);
      
      if (targetSection) {
        const offsetTop = targetSection.offsetTop - 70;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    }
  });
});

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (navbar) {
    if (window.scrollY > 50) {
      navbar.style.background = 'rgba(19, 52, 59, 0.98)';
    } else {
      navbar.style.background = 'rgba(19, 52, 59, 0.95)';
    }
  }
});

// Keyboard navigation for gallery
document.addEventListener('keydown', (e) => {
  if (!modal.classList.contains('hidden')) {
    if (e.key === 'ArrowLeft' && currentImageIndex > 0) {
      updateMainImage(currentImageIndex - 1);
    } else if (e.key === 'ArrowRight' && currentImageIndex < currentProjectImages.length - 1) {
      updateMainImage(currentImageIndex + 1);
    } else if (e.key === 'Escape') {
      closeProjectModal();
    }
  }
});

// Modal close event listeners
if (modalClose) {
  modalClose.addEventListener('click', closeProjectModal);
}
if (modalOverlay) {
  modalOverlay.addEventListener('click', closeProjectModal);
}

// Prevent modal close when clicking inside modal content
const modalContent = document.querySelector('.modal-content');
if (modalContent) {
  modalContent.addEventListener('click', (e) => {
    e.stopPropagation();
  });
}

// Contact Form Handling
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    
    // Basic validation
    if (!name || !email || !message) {
      alert('Please fill in all fields.');
      return;
    }
    
    if (!isValidEmail(email)) {
      alert('Please enter a valid email address.');
      return;
    }
    
    // Simulate form submission
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
      alert('Thank you for your message! I\'ll get back to you soon.');
      contactForm.reset();
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }, 1500);
  });
}

// Email validation helper
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Intersection Observer for scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Active navigation link highlighting
function updateActiveNavLink() {
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');
  
  let currentSection = '';
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    const sectionHeight = section.clientHeight;
    
    if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
      currentSection = section.getAttribute('id');
    }
  });
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${currentSection}`) {
      link.classList.add('active');
    }
  });
}

// Add active link styling
const style = document.createElement('style');
style.textContent = `
  .nav-link.active {
    color: var(--color-primary) !important;
    position: relative;
  }
  
  .nav-link.active::after {
    content: '';
    position: absolute;
    bottom: -5px;
    left: 0;
    right: 0;
    height: 2px;
    background: var(--color-primary);
    border-radius: 1px;
  }
`;
document.head.appendChild(style);

// Smooth reveal animations for cards
const animateOnScroll = () => {
  const cards = document.querySelectorAll('.project-card, .skill-category, .education-item');
  
  cards.forEach(card => {
    const cardTop = card.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    
    if (cardTop < windowHeight * 0.8) {
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }
  });
};

// Initialize animations
function initializeAnimations() {
  const sections = document.querySelectorAll('section');
  sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
  });
  
  const cards = document.querySelectorAll('.project-card, .skill-category, .education-item');
  cards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  });
}

// Download resume functionality
document.querySelectorAll('a[href="#contact"]').forEach(link => {
  if (link.textContent.includes('Download Resume')) {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      // In a real application, you would have a PDF file to download
      alert('Resume download would be available in a production environment. Please contact me for a copy!');
    });
  }
});

// Performance optimization: Debounce scroll events
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Apply debouncing to scroll events
const debouncedScrollHandler = debounce(() => {
  updateActiveNavLink();
  animateOnScroll();
}, 10);

window.addEventListener('scroll', debouncedScrollHandler);
window.addEventListener('load', updateActiveNavLink);

// Image preloading for better performance
function preloadImages() {
  projectsData.forEach(project => {
    project.images.forEach(image => {
      const img = new Image();
      img.src = image.url;
    });
  });
}

// Preload images after page load
window.addEventListener('load', preloadImages);