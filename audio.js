/**
 * audio.js
 * Trilingual Pronunciation Engine (English / Cantonese 廣東話 / Mandarin 普通話)
 * powered by Web Speech API, plus playful Web Audio API sound effects for kids!
 */
(function () {
  class KidAudioEngine {
    constructor() {
      this.synth = window.speechSynthesis || null;
      this.voices = [];
      this.sfxEnabled = true;
      this.speechRate = 0.92; // Slightly gentler speed for kids
      this.currentLang = "zh-HK";
      this.audioCtx = null;

      if (this.synth) {
        const load = () => {
          this.voices = this.synth.getVoices() || [];
        };
        load();
        if (this.synth.onvoiceschanged !== undefined) {
          this.synth.onvoiceschanged = load;
        }
      }
    }

    ensureAudioCtx() {
      if (!this.audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (Ctx) this.audioCtx = new Ctx();
      }
      if (this.audioCtx && this.audioCtx.state === "suspended") {
        this.audioCtx.resume().catch(() => {});
      }
      return this.audioCtx;
    }

    // Playful zero-asset Web Audio API sound effects
    playSfx(type) {
      if (!this.sfxEnabled) return;
      const ctx = this.ensureAudioCtx();
      if (!ctx) return;

      const now = ctx.currentTime;
      const playTone = (freq, start, dur, wave = "sine", vol = 0.14) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = wave;
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.exponentialRampToValueAtTime(vol, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + dur + 0.02);
      };

      if (type === "pop") {
        playTone(520, now, 0.09, "sine", 0.12);
        playTone(760, now + 0.04, 0.10, "triangle", 0.1);
      } else if (type === "travel") {
        playTone(392, now, 0.12, "triangle", 0.12);
        playTone(523.25, now + 0.09, 0.12, "triangle", 0.12);
        playTone(659.25, now + 0.18, 0.22, "sine", 0.14);
      } else if (type === "correct") {
        playTone(523.25, now, 0.11, "triangle", 0.15);
        playTone(659.25, now + 0.09, 0.11, "triangle", 0.15);
        playTone(783.99, now + 0.18, 0.14, "triangle", 0.15);
        playTone(1046.5, now + 0.28, 0.30, "sine", 0.16);
      } else if (type === "wrong") {
        playTone(330, now, 0.14, "sawtooth", 0.07);
        playTone(260, now + 0.14, 0.22, "sawtooth", 0.07);
      } else if (type === "hint") {
        playTone(698.46, now, 0.12, "sine", 0.12);
        playTone(880, now + 0.11, 0.20, "sine", 0.13);
      } else if (type === "win") {
        const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
        const times = [0, 0.11, 0.22, 0.34, 0.50, 0.62];
        const durs = [0.11, 0.11, 0.12, 0.16, 0.11, 0.42];
        notes.forEach((f, i) => playTone(f, now + times[i], durs[i], "triangle", 0.15));
      }
    }

    pickVoice(langMode) {
      if (!this.voices.length && this.synth) {
        this.voices = this.synth.getVoices() || [];
      }
      const list = this.voices;
      if (!list.length) return { voice: null, exact: false };

      const findBy = (predicates) => {
        for (const fn of predicates) {
          const v = list.find(fn);
          if (v) return v;
        }
        return null;
      };

      if (langMode === "zh-HK") {
        // Cantonese / Hong Kong Chinese priority
        const exact = findBy([
          (v) => /zh[-_]?hk/i.test(v.lang) && /hiugaa|hiumaan|wanlung|tracy|danny|natural|online/i.test(v.name),
          (v) => /zh[-_]?hk/i.test(v.lang),
          (v) => /cantonese|yue|hong kong|粵|廣東/i.test(v.name) || /yue/i.test(v.lang)
        ]);
        if (exact) return { voice: exact, exact: true };
        const fallback = findBy([(v) => /zh[-_]?tw/i.test(v.lang), (v) => /^zh/i.test(v.lang)]);
        return { voice: fallback, exact: false };
      }

      if (langMode === "zh-CN") {
        // Mandarin / Putonghua priority
        const exact = findBy([
          (v) => /zh[-_]?cn/i.test(v.lang) && /xiaoxiao|yunxi|xiaoyi|huihui|yaoyao|natural|online/i.test(v.name),
          (v) => /zh[-_]?cn/i.test(v.lang),
          (v) => /zh[-_]?tw/i.test(v.lang),
          (v) => /^zh/i.test(v.lang)
        ]);
        return { voice: exact, exact: Boolean(exact) };
      }

      // English
      const exact = findBy([
        (v) => /en[-_]?(gb|us)/i.test(v.lang) && /natural|google|sonia|aria|jenny|libby|samantha|zira/i.test(v.name),
        (v) => /en[-_]?gb/i.test(v.lang),
        (v) => /en[-_]?us/i.test(v.lang),
        (v) => /^en/i.test(v.lang)
      ]);
      return { voice: exact, exact: Boolean(exact) };
    }

    stop() {
      if (this.synth) {
        try {
          this.synth.cancel();
        } catch (e) {}
      }
    }

    speak(text, langMode = "zh-HK", callbacks = {}) {
      this.currentLang = langMode;
      if (!this.synth) {
        if (callbacks.onFallback) callbacks.onFallback("你的瀏覽器未支援語音朗讀功能。");
        return false;
      }

      this.stop();
      const utter = new SpeechSynthesisUtterance(text);
      const { voice, exact } = this.pickVoice(langMode);
      if (voice) {
        utter.voice = voice;
        utter.lang = voice.lang;
      } else {
        utter.lang = langMode === "en" ? "en-GB" : langMode;
      }
      utter.rate = this.speechRate;
      utter.pitch = 1.06;

      utter.onstart = () => {
        if (callbacks.onStart) callbacks.onStart({ exact, voiceName: voice ? voice.name : "" });
      };
      utter.onend = () => {
        if (callbacks.onEnd) callbacks.onEnd();
      };
      utter.onerror = () => {
        if (callbacks.onEnd) callbacks.onEnd();
      };

      this.synth.speak(utter);
      return { exact, voiceName: voice ? voice.name : "" };
    }
  }

  window.KidAudioEngine = KidAudioEngine;
})();
