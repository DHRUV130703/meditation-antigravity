import './style.css';
import { createRouter } from './router.js';
import { renderHome } from './pages/home.js';
import { renderTimer } from './pages/timer.js';
import { renderBreathe } from './pages/breathe.js';
import { renderStats } from './pages/stats.js';

// Build the navbar
function createNavbar() {
    const nav = document.createElement('nav');
    nav.className = 'navbar';
    nav.id = 'main-nav';
    nav.innerHTML = `
    <div class="container">
      <div class="navbar__logo" id="nav-logo">
        <span class="navbar__logo-icon">🧘</span>
        <span class="gradient-text">Serenity</span>
      </div>
      <div class="navbar__links" id="nav-links">
        <button class="navbar__link active" data-route="/">Home</button>
        <button class="navbar__link" data-route="/timer">Timer</button>
        <button class="navbar__link" data-route="/breathe">Breathe</button>
        <button class="navbar__link" data-route="/stats">Stats</button>
      </div>
      <button class="navbar__mobile-toggle" id="nav-toggle" aria-label="Toggle menu">
        <span></span><span></span><span></span>
      </button>
    </div>
  `;
    return nav;
}

// Build the footer
function createFooter() {
    const footer = document.createElement('footer');
    footer.className = 'footer';
    footer.innerHTML = `
    <div class="container">
      <div class="footer__brand">
        <span>🧘</span>
        <span class="gradient-text">Serenity</span>
      </div>
      <span class="footer__copy">© ${new Date().getFullYear()} Serenity. All rights reserved.</span>
      <span class="footer__made-with">Made with 💜 for mindfulness</span>
    </div>
  `;
    return footer;
}

// Initialize app
function init() {
    const app = document.getElementById('app');

    // Inject navbar (outside of router-managed area)
    const navbar = createNavbar();
    document.body.prepend(navbar);

    // Inject footer
    const footer = createFooter();
    document.body.appendChild(footer);

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    });

    // Mobile toggle
    document.getElementById('nav-toggle').addEventListener('click', () => {
        document.getElementById('nav-links').classList.toggle('open');
    });

    // Nav link clicks
    navbar.querySelectorAll('.navbar__link').forEach(link => {
        link.addEventListener('click', () => {
            window.location.hash = link.dataset.route;
            document.getElementById('nav-links').classList.remove('open');
        });
    });

    // Logo click -> home
    document.getElementById('nav-logo').addEventListener('click', () => {
        window.location.hash = '/';
    });

    // Set up routes
    createRouter({
        '/': renderHome,
        '/timer': renderTimer,
        '/breathe': renderBreathe,
        '/stats': renderStats,
    });
}

init();
