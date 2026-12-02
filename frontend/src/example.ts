/** Example timeline shown by "Insert example" in the YAML editor. */
export const exampleYaml = (id: string, name: string) => `# Example: a 60-second escape-room scene. Times are in milliseconds,
# on the 100 ms grid. Replace the entity ids with your own.
id: ${id}
name: ${name}
duration_ms: 60000
settings:
  loop:
    enabled: false
    count: null          # null = loop forever (when enabled)
  game_clock_ms: 300000  # 5 minutes; remove or set null for no game clock
  on_restart: paused
  reset:
    mode: lane           # lane = run the actions below; restore = back to pre-show state
    actions:
      - action: light.turn_on
        target: { entity_id: light.room }
        data: { brightness_pct: 100 }
lanes:
  - id: lights
    name: Lights
    cues:
      - id: dim
        name: Dim to blue
        start_ms: 0
        action:
          action: light.turn_on
          target: { entity_id: light.room }
          data: { rgb_color: [0, 80, 255], brightness_pct: 30 }
      - id: alarm
        name: Red alarm
        start_ms: 24000
        duration_ms: 6000
        action:
          action: light.turn_on
          target: { entity_id: light.room }
          data: { rgb_color: [255, 0, 0], brightness_pct: 100 }
        end_action:
          action: light.turn_on
          target: { entity_id: light.room }
          data: { rgb_color: [0, 80, 255], brightness_pct: 30 }
  - id: notify
    name: Notifications
    cues:
      - id: hint
        name: Log a hint
        start_ms: 13000
        action:
          action: logbook.log
          data: { name: Timelines, message: "Clue 1 shown" }
gates:
  - id: keypad
    name: Keypad solved
    at_ms: 20000
    triggers:
      - trigger: state
        entity_id: input_boolean.keypad_solved
        to: "on"
    # no timeout_ms: waits forever; use the Go button to pass it by hand
`;
