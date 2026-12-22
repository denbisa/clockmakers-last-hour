// Puzzle chain: plant key -> drawer (screwdriver + note) -> safe keypad 0725
// (gear + crank) -> clock panel -> painting safe (iron key) -> door dial ☾⚙⚿ -> escape.
export const SAFE_CODE = '0725';
export const DIAL_ORDER = ['☾', '⚙', '⚿', '★', '♜'];
export const DIAL_ANSWER = ['☾', '⚙', '⚿'];
export const ITEMS = {
  brassKey:  { icon: '🗝️', name: 'Brass key',    use: 'A small brass key, still warm from the plant soil.' },
  screw:     { icon: '🪛', name: 'Screwdriver',  use: 'For the clock panel screws.' },
  note:      { icon: '✉️', name: 'Torn note',    use: '“Time is the key. Four numbers, hour first.”' },
  gear:      { icon: '⚙️', name: 'Clock gear',   use: 'The missing gear from the great clock.' },
  crank:     { icon: '🔩', name: 'Crank handle', use: 'Winds the great clock once it has its gear.' },
  ironKey:   { icon: '🔑', name: 'Iron key',     use: 'Heavy. It fits the door padlock.' },
};
export const HINTS = [
  'Something glints in the plant pot by the desk.',
  'The brass key opens the desk drawer.',
  'The note says time is the key — the great clock stopped at 7:25. Try 0725 on the safe.',
  'Screwdriver on the clock panel, then fit the gear and crank. Wind it.',
  'The painting hid a safe. Take the iron key to the door padlock.',
  'The dial wants the symbols from the painting safe, in order: ☾ then ⚙ then ⚿. Click the door to turn it.',
];
export function freshState() {
  return { items: [], selected: null, drawerOpen: false, safeOpen: false,
    panelOpen: false, gearIn: false, wound: false, paintingOpen: false,
    padlockOpen: false, dialStep: 0, dialIndex: 0, escaped: false,
    hintsUsed: 0, startedAt: Date.now() };
}
export function locksDone(s) {
  return [s.padlockOpen, s.dialStep >= 3, s.escaped].filter(Boolean).length;
}
