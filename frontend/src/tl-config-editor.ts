import { LitElement, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { dump, load } from "js-yaml";
import { loadHaEditors } from "./ha-editors";
import type { HomeAssistant } from "./types";

/**
 * Edits a list of HA actions or triggers. Uses HA's own visual editor when it
 * can be loaded, with a YAML view the user can always switch to.
 * Fires "value-changed" with detail.value = the new list.
 */
@customElement("tl-config-editor")
export class TlConfigEditor extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;
  @property({ attribute: false }) value: Record<string, unknown>[] = [];
  @property() kind: "action" | "trigger" = "action";
  @property() label = "";

  @state() private _haReady = false;
  @state() private _yaml = false;
  @state() private _text = "";
  @state() private _error = "";

  connectedCallback(): void {
    super.connectedCallback();
    void loadHaEditors().then((ok) => (this._haReady = ok));
  }

  protected willUpdate(changed: Map<string, unknown>): void {
    if (changed.has("value") && this._yaml && !this._error) {
      this._text = this.value.length ? dump(this.value, { lineWidth: 100, noRefs: true }) : "";
    }
  }

  private _emit(value: Record<string, unknown>[]) {
    this.dispatchEvent(new CustomEvent("value-changed", { detail: { value }, bubbles: true, composed: true }));
  }

  private _toggleYaml() {
    if (!this._yaml) {
      this._text = this.value.length ? dump(this.value, { lineWidth: 100, noRefs: true }) : "";
      this._error = "";
    } else if (this._error) {
      return; // fix the YAML first
    }
    this._yaml = !this._yaml;
  }

  private _onYaml(e: InputEvent) {
    this._text = (e.target as HTMLTextAreaElement).value;
    try {
      const parsed = this._text.trim() ? load(this._text) : [];
      const list = parsed == null ? [] : Array.isArray(parsed) ? parsed : [parsed];
      if (!list.every((x) => x && typeof x === "object" && !Array.isArray(x))) {
        throw new Error(`Each ${this.kind} must be a mapping`);
      }
      this._error = "";
      this._emit(list as Record<string, unknown>[]);
    } catch (err) {
      this._error = (err as Error).message;
    }
  }

  protected render() {
    const visual = this._haReady && !this._yaml;
    return html`
      <div class="head">
        <span class="label">${this.label}</span>
        ${this._haReady
          ? html`<button class="link" @click=${this._toggleYaml}>${this._yaml ? "Visual editor" : "Edit in YAML"}</button>`
          : nothing}
      </div>
      ${visual
        ? this.kind === "action"
          ? html`<ha-automation-action
              .hass=${this.hass}
              .actions=${this.value}
              @value-changed=${(e: CustomEvent) => {
                e.stopPropagation();
                this._emit(e.detail.value);
              }}
            ></ha-automation-action>`
          : html`<ha-automation-trigger
              .hass=${this.hass}
              .triggers=${this.value}
              @value-changed=${(e: CustomEvent) => {
                e.stopPropagation();
                this._emit(e.detail.value);
              }}
            ></ha-automation-trigger>`
        : html`<textarea
              spellcheck="false"
              .value=${this._yaml ? this._text : this.value.length ? dump(this.value, { lineWidth: 100, noRefs: true }) : ""}
              @input=${(e: InputEvent) => {
                this._yaml = true;
                this._onYaml(e);
              }}
              placeholder=${this.kind === "action"
                ? "- action: light.turn_on\n  target:\n    entity_id: light.room"
                : "- trigger: state\n  entity_id: binary_sensor.door\n  to: \"on\""}
            ></textarea>
            ${this._error ? html`<p class="error">YAML: ${this._error}</p>` : nothing}`}
    `;
  }

  static styles = css`
    :host { display: block; }
    .head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px; }
    .label { font-size: 13px; font-weight: 500; color: var(--secondary-text-color); }
    .link { background: none; border: 0; color: var(--primary-color); cursor: pointer; font: inherit; font-size: 13px; padding: 4px; }
    .link[disabled] { color: var(--secondary-text-color); cursor: default; }
    textarea {
      width: 100%; box-sizing: border-box; min-height: 120px; padding: 10px; resize: vertical; border-radius: 8px;
      border: 1px solid var(--divider-color); background: var(--primary-background-color); color: var(--primary-text-color);
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 12.5px; line-height: 1.5;
    }
    .error { color: var(--error-color); font-size: 13px; margin: 4px 0 0; }
  `;
}
