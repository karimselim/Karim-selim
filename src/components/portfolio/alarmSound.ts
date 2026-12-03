// Alarm sounds are synthesised with Web Audio, so the ringtone ships as code instead of a file and
// can loop until Stop. Browsers only start audio from a user gesture, so the context is unlocked on
// the first tap anywhere in the app and reused when the alarm fires later.
let ctx: AudioContext | null = null;
let loop: number | null = null;

export const SOUNDS: { id: string; name: string }[] = [
  { id: "tease", name: "Tease" },
  { id: "radar", name: "Radar" },
  { id: "chime", name: "Chime" }
];

export const soundName = (id: string) => SOUNDS.find((s) => s.id === id)?.name ?? SOUNDS[0].name;

// [frequency, start within the loop, length] in seconds
const PATTERNS: Record<string, { gap: number; notes: [number, number, number][] }> = {
  tease: { gap: 1.6, notes: [[784, 0, 0.16], [1175, 0.18, 0.16], [988, 0.38, 0.16], [1319, 0.56, 0.3]] },
  radar: { gap: 1.2, notes: [[1046, 0, 0.11], [1046, 0.16, 0.11], [1397, 0.32, 0.11], [1046, 0.48, 0.11]] },
  chime: { gap: 2.4, notes: [[659, 0, 0.5], [880, 0.06, 0.5], [1109, 0.12, 0.6]] }
};

const AudioCtor = () => (window as unknown as { AudioContext?: typeof AudioContext; webkitAudioContext?: typeof AudioContext }).AudioContext
  ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

export const primeAlarmAudio = () => {
  try {
    if (!ctx) {
      const C = AudioCtor();
      if (!C) return;
      ctx = new C();
    }
    if (ctx.state === "suspended") void ctx.resume();
  } catch {
    /* no audio in this browser: the alarm still shows on screen */
  }
};

const beep = (f: number, at: number, len: number, vol = 0.22) => {
  if (!ctx) return;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = "triangle";
  o.frequency.value = f;
  g.gain.setValueAtTime(0.0001, at);
  g.gain.exponentialRampToValueAtTime(vol, at + 0.012);
  g.gain.setValueAtTime(vol, at + len - 0.03);
  g.gain.exponentialRampToValueAtTime(0.0001, at + len);
  o.connect(g).connect(ctx.destination);
  o.start(at);
  o.stop(at + len + 0.02);
};

const playOnce = (id: string) => {
  if (!ctx) return;
  const p = PATTERNS[id] ?? PATTERNS.tease;
  const t = ctx.currentTime + 0.05;
  for (const [f, at, len] of p.notes) beep(f, t + at, len);
};

export const startAlarmSound = (id: string) => {
  primeAlarmAudio();
  stopAlarmSound();
  if (!ctx) return;
  playOnce(id);
  loop = window.setInterval(() => playOnce(id), (PATTERNS[id] ?? PATTERNS.tease).gap * 1000);
};

export const stopAlarmSound = () => {
  if (loop !== null) {
    window.clearInterval(loop);
    loop = null;
  }
};

export const previewSound = (id: string) => {
  primeAlarmAudio();
  playOnce(id);
};

// Best a web page can do when the tab is in the background: a system notification, if the browser
// allows notifications for the site. Silently skipped everywhere else.
export const notifyAlarm = (title: string, body: string, id: number) => {
  try {
    if (document.visibilityState !== "hidden") return;
    if (typeof Notification === "undefined" || Notification.permission !== "granted") return;
    const n = new Notification(title, { body, tag: `alarm-${id}`, requireInteraction: true });
    n.onclick = () => {
      window.focus();
      n.close();
    };
  } catch {
    /* notifications are optional */
  }
};

export const askNotifyPermission = () => {
  try {
    if (typeof Notification !== "undefined" && Notification.permission === "default") void Notification.requestPermission();
  } catch {
    /* not supported */
  }
};
