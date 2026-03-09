import { getAllStats, getLast7Days, getLast30Days } from '../storage.js';

export function renderStats() {
    const container = document.createElement('div');
    container.className = 'page-enter';

    const stats = getAllStats();
    const last7 = getLast7Days();
    const last30 = getLast30Days();
    const maxMin = Math.max(...last7.map(d => d.minutes), 1);

    const bars = last7.map(d => {
        const height = Math.max((d.minutes / maxMin) * 160, 4);
        return `
      <div class="stats__bar-wrapper">
        <div class="stats__bar" style="height: ${height}px;">
          ${d.minutes > 0 ? `<span class="stats__bar-value">${d.minutes}m</span>` : ''}
        </div>
        <span class="stats__bar-day">${d.day}</span>
      </div>
    `;
    }).join('');

    const streakDays = last30.map(d => {
        const classes = ['stats__streak-day'];
        if (d.completed) classes.push('completed');
        if (d.isToday) classes.push('today');
        return `<div class="${classes.join(' ')}">${d.day}</div>`;
    }).join('');

    container.innerHTML = `
    <div class="stats-page">
      <div class="container">
        <div class="stats__header animate-in">
          <h1 class="stats__title">Your <span class="gradient-text">Progress</span></h1>
          <p class="stats__subtitle">Track your meditation journey</p>
        </div>

        <div class="stats__overview">
          <div class="glass-card stat-card animate-in animate-in-delay-1">
            <div class="stat-card__icon">🧘</div>
            <div class="stat-card__value stat-card__value--purple">${stats.totalSessions}</div>
            <div class="stat-card__label">Total Sessions</div>
          </div>
          <div class="glass-card stat-card animate-in animate-in-delay-2">
            <div class="stat-card__icon">⏳</div>
            <div class="stat-card__value stat-card__value--blue">${stats.totalMinutes}</div>
            <div class="stat-card__label">Total Minutes</div>
          </div>
          <div class="glass-card stat-card animate-in animate-in-delay-3">
            <div class="stat-card__icon">🔥</div>
            <div class="stat-card__value stat-card__value--amber">${stats.currentStreak}</div>
            <div class="stat-card__label">Current Streak</div>
          </div>
          <div class="glass-card stat-card animate-in animate-in-delay-4">
            <div class="stat-card__icon">🏆</div>
            <div class="stat-card__value stat-card__value--green">${stats.longestStreak}</div>
            <div class="stat-card__label">Longest Streak</div>
          </div>
        </div>

        <div class="stats__chart-section">
          <div class="glass-card stats__chart-card">
            <h3 class="stats__chart-title">Last 7 Days</h3>
            <div class="stats__chart">
              ${bars}
            </div>
          </div>
        </div>

        <div class="stats__streak-section">
          <div class="glass-card stats__streak-card">
            <h3 class="stats__streak-title">Last 30 Days</h3>
            <div class="stats__streak-grid">
              ${streakDays}
            </div>
          </div>
        </div>

        ${stats.totalSessions === 0 ? `
          <div style="text-align: center; padding: 2rem; color: var(--text-secondary);">
            <p style="font-size: 48px; margin-bottom: 1rem;">🌱</p>
            <p style="font-size: 1.125rem; margin-bottom: 0.5rem;">No sessions yet</p>
            <p>Start your first meditation to begin tracking your progress!</p>
            <button class="btn-primary" style="margin-top: 1.5rem;" onclick="window.location.hash='/timer'">
              🧘 Start Meditating
            </button>
          </div>
        ` : ''}
      </div>
    </div>
  `;

    return container;
}
