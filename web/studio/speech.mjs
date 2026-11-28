/**
 * Taiwan Mandarin (zh-TW) Web Speech synthesis and Web Audio timer beep controller.
 */

export function createSpeechController() {
  const synth = window.speechSynthesis;
  let zhVoice = null;

  function initVoices() {
    if (!synth) return;

    function loadVoices() {
      const voices = synth.getVoices();
      zhVoice =
        voices.find(v => v.lang === "zh-TW") ||
        voices.find(v => v.lang.startsWith("zh")) ||
        null;
    }

    loadVoices();
    if (synth.onvoiceschanged !== undefined) {
      synth.onvoiceschanged = loadVoices;
    }
  }

  function speakZh(text, { pitch = 1, rate = 0.88, onEnd, onError } = {}) {
    const status = document.getElementById("studioSpeechStatus");
    if (status) status.hidden = true;

    function failed(reason) {
      if (reason !== "canceled" && reason !== "interrupted" && status) {
        status.textContent =
          "Audio gagal diputar. Periksa suara Mandarin di pengaturan perangkat, lalu coba lagi.";
        status.hidden = false;
      }
      onError?.(reason);
    }

    if (!synth || !window.SpeechSynthesisUtterance) {
      failed("unavailable");
      return;
    }

    synth.cancel();
    const cleanText = String(text ?? "").replace(/[（(].*?[）)]/g, "").trim();
    if (!cleanText) {
      failed("empty");
      return;
    }

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = "zh-TW";
    if (zhVoice) utterance.voice = zhVoice;
    utterance.rate = rate;
    utterance.pitch = pitch;
    utterance.onend = () => onEnd?.();
    utterance.onerror = event => failed(event.error);

    try {
      synth.speak(utterance);
    } catch {
      failed("unavailable");
    }
  }

  function cancel() {
    if (synth) synth.cancel();
  }

  function playBeep() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = "sine";
      osc.frequency.setValueAtTime(600, ctx.currentTime);
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      osc.start();
      osc.stop(ctx.currentTime + 0.3);
    } catch {
      // Ignore Web Audio restriction errors when AudioContext cannot start.
    }
  }

  return { initVoices, speakZh, cancel, playBeep };
}
