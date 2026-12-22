import { Platform } from 'react-native';
import { speakText } from './speech';

// Web Audio API synthesizer for instant, lag-free candy crush / bubble pop sounds
let audioCtx = null;

function getAudioContext() {
  if (Platform.OS === 'web' && typeof window !== 'undefined') {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass && !audioCtx) {
      audioCtx = new AudioContextClass();
    }
  }
  return audioCtx;
}

/**
 * Plays a cheerful cartoon "Pop!" sound (like Candy Crush / Bubble Pop)
 * @param {number} index - step index (1, 2, 3...) to slightly raise the musical pitch
 */
export function playPopSound(index = 1) {
  try {
    const ctx = getAudioContext();
    if (ctx) {
      if (ctx.state === 'suspended') {
        ctx.resume();
      }
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      // Pitch rises slightly with each counted item for musical satisfaction (like Candy Crush)
      const baseFreq = 480 + (index % 10) * 45;

      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseFreq, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.35, ctx.currentTime + 0.09);

      gain.gain.setValueAtTime(0.4, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.09);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.095);
    }
  } catch (e) {
    // Graceful fallback
  }

  // Also chirp the count number aloud in a cheerful, energetic tone
  try {
    speakText(String(index), 'en');
  } catch (e) {
    // ignore
  }
}

/**
 * Plays a sweet success jingle when round finishes
 */
export function playSuccessChime() {
  try {
    const ctx = getAudioContext();
    if (ctx) {
      if (ctx.state === 'suspended') {
        ctx.resume();
      }
      const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const startTime = ctx.currentTime + idx * 0.08;

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, startTime);

        gain.gain.setValueAtTime(0.25, startTime);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.25);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(startTime);
        osc.stop(startTime + 0.26);
      });
    }
  } catch (e) {
    // ignore
  }
}

