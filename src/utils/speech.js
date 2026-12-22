import * as Speech from 'expo-speech';
import { Platform } from 'react-native';

let cachedVoices = [];
let indianEnVoiceId = null;
let marathiVoiceId = null;

// Search for the best voice identifier
const findBestVoice = (voices = [], langCode = 'en') => {
  if (!voices || voices.length === 0) return null;

  if (langCode === 'mr' || langCode === 'mr-IN') {
    // 1. Marathi
    let v = voices.find((x) => {
      const l = (x.language || x.lang || '').toLowerCase().replace('_', '-');
      const n = (x.name || '').toLowerCase();
      return l === 'mr-in' || l.startsWith('mr') || n.includes('marathi');
    });
    if (v) return v.identifier || v.voiceURI || v.name;
    // 2. Lekha (macOS Indic)
    v = voices.find((x) => (x.name || '').toLowerCase().includes('lekha'));
    if (v) return v.identifier || v.voiceURI || v.name;
    // 3. Hindi fallback
    v = voices.find((x) => {
      const l = (x.language || x.lang || '').toLowerCase().replace('_', '-');
      const n = (x.name || '').toLowerCase();
      return l === 'hi-in' || l.startsWith('hi') || n.includes('hindi');
    });
    return v ? (v.identifier || v.voiceURI || v.name) : null;
  }

  // English (Indian accent)
  // 1. Rishi (macOS native en-IN)
  let v = voices.find((x) => (x.name || '').toLowerCase().includes('rishi'));
  if (v) return v.identifier || v.voiceURI || v.name;
  // 2. Veena
  v = voices.find((x) => (x.name || '').toLowerCase().includes('veena'));
  if (v) return v.identifier || v.voiceURI || v.name;
  // 3. Any en-IN language code
  v = voices.find((x) => {
    const l = (x.language || x.lang || '').toLowerCase().replace('_', '-');
    return l === 'en-in' || l.startsWith('en-in');
  });
  if (v) return v.identifier || v.voiceURI || v.name;
  // 4. Any voice with India in the name
  v = voices.find((x) => {
    const n = (x.name || '').toLowerCase();
    return n.includes('india') || n.includes('indian');
  });
  return v ? (v.identifier || v.voiceURI || v.name) : null;
};

// Query available voices
const initVoices = async () => {
  try {
    const voices = await Speech.getAvailableVoicesAsync();
    if (voices && voices.length > 0) {
      cachedVoices = voices;
      indianEnVoiceId = findBestVoice(voices, 'en');
      marathiVoiceId = findBestVoice(voices, 'mr');
    }
  } catch (e) {}
};

// Initialize immediately
initVoices();

// On web, if voices load asynchronously
if (Platform.OS === 'web' && typeof window !== 'undefined' && window.speechSynthesis) {
  window.speechSynthesis.onvoiceschanged = () => {
    initVoices();
  };
}

/**
 * Speaks text using authentic Indian English ('en-IN') or Marathi ('mr-IN') accent
 * @param {string} text - text to speak
 * @param {string} language - 'en' (defaults to en-IN) or 'mr' (mr-IN)
 * @param {Function} onDone - callback invoked when speech ends
 */
export const speakText = (text, language = 'en', onDone = null) => {
  if (!text) {
    if (onDone) onDone();
    return;
  }

  try {
    Speech.stop();

    // On web, unpause if Chrome's speech synthesizer was paused
    if (Platform.OS === 'web' && typeof window !== 'undefined' && window.speechSynthesis) {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
    }

    const isMarathi = language === 'mr' || language === 'mr-IN';
    const langCode = isMarathi ? 'mr-IN' : 'en-IN';
    const voiceId = isMarathi ? marathiVoiceId : indianEnVoiceId;

    const options = {
      language: langCode,
      pitch: 1.05,
      rate: 0.88,
      onDone: () => {
        if (onDone) onDone();
      },
      onError: () => {
        if (onDone) onDone();
      },
    };

    if (voiceId) {
      options.voice = voiceId;
    }

    Speech.speak(String(text), options);
  } catch (err) {
    console.warn('Speech error:', err);
    if (onDone) onDone();
  }
};

/**
 * Reads number spellings letter-by-letter, then word, then digit:
 * e.g. "T, H, R, E, E ... Three, 3"
 */
export const speakSpelling = (number, word, onDone = null) => {
  const cleanWord = (word || String(number))
    .replace(/\n/g, ' ')
    .replace(/-/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  // Spell out letter-by-letter clearly: "T, H, R, E, E"
  const letters = cleanWord
    .toUpperCase()
    .replace(/[^A-Z ]/g, '')
    .split('')
    .map((c) => (c === ' ' ? '...' : c))
    .join(', ');

  // Spelling + Number (No repetition!): e.g. "T, H, R, E, E ... 3" (spells out, then says Three!)
  const text = `${letters} ... ${number}`;
  speakText(text, 'en', onDone);
};

export const stopSpeech = () => {
  try {
    Speech.stop();
  } catch (e) {}
};
