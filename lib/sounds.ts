/* Web Audio API — micro-interaction sounds (no files, all synthesized) */

let ctx: AudioContext | null = null;

function getCtx() {
  if (!ctx) ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
  return ctx;
}

function play(freq: number, type: OscillatorType, duration: number, gain = 0.08) {
  try {
    const ac = getCtx();
    const osc = ac.createOscillator();
    const vol = ac.createGain();
    osc.connect(vol);
    vol.connect(ac.destination);
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ac.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.6, ac.currentTime + duration);
    vol.gain.setValueAtTime(gain, ac.currentTime);
    vol.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + duration);
    osc.start();
    osc.stop(ac.currentTime + duration);
  } catch {}
}

export const sounds = {
  /** Tab switch — soft click */
  tab: () => play(880, "sine", 0.08, 0.05),
  /** Card hover — whisper tick */
  hover: () => play(1200, "sine", 0.05, 0.03),
  /** Copy success — ascending chime */
  copy: () => {
    play(523, "sine", 0.12, 0.07);
    setTimeout(() => play(659, "sine", 0.12, 0.07), 80);
    setTimeout(() => play(784, "sine", 0.15, 0.07), 160);
  },
  /** Mark complete — satisfying resolve */
  complete: () => {
    play(392, "sine", 0.15, 0.08);
    setTimeout(() => play(523, "sine", 0.15, 0.08), 100);
    setTimeout(() => play(659, "sine", 0.2, 0.08), 200);
    setTimeout(() => play(784, "sine", 0.25, 0.08), 300);
  },
  /** Script open — soft pop */
  pop: () => play(660, "triangle", 0.07, 0.04),
};
