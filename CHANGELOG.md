# Changelog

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
