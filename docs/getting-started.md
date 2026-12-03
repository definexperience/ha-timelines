# Getting started: your first show

This guide builds a one-minute escape-room scene: the lights dim when the game starts, the show waits until the players solve a keypad, then an alarm goes off and the drawer opens. It takes about ten minutes.

You need Timelines installed and added (see the [README](../README.md#install)), and a few entities to drive. Any light works; for the keypad, an `input_boolean` you can switch by hand is fine while you build (Settings → Devices & services → Helpers → Create helper → Toggle, named "Keypad solved").

## 1. Create the timeline

1. Open **Timelines** in the sidebar.
2. Type a name, for example **The Lab**, and press **Create**. The editor opens.
3. In **Timeline settings** on the right, set **Length** to 60 seconds.

## 2. Add lanes

Lanes group cues; the show plays all lanes at the same time.

1. Press **+ Lane** twice and select each lane to rename it, for example **Lights** and **Doors**.
2. The order and the colours are only for you: use **Move up / Move down** to reorder.

## 3. Place cues

1. **Double-click** in the Lights lane near the start. A cue appears at that time.
2. In the inspector: name it **Dim to blue**, then under **Action** pick *Light: Turn on*, choose your light, and set a colour and brightness.
3. Press **Test cue now** to try the action straight away, without playing the show.
4. Add a second cue in the Lights lane at about 0:24, named **Red alarm**. Tick **Has a length**, set it to 6 seconds, and give it an **End action** that sets the light back to blue. The cue now shows as a block you can stretch by dragging its right edge.
5. In the Doors lane, add **Open drawer** at about 0:22 with whatever opens your drawer (a lock, a switch, a script).

Drag cues left and right to move them, or up and down to another lane; they snap to the grid chosen under **Snap** (0.1, 0.5 or 1 s). **Undo** (Ctrl+Z) undoes any change.

## 4. Add a gate

A gate holds the show until something happens.

1. Press **+ Gate** and drag its tag on the ruler to 0:20 (before the alarm and the drawer).
2. Name it **Keypad solved** and add a trigger under **Continue when**: *Entity → State*, your "Keypad solved" helper, to *On*.
3. Leave **Timeout** off: the gate waits until the keypad is solved, or until someone presses **Go**.
4. Or tick **Timeout** and choose what happens when it runs out: continue, stop, or **Jump to a marker**. Put a marker (for example **Hint 1**) before the gate and the show replays the hint part every time the players take too long, until they solve it.

## 5. Save and play

1. Press **Save** (or Ctrl+S).
2. Press **Play**. The playhead runs, cues light up as they fire, and at 0:20 the gate tag pulses: the show is waiting.
3. Switch the "Keypad solved" helper on (or press **Go**). The alarm and the drawer follow.

Open **Run log** on the Timelines page to see every cue with how many milliseconds late it fired.

## 6. Reset for the next group

1. In **Timeline settings**, under **On Reset**, choose *Run the reset actions below* and add actions that put the room back: lights to work mode, drawer locked, the keypad helper off.
2. **Reset** (in the editor, on the Timelines page, or on the card) stops the show and runs those actions.

Alternatively choose *Restore everything to how it was before play*: Timelines remembers the state of every entity the show touches when you press Play, and puts it back.

## 7. Game clock and the dashboard card

1. In **Timeline settings**, tick **Game clock** and set the game time, for example 60 minutes. It counts down while the show plays, also while a gate waits, and fires the `timelines_game_clock_expired` event at zero.
2. On a dashboard, add the **Timeline** card and pick your timeline. The game master gets the progress, the gate the show waits at with a big **Go** button, the time left, and Play / Pause, Stop and Reset.

## 8. Markers, seeking and loops

- **Double-click the Markers row** (or press **+ Marker**) to add a marker there, for example **Act 2**. Double-click it (or use **Go to marker**) to jump there; automations can do the same with `timelines.seek` and `marker: Act 2`.
- **Click the ruler** to move the playhead. **On seek** in the toolbar decides what happens to the cues you skip: *Chase* gives each lane the state it would have at that point (lights the right colour, doors locked or open); *Fire nothing* just moves the playhead.
- **Loop only a region**: in Timeline settings, tick *Loop* and *Loop only a region*, then drag the region's edges on the ruler. The show plays up to the region, repeats it, and continues to the end once the loop count is done.
- **Game clock cues** (Timeline settings → Game clock → + Cue) fire at a game time, for example a warning sound at "10:00 left", regardless of where the playhead is.
- **Delay offset**: select a lane and set a negative offset (e.g. −80 ms) to fire its cues earlier when its devices are slow.
- **Several cues at once**: shift-click to select more cues, drag one to move them all, Ctrl+C / Ctrl+V to copy them.

## Tips

- **Loop**: tick *Loop* in Timeline settings to repeat the show a number of times or forever (handy for ambience and light shows).
- **If Home Assistant restarts mid-show**: choose per timeline whether the show stays paused (the game master presses Resume), resumes by itself, or stays stopped.
- **Mute a lane** with the speaker button next to its name to try the show without, say, the sound (save to keep it).
- **Automations**: every timeline is a `media_player` entity and fires events for cues, gates, loops and the game clock. See the [README](../README.md#using-a-timeline-in-automations).
- **YAML**: the **YAML** button on the Timelines page shows the whole timeline as text, handy for copying a show between systems.
