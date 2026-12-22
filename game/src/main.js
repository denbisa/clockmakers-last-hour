// The Clockmaker's Last Hour — game flow, hotspots, keypad, dial, win screen.
import { roomSvg } from './scene.js';
import { SAFE_CODE, DIAL_ORDER, DIAL_ANSWER, ITEMS, HINTS, freshState, locksDone } from './puzzles.js';
import { renderInventory } from './inventory.js';
import { sfx, setMuted } from './audio.js';

const $ = id => document.getElementById(id);
let s = freshState();
let padEntry = '';

function say(text) { $('message').textContent = text; }
function refresh() {
  renderInventory($('inventory'), s, id => {
    s.selected = s.selected === id ? null : id; sfx.click();
    say(s.selected ? `${ITEMS[id].name} selected — ${ITEMS[id].use}` : 'Put it back.');
    refresh();
  });
  const n = locksDone(s);
  $('locks').innerHTML = [0, 1, 2].map(i =>
    `<span class="lock ${i < n ? 'open' : ''}">${i < n ? '🔓' : '🔒'}</span>`).join('') +
    `<span class="lockTxt">${n} / 3 locks</span>`;
  $('obj').textContent = objective();
}
function objective() {
  if (s.escaped) return 'You are out. The clock ticks on without you.';
  if (!s.items.includes('brassKey') && !s.drawerOpen) return 'Objective: search the room. Something glints where it should not.';
  if (!s.drawerOpen) return 'Objective: the brass key must fit a lock in this room.';
  if (!s.safeOpen) return 'Objective: “time is the key.” The great clock stopped at 7:25.';
  if (!s.wound) return 'Objective: mend the great clock — panel, gear, crank.';
  if (!s.padlockOpen) return 'Objective: the painting kept a secret. Take it to the door.';
  if (s.dialStep < 3) return 'Objective: turn the door dial through the painting symbols: ☾ ⚙ ⚿.';
  return 'Objective: one last turn of the key…';
}
function give(id, text) {
  if (!s.items.includes(id)) s.items.push(id);
  sfx.pickup(); say(text); refresh();
}
function show(id, on = true) { const e = $(id); if (e) e.setAttribute('opacity', on ? '1' : '0'); }

const actions = {
  plant() {
    if (!s.items.includes('brassKey') && !s.drawerOpen)
      return give('brassKey', 'Buried in the plant soil: a small brass key. The clockmaker hid it in plain sight.');
    say('The plant is innocent now. Mostly.');
  },
  drawer() {
    if (s.drawerOpen) return say('The drawer holds only the torn note’s memory: “time is the key.”');
    if (s.selected === 'brassKey' || s.items.includes('brassKey')) {
      s.drawerOpen = true; s.selected = null; show('drawerOpen'); sfx.unlock();
      s.items.push('screw', 'note');
      say('The drawer slides open: a screwdriver and a torn note — “Time is the key. Four numbers, hour first.”');
      return refresh();
    }
    sfx.denied(); say('Locked. A small brass keyhole — the key is somewhere in this room.');
  },
  desk() { say('His last note, in a shaking hand: “7 : 25 — do not wind.” The pocket watch agrees.'); sfx.click(); },
  shelf() { say('Horology, astronomy, and one red book shelved backwards. Inside its cover: a moon, a gear, a key — drawn in that order.'); sfx.click(); },
  window() { say('A full moon over the rooftops. The window is painted shut — the door is the only way out.'); sfx.click(); },
  lamp() { say('The lamp still burns. He meant to come back.'); sfx.click(); },
  rug() { say('The cat opens one eye, judges you, and sleeps again. Nothing under the rug but dust.'); sfx.click(); },
  clock() {
    if (s.wound) return say('The great clock ticks again, steady as a heartbeat. The painting hangs crooked now…');
    if (!s.panelOpen) {
      if (s.selected === 'screw' || s.items.includes('screw')) {
        s.panelOpen = true; s.selected = null; sfx.unlock();
        say('Four screws out. The clock’s heart is missing its gear — and its crank.');
        return refresh();
      }
      return say('Stopped at 7:25 exactly. A screwed panel below the face. You need a screwdriver.');
    }
    if (!s.gearIn) {
      if (s.items.includes('gear')) {
        s.gearIn = true; s.selected = null; sfx.unlock();
        say('The gear seats with a soft, satisfied click. Now the crank.');
        return refresh();
      }
      return say('An empty axle where a gear should be. The safe might hold one.');
    }
    if (s.items.includes('crank')) {
      s.wound = true; s.selected = null; sfx.chime();
      document.body.classList.add('wound');
      show('paintingSafe'); const art = $('paintingArt'); if (art) art.setAttribute('opacity', '.12');
      s.paintingOpen = true;
      say('You wind. The clock strikes — and behind you the painting swings open on a hidden safe: ☾ ⚙ ⚿.');
      return refresh();
    }
    say('Gear in place. It still wants its crank handle.');
  },
  painting() {
    if (!s.paintingOpen) return say('“The hour he left.” It hangs a little crooked, and will not budge. Something must move it.');
    if (!s.items.includes('ironKey') && !s.padlockOpen)
      return give('ironKey', 'Inside the painting safe: a heavy iron key. That fits the door padlock.');
    say('The painting safe is empty. Its dial read ☾ ⚙ ⚿.');
  },
  safe() {
    if (s.safeOpen) return say('The Meridian safe stands open and empty.');
    openKeypad();
  },
  door() {
    if (s.escaped) return;
    if (!s.padlockOpen) {
      if (s.selected === 'ironKey' || s.items.includes('ironKey')) {
        s.padlockOpen = true; s.selected = null; sfx.unlock();
        const p = $('lockPad'); if (p) p.setAttribute('opacity', '.25');
        say('The padlock falls open. One lock down — now the symbol dial beside it. Click the door to turn it.');
        return refresh();
      }
      sfx.denied();
      return say('Three locks: a padlock, a symbol dial, and the great keyhole. None of them care about your bare hands.');
    }
    if (s.dialStep < 3) {
      s.dialIndex = (s.dialIndex + 1) % DIAL_ORDER.length;
      const face = DIAL_ORDER[s.dialIndex];
      $('dialFace').textContent = face; sfx.keypad();
      if (face === DIAL_ANSWER[s.dialStep]) {
        s.dialStep++; sfx.unlock();
        say(s.dialStep >= 3 ? '☾ ⚙ ⚿ — the dial sings and the second lock springs open. The great keyhole remains. Click once more.'
          : `The dial clicks home on ${face}. ${s.dialStep} of 3 symbols set. Keep turning.`);
      } else {
        say(`The dial turns to ${face}. It wants ${DIAL_ANSWER[s.dialStep]} next — the painting’s order.`);
      }
      return refresh();
    }
    escape();
  },
};
function escape() {
  s.escaped = true; sfx.creak(); setTimeout(() => sfx.win(), 350);
  show('doorOpenGlow');
  const leaf = $('doorLeaf'); if (leaf) leaf.setAttribute('opacity', '.18');
  const secs = Math.floor((Date.now() - s.startedAt) / 1000);
  $('winStats').textContent =
    `Escaped in ${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')} · hints used: ${s.hintsUsed} · ` +
    (s.hintsUsed === 0 ? 'rank: Master Clockmaker 🏆' : s.hintsUsed <= 2 ? 'rank: Journeyman of Hours' : 'rank: Apprentice, but out!');
  setTimeout(() => { $('win').classList.add('show'); refresh(); }, 900);
  say('The great keyhole turns by itself. Dawn, cold air, freedom.');
  refresh();
}
function openKeypad() {
  padEntry = ''; drawPad(); $('keypad').classList.add('show'); sfx.click();
}
function drawPad() {
  $('padDisplay').textContent = (padEntry + '____').slice(0, 4).split('').join(' ');
  const d = $('safeDisplay'); if (d) d.textContent = (padEntry + '____').slice(0, 4).split('').join(' ');
}
function padKey(k) {
  if (k === 'C') padEntry = '';
  else if (k === '⌫') padEntry = padEntry.slice(0, -1);
  else if (padEntry.length < 4) padEntry += k;
  sfx.keypad(); drawPad();
  if (padEntry.length === 4) {
    if (padEntry === SAFE_CODE) {
      s.safeOpen = true; show('safeOpen'); sfx.unlock();
      $('keypad').classList.remove('show');
      s.items.push('gear', 'crank');
      say('0725. The Meridian safe sighs open: the clock’s missing gear and its crank handle.');
      refresh();
    } else {
      sfx.denied(); say('The safe buzzes. Wrong hour. The clock on the wall knows.');
      padEntry = ''; setTimeout(drawPad, 450);
    }
  }
}
function hint() {
  const idx = Math.min(s.hintsUsed, HINTS.length - 1);
  s.hintsUsed++; sfx.click(); say('Hint: ' + HINTS[idx]);
}
function start() {
  s = freshState(); padEntry = '';
  document.body.classList.remove('wound');
  $('stage').innerHTML = roomSvg();
  document.querySelectorAll('[data-hotspot]').forEach(el =>
    el.addEventListener('click', () => actions[el.dataset.hotspot]?.()));
  $('title').classList.remove('show'); $('win').classList.remove('show');
  $('keypad').classList.remove('show');
  say('Midnight. The clockmaker is gone, the door has three locks, and the great clock stopped at 7:25. Search the room.');
  refresh();
}
// Demo states for screenshots / a quick look: #room #keypad #win
function demo(state) {
  start();
  if (state === 'title') { $('title').classList.add('show'); return; }
  s.items = ['brassKey', 'screw', 'note']; s.drawerOpen = true; show('drawerOpen');
  s.selected = 'note';
  say('The drawer slides open: a screwdriver and a torn note — “Time is the key. Four numbers, hour first.”');
  if (state === 'keypad') { padEntry = '072'; openKeypad(); padEntry = '072'; drawPad(); }
  if (state === 'win') {
    s.items = ['brassKey', 'screw', 'note', 'gear', 'crank', 'ironKey'];
    s.safeOpen = true; s.wound = true; s.paintingOpen = true; s.padlockOpen = true; s.dialStep = 3;
    show('safeOpen'); show('paintingSafe'); document.body.classList.add('wound');
    escape();
  }
  refresh();
}
window.addEventListener('DOMContentLoaded', () => {
  $('stage').innerHTML = roomSvg();
  document.querySelectorAll('[data-hotspot]').forEach(el =>
    el.addEventListener('click', () => actions[el.dataset.hotspot]?.()));
  $('startBtn').onclick = start;
  $('againBtn').onclick = start;
  $('hintBtn').onclick = hint;
  $('muteBtn').onclick = e => { const m = e.target.textContent === '🔊'; setMuted(m); e.target.textContent = m ? '🔇' : '🔊'; };
  document.querySelectorAll('#pad button').forEach(b => b.onclick = () => padKey(b.dataset.k));
  $('padClose').onclick = () => $('keypad').classList.remove('show');
  document.addEventListener('keydown', e => {
    if ($('keypad').classList.contains('show') && /^[0-9]$/.test(e.key)) padKey(e.key);
    if (e.key === 'Escape') $('keypad').classList.remove('show');
    if (e.key.toLowerCase() === 'h') hint();
  });
  setInterval(() => {
    const secs = Math.floor((Date.now() - s.startedAt) / 1000);
    $('timer').textContent = `⏱ ${String(Math.floor(secs / 60)).padStart(2, '0')}:${String(secs % 60).padStart(2, '0')}`;
  }, 500);
  const h = location.hash.replace('#', '');
  if (['room', 'keypad', 'win', 'title'].includes(h)) demo(h);
  else { $('title').classList.add('show'); refresh(); }
});
