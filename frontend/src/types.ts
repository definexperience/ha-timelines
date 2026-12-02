/** The slice of HA's frontend `hass` object this panel uses. */
export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, any>;
  last_updated?: string;
}

export interface HomeAssistant {
  callWS<T>(msg: Record<string, unknown>): Promise<T>;
  callService(domain: string, service: string, data?: Record<string, unknown>): Promise<unknown>;
  states: Record<string, HassEntity>;
  language: string;
}

export interface TimelineSummary {
  id: string;
  name: string;
  duration_ms: number;
  lanes: number;
  cues: number;
  gates: number;
  entity_id: string | null;
}

export interface RunLogEntry {
  t_ms: number;
  kind: string;
  text: string;
  drift_ms?: number;
}
