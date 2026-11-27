// Speech Recognition, Text-to-Speech, and Audio Chime Utilities for Bill Bole

// Synthesize pleasant sound effects with Web Audio API (no external file dependencies)
class SoundPlayer {
  constructor() {
    this.ctx = null;
  }

  init() {
    if (!this.ctx && typeof window !== "undefined") {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        this.ctx = new AudioContext();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  playMicStart() {
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(523.25, now); // C5
      osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.12); // G5

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.15, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.23);
    } catch {
      // Audio autoplay restriction silent fail
    }
  }

  playMicStop() {
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(659.25, now); // E5
      osc.frequency.exponentialRampToValueAtTime(440.0, now + 0.14); // A4

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.12, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.2);
    } catch {
      // Silent fail
    }
  }

  playSuccess() {
    try {
      this.init();
      if (!this.ctx) return;
      const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
      notes.forEach((freq, i) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const start = this.ctx.currentTime + i * 0.1;

        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, start);

        gain.gain.setValueAtTime(0.001, start);
        gain.gain.linearRampToValueAtTime(0.18, start + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.35);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(start);
        osc.stop(start + 0.4);
      });
    } catch {
      // Silent fail
    }
  }

  playAlert() {
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = "square";
      osc.frequency.setValueAtTime(400, now);
      osc.frequency.setValueAtTime(300, now + 0.1);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.08, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.26);
    } catch {
      // Silent fail
    }
  }
}

export const soundEffects = new SoundPlayer();

// Text-to-Speech Engine with Indian Voice Preference
export class SpeechSynthesizer {
  constructor() {
    this.speechSynthesis = typeof window !== "undefined" ? window.speechSynthesis : null;
    this.voices = [];
    this.rate = 0.95; // slightly slower for elderly/rural clarity
    this.pitch = 1.0;
    this.volume = 1.0;
    this.isMuted = false;

    if (this.speechSynthesis) {
      this.loadVoices();
      if (this.speechSynthesis.onvoiceschanged !== undefined) {
        this.speechSynthesis.onvoiceschanged = () => this.loadVoices();
      }
    }
  }

  loadVoices() {
    if (!this.speechSynthesis) return;
    this.voices = this.speechSynthesis.getVoices() || [];
  }

  getBestVoice(lang = "hi") {
    if (!this.voices || this.voices.length === 0) {
      this.loadVoices();
    }

    if (lang === "hi" || lang === "hinglish") {
      // Look for Hindi voice first
      const hindiVoice = this.voices.find(v => v.lang && (v.lang.startsWith("hi") || v.lang.includes("hi-IN")));
      if (hindiVoice) return hindiVoice;

      // Indian English voice fallback
      const inEnglishVoice = this.voices.find(v => v.lang && (v.lang === "en-IN" || v.lang.includes("India")));
      if (inEnglishVoice) return inEnglishVoice;
    }

    // Default English or system default
    const englishVoice = this.voices.find(v => v.lang && v.lang.startsWith("en"));
    return englishVoice || this.voices[0] || null;
  }

  speak(text, { lang = "hinglish", onStart, onEnd, onError, rate = null } = {}) {
    if (!this.speechSynthesis || this.isMuted) {
      if (onEnd) setTimeout(onEnd, 300);
      return;
    }

    // Cancel any ongoing speech
    this.stop();

    const utterance = new SpeechSynthesisUtterance(text);
    const chosenVoice = this.getBestVoice(lang);
    if (chosenVoice) {
      utterance.voice = chosenVoice;
    }

    utterance.lang = lang === "hi" ? "hi-IN" : (lang === "en" ? "en-IN" : "hi-IN");
    utterance.rate = rate !== null ? rate : this.rate;
    utterance.pitch = this.pitch;
    utterance.volume = this.volume;

    utterance.onstart = () => {
      if (onStart) onStart();
    };

    utterance.onend = () => {
      if (onEnd) onEnd();
    };

    utterance.onerror = (err) => {
      console.warn("Speech synthesis error:", err);
      if (onError) onError(err);
      if (onEnd) onEnd();
    };

    try {
      this.speechSynthesis.speak(utterance);
    } catch (e) {
      console.warn("Speech synthesis invoke failed", e);
      if (onEnd) onEnd();
    }
  }

  stop() {
    if (this.speechSynthesis) {
      this.speechSynthesis.cancel();
    }
  }

  setRate(newRate) {
    this.rate = newRate;
  }

  setMuted(muted) {
    this.isMuted = muted;
    if (muted) this.stop();
  }
}

export const speechSynthesizer = new SpeechSynthesizer();

// Speech Recognition helper
export function createSpeechRecognizer({ onResult, onInterim, onStart, onEnd, onError, lang = "hi-IN" }) {
  if (typeof window === "undefined") return null;

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    return null;
  }

  const recognition = new SpeechRecognition();
  recognition.continuous = false;
  recognition.interimResults = true;
  recognition.lang = lang;
  recognition.maxAlternatives = 1;

  recognition.onstart = () => {
    soundEffects.playMicStart();
    if (onStart) onStart();
  };

  recognition.onresult = (event) => {
    let interimTranscript = "";
    let finalTranscript = "";

    for (let i = event.resultIndex; i < event.results.length; ++i) {
      const transcript = event.results[i][0].transcript;
      if (event.results[i].isFinal) {
        finalTranscript += transcript;
      } else {
        interimTranscript += transcript;
      }
    }

    if (interimTranscript && onInterim) {
      onInterim(interimTranscript);
    }

    if (finalTranscript && onResult) {
      onResult(finalTranscript.trim());
    }
  };

  recognition.onerror = (event) => {
    console.warn("Speech recognition error:", event.error);
    if (event.error !== "no-speech") {
      soundEffects.playAlert();
    }
    if (onError) onError(event.error);
  };

  recognition.onend = () => {
    soundEffects.playMicStop();
    if (onEnd) onEnd();
  };

  return recognition;
}

