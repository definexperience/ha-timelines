/** Timeline data as stored by the integration (times in ms on the 100 ms grid). */

export type ActionConfig = Record<string, unknown>;
export type TriggerConfig = Record<string, unknown>;

export interface Cue {
  id: string;
  name: string;
  start_ms: number;
  duration_ms?: number;
  action: ActionConfig | ActionConfig[];
  end_action?: ActionConfig | ActionConfig[];
  enabled: boolean;
}

export interface Lane {
  id: string;
  name: string;
  muted: boolean;
  offset_ms?: number;
  cues: Cue[];
}

export interface Marker {
  id: string;
  name: string;
  at_ms: number;
}

/** A cue on the game clock: fires when remaining_ms of game time is left. */
export interface ClockCue {
  id: string;
  name: string;
  remaining_ms: number;
  action: ActionConfig | ActionConfig[];
  enabled: boolean;
}

export interface Gate {
  id: string;
  name: string;
  at_ms: number;
  triggers: TriggerConfig[];
  timeout_ms?: number;
  on_timeout: "continue" | "stop" | "jump";
  timeout_marker?: string;
}

export interface Settings {
  loop: { enabled: boolean; count: number | null; start_ms?: number | null; end_ms?: number | null };
  reset: { mode: "lane" | "restore"; actions: ActionConfig[] };
  game_clock_ms: number | null;
  on_restart: "stopped" | "resume" | "paused";
  seek_chase: boolean;
}

export interface Timeline {
  id: string;
  name: string;
  duration_ms: number;
  lanes: Lane[];
  gates: Gate[];
  markers: Marker[];
  clock_cues: ClockCue[];
  settings: Settings;
}

export const GRID_MS = 100;

export const toList = <T>(v: T | T[] | undefined | null): T[] => (v == null ? [] : Array.isArray(v) ? v : [v]);

export const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** Round to the snap step, never finer than the 100 ms grid. */
export const snapMs = (ms: number, stepMs: number) => {
  const step = Math.max(GRID_MS, stepMs);
  return Math.round(ms / step) * step;
};

export const newId = (prefix: string, taken: Iterable<string>) => {
  const used = new Set(taken);
  let i = 1;
  while (used.has(`${prefix}_${i}`)) i++;
  return `${prefix}_${i}`;
};

export const allIds = (t: Timeline): string[] => [
  ...t.lanes.map((l) => l.id),
  ...t.lanes.flatMap((l) => l.cues.map((c) => c.id)),
  ...t.gates.map((g) => g.id),
  ...(t.markers ?? []).map((m) => m.id),
  ...(t.clock_cues ?? []).map((c) => c.id),
];

export const fmt = (ms: number, tenths = true) => {
  const s = Math.max(0, ms) / 1000;
  const m = Math.floor(s / 60);
  const rest = s - m * 60;
  return `${m}:${tenths ? rest.toFixed(1).padStart(4, "0") : String(Math.floor(rest)).padStart(2, "0")}`;
};

/** A short line describing a cue's first action, for the cue block. */
export const describeAction = (a: ActionConfig | ActionConfig[] | undefined): string => {
  const first = toList(a)[0];
  if (!first) return "No action yet";
  const service = (first.action ?? first.service) as string | undefined;
  const target = (first.target as Record<string, unknown> | undefined)?.entity_id ?? first.entity_id;
  if (service) return target ? `${service} → ${toList(target as string | string[]).join(", ")}` : service;
  if (first.event) return `event ${first.event}`;
  if (first.delay) return "delay";
  return Object.keys(first)[0] ?? "action";
};

/** Game time left in seconds, counted down locally between state updates while running. */
export const gameLeft = (e: { attributes: Record<string, any>; last_updated?: string } | undefined): number | null => {
  const left = e?.attributes.game_clock_remaining;
  if (left == null) return null;
  if (e!.attributes.timeline_state !== "playing") return left;
  const since = (Date.now() - new Date(e!.last_updated ?? Date.now()).getTime()) / 1000;
  return Math.max(0, left - since);
};

/** Seconds left before the waiting gate times out (counted down locally), or null. */
export const gateLeft = (e: { attributes: Record<string, any>; last_updated?: string } | undefined): number | null => {
  const left = e?.attributes.gate_timeout_remaining;
  if (left == null) return null;
  if (e!.attributes.timeline_state !== "playing") return left;
  const since = (Date.now() - new Date(e!.last_updated ?? Date.now()).getTime()) / 1000;
  return Math.max(0, left - since);
};

/** "0:42", rounded up so it reaches 0:00 exactly when the gate times out. */
export const countdown = (seconds: number) => {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

/** What a gate does when its timeout runs out, in a few words. */
export const timeoutThen = (attrs: Record<string, any>) =>
  attrs.gate_on_timeout === "jump"
    ? `jumps to ${attrs.gate_timeout_marker ?? "a marker"}`
    : attrs.gate_on_timeout === "stop"
      ? "stops the show"
      : "continues";
