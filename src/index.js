// Emit the two icons referenced by relative URL in site.webmanifest.
import './assets/web-app-manifest-192x192.png';
import './assets/web-app-manifest-512x512.png';
import { startCafeClock } from './modules/cafeClock.mjs';
import './normalize.css';
import './global.css';
import './home.css'; // Pre-load home CSS since it's the default landing page
import homePage, { heroImage } from './modules/home.js';
import contactPage from './modules/contact.js';
import createMenu from './modules/menu.js';

// Track loaded stylesheets to avoid duplicates
const loadedStyles = new Set(['home']); // home.css is already loaded above

// Dynamic CSS loader
async function loadPageStyles(pageName) {
  if (loadedStyles.has(pageName)) return;
  
  try {
    switch(pageName) {
      case 'menu':
        await import('./menu.css');
        break;
      case 'contact':
        await import('./contact.css');
        break;
    }
    loadedStyles.add(pageName);
  } catch (err) {
    console.error(`Failed to load styles for ${pageName}:`, err);
  }
}

// Page management
const pageManager = {
  async init() {
    this.cacheDom();
    this.bindEvents();
    window.loadHome = () => this.loadHome();
    window.loadMenu = () => this.loadMenu();
    window.loadContact = () => this.loadContact();

    // Add the popstate listener
    window.addEventListener('popstate', (event) => this.handlePopState(event));

    // Initial page load based on current URL or default to home
    await this.handleInitialLoad(); // Wait for initial CSS and page load
    this.setupMobileNav(); // Setup mobile nav after initial load
  },

  cacheDom() {
    this.content = document.getElementById('content');
    this.headerBtn = document.querySelector('.header-h1');
    this.navButtons = document.querySelectorAll('.nav-btns');
    this.homeBtn = this.navButtons[0];
    this.menuBtn = this.navButtons[1];
    this.contactBtn = this.navButtons[2];
  },

  bindEvents() {
    // Bindings to use navigation methods that handle history
    this.headerBtn.addEventListener('click', () => this.navigate('home'));
    this.homeBtn.addEventListener('click', () => this.navigate('home'));
    this.menuBtn.addEventListener('click', () => this.navigate('menu'));
    this.contactBtn.addEventListener('click', () => this.navigate('contact'));
  },

  // History Management
  getBasePath() {
    return window.location.pathname.startsWith('/Comfy-Cafe/') ? '/Comfy-Cafe/' : '/';
  },

  async navigate(pageName, initial = false) {
    let pageFunction, navIndex, urlPath;
    const basePath = this.getBasePath();
  
    switch (pageName) {
      case 'menu':
        pageFunction = createMenu;
        navIndex = 1;
        urlPath = `${basePath}?page=menu`;
        break;
      case 'contact':
        pageFunction = contactPage;
        navIndex = 2;
        urlPath = `${basePath}?page=contact`;
        break;
      case 'home':
      default:
        pageFunction = homePage;
        navIndex = 0;
        urlPath = basePath;
        break;
    }

    // Load page-specific styles before navigation
    await loadPageStyles(pageName);

    // Only push state if URL is changing
    if (!initial && window.location.pathname + window.location.search !== urlPath) {
      const state = { page: pageName, navIndex: navIndex };
      history.pushState(state, '', urlPath);
    }

    // Load the actual content
    this.loadPageContent(pageFunction, navIndex);
  },

  // Handles content update
  loadPageContent(pageFunction, navIndex) {
    this.content.textContent = '';
    window.scrollTo(0, 0);
    const page = pageFunction();
    this.content.appendChild(page);
    if (pageFunction === homePage) updateHero();
    this.setActiveNav(navIndex);
  },

  // Loaders
  loadHome() {
    this.navigate('home');
  },
  loadMenu() {
    this.navigate('menu');
  },
  loadContact() {
    this.navigate('contact');
  },

  setActiveNav(index) {
    this.activeNavIndex = index;
    this.navButtons.forEach((btn, i) => {
      btn.classList.toggle('active', i === index);
    });
  },

  // History Management: Handle back/forward button clicks
  handlePopState(event) {
    if (event.state && event.state.page) {
      // Load content based on the state from history
      let pageFunction, navIndex;
      switch (event.state.page) {
        case 'menu':
          pageFunction = createMenu;
          navIndex = 1;
          break;
        case 'contact':
          pageFunction = contactPage;
          navIndex = 2;
          break;
        case 'home':
        default:
          pageFunction = homePage;
          navIndex = 0;
          break;
      }
      // Load content WITHOUT pushing state again
      this.loadPageContent(pageFunction, navIndex);
    } else {
      // Handle cases where state is null (e.g., initial load, manual URL change)
      // Often defaults to loading the home page or parsing the URL path
      this.loadPageContent(homePage, 0);
    }
  },

  // History Management: Handle initial page load
  async handleInitialLoad() {
    // Query URLs survive refreshes on static hosts without route rewrites.
    const url = new URL(window.location.href);
    const requested = url.searchParams.get('page') || url.pathname.slice(this.getBasePath().length);
    const pageName = ['menu', 'contact'].includes(requested) ? requested : 'home';

    // Load the initial page content (await to ensure CSS loads first)
    await this.navigate(pageName, true);

    // Replace the initial history state so 'back' from the first page works correctly
    const initialState = { page: pageName, navIndex: this.activeNavIndex };
    history.replaceState(initialState, '', window.location.href);
  },

  setupMobileNav() {
    const hamburger = document.querySelector('.hamburger-menu');
    const nav = document.querySelector('nav');
    let overlay = document.querySelector('.mobile-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.classList.add('mobile-overlay');
      document.body.appendChild(overlay);
    }

    hamburger.classList.remove('active');
    nav.classList.remove('active');
    overlay.classList.remove('active');

    const toggleMenu = () => {
      hamburger.classList.toggle('active');
      nav.classList.toggle('active');
      overlay.classList.toggle('active');
      const isOpen = nav.classList.contains('active');
      hamburger.setAttribute('aria-expanded', String(isOpen));
      hamburger.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
      document.body.style.overflow = isOpen ? 'hidden' : '';
    };

    hamburger.onclick = toggleMenu;
    overlay.onclick = toggleMenu;

    this.navButtons.forEach(button => {
      const originalClickHandler = button.onclick; // Capture potential existing handler
      button.onclick = (e) => {
        if (nav.classList.contains('active')) {
          toggleMenu(); // Close menu if open
        }
        if (originalClickHandler) {
           originalClickHandler.call(button, e);
        }
      };
    });
  }
};

const favicon = document.querySelector('link[rel="icon"]');
const icons = {
  morning: require('./assets/morning.png'),
  afternoon: require('./assets/afternoon.png'),
  evening: require('./assets/evening.png'),
};
const badge = document.createElement('img');
badge.alt = '';
badge.loading = 'lazy';
badge.width = badge.height = 56;
document.querySelector('.footer-content').prepend(badge);

let currentPeriod;

// Assigning srcset even to a detached image starts a download.
function updateHero() {
  if (heroImage.dataset.period === currentPeriod) return;
  heroImage.dataset.period = currentPeriod;
  const images = document.getElementById('lead-images').content;
  heroImage.srcset = images.querySelector(`[data-period="${currentPeriod}"]`).srcset;
}

startCafeClock(period => {
  if (currentPeriod === period) return;
  currentPeriod = period;
  if (heroImage.isConnected) updateHero();
  badge.src = require(`./assets/paris/${period}.png`);
  const icon = icons[period];
  if (favicon.getAttribute('href') !== icon) favicon.href = icon;
});

// Initialize the application
(async () => {
  await pageManager.init();
})();
