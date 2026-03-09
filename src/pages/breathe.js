const TECHNIQUES = {
    box: {
        name: 'Box Breathing',
        desc: '4-4-4-4 pattern',
        phases: [
            { label: 'Inhale', duration: 4, anim: 'inhale' },
            { label: 'Hold', duration: 4, anim: 'hold' },
            { label: 'Exhale', duration: 4, anim: 'exhale' },
            { label: 'Hold', duration: 4, anim: 'hold' },
        ]
    },
    relax478: {
        name: '4-7-8 Breathing',
        desc: 'Calming technique',
        phases: [
            { label: 'Inhale', duration: 4, anim: 'inhale' },
            { label: 'Hold', duration: 7, anim: 'hold' },
            { label: 'Exhale', duration: 8, anim: 'exhale' },
        ]
    },
    calm: {
        name: 'Calm Breathing',
        desc: '5-5 simple rhythm',
        phases: [
            { label: 'Inhale', duration: 5, anim: 'inhale' },
            { label: 'Exhale', duration: 5, anim: 'exhale' },
        ]
    },
};

let currentTechnique = 'box';
let isRunning = false;
let phaseIndex = 0;
let phaseTimeRemaining = 0;
let cycleCount = 0;
let breatheInterval = null;

export function renderBreathe() {
    // Reset state
    clearInterval(breatheInterval);
    breatheInterval = null;
    isRunning = false;
    phaseIndex = 0;
    cycleCount = 0;

    const container = document.createElement('div');
    container.className = 'page-enter';

    const techBtns = Object.entries(TECHNIQUES).map(([key, tech]) => `
    <button class="breathe__tech-btn ${key === currentTechnique ? 'active' : ''}" data-tech="${key}">
      ${tech.name}
    </button>
  `).join('');

    const tech = TECHNIQUES[currentTechnique];

    container.innerHTML = `
    <div class="breathe-page">
      <div class="timer-page__orb timer-page__orb--1"></div>
      <div class="timer-page__orb timer-page__orb--2"></div>

      <div class="breathe__header">
        <h1 class="breathe__title">Breathing <span class="gradient-text">Exercise</span></h1>
        <p class="breathe__subtitle">Follow the circle and breathe with the rhythm</p>
      </div>

      <div class="breathe__techniques">
        ${techBtns}
      </div>

      <div class="breathe__circle-container">
        <div class="breathe__circle-outer"></div>
        <div class="breathe__circle" id="breathe-circle">
          <span class="breathe__instruction" id="breathe-instruction">Ready</span>
          <span class="breathe__counter" id="breathe-counter"></span>
        </div>
      </div>

      <div class="breathe__controls">
        <button class="timer__play-btn" id="breathe-play" style="background: linear-gradient(135deg, #38bdf8, #7c5bf5);">▶</button>
        <button class="timer__reset-btn" id="breathe-reset">↺</button>
      </div>

      <div class="breathe__phase-info">
        <div class="breathe__phase-dots" id="breathe-dots">
          ${tech.phases.map((_, i) => `<div class="breathe__phase-dot ${i === 0 ? 'active' : ''}"></div>`).join('')}
        </div>
        <div class="breathe__cycle-count" id="breathe-cycles">Cycles: 0</div>
      </div>
    </div>
  `;

    setTimeout(() => {
        const circle = document.getElementById('breathe-circle');
        const instruction = document.getElementById('breathe-instruction');
        const counter = document.getElementById('breathe-counter');
        const playBtn = document.getElementById('breathe-play');
        const resetBtn = document.getElementById('breathe-reset');
        const dotsContainer = document.getElementById('breathe-dots');
        const cyclesDisplay = document.getElementById('breathe-cycles');

        function updateDots() {
            const dots = dotsContainer.querySelectorAll('.breathe__phase-dot');
            dots.forEach((dot, i) => dot.classList.toggle('active', i === phaseIndex));
        }

        function startPhase() {
            const tech = TECHNIQUES[currentTechnique];
            const phase = tech.phases[phaseIndex];
            phaseTimeRemaining = phase.duration;

            instruction.textContent = phase.label;
            counter.textContent = phaseTimeRemaining;

            // Apply animation
            circle.className = 'breathe__circle';
            void circle.offsetWidth; // Force reflow
            circle.classList.add(phase.anim);
            circle.style.animationDuration = phase.duration + 's';

            updateDots();
        }

        function tick() {
            phaseTimeRemaining--;
            counter.textContent = phaseTimeRemaining > 0 ? phaseTimeRemaining : '';

            if (phaseTimeRemaining <= 0) {
                const tech = TECHNIQUES[currentTechnique];
                phaseIndex++;
                if (phaseIndex >= tech.phases.length) {
                    phaseIndex = 0;
                    cycleCount++;
                    cyclesDisplay.textContent = `Cycles: ${cycleCount}`;
                }
                startPhase();
            }
        }

        function start() {
            isRunning = true;
            playBtn.textContent = '⏸';
            startPhase();
            breatheInterval = setInterval(tick, 1000);
        }

        function pause() {
            isRunning = false;
            clearInterval(breatheInterval);
            breatheInterval = null;
            playBtn.textContent = '▶';
            instruction.textContent = 'Paused';
        }

        function reset() {
            clearInterval(breatheInterval);
            breatheInterval = null;
            isRunning = false;
            phaseIndex = 0;
            cycleCount = 0;
            playBtn.textContent = '▶';
            instruction.textContent = 'Ready';
            counter.textContent = '';
            cyclesDisplay.textContent = 'Cycles: 0';
            circle.className = 'breathe__circle';
            updateDots();
        }

        playBtn.addEventListener('click', () => {
            isRunning ? pause() : start();
        });

        resetBtn.addEventListener('click', reset);

        // Technique selector
        container.querySelectorAll('.breathe__tech-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                if (isRunning) pause();
                container.querySelectorAll('.breathe__tech-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                currentTechnique = btn.dataset.tech;
                phaseIndex = 0;
                cycleCount = 0;

                // Rebuild dots
                const tech = TECHNIQUES[currentTechnique];
                dotsContainer.innerHTML = tech.phases.map((_, i) => `<div class="breathe__phase-dot ${i === 0 ? 'active' : ''}"></div>`).join('');

                instruction.textContent = 'Ready';
                counter.textContent = '';
                cyclesDisplay.textContent = 'Cycles: 0';
                circle.className = 'breathe__circle';
            });
        });
    }, 0);

    return container;
}

// Cleanup
window.addEventListener('hashchange', () => {
    if (breatheInterval) {
        clearInterval(breatheInterval);
        breatheInterval = null;
    }
});
