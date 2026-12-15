// Game timings. TODO: confirm both values with the museum team
// (the flowchart mentions 1 min; the prototype shows a 5-second countdown).

// Time without any touch before asking "Ei, tem alguém aí?".
export const IDLE_TIMEOUT_MS = 30_000

// Seconds the question stays on screen before the game resets.
export const IDLE_COUNTDOWN_SECONDS = 5

// Curiosity points a child must open before BACK leaves a creature.
export const MIN_POINTS_TO_LEAVE = 2

// How long the "touch the points first" notice stays on screen.
export const BACK_NOTICE_MS = 6000
