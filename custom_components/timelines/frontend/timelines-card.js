import { i as h, n as f, r as g, a as v, g as b, A as n, c as m, t as _, b as o, d as w, e as x } from "./chunks/model-D1uK9CSs.js";
var y = Object.defineProperty, $ = Object.getOwnPropertyDescriptor, d = (t, e, i, r) => {
  for (var a = r > 1 ? void 0 : r ? $(e, i) : e, c = t.length - 1, s; c >= 0; c--)
    (s = t[c]) && (a = (r ? s(e, i, a) : s(a)) || a);
  return r && a && y(e, i, a), a;
};
const u = (t) => {
  const e = Math.max(0, Math.round(t)), i = Math.floor(e / 3600), r = Math.floor(e % 3600 / 60), a = String(e % 60).padStart(2, "0");
  return i ? `${i}:${String(r).padStart(2, "0")}:${a}` : `${r}:${a}`;
};
let l = class extends v {
  constructor() {
    super(...arguments), this._error = "";
  }
  static getConfigForm() {
    return {
      schema: [
        { name: "entity", required: !0, selector: { entity: { domain: "media_player", integration: "timelines" } } },
        { name: "name", selector: { text: {} } },
        {
          type: "grid",
          name: "",
          schema: [
            { name: "show_game_clock", selector: { boolean: {} } },
            { name: "show_stop", selector: { boolean: {} } },
            { name: "show_reset", selector: { boolean: {} } }
          ]
        }
      ],
      computeLabel: (t) => ({
        entity: "Timeline",
        name: "Name (optional)",
        show_game_clock: "Show game clock",
        show_stop: "Show Stop",
        show_reset: "Show Reset room"
      })[t.name] ?? t.name
    };
  }
  static getStubConfig(t) {
    return { entity: Object.keys(t.states).find(
      (i) => i.startsWith("media_player.") && t.states[i].attributes.timeline_id !== void 0
    ) ?? "", show_game_clock: !0, show_stop: !0, show_reset: !0 };
  }
  setConfig(t) {
    if (!t.entity) throw new Error("Choose a timeline (entity)");
    this._config = { show_game_clock: !0, show_reset: !0, show_stop: !0, ...t };
  }
  getCardSize() {
    return 3;
  }
  getGridOptions() {
    return { columns: 12, min_columns: 6, rows: 3, min_rows: 3 };
  }
  connectedCallback() {
    super.connectedCallback(), this._ticker = window.setInterval(() => {
      this._entity?.attributes.timeline_state === "playing" && this.requestUpdate();
    }, 250);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), window.clearInterval(this._ticker);
  }
  get _entity() {
    return this._config ? this.hass?.states[this._config.entity] : void 0;
  }
  _position(t) {
    let e = Number(t.attributes.media_position ?? 0);
    return t.attributes.timeline_state === "playing" && !t.attributes.waiting && t.attributes.media_position_updated_at && (e += (Date.now() - new Date(t.attributes.media_position_updated_at).getTime()) / 1e3), Math.min(e, Number(t.attributes.media_duration ?? e));
  }
  _timeout(t) {
    const e = b(t), i = Number(t.attributes.gate_timeout ?? 0);
    if (e == null || !i) return n;
    const r = Math.max(0, Math.min(100, e / i * 100));
    return o`<div class="timeout" aria-label="Gate times out in ${m(e)}">
      <span class="timeout-text"><b>${m(e)}</b> then ${_(t.attributes)}</span>
      <div class="timeout-bar"><div style="width:${r}%"></div></div>
    </div>`;
  }
  async _call(t, e, i) {
    if (!(!this.hass || !this._config) && !(i && !confirm(i)))
      try {
        await this.hass.callService(t, e, { entity_id: this._config.entity }), this._error = "";
      } catch (r) {
        this._error = r.message ?? String(r);
      }
  }
  render() {
    if (!this._config) return n;
    const t = this._entity;
    if (!t)
      return o`<ha-card><div class="pad warn">Timeline not found: ${this._config.entity}</div></ha-card>`;
    const e = t.attributes.timeline_state ?? t.state, i = !!t.attributes.waiting, r = this._position(t), a = Number(t.attributes.media_duration ?? 0), c = a ? Math.min(100, r / a * 100) : 0, s = this._config.show_game_clock ? w(t) : null, p = this._config.name || String(t.attributes.friendly_name ?? "").replace(/^Timeline /, "");
    return o`
      <ha-card>
        <div class="pad">
          <div class="top">
            <div class="grow">
              <div class="name">${p}</div>
              <span class="chip ${e === "paused" ? "paused" : i ? "waiting" : e}">${e === "paused" ? "Paused" : i ? "Waiting" : e === "playing" ? "Playing" : "Ready"}</span>
            </div>
            ${s != null ? o`<div class="clock ${s < 60 ? "low" : ""}" aria-label="Game time left">
                  <div class="clock-value">${u(s)}</div>
                  <div class="clock-label">game time left</div>
                </div>` : n}
          </div>

          ${i ? o`<div class="gate" role="status">
                <div class="grow">
                  <div class="gate-title">Waiting at gate</div>
                  <div class="gate-name">${t.attributes.waiting_for}</div>
                  ${this._timeout(t)}
                </div>
                <button class="go" @click=${() => this._call("timelines", "release_gate")}>Go</button>
              </div>` : o`<div class="now">${t.attributes.current_cue && e !== "idle" ? o`Now: <b>${t.attributes.current_cue}</b>` : o`&nbsp;`}</div>`}

          <div class="progress" aria-hidden="true"><div style="width:${c}%"></div></div>
          <div class="times"><span>${u(r)}</span><span>${u(a)}</span></div>

          ${t.attributes.last_error ? o`<div class="warn">${t.attributes.last_error}</div>` : n}
          ${this._error ? o`<div class="warn">${this._error}</div>` : n}

          <div class="buttons">
            <button class="primary" @click=${() => this._call("media_player", e === "playing" ? "media_pause" : "media_play")}>
              ${e === "playing" ? "Pause" : e === "paused" ? "Resume" : "Play"}
            </button>
            ${this._config.show_stop ? o`<button @click=${() => this._call("media_player", "media_stop", e !== "idle" ? `Stop “${p}”?` : void 0)}>Stop</button>` : n}
            ${this._config.show_reset ? o`<button @click=${() => this._call("timelines", "reset", `Reset the room for “${p}”? This stops the show.`)}>Reset room</button>` : n}
          </div>
        </div>
      </ha-card>
    `;
  }
};
l.styles = h`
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
d([
  f({ attribute: !1 })
], l.prototype, "hass", 2);
d([
  g()
], l.prototype, "_config", 2);
d([
  g()
], l.prototype, "_error", 2);
l = d([
  x("timelines-card")
], l);
window.customCards = window.customCards ?? [];
window.customCards.some((t) => t.type === "timelines-card") || window.customCards.push({
  type: "timelines-card",
  name: "Timeline",
  description: "Play a Timelines show: progress, gate, game clock and controls for the game master.",
  preview: !0
});
export {
  l as TimelinesCard
};
