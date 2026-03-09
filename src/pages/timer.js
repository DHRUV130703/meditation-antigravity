import { recordSession } from '../storage.js';
import { toggleSound, isPlaying, setVolume, stopAll, getSoundTypes } from '../sounds.js';

const DURATIONS = [5, 10, 15, 20, 30];
let selectedDuration = 10; // minutes
let timeRemaining = 10 * 60; // seconds
let timerInterval = null;
let isRunning = false;

function formatTime(seconds) {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function getProgress() {
    const total = selectedDuration * 60;
    return 1 - (timeRemaining / total);
}

function showCompletionModal(minutes) {
    const stats = recordSession(minutes);
    const modal = document.createElement('div');
    modal.className = 'completion-modal';
    modal.innerHTML = `
    <div class="glass-card completion-modal__card">
      <div class="completion-modal__emoji">🎉</div>
      <h2 class="completion-modal__title">Session Complete!</h2>
      <p class="completion-modal__message">
        Wonderful! You just completed a ${minutes}-minute meditation session. Keep up the great work on your mindfulness journey.
      </p>
      <div class="completion-modal__stats">
        <div class="completion-modal__stat">
          <div class="completion-modal__stat-value">${stats.totalSessions}</div>
          <div class="completion-modal__stat-label">Total Sessions</div>
        </div>
        <div class="completion-modal__stat">
          <div class="completion-modal__stat-value">${stats.currentStreak}🔥</div>
          <div class="completion-modal__stat-label">Day Streak</div>
        </div>
      </div>
      <button class="btn-primary" id="completion-close">✨ Continue</button>
    </div>
  `;
    document.body.appendChild(modal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal || e.target.id === 'completion-close') {
            modal.remove();
        }
    });
}

export function renderTimer() {
    // Reset state
    clearInterval(timerInterval);
    timerInterval = null;
    isRunning = false;
    timeRemaining = selectedDuration * 60;
    stopAll();

    const container = document.createElement('div');
    container.className = 'page-enter';

    const circumference = 2 * Math.PI * 130;
    const soundBtns = getSoundTypes().map(s => `
    <button class="sound-btn" data-sound="${s.id}" id="sound-${s.id}">
      <span class="sound-btn__icon">${s.emoji}</span>
      <span class="sound-btn__label">${s.label}</span>
      <input type="range" class="sound-btn__volume" min="0" max="100" value="50" data-sound-vol="${s.id}" />
    </button>
  `).join('');

    container.innerHTML = `
    <div class="timer-page">
      <div class="timer-page__orb timer-page__orb--1"></div>
      <div class="timer-page__orb timer-page__orb--2"></div>

      <div class="timer__header">
        <h1 class="timer__title">Meditation <span class="gradient-text">Timer</span></h1>
        <p class="timer__subtitle">Choose your duration and begin your practice</p>
      </div>

      <div class="timer__duration-picker">
        ${DURATIONS.map(d => `
          <button class="timer__duration-btn ${d === selectedDuration ? 'active' : ''}" data-dur="${d}">
            ${d} min
          </button>
        `).join('')}
      </div>

      <div class="timer__ring-container">
        <div class="timer__ring-glow"></div>
        <svg class="timer__ring-svg" viewBox="0 0 280 280">
          <defs>
            <linearGradient id="timerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#7c5bf5" />
              <stop offset="50%" stop-color="#a78bfa" />
              <stop offset="100%" stop-color="#38bdf8" />
            </linearGradient>
          </defs>
          <circle class="timer__ring-bg" cx="140" cy="140" r="130" />
          <circle class="timer__ring-progress" cx="140" cy="140" r="130"
            stroke-dasharray="${circumference}"
            stroke-dashoffset="${circumference}"
            id="timer-progress"
          />
        </svg>
        <div class="timer__time-display">
          <span class="timer__time" id="timer-time">${formatTime(timeRemaining)}</span>
          <span class="timer__label" id="timer-label">Ready</span>
        </div>
      </div>

      <div class="timer__controls">
        <button class="timer__reset-btn" id="timer-reset" title="Reset">↺</button>
        <button class="timer__play-btn" id="timer-play">▶</button>
        <button class="timer__reset-btn" id="timer-skip" title="Skip" style="visibility:hidden">⏭</button>
      </div>

      <div class="sound-mixer">
        <h3 class="sound-mixer__title">Ambient Sounds</h3>
        <div class="sound-mixer__grid">
          ${soundBtns}
        </div>
      </div>
    </div>
  `;

    setTimeout(() => {
        const progressCircle = document.getElementById('timer-progress');
        const timeDisplay = document.getElementById('timer-time');
        const labelDisplay = document.getElementById('timer-label');
        const playBtn = document.getElementById('timer-play');
        const resetBtn = document.getElementById('timer-reset');

        function updateDisplay() {
            timeDisplay.textContent = formatTime(timeRemaining);
            const progress = getProgress();
            const offset = circumference - (progress * circumference);
            progressCircle.setAttribute('stroke-dashoffset', offset);
        }

        function startTimer() {
            if (timeRemaining <= 0) return;
            isRunning = true;
            playBtn.textContent = '⏸';
            labelDisplay.textContent = 'Meditating...';
            timerInterval = setInterval(() => {
                timeRemaining--;
                updateDisplay();
                if (timeRemaining <= 0) {
                    clearInterval(timerInterval);
                    timerInterval = null;
                    isRunning = false;
                    playBtn.textContent = '▶';
                    labelDisplay.textContent = 'Complete ✨';
                    stopAll();
                    showCompletionModal(selectedDuration);
                }
            }, 1000);
        }

        function pauseTimer() {
            isRunning = false;
            clearInterval(timerInterval);
            timerInterval = null;
            playBtn.textContent = '▶';
            labelDisplay.textContent = 'Paused';
        }

        function resetTimer() {
            clearInterval(timerInterval);
            timerInterval = null;
            isRunning = false;
            timeRemaining = selectedDuration * 60;
            playBtn.textContent = '▶';
            labelDisplay.textContent = 'Ready';
            updateDisplay();
        }

        playBtn.addEventListener('click', () => {
            if (isRunning) {
                pauseTimer();
            } else {
                startTimer();
            }
        });

        resetBtn.addEventListener('click', resetTimer);

        // Duration buttons
        container.querySelectorAll('.timer__duration-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                if (isRunning) return;
                container.querySelectorAll('.timer__duration-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                selectedDuration = parseInt(btn.dataset.dur);
                timeRemaining = selectedDuration * 60;
                updateDisplay();
                labelDisplay.textContent = 'Ready';
            });
        });

        // Sound buttons
        container.querySelectorAll('.sound-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                if (e.target.classList.contains('sound-btn__volume')) return;
                const soundId = btn.dataset.sound;
                const active = toggleSound(soundId);
                btn.classList.toggle('active', active);
            });
        });

        container.querySelectorAll('[data-sound-vol]').forEach(slider => {
            slider.addEventListener('input', (e) => {
                const soundId = e.target.dataset.soundVol;
                setVolume(soundId, parseInt(e.target.value) / 100);
            });
        });
    }, 0);

    return container;
}

// Cleanup when navigating away
window.addEventListener('hashchange', () => {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
    stopAll();
});
