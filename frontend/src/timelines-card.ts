import { LitElement, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { countdown, gameLeft, gateLeft, timeoutThen } from "./model";
import type { HassEntity, HomeAssistant } from "./types";

interface CardConfig {
  type: string;
  entity: string;
  name?: string;
  show_game_clock?: boolean;
  show_reset?: boolean;
  show_stop?: boolean;
}

const fmtClock = (seconds: number) => {
  const s = Math.max(0, Math.round(seconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = String(s % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${sec}` : `${m}:${sec}`;
};

/** Dashboard card for the game master: progress, gate, game clock and controls. */
@customElement("timelines-card")
export class TimelinesCard extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;
  @state() private _config?: CardConfig;
  @state() private _error = "";
  private _ticker?: number;

  static getConfigForm() {
    return {
      schema: [
        { name: "entity", required: true, selector: { entity: { domain: "media_player", integration: "timelines" } } },
        { name: "name", selector: { text: {} } },
        {
          type: "grid",
          name: "",
          schema: [
            { name: "show_game_clock", selector: { boolean: {} } },
            { name: "show_stop", selector: { boolean: {} } },
            { name: "show_reset", selector: { boolean: {} } },
          ],
        },
      ],
      computeLabel: (s: { name: string }) =>
        ({
          entity: "Timeline",
          name: "Name (optional)",
          show_game_clock: "Show game clock",
          show_stop: "Show Stop",
          show_reset: "Show Reset room",
        })[s.name] ?? s.name,
    };
  }

  static getStubConfig(hass: HomeAssistant) {
    const entity = Object.keys(hass.states).find(
      (id) => id.startsWith("media_player.") && hass.states[id].attributes.timeline_id !== undefined,
    );
    return { entity: entity ?? "", show_game_clock: true, show_stop: true, show_reset: true };
  }

  setConfig(config: CardConfig) {
    if (!config.entity) throw new Error("Choose a timeline (entity)");
    this._config = { show_game_clock: true, show_reset: true, show_stop: true, ...config };
  }

  getCardSize() {
    return 3;
  }

  getGridOptions() {
    return { columns: 12, min_columns: 6, rows: 3, min_rows: 3 };
  }

  connectedCallback(): void {
    super.connectedCallback();
    this._ticker = window.setInterval(() => {
      if (this._entity?.attributes.timeline_state === "playing") this.requestUpdate();
    }, 250);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    window.clearInterval(this._ticker);
  }

  private get _entity(): HassEntity | undefined {
    return this._config ? this.hass?.states[this._config.entity] : undefined;
  }

  private _position(e: HassEntity): number {
    let pos = Number(e.attributes.media_position ?? 0);
    if (e.attributes.timeline_state === "playing" && !e.attributes.waiting && e.attributes.media_position_updated_at) {
      pos += (Date.now() - new Date(e.attributes.media_position_updated_at).getTime()) / 1000;
    }
    return Math.min(pos, Number(e.attributes.media_duration ?? pos));
  }

  private _timeout(e: HassEntity) {
    const left = gateLeft(e);
    const total = Number(e.attributes.gate_timeout ?? 0);
    if (left == null || !total) return nothing;
    const pct = Math.max(0, Math.min(100, (left / total) * 100));
    return html`<div class="timeout" aria-label="Gate times out in ${countdown(left)}">
      <span class="timeout-text"><b>${countdown(left)}</b> then ${timeoutThen(e.attributes)}</span>
      <div class="timeout-bar"><div style="width:${pct}%"></div></div>
    </div>`;
  }

  private async _call(domain: string, service: string, confirmText?: string) {
    if (!this.hass || !this._config) return;
    if (confirmText && !confirm(confirmText)) return;
    try {
      await this.hass.callService(domain, service, { entity_id: this._config.entity });
      this._error = "";
    } catch (err) {
      this._error = (err as Error).message ?? String(err);
    }
  }

  protected render() {
    if (!this._config) return nothing;
    const e = this._entity;
    if (!e) {
      return html`<ha-card><div class="pad warn">Timeline not found: ${this._config.entity}</div></ha-card>`;
    }
    const tstate: string = e.attributes.timeline_state ?? e.state;
    const waiting = !!e.attributes.waiting;
    const pos = this._position(e);
    const dur = Number(e.attributes.media_duration ?? 0);
    const pct = dur ? Math.min(100, (pos / dur) * 100) : 0;
    const game = this._config.show_game_clock ? gameLeft(e) : null;
    const name = this._config.name || String(e.attributes.friendly_name ?? "").replace(/^Timeline /, "");
    const label = tstate === "paused" ? "Paused" : waiting ? "Waiting" : tstate === "playing" ? "Playing" : "Ready";
    return html`
      <ha-card>
        <div class="pad">
          <div class="top">
            <div class="grow">
              <div class="name">${name}</div>
              <span class="chip ${tstate === "paused" ? "paused" : waiting ? "waiting" : tstate}">${label}</span>
            </div>
            ${game != null
              ? html`<div class="clock ${game < 60 ? "low" : ""}" aria-label="Game time left">
                  <div class="clock-value">${fmtClock(game)}</div>
                  <div class="clock-label">game time left</div>
                </div>`
              : nothing}
          </div>

          ${waiting
            ? html`<div class="gate" role="status">
                <div class="grow">
                  <div class="gate-title">Waiting at gate</div>
                  <div class="gate-name">${e.attributes.waiting_for}</div>
                  ${this._timeout(e)}
                </div>
                <button class="go" @click=${() => this._call("timelines", "release_gate")}>Go</button>
              </div>`
            : html`<div class="now">${e.attributes.current_cue && tstate !== "idle" ? html`Now: <b>${e.attributes.current_cue}</b>` : html`&nbsp;`}</div>`}

          <div class="progress" aria-hidden="true"><div style="width:${pct}%"></div></div>
          <div class="times"><span>${fmtClock(pos)}</span><span>${fmtClock(dur)}</span></div>

          ${e.attributes.last_error ? html`<div class="warn">${e.attributes.last_error}</div>` : nothing}
          ${this._error ? html`<div class="warn">${this._error}</div>` : nothing}

          <div class="buttons">
            <button class="primary" @click=${() => this._call("media_player", tstate === "playing" ? "media_pause" : "media_play")}>
              ${tstate === "playing" ? "Pause" : tstate === "paused" ? "Resume" : "Play"}
            </button>
            ${this._config.show_stop
              ? html`<button @click=${() => this._call("media_player", "media_stop", tstate !== "idle" ? `Stop “${name}”?` : undefined)}>Stop</button>`
              : nothing}
            ${this._config.show_reset
              ? html`<button @click=${() => this._call("timelines", "reset", `Reset the room for “${name}”? This stops the show.`)}>Reset room</button>`
              : nothing}
          </div>
        </div>
      </ha-card>
    `;
  }

  static styles = css`
    .pad { padding: 16px; display: flex; flex-direction: column; gap: 10px; }
    .top { display: flex; align-items: flex-start; gap: 12px; }
    .grow { flex: 1; min-width: 0; }
    .name { font-size: 18px; font-weight: 500; margin-bottom: 4px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .chip { display: inline-block; padding: 2px 10px; border-radius: 999px; font-size: 12px; font-weight: 600; background: var(--divider-color); }
    .chip.playing { background: var(--primary-color); color: var(--text-primary-color, #fff); }
    .chip.waiting { background: var(--warning-color, #ffa600); color: #1a1200; }
    .clock { text-align: right; }
    .clock-value { font-size: 34px; font-weight: 600; font-variant-numeric: tabular-nums; line-height: 1.1; }
    .clock.low .clock-value { color: var(--error-color); }
    .clock-label { font-size: 12px; color: var(--secondary-text-color); }
    .gate {
      display: flex; align-items: center; gap: 12px; padding: 10px 12px; border-radius: 10px;
      background: color-mix(in srgb, var(--warning-color, #ffa600) 18%, transparent); border: 1px solid var(--warning-color, #ffa600);
    }
    .gate-title { font-size: 12px; color: var(--secondary-text-color); }
    .gate-name { font-weight: 600; }
    .timeout { margin-top: 6px; display: flex; flex-direction: column; gap: 4px; }
    .timeout-text { font-size: 12.5px; color: var(--secondary-text-color); font-variant-numeric: tabular-nums; }
    .timeout-text b { color: var(--primary-text-color); }
    .timeout-bar { height: 4px; border-radius: 2px; background: color-mix(in srgb, var(--warning-color, #ffa600) 25%, transparent); overflow: hidden; }
    .timeout-bar div { height: 100%; background: var(--warning-color, #ffa600); }
    .now { font-size: 14px; color: var(--secondary-text-color); min-height: 20px; }
    .now b { color: var(--primary-text-color); font-weight: 500; }
    .progress { height: 8px; border-radius: 4px; background: var(--divider-color); overflow: hidden; }
    .progress div { height: 100%; background: var(--primary-color); }
    .times { display: flex; justify-content: space-between; font-size: 12px; color: var(--secondary-text-color); font-variant-numeric: tabular-nums; }
    .warn { color: var(--error-color); font-size: 13px; }
    .buttons { display: flex; gap: 8px; flex-wrap: wrap; }
    button {
      min-height: 44px; padding: 0 16px; border-radius: 10px; font: inherit; font-weight: 500; cursor: pointer; flex: 1 1 auto;
      background: transparent; color: var(--primary-text-color); border: 1px solid var(--divider-color);
    }
    button.primary { background: var(--primary-color); color: var(--text-primary-color, #fff); border-color: transparent; }
    button.go { background: var(--warning-color, #ffa600); color: #1a1200; border-color: transparent; font-weight: 700; min-width: 88px; flex: none; }
  `;
}

declare global {
  interface Window {
    customCards?: { type: string; name: string; description: string; preview?: boolean }[];
  }
}

window.customCards = window.customCards ?? [];
if (!window.customCards.some((c) => c.type === "timelines-card")) {
  window.customCards.push({
    type: "timelines-card",
    name: "Timeline",
    description: "Play a Timelines show: progress, gate, game clock and controls for the game master.",
    preview: true,
  });
}
