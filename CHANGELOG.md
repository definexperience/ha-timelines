# Changelog

## 0.2.0-beta.6

- **Drag cues to another lane**: drag up or down; a multi-selection moves together and stays on existing lanes. Undo puts them back.
- **Double-click the Markers row** to add a marker at that spot (the row is now always shown).
- **Mute button** on every lane, right of its name.

## 0.2.0-beta.5

- The **Reset room** button is now called **Reset** (editor, Timelines page, dashboard card); the setting is **On Reset**.

## 0.2.0-beta.4

- **Fix: chase re-ran cues the playhead had already passed.** Chase now compares where the playhead was with where it goes. Forward: per lane, only the last change in the skipped stretch runs. Back: only lanes that changed in between go back to their state at the new position. A stopped show remembers where it stopped; after Reset room, chase starts from scratch. The same applies to a gate timeout that jumps to a marker.

## 0.2.0-beta.3

- **Gate timeout countdown**: while a gate with a timeout waits, the dashboard card, the Timelines page and the editor show the time left and what happens then ("0:44 then jumps to Act 2"); the card has a small bar that runs down. In the editor, a gate tag shows its timeout (also when not playing).
- Pausing while a gate waits now keeps the time left on its timeout (it used to start over), also across an HA restart.
- New entity attributes: `gate_timeout`, `gate_timeout_remaining`, `gate_on_timeout`, `gate_timeout_marker`.

## 0.2.0-beta.2

- **Gate timeout can jump to a marker**: besides continue and stop, a gate that times out can jump to a marker and play on from there. Jumping back before the gate repeats that part (a hint loop) until the players solve it. Skipped cues follow the timeline's seek setting (chase or fire nothing).

## 0.2.0-beta.1

- **Seek**: click the ruler, `timelines.seek` (position or marker) or `media_player.media_seek`. Chase (per lane, the state it would have there) or fire nothing, chosen per seek; the timeline's default is a setting. Seeking a stopped timeline leaves it paused there.
- **Markers**: named points on the timeline; drag, rename, double-click to jump.
- **Loop region**: loop part of the timeline N times or forever, then continue to the end.
- **Game clock cues**: fire at a game time ("10 minutes left"), independent of the playhead; they survive restarts and pauses.
- **Delay offset per lane** (−5000 to +5000 ms) to line up slow devices.
- **Nested timelines**: a cue can play another timeline; saving refuses a timeline that would play itself.
- **Editor**: shift-click multi-select, move several cues at once, Ctrl+C / Ctrl+V, a markers row, loop-region handles on the ruler, lane offset field, game clock cues in the settings.

## 0.1.0

First stable release: 0.1.0-beta.1 tested in a real game without changes.

## 0.1.0-beta.1

First beta. Everything planned for v0.1:

- Visual timeline editor in the sidebar: lanes, cues and gates on a time ruler; drag to move and resize; snap 0.1 / 0.5 / 1 s; zoom; undo and redo; Home Assistant's own action and trigger editors with a YAML fallback; Test cue.
- Playback engine: cues run any action on time without waiting for slow devices; gates wait for triggers, Go, or a timeout (continue or stop); loop; pause and resume; reset via reset actions or restoring the pre-show state; game clock; run log with drift per cue.
- One `media_player` entity per timeline, the `timelines.reset`, `timelines.release_gate` and `timelines.set_loop` services, and events for cues, gates, loops, finishing and the game clock. Waiting at a gate shows as paused; Play then acts as Go.
- Dashboard card for the game master.
- Shows running during a Home Assistant restart stay paused, resume or stop, per timeline.
- Fixes since the alphas: the entity updates after saving a timeline; a show paused at a gate shows "Paused", not "Waiting"; the game clock counts down live everywhere.

## Alphas (0.1.0-alpha.1 – alpha.5)

Test builds while developing milestones M1–M5.
