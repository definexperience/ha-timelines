/** The slice of HA's frontend `hass` object this panel uses. */
export interface HomeAssistant {
  callWS<T>(msg: Record<string, unknown>): Promise<T>;
  language: string;
}

export interface TimelineSummary {
  id: string;
  name: string;
  duration_ms: number;
  lanes: number;
  cues: number;
  gates: number;
}
