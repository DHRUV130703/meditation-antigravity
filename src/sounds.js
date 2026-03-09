// Ambient sound engine using Web Audio API
const sounds = {
    rain: { emoji: '🌧️', label: 'Rain', freq: null },
    ocean: { emoji: '🌊', label: 'Ocean', freq: null },
    forest: { emoji: '🌲', label: 'Forest', freq: null },
    fire: { emoji: '🔥', label: 'Fire', freq: null },
    wind: { emoji: '💨', label: 'Wind', freq: null },
};

let audioCtx = null;
const activeNodes = {};

function getAudioContext() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    return audioCtx;
}

// Generate noise-based ambient sounds
function createNoiseSource(type) {
    const ctx = getAudioContext();
    const bufferSize = 2 * ctx.sampleRate;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    // Generate noise
    for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
    }

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;

    const gainNode = ctx.createGain();
    gainNode.gain.value = 0.15;

    const filter = ctx.createBiquadFilter();

    switch (type) {
        case 'rain':
            filter.type = 'bandpass';
            filter.frequency.value = 3000;
            filter.Q.value = 0.5;
            break;
        case 'ocean':
            filter.type = 'lowpass';
            filter.frequency.value = 400;
            filter.Q.value = 1;
            // Add an LFO for wave-like effect
            const lfo = ctx.createOscillator();
            const lfoGain = ctx.createGain();
            lfo.frequency.value = 0.1;
            lfoGain.gain.value = 200;
            lfo.connect(lfoGain);
            lfoGain.connect(filter.frequency);
            lfo.start();
            break;
        case 'forest':
            filter.type = 'bandpass';
            filter.frequency.value = 1500;
            filter.Q.value = 2;
            gainNode.gain.value = 0.08;
            break;
        case 'fire':
            filter.type = 'lowpass';
            filter.frequency.value = 800;
            filter.Q.value = 0.7;
            gainNode.gain.value = 0.12;
            break;
        case 'wind':
            filter.type = 'lowpass';
            filter.frequency.value = 600;
            filter.Q.value = 0.3;
            gainNode.gain.value = 0.1;
            // Gentle LFO for wind gusts
            const windLfo = ctx.createOscillator();
            const windLfoGain = ctx.createGain();
            windLfo.frequency.value = 0.15;
            windLfoGain.gain.value = 0.06;
            windLfo.connect(windLfoGain);
            windLfoGain.connect(gainNode.gain);
            windLfo.start();
            break;
    }

    source.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);

    return { source, gainNode, filter };
}

export function toggleSound(type) {
    if (activeNodes[type]) {
        stopSound(type);
        return false;
    } else {
        startSound(type);
        return true;
    }
}

function startSound(type) {
    const nodes = createNoiseSource(type);
    nodes.source.start();
    activeNodes[type] = nodes;
}

function stopSound(type) {
    if (activeNodes[type]) {
        const { source, gainNode } = activeNodes[type];
        gainNode.gain.linearRampToValueAtTime(0, getAudioContext().currentTime + 0.5);
        setTimeout(() => {
            try { source.stop(); } catch (e) { /* ignore */ }
        }, 600);
        delete activeNodes[type];
    }
}

export function setVolume(type, volume) {
    if (activeNodes[type]) {
        activeNodes[type].gainNode.gain.linearRampToValueAtTime(
            volume * 0.3,
            getAudioContext().currentTime + 0.1
        );
    }
}

export function stopAll() {
    Object.keys(activeNodes).forEach(stopSound);
}

export function isPlaying(type) {
    return !!activeNodes[type];
}

export function getSoundTypes() {
    return Object.entries(sounds).map(([key, val]) => ({
        id: key,
        ...val
    }));
}
