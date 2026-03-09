const quotes = [
    { text: "The mind is everything. What you think, you become.", author: "Buddha" },
    { text: "In the middle of difficulty lies opportunity.", author: "Albert Einstein" },
    { text: "Peace comes from within. Do not seek it without.", author: "Buddha" },
    { text: "The present moment is the only moment available to us, and it is the door to all moments.", author: "Thich Nhat Hanh" },
    { text: "Quiet the mind, and the soul will speak.", author: "Ma Jaya Sati Bhagavati" },
    { text: "Almost everything will work again if you unplug it for a few minutes, including you.", author: "Anne Lamott" },
    { text: "Your calm mind is the ultimate weapon against your challenges.", author: "Bryant McGill" },
    { text: "Feelings come and go like clouds in a windy sky. Conscious breathing is my anchor.", author: "Thich Nhat Hanh" },
    { text: "The greatest weapon against stress is our ability to choose one thought over another.", author: "William James" },
    { text: "Meditation is not about stopping thoughts, but recognizing that we are more than our thoughts.", author: "Arianna Huffington" },
];

function getDailyQuote() {
    const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
    return quotes[dayOfYear % quotes.length];
}

function createParticles() {
    let html = '';
    for (let i = 0; i < 30; i++) {
        const left = Math.random() * 100;
        const delay = Math.random() * 15;
        const duration = 10 + Math.random() * 15;
        const size = 2 + Math.random() * 4;
        html += `<div class="hero__particle" style="
      left: ${left}%;
      bottom: -10px;
      width: ${size}px;
      height: ${size}px;
      animation-delay: ${delay}s;
      animation-duration: ${duration}s;
      opacity: 0;
    "></div>`;
    }
    return html;
}

export function renderHome() {
    const container = document.createElement('div');
    container.className = 'page-enter';

    const quote = getDailyQuote();

    container.innerHTML = `
    <!-- Hero -->
    <section class="hero">
      <div class="hero__particles">${createParticles()}</div>
      <div class="hero__orb hero__orb--1"></div>
      <div class="hero__orb hero__orb--2"></div>
      <div class="hero__orb hero__orb--3"></div>
      <div class="hero__content">
        <span class="hero__tagline">✨ Your Daily Mindfulness Practice</span>
        <h1 class="hero__title">
          Find Your <span class="gradient-text">Inner Peace</span>
        </h1>
        <p class="hero__subtitle">
          Transform your mind with guided meditation, breathing exercises, and calming soundscapes — designed to bring serenity into your everyday life.
        </p>
        <div class="hero__actions">
          <button class="btn-primary" id="hero-start-btn">
            🧘 Start Meditating
          </button>
          <button class="btn-secondary" id="hero-breathe-btn">
            🌬️ Breathing Exercises
          </button>
        </div>
      </div>
    </section>

    <!-- Features -->
    <section class="features">
      <div class="container">
        <div class="features__header">
          <span class="features__label">Features</span>
          <h2 class="features__title">Everything You Need to <span class="gradient-text">Meditate</span></h2>
          <p class="features__subtitle">Powerful tools designed for your mindfulness journey</p>
        </div>
        <div class="features__grid">
          <div class="glass-card feature-card" data-navigate="/timer">
            <div class="feature-card__icon feature-card__icon--timer">⏱️</div>
            <h3 class="feature-card__title">Meditation Timer</h3>
            <p class="feature-card__desc">Set your meditation duration with a beautiful circular timer. Track your progress with ambient sounds.</p>
          </div>
          <div class="glass-card feature-card" data-navigate="/breathe">
            <div class="feature-card__icon feature-card__icon--breathe">🌬️</div>
            <h3 class="feature-card__title">Breathing Exercises</h3>
            <p class="feature-card__desc">Follow guided breathing patterns with calming animations. Choose from Box Breathing, 4-7-8, and more.</p>
          </div>
          <div class="glass-card feature-card" data-navigate="/timer">
            <div class="feature-card__icon feature-card__icon--sounds">🎵</div>
            <h3 class="feature-card__title">Sound Mixer</h3>
            <p class="feature-card__desc">Mix ambient sounds like rain, ocean waves, forest sounds, and crackling fire to create your perfect atmosphere.</p>
          </div>
          <div class="glass-card feature-card" data-navigate="/stats">
            <div class="feature-card__icon feature-card__icon--stats">📊</div>
            <h3 class="feature-card__title">Progress Tracking</h3>
            <p class="feature-card__desc">Track your meditation streaks, total sessions, and minutes. Stay motivated with visual progress charts.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Daily Quote -->
    <section class="daily-quote">
      <div class="daily-quote__orb"></div>
      <div class="container">
        <div class="daily-quote__content">
          <div class="daily-quote__icon">❝</div>
          <p class="daily-quote__text">${quote.text}</p>
          <p class="daily-quote__author">— ${quote.author}</p>
        </div>
      </div>
    </section>

    <!-- Categories -->
    <section class="categories">
      <div class="container">
        <div class="categories__header">
          <span class="categories__label">Explore</span>
          <h2 class="categories__title">Meditation <span class="gradient-text">Categories</span></h2>
        </div>
        <div class="categories__grid">
          <div class="category-card category-card--focus" data-navigate="/timer">
            <span class="category-card__emoji">🎯</span>
            <span class="category-card__name">Focus</span>
            <span class="category-card__sessions">Sharpen your concentration</span>
          </div>
          <div class="category-card category-card--sleep" data-navigate="/timer">
            <span class="category-card__emoji">🌙</span>
            <span class="category-card__name">Sleep</span>
            <span class="category-card__sessions">Drift into restful slumber</span>
          </div>
          <div class="category-card category-card--stress" data-navigate="/breathe">
            <span class="category-card__emoji">🍃</span>
            <span class="category-card__name">Stress Relief</span>
            <span class="category-card__sessions">Release tension and worry</span>
          </div>
          <div class="category-card category-card--morning" data-navigate="/timer">
            <span class="category-card__emoji">🌅</span>
            <span class="category-card__name">Morning</span>
            <span class="category-card__sessions">Start your day refreshed</span>
          </div>
          <div class="category-card category-card--anxiety" data-navigate="/breathe">
            <span class="category-card__emoji">💜</span>
            <span class="category-card__name">Anxiety</span>
            <span class="category-card__sessions">Find calm in the storm</span>
          </div>
          <div class="category-card category-card--self" data-navigate="/timer">
            <span class="category-card__emoji">✨</span>
            <span class="category-card__name">Self Love</span>
            <span class="category-card__sessions">Nurture your inner self</span>
          </div>
        </div>
      </div>
    </section>
  `;

    // Attach click handlers
    setTimeout(() => {
        document.getElementById('hero-start-btn')?.addEventListener('click', () => {
            window.location.hash = '/timer';
        });
        document.getElementById('hero-breathe-btn')?.addEventListener('click', () => {
            window.location.hash = '/breathe';
        });
        container.querySelectorAll('[data-navigate]').forEach(el => {
            el.addEventListener('click', () => {
                window.location.hash = el.dataset.navigate;
            });
        });
    }, 0);

    return container;
}
