// Storage helper for meditation stats
const STORAGE_KEY = 'serenity_stats';

function getStats() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) return JSON.parse(raw);
    } catch (e) { /* ignore */ }
    return {
        totalSessions: 0,
        totalMinutes: 0,
        currentStreak: 0,
        longestStreak: 0,
        lastSessionDate: null,
        sessions: [] // { date: 'YYYY-MM-DD', minutes: number }
    };
}

function saveStats(stats) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
}

export function recordSession(minutes) {
    const stats = getStats();
    const today = new Date().toISOString().slice(0, 10);

    stats.totalSessions += 1;
    stats.totalMinutes += minutes;

    // Streak logic
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    if (stats.lastSessionDate === today) {
        // Already recorded today, no streak change
    } else if (stats.lastSessionDate === yesterday) {
        stats.currentStreak += 1;
    } else {
        stats.currentStreak = 1;
    }
    stats.longestStreak = Math.max(stats.longestStreak, stats.currentStreak);
    stats.lastSessionDate = today;

    // Add to sessions log
    const existing = stats.sessions.find(s => s.date === today);
    if (existing) {
        existing.minutes += minutes;
    } else {
        stats.sessions.push({ date: today, minutes });
    }

    // Keep only last 90 days of sessions
    const cutoff = new Date(Date.now() - 90 * 86400000).toISOString().slice(0, 10);
    stats.sessions = stats.sessions.filter(s => s.date >= cutoff);

    saveStats(stats);
    return stats;
}

export function getAllStats() {
    return getStats();
}

export function getLast7Days() {
    const stats = getStats();
    const days = [];
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    for (let i = 6; i >= 0; i--) {
        const d = new Date(Date.now() - i * 86400000);
        const dateStr = d.toISOString().slice(0, 10);
        const session = stats.sessions.find(s => s.date === dateStr);
        days.push({
            day: dayNames[d.getDay()],
            date: dateStr,
            minutes: session ? session.minutes : 0,
            isToday: i === 0
        });
    }
    return days;
}

export function getLast30Days() {
    const stats = getStats();
    const days = [];
    for (let i = 29; i >= 0; i--) {
        const d = new Date(Date.now() - i * 86400000);
        const dateStr = d.toISOString().slice(0, 10);
        const session = stats.sessions.find(s => s.date === dateStr);
        days.push({
            date: dateStr,
            day: d.getDate(),
            completed: !!session,
            isToday: i === 0
        });
    }
    return days;
}
