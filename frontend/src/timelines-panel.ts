import { LitElement, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import type { HomeAssistant, TimelineSummary } from "./types";

/**
 * Timelines sidebar panel — M1 shell.
 * Lists, creates and deletes timelines over the WebSocket API.
 * The track editor (lanes, cues, gates, playhead) arrives in milestone M4.
 */
@customElement("timelines-panel")
export class TimelinesPanel extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;
  @property({ type: Boolean }) narrow = false;

  @state() private _timelines: TimelineSummary[] = [];
  @state() private _loading = true;
  @state() private _error = "";
  @state() private _newName = "";

  private _loaded = false;

  protected updated(): void {
    if (this.hass && !this._loaded) {
      this._loaded = true;
      void this._refresh();
    }
  }

  private async _refresh(): Promise<void> {
    if (!this.hass) return;
    this._loading = true;
    try {
      this._timelines = await this.hass.callWS<TimelineSummary[]>({ type: "timelines/list" });
      this._error = "";
    } catch (err) {
      this._error = `Could not load timelines: ${(err as Error).message ?? err}`;
    } finally {
      this._loading = false;
    }
  }

  private async _create(ev: Event): Promise<void> {
    ev.preventDefault();
    const name = this._newName.trim();
    if (!name || !this.hass) return;
    try {
      await this.hass.callWS({ type: "timelines/create", name });
      this._newName = "";
      await this._refresh();
    } catch (err) {
      this._error = `Could not create timeline: ${(err as Error).message ?? err}`;
    }
  }

  private async _delete(item: TimelineSummary): Promise<void> {
    if (!this.hass || !confirm(`Delete timeline “${item.name}”? This cannot be undone.`)) return;
    try {
      await this.hass.callWS({ type: "timelines/delete", timeline_id: item.id });
      await this._refresh();
    } catch (err) {
      this._error = `Could not delete timeline: ${(err as Error).message ?? err}`;
    }
  }

  private _duration(ms: number): string {
    const s = Math.round(ms / 1000);
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  }

  protected render() {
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
            : html`
                <ul class="list">
                  ${this._timelines.map(
                    (t) => html`
                      <li>
                        <div>
                          <div class="name">${t.name}</div>
                          <div class="muted">
                            ${this._duration(t.duration_ms)} · ${t.lanes} lanes · ${t.cues} cues ·
                            ${t.gates} gates
                          </div>
                        </div>
                        <button class="secondary" @click=${() => this._delete(t)}>Delete</button>
                      </li>
                    `,
                  )}
                </ul>
              `}
        <p class="muted note">Editor with lanes, cues and gates comes in the next milestone.</p>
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
    .content { max-width: 760px; margin: 0 auto; padding: 24px 16px; }
    .create { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-bottom: 16px; }
    .create label { width: 100%; font-weight: 500; }
    input {
      flex: 1 1 240px; height: 44px; padding: 0 12px; font: inherit; border-radius: 8px;
      border: 1px solid var(--divider-color); background: var(--card-background-color);
      color: var(--primary-text-color);
    }
    button {
      height: 44px; padding: 0 18px; border-radius: 8px; border: 0; font: inherit; font-weight: 500;
      background: var(--primary-color); color: var(--text-primary-color, #fff); cursor: pointer;
    }
    button[disabled] { opacity: 0.5; cursor: default; }
    button.secondary {
      background: transparent; color: var(--error-color);
      border: 1px solid var(--divider-color);
    }
    .list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 8px; }
    .list li {
      display: flex; justify-content: space-between; align-items: center; gap: 12px;
      padding: 12px 16px; border-radius: 12px; background: var(--card-background-color);
      border: 1px solid var(--divider-color);
    }
    .name { font-weight: 500; }
    .muted { color: var(--secondary-text-color); font-size: 14px; }
    .error { color: var(--error-color); }
    .note { margin-top: 24px; }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    "timelines-panel": TimelinesPanel;
  }
}
