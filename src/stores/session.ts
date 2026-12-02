// Survives lock screen, sleep and restart (Desktop unmounts, this module does not).
export const session: {
  desktop: any | null;
  geo: Record<string, { width: number; height: number; x: number; y: number }>;
  pendingSafari: string;
  pendingBear: string;
  live: Record<string, boolean>;
} = { desktop: null, geo: {}, pendingSafari: "", pendingBear: "", live: {} };
