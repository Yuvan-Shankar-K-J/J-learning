import { useAppStore } from './store';

// Advanced High-Fidelity Japanese Speech & Audio Engine
// Delivers a calm, clear native Japanese woman's voice at a learner-friendly relaxed pace

let cachedFemaleVoice: SpeechSynthesisVoice | null = null;
let activeAudioElement: HTMLAudioElement | null = null;

/**
 * Checks whether audio is currently muted across store or local preferences
 */
export function isAudioMuted(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const storeSound = useAppStore.getState().soundEnabled;
    if (storeSound === false) return true;
    const localMuted = localStorage.getItem('nihongo_audio_muted') === 'true';
    if (localMuted) return true;
  } catch {}
  return false;
}

/**
 * Immediately silences all active speech, TTS stream, and Web Speech API audio
 */
export function stopAllAudio() {
  if (activeAudioElement) {
    try {
      activeAudioElement.pause();
      activeAudioElement.currentTime = 0;
      activeAudioElement.src = '';
    } catch {}
    activeAudioElement = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {}
  }
}

/**
 * Explicitly sets mute state and updates store + localStorage
 */
export function setAudioMuted(muted: boolean) {
  try {
    if (typeof window !== 'undefined') {
      localStorage.setItem('nihongo_audio_muted', muted ? 'true' : 'false');
    }
  } catch {}
  useAppStore.getState().setSoundEnabled(!muted);
  if (muted) {
    stopAllAudio();
  }
}

/**
 * Toggles audio mute state, stopping playback if muting
 */
export function toggleAudioMute(): boolean {
  const nextMuted = !isAudioMuted();
  setAudioMuted(nextMuted);
  return nextMuted;
}

// Pre-load and cache voices for Web Speech fallback if browser supports it
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  const loadVoices = () => {
    try {
      const voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) {
        cachedFemaleVoice = findBestJapaneseFemaleVoice(voices);
      }
    } catch (e) {
      console.warn('Failed to pre-cache speech voices', e);
    }
  };

  loadVoices();
  if (window.speechSynthesis.onvoiceschanged !== undefined) {
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }
}

/**
 * Discovers the highest quality native Japanese female voice available on the OS / browser.
 */
function findBestJapaneseFemaleVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  const jaVoices = voices.filter(v => 
    v.lang.toLowerCase().startsWith('ja') || 
    v.lang.includes('JP') || 
    v.name.toLowerCase().includes('japanese') ||
    v.name.includes('日本語')
  );

  if (jaVoices.length === 0) return null;

  // Filter out male voices to ensure a woman's voice
  const maleKeywords = ['otoya', 'keita', 'daichi', 'naoki', 'hattori', 'ichiro', 'male'];
  const nonMaleJaVoices = jaVoices.filter(v => 
    !maleKeywords.some(mk => v.name.toLowerCase().includes(mk))
  );

  const candidateVoices = nonMaleJaVoices.length > 0 ? nonMaleJaVoices : jaVoices;

  const priorityFemaleNames = [
    'kyoko',            // macOS / iOS standard native Japanese woman
    'nanami',           // Windows / Edge Natural neural female
    'ayumi',            // Windows / Microsoft female
    'haruka',           // Windows Japanese female
    'sayaka',           // Windows Japanese female
    'google 日本語',     // Chrome / Android high-fidelity female
    'siri',             // Apple female Siri
    'mizuki',
    'mei',
    'hikari',
    'female'
  ];

  for (const name of priorityFemaleNames) {
    const found = candidateVoices.find(v => v.name.toLowerCase().includes(name));
    if (found) return found;
  }

  return candidateVoices[0] || null;
}

/**
 * Strips English annotations, pronunciation romaji parentheticals, and bracket tags
 * so the audio engine pronounces pure native Japanese without spelling out Latin letters.
 */
export function cleanJapaneseText(raw: string): string {
  if (!raw) return '';
  return raw
    // Remove English in parentheses e.g. "は (wa)", "起きる (to wake up)"
    .replace(/\([a-zA-Z0-9\s.,'’"~〜\/-]+\)/g, '')
    // Remove English in brackets e.g. "[Speaker]", "[Action]"
    .replace(/\[[a-zA-Z0-9\s.,'’"~〜\/-]+\]/g, '')
    // Remove standalone English prefixes
    .replace(/^[a-zA-Z\s.,'’"~〜\/-]+[:：]/, '')
    .trim();
}

/**
 * Universal Native Japanese Audio Player
 * 
 * 1. Primary Engine: Dedicated /api/tts streaming crystal-clear native Japanese female voice
 * 2. Playback speed: 0.80 (relaxed, clear, slow learner pace)
 * 3. Fallback Engine: Synchronous Web Speech API with native female voice prioritization
 */
export function playJapaneseAudio(text: string, options?: { rate?: number; pitch?: number }) {
  if (typeof window === 'undefined') return;
  if (isAudioMuted()) {
    stopAllAudio();
    return;
  }

  const clean = cleanJapaneseText(text) || text;
  if (!clean.trim()) return;

  const targetRate = options?.rate ?? 0.80; // Slower pace for crisp learner clarity
  const targetPitch = options?.pitch ?? 1.18; // Warm feminine pitch

  try {
    // 1. Stop any currently playing audio stream immediately
    if (activeAudioElement) {
      activeAudioElement.pause();
      activeAudioElement.currentTime = 0;
      activeAudioElement.src = '';
    }

    // 2. Play high-fidelity studio native Japanese female stream from /api/tts
    const encoded = encodeURIComponent(clean.slice(0, 180));
    const audioUrl = `/api/tts?text=${encoded}`;
    const audio = new Audio(audioUrl);
    audio.playbackRate = Math.max(0.70, Math.min(1.0, targetRate));
    activeAudioElement = audio;

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise.catch((err: any) => {
        if (err?.name === 'AbortError') return; // Normal when another audio clip is started
        if (isAudioMuted()) return;
        console.warn('Audio playback from /api/tts interrupted or blocked, falling back to Web Speech API', err);
        playWithWebSpeech(clean, targetRate, targetPitch);
      });
    }
  } catch (e) {
    if (!isAudioMuted()) {
      playWithWebSpeech(clean, targetRate, targetPitch);
    }
  }
}

/**
 * Web Speech API Fallback
 * Dispatched synchronously within the user gesture to avoid browser autoplay blocks
 */
function playWithWebSpeech(cleanText: string, rate: number = 0.80, pitch: number = 1.18) {
  try {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (isAudioMuted()) {
      window.speechSynthesis?.cancel();
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'ja-JP';
    utterance.rate = rate;
    utterance.pitch = pitch;
    utterance.volume = 1.0;

    let voice = cachedFemaleVoice;
    if (!voice) {
      const voices = window.speechSynthesis.getVoices();
      voice = findBestJapaneseFemaleVoice(voices);
      if (voice) cachedFemaleVoice = voice;
    }

    if (voice) {
      utterance.voice = voice;
    }

    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }

    window.speechSynthesis.speak(utterance);
  } catch (err) {
    console.warn('Web Speech API fallback encountered error:', err);
  }
}
