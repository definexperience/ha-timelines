import { LitElement, css, html, nothing } from "lit";
import { customElement, property, query, state } from "lit/decorators.js";
import {
  GRID_MS,
  allIds,
  clamp,
  describeAction,
  fmt,
  countdown,
  gameLeft,
  gateLeft,
  timeoutThen,
  newId,
  snapMs,
  toList,
  type ClockCue,
  type Cue,
  type Gate,
  type Lane,
  type Marker,
  type Timeline,
} from "./model";
import type { HassEntity, HomeAssistant } from "./types";
import "./tl-config-editor";

type Selection =
  | { kind: "cue"; laneId: string; id: string }
  | { kind: "gate"; id: string }
  | { kind: "lane"; id: string }
  | { kind: "marker"; id: string }
  | { kind: "clock"; id: string }
  | null;

type DragKind = "cue" | "gate" | "marker" | "loop-start" | "loop-end";

interface Drag {
  kind: DragKind;
  id: string;
  laneId?: string;
  mode: "move" | "resize";
  startX: number;
  orig: number; // start_ms / at_ms, or duration_ms when resizing
  /** Other selected cues moving along: cue id -> original start. */
  group?: Record<string, number>;
  /** Lane of each moving cue when the drag started (cue id -> lane id). */
  origLanes?: Record<string, string>;
  /** Lane rows on screen when the drag started, top to bottom. */
  laneRows?: { id: string; top: number; bottom: number }[];
  moved: boolean;
}

interface CueRef {
  laneId: string;
  id: string;
}

const LANE_COLORS = ["#f5c451", "#8b9cff", "#4dd0c8", "#e58cf0", "#ff9e7a", "#7fd37f", "#64b5f6", "#f48fb1"];
const LABEL_W = 168;
const SNAPS = [100, 500, 1000];
const VOLUME_ON =
  "M14,3.23V5.29C16.89,6.15 19,8.83 19,12C19,15.17 16.89,17.84 14,18.7V20.77C18,19.86 21,16.28 21,12C21,7.72 18,4.14 14,3.23M16.5,12C16.5,10.23 15.5,8.71 14,7.97V16C15.5,15.29 16.5,13.76 16.5,12M3,9V15H7L12,20V4L7,9H3Z";
const VOLUME_OFF =
  "M12,4L9.91,6.09L12,8.18M4.27,3L3,4.27L7.73,9H3V15H7L12,20V13.27L16.25,17.53C15.58,18.04 14.83,18.46 14,18.7V20.77C15.38,20.45 16.63,19.82 17.68,18.96L19.73,21L21,19.73L12,10.73M19,12C19,12.94 18.8,13.82 18.46,14.64L19.97,16.15C20.62,14.91 21,13.5 21,12C21,7.72 18,4.14 14,3.23V5.29C16.89,6.15 19,8.83 19,12M16.5,12C16.5,10.23 15.5,8.71 14,7.97V10.18L16.45,12.63C16.5,12.43 16.5,12.21 16.5,12Z";

/** The visual editor for one timeline. */
@customElement("timeline-editor")
export class TimelineEditor extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;
  @property() timelineId = "";
  @property({ type: Boolean }) narrow = false;

  @state() private _tl?: Timeline;
  @state() private _sel: Selection = null;
  @state() private _dirty = false;
  @state() private _saving = false;
  @state() private _error = "";
  @state() private _notice = "";
  @state() private _snap = 500;
  @state() private _pxPerSec = 0; // 0 = fit to width
  @state() private _drag: Drag | null = null;
  /** Cues selected together (shift/ctrl-click). The inspector shows _sel. */
  @state() private _multi: CueRef[] = [];
  private _clipboard: { laneId: string; cue: Cue }[] = [];

  @query(".tracks") private _tracksEl?: HTMLElement;

  private _undo: string[] = [];
  private _redo: string[] = [];
  private _ticker?: number;
  private _entityId: string | null = null;
  private _keyHandler = (e: KeyboardEvent) => this._onKey(e);
  private _beforeUnload = (e: BeforeUnloadEvent) => {
    if (this._dirty) e.preventDefault();
  };

  connectedCallback(): void {
    super.connectedCallback();
    window.addEventListener("keydown", this._keyHandler);
    window.addEventListener("beforeunload", this._beforeUnload);
    this._ticker = window.setInterval(() => {
      if (this._entity?.attributes.timeline_state === "playing") this.requestUpdate();
    }, 100);
    void this._load();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    window.removeEventListener("keydown", this._keyHandler);
    window.removeEventListener("beforeunload", this._beforeUnload);
    window.clearInterval(this._ticker);
  }

  /** True when it is fine to leave (no unsaved changes, or the user agreed). */
  public canLeave(): boolean {
    return !this._dirty || confirm("You have unsaved changes. Leave without saving?");
  }

  // ------------------------------------------------------------------ data

  private async _load() {
    if (!this.hass) return;
    try {
      this._tl = await this.hass.callWS<Timeline>({ type: "timelines/get", timeline_id: this.timelineId });
      const list = await this.hass.callWS<{ id: string; entity_id: string | null }[]>({ type: "timelines/list" });
      this._entityId = list.find((t) => t.id === this.timelineId)?.entity_id ?? null;
      this._dirty = false;
      this._undo = [];
      this._redo = [];
    } catch (err) {
      this._error = `Could not open the timeline: ${(err as Error).message ?? err}`;
    }
  }

  private async _save() {
    if (!this.hass || !this._tl) return;
    this._saving = true;
    try {
      this._tl = await this.hass.callWS<Timeline>({ type: "timelines/save", timeline: this._tl });
      this._dirty = false;
      this._error = "";
      this._flash("Saved");
    } catch (err) {
      this._error = `Not saved: ${(err as Error).message ?? err}`;
    } finally {
      this._saving = false;
    }
  }

  private _flash(text: string) {
    this._notice = text;
    window.setTimeout(() => (this._notice === text ? (this._notice = "") : undefined), 1800);
  }

  /** Apply a change with undo support. */
  private _change(mutate: (t: Timeline) => void, recordUndo = true) {
    if (!this._tl) return;
    if (recordUndo) {
      this._undo.push(JSON.stringify(this._tl));
      if (this._undo.length > 100) this._undo.shift();
      this._redo = [];
    }
    const next = structuredClone(this._tl);
    mutate(next);
    this._tl = next;
    this._dirty = true;
  }

  private _undoStep(redo = false) {
    const from = redo ? this._redo : this._undo;
    const to = redo ? this._undo : this._redo;
    const snapshot = from.pop();
    if (!snapshot || !this._tl) return;
    to.push(JSON.stringify(this._tl));
    this._tl = JSON.parse(snapshot);
    this._dirty = true;
    if (this._sel && !this._find(this._sel)) this._sel = null;
  }

  private _onKey(e: KeyboardEvent) {
    const typing = e.composedPath().some(
      (el) => el instanceof HTMLElement && (["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName) || el.isContentEditable),
    );
    const mod = e.ctrlKey || e.metaKey;
    if (mod && e.key.toLowerCase() === "s") {
      e.preventDefault();
      void this._save();
    } else if (!typing && mod && e.key.toLowerCase() === "z") {
      e.preventDefault();
      this._undoStep(e.shiftKey);
    } else if (!typing && mod && e.key.toLowerCase() === "y") {
      e.preventDefault();
      this._undoStep(true);
    } else if (!typing && mod && e.key.toLowerCase() === "c" && this._selectedCues().length) {
      e.preventDefault();
      this._copy();
    } else if (!typing && mod && e.key.toLowerCase() === "v" && this._clipboard.length) {
      e.preventDefault();
      this._paste();
    } else if (!typing && (e.key === "Delete" || e.key === "Backspace") && this._sel) {
      e.preventDefault();
      this._deleteSelected();
    } else if (!typing && e.key === "Escape") {
      this._sel = null;
      this._multi = [];
    }
  }

  // ------------------------------------------------------------- helpers

  private get _entity(): HassEntity | undefined {
    return this._entityId ? this.hass?.states[this._entityId] : undefined;
  }

  private get _pps(): number {
    if (this._pxPerSec) return this._pxPerSec;
    const width = (this._tracksEl?.clientWidth ?? 900) - LABEL_W - 24;
    const secs = (this._tl?.duration_ms ?? 60000) / 1000;
    return clamp(width / secs, 2, 400);
  }

  private _x(ms: number) {
    return (ms / 1000) * this._pps;
  }

  private _positionMs(): number {
    const e = this._entity;
    if (!e) return 0;
    let pos = Number(e.attributes.media_position ?? 0);
    if (e.attributes.timeline_state === "playing" && !e.attributes.waiting && e.attributes.media_position_updated_at) {
      pos += (Date.now() - new Date(e.attributes.media_position_updated_at).getTime()) / 1000;
    }
    return clamp(pos * 1000, 0, Number(e.attributes.media_duration ?? 0) * 1000);
  }

  private _find(sel: Selection): Cue | Gate | Lane | Marker | ClockCue | undefined {
    if (!sel || !this._tl) return undefined;
    if (sel.kind === "gate") return this._tl.gates.find((g) => g.id === sel.id);
    if (sel.kind === "lane") return this._tl.lanes.find((l) => l.id === sel.id);
    if (sel.kind === "marker") return (this._tl.markers ?? []).find((m) => m.id === sel.id);
    if (sel.kind === "clock") return (this._tl.clock_cues ?? []).find((c) => c.id === sel.id);
    return this._tl.lanes.find((l) => l.id === sel.laneId)?.cues.find((c) => c.id === sel.id);
  }

  private _laneOf(t: Timeline, laneId: string) {
    return t.lanes.find((l) => l.id === laneId)!;
  }

  private _ticks(): { ms: number; label: string }[] {
    const dur = this._tl?.duration_ms ?? 0;
    const pps = this._pps;
    const steps = [1, 2, 5, 10, 15, 30, 60, 120, 300, 600, 900, 1800, 3600];
    const step = (steps.find((s) => s * pps >= 70) ?? 3600) * 1000;
    const out = [];
    for (let ms = 0; ms <= dur; ms += step) out.push({ ms, label: fmt(ms, false) });
    return out;
  }

  // ------------------------------------------------------------- editing

  private _addLane() {
    this._change((t) => {
      const id = newId("lane", allIds(t));
      t.lanes.push({ id, name: `Lane ${t.lanes.length + 1}`, muted: false, cues: [] });
      this._sel = { kind: "lane", id };
    });
  }

  private _addCue(laneId: string, atMs?: number) {
    this._change((t) => {
      const lane = this._laneOf(t, laneId);
      const id = newId("cue", allIds(t));
      const start = clamp(snapMs(atMs ?? this._positionMs(), this._snap), 0, t.duration_ms - GRID_MS);
      lane.cues.push({ id, name: `Cue ${lane.cues.length + 1}`, start_ms: start, action: [], enabled: true });
      this._sel = { kind: "cue", laneId, id };
    });
  }

  private _addGate() {
    this._change((t) => {
      const id = newId("gate", allIds(t));
      const at = clamp(snapMs(this._positionMs() || t.duration_ms / 2, this._snap), 0, t.duration_ms - GRID_MS);
      t.gates.push({ id, name: `Gate ${t.gates.length + 1}`, at_ms: at, triggers: [], on_timeout: "continue" });
      this._sel = { kind: "gate", id };
    });
  }

  private _deleteSelected() {
    const sel = this._sel;
    if (!sel) return;
    const many = this._selectedCues();
    if (many.length > 1) {
      this._change((t) => {
        for (const ref of many) {
          const lane = this._laneOf(t, ref.laneId);
          lane.cues = lane.cues.filter((c) => c.id !== ref.id);
        }
      });
      this._sel = null;
      this._multi = [];
      return;
    }
    if (sel.kind === "marker") {
      this._change((t) => {
        t.markers = t.markers.filter((m) => m.id !== sel.id);
        for (const g of t.gates)
          if (g.timeout_marker === sel.id) {
            g.on_timeout = "continue";
            delete g.timeout_marker;
          }
      });
    } else if (sel.kind === "clock") {
      this._change((t) => (t.clock_cues = t.clock_cues.filter((c) => c.id !== sel.id)));
    } else if (sel.kind === "lane") {
      const lane = this._tl?.lanes.find((l) => l.id === sel.id);
      if (lane?.cues.length && !confirm(`Delete lane “${lane.name}” and its ${lane.cues.length} cues?`)) return;
      this._change((t) => (t.lanes = t.lanes.filter((l) => l.id !== sel.id)));
    } else if (sel.kind === "gate") {
      this._change((t) => (t.gates = t.gates.filter((g) => g.id !== sel.id)));
    } else {
      this._change((t) => {
        const lane = this._laneOf(t, sel.laneId);
        lane.cues = lane.cues.filter((c) => c.id !== sel.id);
      });
    }
    this._sel = null;
    this._multi = [];
  }

  /** The selected cues: the multi-selection, or the single selected cue. */
  private _selectedCues(): CueRef[] {
    if (this._multi.length) return this._multi;
    return this._sel?.kind === "cue" ? [{ laneId: this._sel.laneId, id: this._sel.id }] : [];
  }

  private _copy() {
    const t = this._tl!;
    this._clipboard = this._selectedCues()
      .map((r) => ({ laneId: r.laneId, cue: structuredClone(this._laneOf(t, r.laneId).cues.find((c) => c.id === r.id)!) }))
      .filter((x) => x.cue);
    this._flash(`Copied ${this._clipboard.length} cue${this._clipboard.length === 1 ? "" : "s"}`);
  }

  /** Paste at the playhead (or right after the copied cues), keeping their spacing and lanes. */
  private _paste() {
    if (!this._clipboard.length) return;
    const first = Math.min(...this._clipboard.map((x) => x.cue.start_ms));
    const last = Math.max(...this._clipboard.map((x) => x.cue.start_ms + (x.cue.duration_ms ?? 0)));
    const pos = this._positionMs();
    const base = this._entity && this._entity.attributes.timeline_state === "playing" ? snapMs(pos, this._snap) : snapMs(last + 1000, this._snap);
    const added: CueRef[] = [];
    this._change((t) => {
      for (const { laneId, cue } of this._clipboard) {
        const lane = t.lanes.find((l) => l.id === laneId) ?? t.lanes[0];
        if (!lane) return;
        const id = newId("cue", allIds(t));
        const start = clamp(base + (cue.start_ms - first), 0, t.duration_ms - (cue.duration_ms ?? GRID_MS));
        lane.cues.push({ ...structuredClone(cue), id, start_ms: start });
        added.push({ laneId: lane.id, id });
      }
    });
    this._multi = added.length > 1 ? added : [];
    if (added.length) this._sel = { kind: "cue", ...added[0] };
    this._flash(`Pasted ${added.length} cue${added.length === 1 ? "" : "s"}`);
  }

  private _addMarker(atMs?: number) {
    this._change((t) => {
      t.markers ??= [];
      const id = newId("marker", allIds(t));
      const at = clamp(snapMs(atMs ?? this._positionMs(), this._snap), 0, t.duration_ms - GRID_MS);
      t.markers.push({ id, name: `Marker ${t.markers.length + 1}`, at_ms: at });
      this._sel = { kind: "marker", id };
    });
  }

  private _addClockCue() {
    this._change((t) => {
      t.clock_cues ??= [];
      const id = newId("clock", allIds(t));
      const game = t.settings.game_clock_ms ?? 0;
      t.clock_cues.push({ id, name: "Time warning", remaining_ms: Math.min(600000, Math.max(0, game - 1000)), action: [], enabled: true });
      this._sel = { kind: "clock", id };
    });
  }

  private async _seek(ms: number, chase?: boolean) {
    if (!this.hass || !this._entityId) return;
    try {
      await this.hass.callService("timelines", "seek", {
        entity_id: this._entityId,
        position: Math.max(0, ms) / 1000,
        chase: chase ?? this._tl?.settings.seek_chase ?? true,
      });
    } catch (err) {
      this._error = (err as Error).message ?? String(err);
    }
  }

  private _rulerClick(e: MouseEvent) {
    if (this._suppressClick) return;
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    void this._seek(snapMs(((e.clientX - rect.left) / this._pps) * 1000, GRID_MS));
  }

  private _duplicateCue() {
    const sel = this._sel;
    if (sel?.kind !== "cue") return;
    this._change((t) => {
      const lane = this._laneOf(t, sel.laneId);
      const cue = lane.cues.find((c) => c.id === sel.id)!;
      const id = newId("cue", allIds(t));
      const len = cue.duration_ms ?? 1000;
      const start = clamp(cue.start_ms + len, 0, t.duration_ms - (cue.duration_ms ?? GRID_MS));
      lane.cues.push({ ...structuredClone(cue), id, name: `${cue.name} copy`, start_ms: start });
      this._sel = { kind: "cue", laneId: sel.laneId, id };
    });
  }

  private _moveLane(id: string, dir: -1 | 1) {
    this._change((t) => {
      const i = t.lanes.findIndex((l) => l.id === id);
      const j = i + dir;
      if (j < 0 || j >= t.lanes.length) return;
      [t.lanes[i], t.lanes[j]] = [t.lanes[j], t.lanes[i]];
    });
  }

  private _setDuration(ms: number) {
    const dur = clamp(snapMs(ms, GRID_MS), 1000, 24 * 3600 * 1000);
    const t = this._tl!;
    const outside =
      t.lanes.some((l) => l.cues.some((c) => c.start_ms + (c.duration_ms ?? 0) > dur || c.start_ms >= dur)) ||
      t.gates.some((g) => g.at_ms >= dur);
    if (outside && !confirm("Some cues or gates are past the new end. Move them inside?")) return;
    this._change((t) => {
      t.duration_ms = dur;
      for (const l of t.lanes)
        for (const c of l.cues) {
          if (c.duration_ms) c.duration_ms = Math.min(c.duration_ms, dur - GRID_MS);
          c.start_ms = clamp(c.start_ms, 0, dur - (c.duration_ms ?? GRID_MS));
        }
      for (const g of t.gates) g.at_ms = clamp(g.at_ms, 0, dur - GRID_MS);
    });
  }

  // ------------------------------------------------------------ dragging

  private _down(e: PointerEvent, drag: Omit<Drag, "startX" | "moved">) {
    if (e.button !== 0) return;
    e.stopPropagation();
    if (drag.kind === "cue" && drag.mode === "move" && (e.shiftKey || e.ctrlKey || e.metaKey)) {
      // Add to / remove from the multi-selection; no drag.
      const refs = this._selectedCues();
      const has = refs.some((r) => r.id === drag.id);
      const next = has ? refs.filter((r) => r.id !== drag.id) : [...refs, { laneId: drag.laneId!, id: drag.id }];
      this._multi = next.length > 1 ? next : [];
      this._sel = next.length ? { kind: "cue", ...next[next.length - 1] } : null;
      return;
    }
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    if (drag.kind === "cue") {
      const inMulti = this._multi.some((r) => r.id === drag.id);
      if (!inMulti) this._multi = [];
      this._sel = { kind: "cue", laneId: drag.laneId!, id: drag.id };
      if (inMulti && drag.mode === "move") {
        const t = this._tl!;
        drag.group = Object.fromEntries(
          this._multi.map((r) => [r.id, this._laneOf(t, r.laneId).cues.find((c) => c.id === r.id)!.start_ms]),
        );
      }
      if (drag.mode === "move") {
        const refs = drag.group ? this._multi : [{ laneId: drag.laneId!, id: drag.id }];
        drag.origLanes = Object.fromEntries(refs.map((r) => [r.id, r.laneId]));
        drag.laneRows = [...(this.shadowRoot?.querySelectorAll<HTMLElement>(".lane[data-lane]") ?? [])].map((el) => {
          const r = el.getBoundingClientRect();
          return { id: el.dataset.lane!, top: r.top, bottom: r.bottom };
        });
      }
    } else {
      this._multi = [];
      if (drag.kind === "gate") this._sel = { kind: "gate", id: drag.id };
      else if (drag.kind === "marker") this._sel = { kind: "marker", id: drag.id };
      else this._sel = null;
    }
    this._drag = { ...drag, startX: e.clientX, moved: false };
  }

  private _move(e: PointerEvent) {
    const d = this._drag;
    if (!d || !this._tl) return;
    const deltaMs = ((e.clientX - d.startX) / this._pps) * 1000;
    if (!d.moved && Math.abs(e.clientX - d.startX) < 3 && !this._laneShift(d, e.clientY)) return;
    if (!d.moved) {
      this._undo.push(JSON.stringify(this._tl));
      this._redo = [];
      d.moved = true;
    }
    this._change((t) => {
      const dur = t.duration_ms;
      const at = (orig: number) => clamp(snapMs(orig + deltaMs, this._snap), 0, dur - GRID_MS);
      if (d.kind === "gate") {
        t.gates.find((x) => x.id === d.id)!.at_ms = at(d.orig);
        return;
      }
      if (d.kind === "marker") {
        t.markers.find((x) => x.id === d.id)!.at_ms = at(d.orig);
        return;
      }
      if (d.kind === "loop-start" || d.kind === "loop-end") {
        const loop = t.settings.loop;
        const v = clamp(snapMs(d.orig + deltaMs, this._snap), 0, dur);
        if (d.kind === "loop-start") loop.start_ms = Math.min(v, (loop.end_ms ?? dur) - GRID_MS);
        else loop.end_ms = Math.max(v, (loop.start_ms ?? 0) + GRID_MS);
        return;
      }
      if (d.kind === "cue" && d.mode === "move") this._moveToLanes(t, d, this._laneShift(d, e.clientY));
      if (d.group) {
        // Move the whole selection by the same amount, as far as the first/last cue allows.
        const refs = this._multi;
        const cues = refs.map((r) => this._laneOf(t, r.laneId).cues.find((c) => c.id === r.id)!);
        let delta = snapMs(deltaMs, this._snap);
        for (const c of cues) {
          const o = d.group[c.id];
          delta = clamp(delta, -o, dur - (c.duration_ms ?? GRID_MS) - o);
        }
        for (const c of cues) c.start_ms = d.group[c.id] + delta;
        return;
      }
      const c = this._laneOf(t, d.laneId!).cues.find((x) => x.id === d.id)!;
      if (d.mode === "resize") {
        c.duration_ms = clamp(snapMs(d.orig + deltaMs, this._snap), GRID_MS, dur - c.start_ms);
      } else {
        c.start_ms = clamp(snapMs(d.orig + deltaMs, this._snap), 0, dur - (c.duration_ms ?? GRID_MS));
      }
    }, false);
  }

  /** How many lanes up (-) or down (+) the pointer is from where the drag started. */
  private _laneShift(d: Drag, clientY: number): number {
    if (d.kind !== "cue" || d.mode !== "move" || !d.laneRows?.length || !d.origLanes) return 0;
    const rows = d.laneRows;
    let over = rows.findIndex((r) => clientY >= r.top && clientY < r.bottom);
    if (over < 0) over = clientY < rows[0].top ? 0 : rows.length - 1;
    const start = rows.findIndex((r) => r.id === d.origLanes![d.id]);
    return start < 0 ? 0 : over - start;
  }

  /** Put the dragged cue(s) on the lane(s) `shift` rows away from where they started. */
  private _moveToLanes(t: Timeline, d: Drag, shift: number) {
    const order = t.lanes.map((l) => l.id);
    const orig = d.origLanes!;
    const ids = Object.keys(orig);
    // Keep a group together: limit the shift so every cue stays on a lane.
    for (const id of ids) {
      const i = order.indexOf(orig[id]);
      shift = clamp(shift, -i, order.length - 1 - i);
    }
    for (const id of ids) {
      const target = order[order.indexOf(orig[id]) + shift];
      const from = t.lanes.find((l) => l.cues.some((c) => c.id === id));
      if (!from || from.id === target) continue;
      const cue = from.cues.find((c) => c.id === id)!;
      from.cues = from.cues.filter((c) => c.id !== id);
      this._laneOf(t, target).cues.push(cue);
    }
    // Keep the selection pointing at the cues' new lanes.
    const laneOf = (id: string) => t.lanes.find((l) => l.cues.some((c) => c.id === id))!.id;
    if (d.laneId) d.laneId = laneOf(d.id);
    if (this._sel?.kind === "cue") this._sel = { kind: "cue", id: this._sel.id, laneId: laneOf(this._sel.id) };
    if (this._multi.length) this._multi = this._multi.map((r) => ({ id: r.id, laneId: laneOf(r.id) }));
  }

  private _suppressClick = false;

  private _up() {
    if (this._drag?.moved) {
      // The click that ends a drag on the ruler must not also seek.
      this._suppressClick = true;
      window.setTimeout(() => (this._suppressClick = false), 0);
    }
    this._drag = null;
  }

  private _laneDblClick(e: MouseEvent, laneId: string) {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    this._addCue(laneId, ((e.clientX - rect.left) / this._pps) * 1000);
  }

  // ------------------------------------------------------------- service

  private async _call(domain: string, service: string) {
    if (!this.hass || !this._entityId) return;
    if (this._dirty && domain === "media_player" && service === "media_play" && this._entity?.state === "idle") {
      if (!confirm("Play uses the last saved version. Save your changes first?")) return;
      await this._save();
      if (this._dirty) return;
    }
    try {
      await this.hass.callService(domain, service, { entity_id: this._entityId });
    } catch (err) {
      this._error = (err as Error).message ?? String(err);
    }
  }

  private async _testCue(cue: Cue) {
    if (!this.hass) return;
    try {
      await this.hass.callWS({ type: "timelines/test_actions", actions: toList(cue.action) });
      this._flash(`Tested “${cue.name}”`);
    } catch (err) {
      this._error = `Test failed: ${(err as Error).message ?? err}`;
    }
  }

  private _back() {
    this.dispatchEvent(new CustomEvent("close", { bubbles: true, composed: true }));
  }

  // -------------------------------------------------------------- render

  protected render() {
    const t = this._tl;
    if (!t) return html`<div class="pad">${this._error || "Loading…"}</div>`;
    const e = this._entity;
    const tstate = e?.attributes.timeline_state ?? "idle";
    const waiting = !!e?.attributes.waiting;
    return html`
      <div class="header">
        <button class="icon" aria-label="Back to timelines" @click=${this._back}>
          <svg viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
        </button>
        <input
          class="title"
          aria-label="Timeline name"
          .value=${t.name}
          @change=${(ev: Event) => this._change((x) => (x.name = (ev.target as HTMLInputElement).value.trim() || x.name))}
        />
        <span class="spacer"></span>
        ${this._notice ? html`<span class="notice">${this._notice}</span>` : nothing}
        <button class="ghost" ?disabled=${!this._undo.length} @click=${() => this._undoStep()} title="Undo (Ctrl+Z)">Undo</button>
        <button class="ghost" ?disabled=${!this._redo.length} @click=${() => this._undoStep(true)} title="Redo (Ctrl+Shift+Z)">Redo</button>
        <button class="primary" ?disabled=${!this._dirty || this._saving} @click=${this._save} title="Save (Ctrl+S)">
          ${this._saving ? "Saving…" : this._dirty ? "Save" : "Saved"}
        </button>
      </div>

      <div class="transport">
        <button class="primary" @click=${() => this._call("media_player", tstate === "playing" ? "media_pause" : "media_play")}>
          ${tstate === "playing" ? "Pause" : tstate === "paused" ? "Resume" : "Play"}
        </button>
        <button @click=${() => this._call("media_player", "media_stop")}>Stop</button>
        <button @click=${() => this._call("timelines", "reset")}>Reset</button>
        ${waiting ? html`<button class="go" @click=${() => this._call("timelines", "release_gate")}>Go</button>` : nothing}
        <span class="mono pos">${fmt(this._positionMs())} / ${fmt(t.duration_ms, false)}</span>
        ${waiting
          ? html`<span class="chip waiting">Waiting: ${e?.attributes.waiting_for}${gateLeft(e) != null
              ? html` · ${countdown(gateLeft(e)!)} then ${timeoutThen(e!.attributes)}`
              : nothing}</span>`
          : nothing}
        ${gameLeft(e) != null ? html`<span class="mono">Game clock ${fmt(gameLeft(e)! * 1000, false)}</span>` : nothing}
        <span class="spacer"></span>
        <label class="field">Snap
          <select @change=${(ev: Event) => (this._snap = Number((ev.target as HTMLSelectElement).value))}>
            ${SNAPS.map((s) => html`<option value=${s} ?selected=${s === this._snap}>${s / 1000} s</option>`)}
          </select>
        </label>
        <label class="field">Zoom
          <input type="range" min="0" max="100" .value=${String(this._zoomSlider())}
            @input=${(ev: Event) => this._setZoom(Number((ev.target as HTMLInputElement).value))} />
        </label>
        <label class="field">On seek
          <select title="What a click on the ruler does with the cues it skips"
            @change=${(ev: Event) => this._change((x) => (x.settings.seek_chase = (ev.target as HTMLSelectElement).value === "chase"))}>
            <option value="chase" ?selected=${t.settings.seek_chase !== false}>Chase</option>
            <option value="none" ?selected=${t.settings.seek_chase === false}>Fire nothing</option>
          </select>
        </label>
        <button @click=${this._addLane}>+ Lane</button>
        <button @click=${this._addGate}>+ Gate</button>
        <button @click=${() => this._addMarker()}>+ Marker</button>
      </div>

      ${this._error ? html`<p class="error" role="alert">${this._error} <button class="link" @click=${() => (this._error = "")}>Dismiss</button></p>` : nothing}
      ${e?.attributes.last_error ? html`<p class="error">${e.attributes.last_error}</p>` : nothing}

      <div class="body ${this.narrow ? "narrow" : ""}">
        <div class="tracks" @pointermove=${this._move} @pointerup=${this._up} @pointercancel=${this._up}>
          ${this._renderTracks(t)}
        </div>
        <aside class="inspector">${this._renderInspector(t)}</aside>
      </div>
    `;
  }

  private _zoomSlider(): number {
    return this._pxPerSec ? Math.round((Math.log(this._pxPerSec / 2) / Math.log(200)) * 100) : 0;
  }

  private _setZoom(v: number) {
    this._pxPerSec = v === 0 ? 0 : 2 * Math.pow(200, v / 100);
  }

  private _renderTracks(t: Timeline) {
    const width = this._x(t.duration_ms);
    const pos = this._x(this._positionMs());
    const currentCue = this._entity?.attributes.current_cue;
    const playing = this._entity?.attributes.timeline_state !== "idle" && !!this._entity;
    return html`
      <div class="grid" style="width:${LABEL_W + width + 48}px">
        <div class="ruler-row">
          <div class="label-col ruler-corner">
            <label class="field small">Length
              <input class="mono" .value=${fmt(t.duration_ms, false)} aria-label="Timeline length (m:ss)"
                @change=${(ev: Event) => {
                  const [m, s] = (ev.target as HTMLInputElement).value.split(":").map(Number);
                  const ms = ((m || 0) * 60 + (s || 0)) * 1000;
                  if (ms > 0) this._setDuration(ms);
                  this.requestUpdate();
                }} />
            </label>
          </div>
          <div class="ruler" style="width:${width}px" title="Click to move the playhead here" @click=${this._rulerClick}>
            ${this._ticks().map((k) => html`<span class="tick" style="left:${this._x(k.ms)}px">${k.label}</span>`)}
            ${this._renderLoopBand(t)}
          </div>
        </div>
        ${html`<div class="marker-row">
              <div class="label-col marker-label">Markers</div>
              <div class="markers" style="width:${width}px" title="Double-click to add a marker here"
                @dblclick=${(ev: MouseEvent) => {
                  const rect = (ev.currentTarget as HTMLElement).getBoundingClientRect();
                  this._addMarker(((ev.clientX - rect.left) / this._pps) * 1000);
                }}>
                ${t.markers.map((m) => {
                  const sel = this._sel?.kind === "marker" && this._sel.id === m.id;
                  return html`<div class="marker ${sel ? "selected" : ""}" role="button" tabindex="0"
                    aria-label="Marker ${m.name} at ${fmt(m.at_ms)}" style="left:${this._x(m.at_ms)}px"
                    @pointerdown=${(ev: PointerEvent) => this._down(ev, { kind: "marker", id: m.id, mode: "move", orig: m.at_ms })}
                    @dblclick=${(ev: MouseEvent) => {
                      ev.stopPropagation();
                      void this._seek(m.at_ms);
                    }}
                    @keydown=${(ev: KeyboardEvent) => ev.key === "Enter" && (this._sel = { kind: "marker", id: m.id })}
                    title="Drag to move, double-click to jump here">${m.name}</div>`;
                })}
                ${(t.markers ?? []).length ? nothing : html`<span class="hint marker-hint">Double-click to add a marker</span>`}
              </div>
            </div>`}

        ${t.lanes.map((lane, i) => {
          const color = LANE_COLORS[i % LANE_COLORS.length];
          const laneSel = this._sel?.kind === "lane" && this._sel.id === lane.id;
          return html`
            <div class="lane-row ${lane.muted ? "muted" : ""}">
              <div class="label-col lane-label ${laneSel ? "selected" : ""}">
                <button class="lane-select" @click=${() => (this._sel = { kind: "lane", id: lane.id })}
                  aria-label="Lane ${lane.name}">
                  <span class="swatch" style="background:${color}"></span>
                  <span class="lane-name">${lane.name}</span>
                  ${lane.offset_ms ? html`<span class="tag">${lane.offset_ms > 0 ? "+" : ""}${lane.offset_ms} ms</span>` : nothing}
                </button>
                <button class="mute ${lane.muted ? "on" : ""}" aria-pressed=${lane.muted ? "true" : "false"}
                  aria-label=${lane.muted ? `Unmute ${lane.name}` : `Mute ${lane.name}`}
                  title=${lane.muted ? "Muted: its cues don't run. Click to unmute." : "Mute this lane"}
                  @click=${() => this._change((x) => (this._laneOf(x, lane.id).muted = !lane.muted))}>
                  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d=${lane.muted ? VOLUME_OFF : VOLUME_ON}/></svg>
                </button>
              </div>
              <div class="lane" data-lane=${lane.id} style="width:${width}px" @dblclick=${(ev: MouseEvent) => this._laneDblClick(ev, lane.id)}
                title="Double-click to add a cue here">
                ${lane.cues.map((c) => {
                  const sel = (this._sel?.kind === "cue" && this._sel.id === c.id) || this._multi.some((r) => r.id === c.id);
                  const active = playing && currentCue === c.name;
                  const w = Math.max(this._x(c.duration_ms ?? 0), 64);
                  return html`
                    <div class="cue ${sel ? "selected" : ""} ${active ? "active" : ""} ${c.enabled ? "" : "disabled"}"
                      role="button" tabindex="0" aria-label="Cue ${c.name} at ${fmt(c.start_ms)}"
                      style="left:${this._x(c.start_ms)}px;width:${w}px;--c:${color}"
                      @pointerdown=${(ev: PointerEvent) => this._down(ev, { kind: "cue", id: c.id, laneId: lane.id, mode: "move", orig: c.start_ms })}
                      @keydown=${(ev: KeyboardEvent) => ev.key === "Enter" && (this._sel = { kind: "cue", laneId: lane.id, id: c.id })}>
                      <div class="cue-name">${c.name}</div>
                      <div class="cue-sub">${describeAction(c.action)}</div>
                      ${c.duration_ms
                        ? html`<div class="resize" title="Drag to change the length"
                            @pointerdown=${(ev: PointerEvent) => this._down(ev, { kind: "cue", id: c.id, laneId: lane.id, mode: "resize", orig: c.duration_ms! })}></div>`
                        : html`<div class="instant" title="Instant cue"></div>`}
                    </div>`;
                })}
              </div>
            </div>`;
        })}

        <div class="lane-row add-row">
          <div class="label-col"><button class="ghost" @click=${this._addLane}>+ Add lane</button></div>
          <div class="lane empty" style="width:${width}px">
            ${t.lanes.length === 0 ? html`<span class="hint">Add a lane, then double-click in it to place a cue.</span>` : nothing}
          </div>
        </div>

        <div class="overlay" style="left:${LABEL_W}px;width:${width}px">
          ${t.gates.map((g) => {
            const sel = this._sel?.kind === "gate" && this._sel.id === g.id;
            const isWaiting = this._entity?.attributes.waiting_for === g.name && this._entity?.attributes.waiting;
            const left = isWaiting ? gateLeft(this._entity) : null;
            const timer =
              left != null ? countdown(left) : g.timeout_ms != null ? countdown(g.timeout_ms / 1000) : null;
            return html`
              <div class="gate-line ${isWaiting ? "waiting" : ""}" style="left:${this._x(g.at_ms)}px"></div>
              <div class="gate-tag ${sel ? "selected" : ""} ${isWaiting ? "waiting" : ""}" role="button" tabindex="0"
                aria-label="Gate ${g.name} at ${fmt(g.at_ms)}" style="left:${this._x(g.at_ms)}px"
                @pointerdown=${(ev: PointerEvent) => this._down(ev, { kind: "gate", id: g.id, mode: "move", orig: g.at_ms })}
                @keydown=${(ev: KeyboardEvent) => ev.key === "Enter" && (this._sel = { kind: "gate", id: g.id })}>
                Wait: ${g.name}${timer
                  ? html`<span class="gate-timer ${left != null ? "running" : ""}" title=${left != null ? "Time left before this gate times out" : "Timeout"}>
                      <svg viewBox="0 0 24 24" width="11" height="11" aria-hidden="true"><path fill="currentColor" d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16m0-18a10 10 0 1 1 0 20 10 10 0 0 1 0-20m.5 5v5.25l4.5 2.67-.75 1.23L11 13V7z"/></svg>${timer}</span>`
                  : nothing}
              </div>`;
          })}
          ${this._entity ? html`<div class="playhead" style="left:${pos}px"></div>` : nothing}
        </div>
      </div>
      <p class="hint">Drag cues, gates and markers to move them; drag a cue's right edge to change its length. Double-click a lane to add a cue. Click the ruler to move the playhead. Shift-click selects several cues; Ctrl+C / Ctrl+V copies them; Delete removes the selection.</p>
    `;
  }

  private _renderLoopBand(t: Timeline) {
    const loop = t.settings.loop;
    if (!loop.enabled || loop.start_ms == null || loop.end_ms == null) return nothing;
    const x1 = this._x(loop.start_ms);
    const x2 = this._x(loop.end_ms);
    return html`<div class="loop-band" style="left:${x1}px;width:${x2 - x1}px" title="Loop region">
      <div class="loop-handle start" title="Drag to move the loop start"
        @click=${(ev: Event) => ev.stopPropagation()}
        @pointerdown=${(ev: PointerEvent) => this._down(ev, { kind: "loop-start", id: "loop", mode: "move", orig: loop.start_ms! })}></div>
      <span class="loop-label">Loop${loop.count ? ` ×${loop.count}` : ""}</span>
      <div class="loop-handle end" title="Drag to move the loop end"
        @click=${(ev: Event) => ev.stopPropagation()}
        @pointerdown=${(ev: PointerEvent) => this._down(ev, { kind: "loop-end", id: "loop", mode: "move", orig: loop.end_ms! })}></div>
    </div>`;
  }

  // ------------------------------------------------------------ inspector

  private _renderInspector(t: Timeline) {
    if (this._multi.length > 1) {
      return html`<div class="insp-head"><span class="insp-title">${this._multi.length} cues selected</span>
          <button class="link" @click=${() => { this._multi = []; this._sel = null; }}>Clear</button></div>
        <p class="muted small">Drag one of them to move them all. Ctrl+C copies them, Ctrl+V pastes after them (or at the playhead while playing).</p>
        <div class="row">
          <button @click=${this._copy}>Copy</button>
          <button ?disabled=${!this._clipboard.length} @click=${this._paste}>Paste</button>
          <button class="danger" @click=${this._deleteSelected}>Delete ${this._multi.length} cues</button>
        </div>`;
    }
    const item = this._find(this._sel);
    if (!this._sel || !item) return this._renderSettings(t);
    const sel = this._sel;
    const head = (title: string) => html`
      <div class="insp-head">
        <span class="insp-title">${title}</span>
        <button class="link" @click=${() => (this._sel = null)}>Timeline settings</button>
      </div>`;

    if (sel.kind === "marker") {
      const m = item as Marker;
      const set = (fn: (x: Marker) => void) => this._change((x) => fn(x.markers.find((y) => y.id === m.id)!));
      return html`${head("Marker")}
        ${this._text("Name", m.name, (v) => set((x) => (x.name = v)))}
        ${this._time("At", m.at_ms, (v) => set((x) => (x.at_ms = clamp(v, 0, t.duration_ms - GRID_MS))))}
        <p class="muted small">Automations can jump here with <span class="mono">timelines.seek</span> and <span class="mono">marker: ${m.name}</span>.</p>
        <div class="row">
          <button @click=${() => this._seek(m.at_ms)}>Go to marker</button>
          <button class="danger" @click=${this._deleteSelected}>Delete marker</button>
        </div>`;
    }

    if (sel.kind === "clock") {
      const c = item as ClockCue;
      const set = (fn: (x: ClockCue) => void) => this._change((x) => fn(x.clock_cues.find((y) => y.id === c.id)!));
      const game = t.settings.game_clock_ms ?? 0;
      return html`${head("Game clock cue")}
        ${this._text("Name", c.name, (v) => set((x) => (x.name = v)))}
        ${this._time("When this much game time is left", c.remaining_ms, (v) => set((x) => (x.remaining_ms = clamp(v, 0, Math.max(0, game - GRID_MS)))))}
        <label class="check"><input type="checkbox" .checked=${c.enabled}
          @change=${(ev: Event) => set((x) => (x.enabled = (ev.target as HTMLInputElement).checked))} /> Enabled</label>
        <tl-config-editor .hass=${this.hass} kind="action" label="Action"
          .value=${toList(c.action)} @value-changed=${(ev: CustomEvent) => set((x) => (x.action = ev.detail.value))}></tl-config-editor>
        <div class="row">
          <button @click=${() => this._testCue(c as unknown as Cue)}>Test now</button>
          <button class="danger" @click=${this._deleteSelected}>Delete</button>
        </div>`;
    }

    if (sel.kind === "lane") {
      const lane = item as Lane;
      const i = t.lanes.indexOf(t.lanes.find((l) => l.id === lane.id)!);
      return html`${head("Lane")}
        ${this._text("Name", lane.name, (v) => this._change((x) => (this._laneOf(x, lane.id).name = v)))}
        <label class="check"><input type="checkbox" .checked=${lane.muted}
          @change=${(ev: Event) => this._change((x) => (this._laneOf(x, lane.id).muted = (ev.target as HTMLInputElement).checked))} />
          Muted (its cues don't run)</label>
        <label class="field">Delay offset
          <span class="with-unit"><input type="number" step="10" min="-5000" max="5000" .value=${String(lane.offset_ms ?? 0)}
            @change=${(ev: Event) => {
              const v = clamp(Math.round(Number((ev.target as HTMLInputElement).value) || 0), -5000, 5000);
              this._change((x) => (this._laneOf(x, lane.id).offset_ms = v));
            }} /> ms</span>
          <span class="muted small">Negative fires this lane's cues earlier, to make up for slow devices (Zigbee often −50 to −100).</span>
        </label>
        <div class="row">
          <button ?disabled=${i === 0} @click=${() => this._moveLane(lane.id, -1)}>Move up</button>
          <button ?disabled=${i === t.lanes.length - 1} @click=${() => this._moveLane(lane.id, 1)}>Move down</button>
        </div>
        <div class="row">
          <button @click=${() => this._addCue(lane.id)}>+ Cue at playhead</button>
          <button class="danger" @click=${this._deleteSelected}>Delete lane</button>
        </div>`;
    }

    if (sel.kind === "gate") {
      const g = item as Gate;
      const set = (fn: (x: Gate) => void) => this._change((x) => fn(x.gates.find((y) => y.id === g.id)!));
      return html`${head("Gate")}
        ${this._text("Name", g.name, (v) => set((x) => (x.name = v)))}
        ${this._time("At", g.at_ms, (v) => set((x) => (x.at_ms = clamp(v, 0, t.duration_ms - GRID_MS))))}
        <tl-config-editor .hass=${this.hass} kind="trigger" label="Continue when (any of these triggers)"
          .value=${g.triggers} @value-changed=${(ev: CustomEvent) => set((x) => (x.triggers = ev.detail.value))}></tl-config-editor>
        <label class="check"><input type="checkbox" .checked=${g.timeout_ms != null}
          @change=${(ev: Event) => set((x) => {
            if ((ev.target as HTMLInputElement).checked) x.timeout_ms = 60000;
            else delete x.timeout_ms;
          })} /> Timeout</label>
        ${g.timeout_ms != null
          ? html`${this._time("Wait at most", g.timeout_ms, (v) => set((x) => (x.timeout_ms = Math.max(GRID_MS, v))))}
              <label class="field">Then
                <select @change=${(ev: Event) => set((x) => {
                  x.on_timeout = (ev.target as HTMLSelectElement).value as Gate["on_timeout"];
                  if (x.on_timeout === "jump") x.timeout_marker ??= (t.markers ?? [])[0]?.id;
                  else delete x.timeout_marker;
                })}>
                  <option value="continue" ?selected=${g.on_timeout === "continue"}>Continue the show</option>
                  <option value="stop" ?selected=${g.on_timeout === "stop"}>Stop the show</option>
                  <option value="jump" ?selected=${g.on_timeout === "jump"} ?disabled=${!(t.markers ?? []).length}>
                    Jump to a marker${(t.markers ?? []).length ? "" : " (add a marker first)"}
                  </option>
                </select></label>
              ${g.on_timeout === "jump"
                ? html`<label class="field">Marker
                      <select @change=${(ev: Event) => set((x) => (x.timeout_marker = (ev.target as HTMLSelectElement).value))}>
                        ${(t.markers ?? []).map((m) => html`<option value=${m.id} ?selected=${m.id === g.timeout_marker}>${m.name} (${fmt(m.at_ms)})</option>`)}
                      </select></label>
                    <p class="muted small">The show continues from the marker. Cues and gates after it run again, so jumping back before this gate repeats a part, for example a hint, until the players solve it.</p>`
                : nothing}`
          : html`<p class="muted">No timeout: waits until a trigger fires or someone presses Go.</p>`}
        <div class="row"><button class="danger" @click=${this._deleteSelected}>Delete gate</button></div>`;
    }

    const c = item as Cue;
    const laneId = sel.laneId;
    const set = (fn: (x: Cue) => void) =>
      this._change((x) => fn(this._laneOf(x, laneId).cues.find((y) => y.id === c.id)!));
    return html`${head("Cue")}
      ${this._text("Name", c.name, (v) => set((x) => (x.name = v)))}
      ${this._time("Start", c.start_ms, (v) => set((x) => (x.start_ms = clamp(v, 0, t.duration_ms - (x.duration_ms ?? GRID_MS)))))}
      <label class="check"><input type="checkbox" .checked=${c.duration_ms != null}
        @change=${(ev: Event) => set((x) => {
          if ((ev.target as HTMLInputElement).checked) x.duration_ms = Math.min(5000, t.duration_ms - x.start_ms);
          else { delete x.duration_ms; delete x.end_action; }
        })} /> Has a length (with an end action)</label>
      ${c.duration_ms != null
        ? this._time("Length", c.duration_ms, (v) => set((x) => (x.duration_ms = clamp(v, GRID_MS, t.duration_ms - x.start_ms))))
        : nothing}
      <label class="check"><input type="checkbox" .checked=${c.enabled}
        @change=${(ev: Event) => set((x) => (x.enabled = (ev.target as HTMLInputElement).checked))} /> Enabled</label>
      <tl-config-editor .hass=${this.hass} kind="action" label="Action"
        .value=${toList(c.action)} @value-changed=${(ev: CustomEvent) => set((x) => (x.action = ev.detail.value))}></tl-config-editor>
      ${c.duration_ms != null
        ? html`<tl-config-editor .hass=${this.hass} kind="action" label="End action (when the length is over)"
            .value=${toList(c.end_action)} @value-changed=${(ev: CustomEvent) => set((x) => (x.end_action = ev.detail.value))}></tl-config-editor>`
        : nothing}
      <div class="row">
        <button @click=${() => this._testCue(c)}>Test cue now</button>
        <button @click=${this._duplicateCue}>Duplicate</button>
        <button class="danger" @click=${this._deleteSelected}>Delete</button>
      </div>`;
  }

  private _renderSettings(t: Timeline) {
    const s = t.settings;
    return html`
      <div class="insp-head"><span class="insp-title">Timeline settings</span></div>
      <p class="muted small">Select a cue, gate or lane to edit it.</p>
      ${this._time("Length", t.duration_ms, (v) => this._setDuration(v))}
      <label class="check"><input type="checkbox" .checked=${s.loop.enabled}
        @change=${(ev: Event) => this._change((x) => (x.settings.loop.enabled = (ev.target as HTMLInputElement).checked))} /> Loop</label>
      ${s.loop.enabled
        ? html`<label class="field">Play
            <input type="number" min="1" placeholder="forever" .value=${s.loop.count == null ? "" : String(s.loop.count)}
              @change=${(ev: Event) => {
                const v = (ev.target as HTMLInputElement).value;
                this._change((x) => (x.settings.loop.count = v ? Math.max(1, Math.round(Number(v))) : null));
              }} /> times (empty = forever)</label>
            <label class="check"><input type="checkbox" .checked=${s.loop.start_ms != null}
              @change=${(ev: Event) => this._change((x) => {
                if ((ev.target as HTMLInputElement).checked) {
                  x.settings.loop.start_ms = snapMs(x.duration_ms * 0.25, GRID_MS);
                  x.settings.loop.end_ms = snapMs(x.duration_ms * 0.75, GRID_MS);
                } else {
                  x.settings.loop.start_ms = null;
                  x.settings.loop.end_ms = null;
                }
              })} /> Loop only a region (drag its edges on the ruler)</label>
            ${s.loop.start_ms != null
              ? html`${this._time("Region start", s.loop.start_ms, (v) => this._change((x) => (x.settings.loop.start_ms = clamp(v, 0, (x.settings.loop.end_ms ?? x.duration_ms) - GRID_MS))))}
                  ${this._time("Region end", s.loop.end_ms ?? t.duration_ms, (v) => this._change((x) => (x.settings.loop.end_ms = clamp(v, (x.settings.loop.start_ms ?? 0) + GRID_MS, x.duration_ms))))}`
              : nothing}`
        : nothing}
      <label class="check"><input type="checkbox" .checked=${s.game_clock_ms != null}
        @change=${(ev: Event) => this._change((x) => (x.settings.game_clock_ms = (ev.target as HTMLInputElement).checked ? 3600000 : null))} />
        Game clock (keeps running while gates wait)</label>
      ${s.game_clock_ms != null
        ? html`${this._time("Game time", s.game_clock_ms, (v) => this._change((x) => (x.settings.game_clock_ms = Math.max(1000, v))))}
            <div class="clock-cues">
              <div class="row between"><span class="sub-title">Game clock cues</span>
                <button @click=${this._addClockCue}>+ Cue</button></div>
              ${(t.clock_cues ?? []).length === 0
                ? html`<p class="muted small">Cues at a game time, for example "10 minutes left".</p>`
                : [...t.clock_cues].sort((a, b) => b.remaining_ms - a.remaining_ms).map((c) => html`
                    <button class="clock-cue" @click=${() => (this._sel = { kind: "clock", id: c.id })}>
                      <span class="mono">${fmt(c.remaining_ms, false)} left</span><span>${c.name}</span>
                    </button>`)}
            </div>`
        : nothing}
      <label class="field">If HA restarts mid-show
        <select @change=${(ev: Event) => this._change((x) => (x.settings.on_restart = (ev.target as HTMLSelectElement).value as typeof s.on_restart))}>
          <option value="paused" ?selected=${s.on_restart === "paused"}>Stay paused (game master resumes)</option>
          <option value="resume" ?selected=${s.on_restart === "resume"}>Resume where it was</option>
          <option value="stopped" ?selected=${s.on_restart === "stopped"}>Stay stopped</option>
        </select></label>
      <label class="field">On Reset
        <select @change=${(ev: Event) => this._change((x) => (x.settings.reset.mode = (ev.target as HTMLSelectElement).value as "lane" | "restore"))}>
          <option value="lane" ?selected=${s.reset.mode === "lane"}>Run the reset actions below</option>
          <option value="restore" ?selected=${s.reset.mode === "restore"}>Restore everything to how it was before play</option>
        </select></label>
      ${s.reset.mode === "lane"
        ? html`<tl-config-editor .hass=${this.hass} kind="action" label="Reset actions"
            .value=${s.reset.actions} @value-changed=${(ev: CustomEvent) => this._change((x) => (x.settings.reset.actions = ev.detail.value))}></tl-config-editor>`
        : nothing}
    `;
  }

  private _text(label: string, value: string, onChange: (v: string) => void) {
    return html`<label class="field">${label}
      <input .value=${value} @change=${(ev: Event) => {
        const v = (ev.target as HTMLInputElement).value.trim();
        if (v) onChange(v);
      }} /></label>`;
  }

  /** A time field in seconds (one decimal), stored in ms on the grid. */
  private _time(label: string, ms: number, onChange: (ms: number) => void) {
    return html`<label class="field">${label}
      <span class="with-unit"><input type="number" step="0.1" min="0" .value=${(ms / 1000).toFixed(1)}
        @change=${(ev: Event) => {
          const v = Number((ev.target as HTMLInputElement).value);
          if (!Number.isNaN(v)) onChange(snapMs(v * 1000, GRID_MS));
          this.requestUpdate();
        }} /> s <span class="muted mono">${fmt(ms)}</span></span></label>`;
  }

  static styles = css`
    :host { display: block; color: var(--primary-text-color); }
    .pad { padding: 24px; }
    button {
      min-height: 36px; padding: 0 14px; border-radius: 8px; font: inherit; font-weight: 500; cursor: pointer;
      background: transparent; color: var(--primary-text-color); border: 1px solid var(--divider-color);
    }
    button:hover:not([disabled]):not(.primary):not(.go) { background: var(--secondary-background-color); }
    button.primary:hover:not([disabled]), button.go:hover { filter: brightness(1.08); }
    button[disabled] { opacity: 0.45; cursor: default; }
    button.primary { background: var(--primary-color); color: var(--text-primary-color, #fff); border-color: var(--primary-color); }
    button.go { background: var(--warning-color, #ffa600); color: #1a1200; border-color: transparent; }
    button.danger { color: var(--error-color); }
    button.ghost { border-color: transparent; }
    button.icon { border: 0; min-height: 40px; width: 40px; padding: 0; display: grid; place-items: center; }
    button.link { border: 0; background: none; color: var(--primary-color); min-height: 0; padding: 2px 4px; }
    input, select {
      font: inherit; color: var(--primary-text-color); background: var(--card-background-color);
      border: 1px solid var(--divider-color); border-radius: 8px; min-height: 36px; padding: 0 10px; box-sizing: border-box;
    }
    input[type="checkbox"] { min-height: 0; width: 18px; height: 18px; padding: 0; }
    input[type="range"] { padding: 0; border: 0; background: none; width: 110px; }
    .header, .transport { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; padding: 8px 16px; }
    .header { border-bottom: 1px solid var(--divider-color); background: var(--card-background-color); }
    .title { font-size: 18px; font-weight: 500; border-color: transparent; background: transparent; min-width: 160px; flex: 0 1 360px; }
    .title:hover, .title:focus { border-color: var(--divider-color); }
    .spacer { flex: 1; }
    .notice { color: var(--success-color, #43a047); font-size: 14px; }
    .mono { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 13px; }
    .pos { font-size: 15px; font-weight: 600; min-width: 110px; }
    .chip { padding: 3px 10px; border-radius: 999px; font-size: 12px; font-weight: 600; }
    .chip.waiting { background: var(--warning-color, #ffa600); color: #1a1200; }
    .field { display: flex; flex-direction: column; gap: 4px; font-size: 13px; color: var(--secondary-text-color); }
    .transport .field { flex-direction: row; align-items: center; gap: 6px; }
    .field input, .field select { color: var(--primary-text-color); }
    .field.small input { width: 72px; min-height: 30px; }
    .with-unit { display: flex; align-items: center; gap: 6px; }
    .with-unit input { width: 100px; }
    .check { display: flex; align-items: center; gap: 8px; font-size: 14px; }
    .row { display: flex; gap: 8px; flex-wrap: wrap; }
    .muted { color: var(--secondary-text-color); }
    .small { font-size: 13px; margin: 0; }
    .error { color: var(--error-color); margin: 4px 16px; }
    .hint { color: var(--secondary-text-color); font-size: 12.5px; margin: 8px 0 0; }

    .body { display: flex; gap: 16px; padding: 0 16px 24px; align-items: flex-start; }
    .body.narrow { flex-direction: column; }
    .tracks {
      flex: 1 1 auto; min-width: 0; overflow-x: auto; background: var(--card-background-color);
      border: 1px solid var(--divider-color); border-radius: 12px; padding: 0 0 8px; user-select: none;
    }
    .inspector {
      flex: 0 0 360px; max-width: 100%; box-sizing: border-box; background: var(--card-background-color);
      border: 1px solid var(--divider-color); border-radius: 12px; padding: 16px; display: flex; flex-direction: column; gap: 12px;
    }
    .body.narrow .inspector { flex-basis: auto; width: 100%; }
    .insp-head { display: flex; justify-content: space-between; align-items: center; }
    .insp-title { font-size: 16px; font-weight: 600; }

    .grid { position: relative; }
    .ruler-row, .lane-row { display: flex; }
    .label-col {
      width: ${LABEL_W}px; flex: none; box-sizing: border-box; position: sticky; left: 0; z-index: 3;
      background: var(--card-background-color); border-right: 1px solid var(--divider-color);
    }
    .ruler-corner { display: flex; align-items: center; padding: 0 10px; height: 56px; border-bottom: 1px solid var(--divider-color); }
    .ruler-corner .field { flex-direction: row; align-items: center; }
    .ruler { position: relative; height: 56px; border-bottom: 1px solid var(--divider-color); }
    .tick {
      position: absolute; top: 38px; font-size: 11px; color: var(--secondary-text-color); padding-left: 4px;
      border-left: 1px solid var(--divider-color); height: 18px; font-family: ui-monospace, monospace;
    }
    .lane-row { height: 56px; border-bottom: 1px solid var(--divider-color); }
    .lane-label { display: flex; align-items: center; height: 100%; }
    .lane-select {
      flex: 1; min-width: 0; display: flex; align-items: center; gap: 8px; padding: 0 4px 0 12px; text-align: left;
      border: 0; border-radius: 0; min-height: 0; height: 100%; font-weight: 500;
    }
    .mute {
      flex: none; width: 36px; min-height: 36px; padding: 0; margin-right: 4px; border: 0; border-radius: 8px;
      display: grid; place-items: center; color: var(--secondary-text-color); opacity: 0.55;
    }
    .mute:hover { opacity: 1; }
    .mute.on { opacity: 1; color: var(--error-color); background: color-mix(in srgb, var(--error-color) 12%, transparent); }
    .marker-hint { position: absolute; left: 10px; top: 6px; margin: 0; font-size: 12px; }
    .lane-label.selected { box-shadow: inset 3px 0 0 var(--primary-color); }
    .lane-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; flex: 1; }
    .swatch { width: 10px; height: 10px; border-radius: 3px; flex: none; }
    .tag { font-size: 11px; color: var(--secondary-text-color); }
    .lane { position: relative; height: 100%; }
    .lane-row.muted .lane { opacity: 0.45; }
    .add-row { border-bottom: 0; height: 48px; }
    .add-row .label-col { display: flex; align-items: center; padding: 0 6px; }
    .lane.empty .hint { position: absolute; left: 12px; top: 14px; }

    .cue {
      position: absolute; top: 8px; height: 40px; box-sizing: border-box; border-radius: 6px; padding: 3px 8px;
      border: 1px solid var(--c); background: color-mix(in srgb, var(--c) 22%, transparent);
      cursor: grab; overflow: hidden; touch-action: none;
    }
    .cue:active { cursor: grabbing; }
    .cue.selected { outline: 2px solid var(--primary-text-color); outline-offset: 1px; z-index: 2; }
    .cue.active { background: color-mix(in srgb, var(--c) 55%, transparent); }
    .cue.disabled { opacity: 0.45; border-style: dashed; }
    .cue-name { font-size: 12.5px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .cue-sub { font-size: 11px; color: var(--secondary-text-color); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .resize { position: absolute; right: 0; top: 0; bottom: 0; width: 8px; cursor: ew-resize; }
    .resize:hover { background: color-mix(in srgb, var(--c) 60%, transparent); }
    .instant { position: absolute; left: 0; top: 0; bottom: 0; width: 3px; background: var(--c); }

    .ruler { cursor: pointer; }
    .loop-band {
      position: absolute; top: 2px; height: 15px; background: color-mix(in srgb, var(--primary-color) 18%, transparent);
      border: 1px solid var(--primary-color); border-radius: 4px; box-sizing: border-box; cursor: default;
    }
    .loop-label { position: absolute; left: 10px; top: 0; line-height: 13px; font-size: 11px; font-weight: 600; color: var(--primary-color); }
    .loop-handle { position: absolute; top: -1px; bottom: -1px; width: 8px; cursor: ew-resize; background: var(--primary-color); touch-action: none; }
    .loop-handle.start { left: -1px; border-radius: 4px 0 0 4px; }
    .loop-handle.end { right: -1px; border-radius: 0 4px 4px 0; }
    .marker-row { display: flex; height: 28px; border-bottom: 1px solid var(--divider-color); }
    .marker-label { display: flex; align-items: center; padding: 0 12px; font-size: 12px; color: var(--secondary-text-color); }
    .markers { position: relative; }
    .marker {
      position: absolute; top: 4px; padding: 1px 8px 1px 6px; font-size: 11.5px; font-weight: 600; white-space: nowrap;
      border-left: 2px solid var(--accent-color, #ff9800); background: color-mix(in srgb, var(--accent-color, #ff9800) 15%, transparent);
      border-radius: 0 6px 6px 0; cursor: grab; touch-action: none; z-index: 1;
    }
    .marker.selected { outline: 2px solid var(--primary-text-color); }
    .row.between { justify-content: space-between; align-items: center; }
    .sub-title { font-weight: 600; font-size: 14px; }
    .clock-cues { display: flex; flex-direction: column; gap: 6px; padding: 10px; border: 1px solid var(--divider-color); border-radius: 10px; }
    .clock-cue { display: flex; gap: 12px; justify-content: flex-start; text-align: left; font-weight: 400; }
    .overlay { position: absolute; top: 0; bottom: 0; pointer-events: none; z-index: 2; }
    .gate-line { position: absolute; top: 56px; bottom: 0; border-left: 2px dashed var(--warning-color, #ffa600); }
    .gate-tag {
      position: absolute; top: 19px; transform: translateX(-2px); pointer-events: auto; cursor: grab; touch-action: none;
      font-size: 11.5px; font-weight: 600; padding: 2px 8px; border-radius: 6px; white-space: nowrap; z-index: 4;
      background: color-mix(in srgb, var(--warning-color, #ffa600) 25%, var(--card-background-color));
      border: 1px solid var(--warning-color, #ffa600);
    }
    .gate-tag.selected { outline: 2px solid var(--primary-text-color); }
    .gate-timer { margin-left: 6px; display: inline-flex; align-items: center; gap: 2px; font-weight: 500; opacity: 0.8; font-variant-numeric: tabular-nums; }
    .gate-timer.running { opacity: 1; font-weight: 700; }
    .gate-tag.waiting, .gate-line.waiting { animation: pulse 1.2s ease-in-out infinite; }
    .playhead { position: absolute; top: 0; bottom: 0; width: 2px; background: var(--primary-color); z-index: 5; }
    .playhead::before {
      content: ""; position: absolute; top: 0; left: -6px; border: 7px solid transparent; border-top-color: var(--primary-color);
    }
    @keyframes pulse { 50% { opacity: 0.5; } }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    "timeline-editor": TimelineEditor;
  }
}
