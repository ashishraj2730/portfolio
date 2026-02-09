// JavaScript Document
// TemplateMo 600 Prism Flux - https://templatemo.com/tm-600-prism-flux

// 1. DATA SECTION
const portfolioData = [
    {
        id: 1,
        title: 'To-Do List',
        description: 'A sleek and functional task management app to organize your daily activities.',
        tech: ['JavaScript', 'HTML', 'CSS'],
        url: 'https://to-do-app-eight-gray.vercel.app/'
    },
    {
    id: 2,
    title: 'SentinelCheck',
    description: 'A cybersecurity tool that analyzes credential vulnerability by cross-referencing 12B+ leaked records using SHA-1 K-Anonymity protocols. Features real-time breach mapping, entropy scoring, and heuristic URL threat analysis.',
    tech: ['React', 'JavaScript', 'SHA-1 Hashing', 'Security APIs'],

      url: 'https://breach-pulse.vercel.app/'

    },
       {
       id: 3,
      title: 'Movie Booking System',
       description: 'Frontend movie ticket booking application with authentication, movie listings, show-time selection, and booking confirmation using LocalStorage.',
       tech: ['ReactJS', 'JavaScript', 'CSS', 'LocalStorage'],
       url: 'https://movie-booking-lemon-six.vercel.app/login'

    },

       {
      id: 4,
      title: 'Live Weather Dashboard',
      description: 'Real-time weather application with geo-location support and dynamic search recommendations using Open-Meteo API.',
       tech: ['JavaScript', 'Open-Meteo API', 'CSS', 'HTML'],
        url: 'https://weatherdashboard-eta.vercel.app/'
    }
];

const skillsData = [
    { name: 'React.js', icon: '⚛️', level: 95, category: 'frontend' },
    { name: 'Node.js', icon: '🟢', level: 90, category: 'backend' },
    { name: 'JavaScript', icon: '💛', level: 92, category: 'frontend' },
    { name: 'Python', icon: '🐍', level: 93, category: 'backend' },
    { name: 'MongoDB', icon: '🍃', level: 90, category: 'backend' }
];

// 2. UTILITY FUNCTIONS
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    const header = document.getElementById('header');
    if (section) {
        const headerHeight = header.offsetHeight;
        window.scrollTo({
            top: section.offsetTop - headerHeight,
            behavior: 'smooth'
        });
    }
}

function initParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;
    for (let i = 0; i < 15; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 20 + 's';
        particlesContainer.appendChild(particle);
    }
}

// 3. CAROUSEL LOGIC
let currentIndex = 0;
const carousel = document.getElementById('carousel');
const indicatorsContainer = document.getElementById('indicators');

function createCarouselItem(data, index) {
    const item = document.createElement('div');
    item.className = 'carousel-item';
    item.dataset.index = index;

    const techBadges = data.tech.map(tech => `<span class="tech-badge">${tech}</span>`).join('');

    // YAHAN FIX HAI: Explore button ko window.open pe set kar diya
    item.innerHTML = `
        <div class="card" 
             onclick="window.open('${data.url}', '_blank')" 
             style="display: flex; flex-direction: column; justify-content: center; align-items: center; min-height: 400px; text-align: center; cursor: pointer; position: relative; z-index: 1000; background: rgba(255,255,255,0.05); border-radius: 20px; border: 1px solid rgba(255,255,255,0.1);">
            <div class="card-number">0${data.id}</div>
            <h3 class="card-title" style="font-size: 2.2rem; margin: 20px 0; color: #fff;">${data.title}</h3>
            <p class="card-description" style="padding: 0 20px;">${data.description}</p>
            <div class="card-tech" style="margin-top: 20px;">${techBadges}</div>
            <button class="card-cta" style="margin-top: 30px; pointer-events: none;">View Project</button>
        </div>
    `;
    return item;
}

function initCarousel() {
    if (!carousel || !indicatorsContainer) return;
    carousel.innerHTML = '';
    indicatorsContainer.innerHTML = '';
    portfolioData.forEach((data, index) => {
        carousel.appendChild(createCarouselItem(data, index));
        const indicator = document.createElement('div');
        indicator.className = 'indicator';
        if (index === 0) indicator.classList.add('active');
        indicator.addEventListener('click', () => goToSlide(index));
        indicatorsContainer.appendChild(indicator);
    });
    updateCarousel();
}

function updateCarousel() {
    const items = document.querySelectorAll('.carousel-item');
    const indicators = document.querySelectorAll('.indicator');
    const isMobile = window.innerWidth <= 768;

    items.forEach((item, index) => {
        let offset = index - currentIndex;
        if (offset > portfolioData.length / 2) offset -= portfolioData.length;
        else if (offset < -portfolioData.length / 2) offset += portfolioData.length;

        const absOffset = Math.abs(offset);
        const sign = offset < 0 ? -1 : 1;
        item.style.transition = 'all 0.8s cubic-bezier(0.4, 0.0, 0.2, 1)';

        if (absOffset === 0) {
            item.style.transform = 'translate(-50%, -50%) scale(1)';
            item.style.opacity = '1';
            item.style.zIndex = '100';
            item.style.pointerEvents = 'auto';
        } else {
            const translateX = sign * (isMobile ? 260 : 380) * absOffset;
            item.style.transform = `translate(-50%, -50%) translateX(${translateX}px) scale(0.7) rotateY(${-sign * 35}deg)`;
            item.style.opacity = '0.3';
            item.style.zIndex = '10';
            item.style.pointerEvents = 'none';
        }
    });
    indicators.forEach((ind, i) => ind.classList.toggle('active', i === currentIndex));
}

function nextSlide() { currentIndex = (currentIndex + 1) % portfolioData.length; updateCarousel(); }
function prevSlide() { currentIndex = (currentIndex - 1 + portfolioData.length) % portfolioData.length; updateCarousel(); }
function goToSlide(index) { currentIndex = index; updateCarousel(); }

// 4. INITIALIZATION & EVENTS
function initSkillsGrid() {
    const skillsGrid = document.getElementById('skillsGrid');
    if (!skillsGrid) return;
    skillsGrid.innerHTML = '';
    skillsData.forEach((skill) => {
        const hex = document.createElement('div');
        hex.className = 'skill-hexagon';
        hex.innerHTML = `<div class="hexagon-inner"><div class="hexagon-content"><div>${skill.icon}</div><div style="font-size: 0.8rem;">${skill.name}</div></div></div>`;
        skillsGrid.appendChild(hex);
    });
}

window.addEventListener('load', () => {
    initCarousel();
    initSkillsGrid();
    initParticles();
    document.getElementById('loader')?.classList.add('hidden');
});

document.getElementById('nextBtn')?.addEventListener('click', nextSlide);
document.getElementById('prevBtn')?.addEventListener('click', prevSlide);
setInterval(nextSlide, 5000);
window.addEventListener('resize', updateCarousel);