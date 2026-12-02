import { LitElement, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { dump, load } from "js-yaml";
import { exampleYaml } from "./example";
import { countdown, gameLeft, gateLeft, timeoutThen } from "./model";
import "./timeline-editor";
import type { TimelineEditor } from "./timeline-editor";
import type { HassEntity, HomeAssistant, RunLogEntry, TimelineSummary } from "./types";

/**
 * Timelines sidebar panel.
 * Lists timelines with play controls, live position and run log, and edits a
 * timeline as YAML. The visual track editor replaces the YAML editor in M4.
 */
@customElement("timelines-panel")
export class TimelinesPanel extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;
  @property({ type: Boolean }) narrow = false;
  /** Set by HA: the part of the URL after /timelines. */
  @property({ attribute: false }) route?: { prefix: string; path: string };

  @state() private _timelines: TimelineSummary[] = [];
  @state() private _loading = true;
  @state() private _error = "";
  @state() private _newName = "";
  @state() private _logOpen: Record<string, boolean> = {};
  @state() private _logs: Record<string, RunLogEntry[]> = {};
  @state() private _editId: string | null = null;
  @state() private _editText = "";
  @state() private _editError = "";
  @state() private _saving = false;

  private _loaded = false;
  private _ticker?: number;
  private _logPoll?: number;

  connectedCallback(): void {
    super.connectedCallback();
    // Redraw positions smoothly and refresh open run logs.
    this._ticker = window.setInterval(() => {
      if (this._timelines.some((t) => this._entity(t)?.attributes.timeline_state === "playing")) this.requestUpdate();
    }, 200);
    this._logPoll = window.setInterval(() => void this._pollLogs(), 1000);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    window.clearInterval(this._ticker);
    window.clearInterval(this._logPoll);
  }

  protected updated(): void {
    if (this.hass && !this._loaded) {
      this._loaded = true;
      void this._refresh();
    }
  }

  // --------------------------------------------------------------- routing

  private get _editingId(): string | null {
    const m = this.route?.path?.match(/^\/edit\/([^/]+)/);
    return m ? decodeURIComponent(m[1]) : null;
  }

  private _navigate(path: string) {
    history.pushState(null, "", `${this.route?.prefix ?? "/timelines"}${path}`);
    window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
  }

  private _closeEditor() {
    const editor = this.shadowRoot?.querySelector("timeline-editor") as TimelineEditor | null;
    if (editor && !editor.canLeave()) return;
    this._navigate("");
    void this._refresh();
  }

  // ------------------------------------------------------------------ data

  private async _refresh(): Promise<void> {
    if (!this.hass) return;
    try {
      this._timelines = await this.hass.callWS<TimelineSummary[]>({ type: "timelines/list" });
      this._error = "";
    } catch (err) {
      this._error = `Could not load timelines: ${this._msg(err)}`;
    } finally {
      this._loading = false;
    }
  }

  private async _pollLogs(): Promise<void> {
    if (!this.hass) return;
    for (const id of Object.keys(this._logOpen).filter((k) => this._logOpen[k])) {
      try {
        const log = await this.hass.callWS<RunLogEntry[]>({ type: "timelines/run_log", timeline_id: id, limit: 30 });
        this._logs = { ...this._logs, [id]: log };
      } catch {
        /* timeline may have been deleted */
      }
    }
  }

  private _msg(err: unknown): string {
    return (err as { message?: string })?.message ?? String(err);
  }

  private _entity(t: TimelineSummary): HassEntity | undefined {
    return t.entity_id ? this.hass?.states[t.entity_id] : undefined;
  }

  private _position(e: HassEntity | undefined): number {
    if (!e) return 0;
    let pos = Number(e.attributes.media_position ?? 0);
    if (e.attributes.timeline_state === "playing" && !e.attributes.waiting && e.attributes.media_position_updated_at) {
      pos += (Date.now() - new Date(e.attributes.media_position_updated_at).getTime()) / 1000;
    }
    return Math.min(pos, Number(e.attributes.media_duration ?? pos));
  }

  private _fmt(seconds: number, tenths = false): string {
    const s = Math.max(0, seconds);
    const m = Math.floor(s / 60);
    const rest = s - m * 60;
    const sec = tenths ? rest.toFixed(1).padStart(4, "0") : String(Math.floor(rest)).padStart(2, "0");
    return `${m}:${sec}`;
  }

  // -------------------------------------------------------------- controls

  private async _service(domain: string, service: string, t: TimelineSummary): Promise<void> {
    if (!this.hass || !t.entity_id) return;
    try {
      await this.hass.callService(domain, service, { entity_id: t.entity_id });
      this._error = "";
    } catch (err) {
      this._error = `${t.name}: ${this._msg(err)}`;
    }
  }

  private async _create(ev: Event): Promise<void> {
    ev.preventDefault();
    const name = this._newName.trim();
    if (!name || !this.hass) return;
    try {
      const created = await this.hass.callWS<{ id: string }>({ type: "timelines/create", name });
      this._newName = "";
      await this._refresh();
      this._navigate(`/edit/${encodeURIComponent(created.id)}`); // straight into the editor
    } catch (err) {
      this._error = `Could not create timeline: ${this._msg(err)}`;
    }
  }

  private async _delete(t: TimelineSummary): Promise<void> {
    if (!this.hass || !confirm(`Delete timeline “${t.name}”? This cannot be undone.`)) return;
    try {
      await this.hass.callWS({ type: "timelines/delete", timeline_id: t.id });
      await this._refresh();
    } catch (err) {
      this._error = `Could not delete timeline: ${this._msg(err)}`;
    }
  }

  private async _openEditor(t: TimelineSummary): Promise<void> {
    if (!this.hass) return;
    try {
      const full = await this.hass.callWS<Record<string, unknown>>({ type: "timelines/get", timeline_id: t.id });
      this._editText = dump(full, { lineWidth: 120, noRefs: true });
      this._editError = "";
      this._editId = t.id;
    } catch (err) {
      this._error = `Could not open timeline: ${this._msg(err)}`;
    }
  }

  private async _saveEditor(): Promise<void> {
    if (!this.hass || !this._editId) return;
    let parsed: Record<string, unknown>;
    try {
      parsed = load(this._editText) as Record<string, unknown>;
      if (!parsed || typeof parsed !== "object") throw new Error("The YAML must describe one timeline.");
    } catch (err) {
      this._editError = `YAML error: ${this._msg(err)}`;
      return;
    }
    parsed.id = this._editId; // the id stays; renaming is done with "name"
    this._saving = true;
    try {
      await this.hass.callWS({ type: "timelines/save", timeline: parsed });
      this._editId = null;
      await this._refresh();
    } catch (err) {
      this._editError = this._msg(err);
    } finally {
      this._saving = false;
    }
  }

  private _insertExample(): void {
    const t = this._timelines.find((x) => x.id === this._editId);
    if (!t) return;
    if (this._editText.trim() && !confirm("Replace the editor content with the example?")) return;
    this._editText = exampleYaml(t.id, t.name);
  }

  // ---------------------------------------------------------------- render

  protected render() {
    const editing = this._editingId;
    if (editing) {
      return html`<div class="toolbar">
          <ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>
          <div class="title">Timelines</div>
        </div>
        <timeline-editor
          .hass=${this.hass}
          .narrow=${this.narrow}
          .timelineId=${editing}
          @close=${this._closeEditor}
        ></timeline-editor>`;
    }
    return html`
      <div class="toolbar">
        <ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>
        <div class="title">Timelines</div>
      </div>
      <div class="content">
        <form class="create" @submit=${this._create}>
          <label for="new-name">New timeline</label>
          <input
            id="new-name"
            .value=${this._newName}
            @input=${(e: InputEvent) => (this._newName = (e.target as HTMLInputElement).value)}
            placeholder="e.g. The Lab"
            maxlength="100"
          />
          <button type="submit" ?disabled=${!this._newName.trim()}>Create</button>
        </form>

        ${this._error ? html`<p class="error" role="alert">${this._error}</p>` : nothing}

        ${this._loading
          ? html`<p class="muted">Loading…</p>`
          : this._timelines.length === 0
            ? html`<p class="muted">No timelines yet. Create one above.</p>`
            : html`<div class="list">${this._timelines.map((t) => this._renderTimeline(t))}</div>`}
        <p class="muted note">
          Open a timeline with “Edit” to build it on the timeline; “YAML” edits the same timeline as text.
        </p>
      </div>
      ${this._editId ? this._renderEditor() : nothing}
    `;
  }

  private _renderTimeline(t: TimelineSummary) {
    const e = this._entity(t);
    // timeline_state is the engine's state; the entity shows "paused" while a gate waits.
    const st = e?.attributes.timeline_state ?? e?.state ?? "unavailable";
    const playing = st === "playing";
    const waiting = !!e?.attributes.waiting;
    const pos = this._position(e);
    const dur = t.duration_ms / 1000;
    const pct = dur ? Math.min(100, (pos / dur) * 100) : 0;
    const game = gameLeft(e);
    const label = st === "paused" ? "paused" : waiting ? "waiting" : st;
    const logOpen = !!this._logOpen[t.id];
    return html`
      <section class="card">
        <div class="row">
          <div class="grow">
            <div class="name">${t.name}</div>
            <div class="muted">
              ${this._fmt(dur)} · ${t.lanes} lanes · ${t.cues} cues · ${t.gates} gates
              ${t.entity_id ? html`· <span class="mono">${t.entity_id}</span>` : nothing}
            </div>
          </div>
          <span class="chip ${label}">${label}</span>
        </div>

        <div class="progress" aria-hidden="true"><div style="width:${pct}%"></div></div>
        <div class="row small">
          <span class="mono">${this._fmt(pos, true)} / ${this._fmt(dur)}</span>
          <span class="grow">
            ${waiting
              ? html`Waiting at gate: <b>${e?.attributes.waiting_for}</b>${gateLeft(e) != null
                  ? html` · <span class="mono">${countdown(gateLeft(e)!)}</span> then ${timeoutThen(e!.attributes)}`
                  : nothing}`
              : e?.attributes.current_cue
                ? html`Now: ${e.attributes.current_cue}`
                : nothing}
          </span>
          ${game != null ? html`<span class="mono">Game clock ${this._fmt(game)}</span>` : nothing}
        </div>
        ${e?.attributes.last_error ? html`<p class="error">${e.attributes.last_error}</p>` : nothing}

        <div class="row buttons">
          <button @click=${() => this._service("media_player", playing ? "media_pause" : "media_play", t)}>
            ${playing ? "Pause" : st === "paused" ? "Resume" : "Play"}
          </button>
          <button class="secondary" @click=${() => this._service("media_player", "media_stop", t)}>Stop</button>
          <button class="secondary" @click=${() => this._service("timelines", "reset", t)}>Reset room</button>
          ${waiting
            ? html`<button class="go" @click=${() => this._service("timelines", "release_gate", t)}>Go</button>`
            : nothing}
          <span class="grow"></span>
          <button @click=${() => this._navigate(`/edit/${encodeURIComponent(t.id)}`)}>Edit</button>
          <button class="secondary" @click=${() => this._openEditor(t)}>YAML</button>
          <button
            class="secondary"
            aria-expanded=${logOpen}
            @click=${() => {
              this._logOpen = { ...this._logOpen, [t.id]: !logOpen };
              if (!logOpen) void this._pollLogs();
            }}
          >
            Run log
          </button>
          <button class="danger" @click=${() => this._delete(t)}>Delete</button>
        </div>

        ${logOpen
          ? html`<ol class="log">
              ${(this._logs[t.id] ?? []).map(
                (l) => html`<li class=${l.kind}>
                  <span class="mono">${this._fmt(l.t_ms / 1000, true)}</span>
                  <span class="grow">${l.text}</span>
                  ${l.drift_ms != null ? html`<span class="mono muted">+${l.drift_ms} ms</span>` : nothing}
                </li>`,
              )}
              ${(this._logs[t.id] ?? []).length === 0 ? html`<li class="muted">Nothing yet. Press Play.</li>` : nothing}
            </ol>`
          : nothing}
      </section>
    `;
  }

  private _renderEditor() {
    const t = this._timelines.find((x) => x.id === this._editId);
    return html`
      <div class="backdrop" @click=${(e: Event) => e.target === e.currentTarget && (this._editId = null)}>
        <div class="dialog" role="dialog" aria-modal="true" aria-label="Edit timeline as YAML">
          <div class="row">
            <div class="name grow">Edit “${t?.name}” as YAML</div>
            <button class="secondary" @click=${this._insertExample}>Insert example</button>
          </div>
          <p class="muted small">
            Times are in milliseconds on the 100 ms grid. Cue actions and gate triggers use the same YAML as
            scripts and automations.
          </p>
          <textarea
            spellcheck="false"
            .value=${this._editText}
            @input=${(e: InputEvent) => (this._editText = (e.target as HTMLTextAreaElement).value)}
          ></textarea>
          ${this._editError ? html`<p class="error" role="alert">${this._editError}</p>` : nothing}
          <div class="row buttons">
            <span class="grow"></span>
            <button class="secondary" @click=${() => (this._editId = null)}>Cancel</button>
            <button ?disabled=${this._saving} @click=${this._saveEditor}>${this._saving ? "Saving…" : "Save"}</button>
          </div>
        </div>
      </div>
    `;
  }

  static styles = css`
    :host {
      display: block;
      min-height: 100vh;
      background: var(--primary-background-color);
      color: var(--primary-text-color);
      font-family: var(--paper-font-body1_-_font-family, Roboto, sans-serif);
    }
    .toolbar {
      display: flex;
      align-items: center;
      height: var(--header-height, 56px);
      padding: 0 12px;
      background: var(--app-header-background-color, var(--primary-color));
      color: var(--app-header-text-color, #fff);
    }
    .title { font-size: 20px; margin-left: 12px; }
    .content { max-width: 900px; margin: 0 auto; padding: 24px 16px; }
    .create { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-bottom: 16px; }
    .create label { width: 100%; font-weight: 500; }
    input, textarea {
      font: inherit; border-radius: 8px; border: 1px solid var(--divider-color);
      background: var(--card-background-color); color: var(--primary-text-color);
    }
    input { flex: 1 1 240px; height: 44px; padding: 0 12px; }
    textarea {
      width: 100%; box-sizing: border-box; min-height: 50vh; padding: 12px; resize: vertical;
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 13px; line-height: 1.5;
    }
    button {
      min-height: 40px; padding: 0 16px; border-radius: 8px; border: 0; font: inherit; font-weight: 500;
      background: var(--primary-color); color: var(--text-primary-color, #fff); cursor: pointer;
    }
    button[disabled] { opacity: 0.5; cursor: default; }
    button.secondary { background: transparent; color: var(--primary-text-color); border: 1px solid var(--divider-color); }
    button.danger { background: transparent; color: var(--error-color); border: 1px solid var(--divider-color); }
    button.go { background: var(--warning-color, #ffa600); color: #1a1200; }
    .list { display: flex; flex-direction: column; gap: 12px; }
    .card {
      padding: 16px; border-radius: 12px; background: var(--card-background-color);
      border: 1px solid var(--divider-color); display: flex; flex-direction: column; gap: 10px;
    }
    .row { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
    .buttons { gap: 8px; }
    .grow { flex: 1; min-width: 0; }
    .name { font-weight: 500; font-size: 16px; }
    .muted { color: var(--secondary-text-color); font-size: 14px; }
    .small { font-size: 13px; }
    .mono { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 12.5px; }
    .error { color: var(--error-color); margin: 0; }
    .note { margin-top: 24px; }
    .chip { padding: 3px 10px; border-radius: 999px; font-size: 12px; font-weight: 600; background: var(--divider-color); }
    .chip.playing { background: var(--primary-color); color: var(--text-primary-color, #fff); }
    .chip.waiting { background: var(--warning-color, #ffa600); color: #1a1200; }
    .progress { height: 6px; border-radius: 3px; background: var(--divider-color); overflow: hidden; }
    .progress div { height: 100%; background: var(--primary-color); }
    .log {
      list-style: none; margin: 0; padding: 8px 12px; border-radius: 8px; max-height: 280px; overflow: auto;
      background: var(--primary-background-color); display: flex; flex-direction: column; gap: 4px; font-size: 13px;
    }
    .log li { display: flex; gap: 12px; }
    .log li.error { color: var(--error-color); }
    .log li.gate { color: var(--warning-color, #c77700); }
    .backdrop {
      position: fixed; inset: 0; background: rgba(0, 0, 0, 0.5); display: flex; align-items: center;
      justify-content: center; padding: 16px; z-index: 10;
    }
    .dialog {
      width: min(900px, 100%); max-height: 100%; overflow: auto; box-sizing: border-box; padding: 20px;
      border-radius: 16px; background: var(--card-background-color); display: flex; flex-direction: column; gap: 10px;
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    "timelines-panel": TimelinesPanel;
  }
}
