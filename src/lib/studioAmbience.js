/**
 * Gentle, non-musical Web Audio ambient studio room tone controller.
 * Starts strictly inside a user gesture, fades smoothly, pauses on media playback
 * or tab hide, and closes all Web Audio resources on unmount.
 */
export function createStudioAmbience() {
  let ctx = null;
  let masterGain = null;
  let isDisposed = false;
  let isPlaying = false;

  const ensureGraph = () => {
    if (isDisposed || typeof window === "undefined") return false;
    if (ctx) return true;

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;

    ctx = new AudioCtx();
    masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    masterGain.connect(ctx.destination);

    // 4-second seamless pink/brownish room noise buffer (non-musical warm bed)
    const sampleRate = ctx.sampleRate;
    const length = sampleRate * 4;
    const buffer = ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);

    let lastOut = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      lastOut = (lastOut + 0.02 * white) / 1.02;
      data[i] = lastOut * 2.2;
    }

    const noiseSource = ctx.createBufferSource();
    noiseSource.buffer = buffer;
    noiseSource.loop = true;

    const highpass = ctx.createBiquadFilter();
    highpass.type = "highpass";
    highpass.frequency.value = 60;

    const lowpass = ctx.createBiquadFilter();
    lowpass.type = "lowpass";
    lowpass.frequency.value = 260;

    const noiseGain = ctx.createGain();
    noiseGain.gain.value = 0.085;

    noiseSource.connect(highpass);
    highpass.connect(lowpass);
    lowpass.connect(noiseGain);
    noiseGain.connect(masterGain);

    noiseSource.start(0);
    return true;
  };

  return {
    async start() {
      if (!ensureGraph() || !ctx || !masterGain || isDisposed) {
        return false;
      }
      try {
        if (ctx.state === "suspended") {
          await ctx.resume();
        }
        if (ctx.state !== "running") {
          return false;
        }
        const now = ctx.currentTime;
        masterGain.gain.cancelScheduledValues(now);
        masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
        masterGain.gain.exponentialRampToValueAtTime(0.075, now + 0.45);
        isPlaying = true;
        return true;
      } catch {
        return false;
      }
    },

    async fadeOut() {
      if (!ctx || !masterGain || isDisposed) {
        isPlaying = false;
        return;
      }
      isPlaying = false;
      const now = ctx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
      masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
      window.setTimeout(() => {
        if (ctx && !isPlaying && !isDisposed && ctx.state === "running") {
          ctx.suspend().catch(() => {});
        }
      }, 300);
    },

    async suspendImmediate() {
      if (!ctx || isDisposed) {
        isPlaying = false;
        return;
      }
      isPlaying = false;
      if (masterGain) {
        const now = ctx.currentTime;
        masterGain.gain.cancelScheduledValues(now);
        masterGain.gain.setValueAtTime(0.0001, now);
      }
      if (ctx.state === "running") {
        await ctx.suspend().catch(() => {});
      }
    },

    isRunning() {
      return Boolean(ctx && ctx.state === "running" && isPlaying);
    },

    destroy() {
      isDisposed = true;
      isPlaying = false;
      if (ctx) {
        ctx.close().catch(() => {});
        ctx = null;
        masterGain = null;
      }
    },
  };
}
