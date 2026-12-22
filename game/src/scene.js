// The Clockmaker's Last Hour — the one room, drawn as layered inline SVG.
// Every clickable thing carries data-hotspot; main.js wires the puzzles to them.
export function roomSvg() {
  const books = [];
  const cols = ['#7a2e35','#274156','#8a6d2f','#3c5a44','#5b3a6e','#93502e','#2e5a66','#6e2f4a'];
  for (let s = 0; s < 3; s++) for (let i = 0; i < 9; i++) {
    const h = 34 + ((i * 7 + s * 13) % 14);
    books.push(`<rect x="${58 + i * 17}" y="${150 + s * 62 - h + 40}" width="13" height="${h}" rx="2" fill="${cols[(i + s * 3) % 8]}"/><rect x="${58 + i * 17}" y="${150 + s * 62 - h + 46}" width="13" height="3" fill="#e8cf9a" opacity=".55"/>`);
  }
  const stars = Array.from({length: 42}, (_, i) =>
    `<circle cx="${430 + (i * 37) % 190}" cy="${52 + (i * 53) % 190}" r="${1 + (i % 3) * .6}" fill="#dfe9ff" opacity="${.35 + (i % 5) * .13}"/>`).join('');
  const gear = (cx, cy, r, fill, cls='') => {
    let teeth = '';
    for (let i = 0; i < 8; i++) teeth += `<rect x="${cx - r * .16}" y="${cy - r * 1.18}" width="${r * .32}" height="${r * .42}" rx="2" fill="${fill}" transform="rotate(${i * 45} ${cx} ${cy})"/>`;
    return `<g class="${cls}">${teeth}<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/><circle cx="${cx}" cy="${cy}" r="${r * .55}" fill="#1b2436"/><circle cx="${cx}" cy="${cy}" r="${r * .2}" fill="${fill}"/></g>`;
  };
  return `
<svg id="room" viewBox="0 0 1280 560" preserveAspectRatio="xMidYMid slice" role="img" aria-label="The clockmaker's workshop">
 <defs>
  <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b3a55"/><stop offset=".7" stop-color="#1d2940"/><stop offset="1" stop-color="#16203a"/></linearGradient>
  <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a4030"/><stop offset="1" stop-color="#33231a"/></linearGradient>
  <linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7c5638"/><stop offset="1" stop-color="#4e3420"/></linearGradient>
  <linearGradient id="door" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5d4128"/><stop offset=".5" stop-color="#77552f"/><stop offset="1" stop-color="#4a3018"/></linearGradient>
  <radialGradient id="lampGlow"><stop offset="0" stop-color="#ffd98a" stop-opacity=".85"/><stop offset=".45" stop-color="#ffb85c" stop-opacity=".28"/><stop offset="1" stop-color="#ffb85c" stop-opacity="0"/></radialGradient>
  <radialGradient id="moonGlow"><stop offset="0" stop-color="#cfe0ff" stop-opacity=".5"/><stop offset="1" stop-color="#cfe0ff" stop-opacity="0"/></radialGradient>
  <radialGradient id="vign"><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#05080f" stop-opacity=".55"/></radialGradient>
  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c1830"/><stop offset="1" stop-color="#27406b"/></linearGradient>
 </defs>
 <rect width="1280" height="430" fill="url(#wall)"/>
 ${Array.from({length:9},(_,i)=>`<rect x="0" y="${44+i*46}" width="1280" height="2" fill="#ffffff" opacity=".035"/>`).join('')}
 <polygon points="0,430 1280,430 1280,560 0,560" fill="url(#floor)"/>
 ${Array.from({length:11},(_,i)=>`<line x1="${i*128-60}" y1="430" x2="${i*150-120}" y2="560" stroke="#241610" stroke-width="3" opacity=".6"/>`).join('')}
 <rect y="424" width="1280" height="9" fill="#101a2c"/>
 <!-- moonlight shaft -->
 <polygon points="470,250 620,250 760,560 430,560" fill="#bcd2ff" opacity=".07" pointer-events="none"/>
 <ellipse cx="525" cy="160" rx="230" ry="190" fill="url(#moonGlow)" pointer-events="none"/>
 <!-- arched window, clue in plain sight: the moon and the stopped time -->
 <g data-hotspot="window" class="hot">
  <path d="M440 262 V118 a85 85 0 0 1 170 0 V262 Z" fill="url(#sky)" stroke="#3d2c1c" stroke-width="12"/>
  ${stars}
  <circle cx="565" cy="105" r="34" fill="#f4ead0"/><circle cx="552" cy="96" r="7" fill="#ddd0ae"/><circle cx="578" cy="116" r="5" fill="#ddd0ae"/>
  <path d="M440 262 V118 a85 85 0 0 1 170 0 V262 M525 36 V262 M440 150 H610 M440 208 H610" fill="none" stroke="#3d2c1c" stroke-width="7"/>
  <rect x="428" y="260" width="194" height="14" rx="4" fill="#4e3420"/>
  <path d="M455 260 q6-26 20-30 q-2 18 8 30 M585 260 q-4-22-18-28 q0 16-8 28" fill="#2e5a44"/>
 </g>
 <!-- giant stopped clock: hands at 7:25, the safe code -->
 <g data-hotspot="clock" class="hot">
  <circle cx="725" cy="148" r="104" fill="#241a10"/><circle cx="725" cy="148" r="96" fill="#8a6d2f"/>
  <circle cx="725" cy="148" r="86" fill="#f2e6c8"/><circle cx="725" cy="148" r="86" fill="none" stroke="#c9a85c" stroke-width="3"/>
  ${Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;const x1=725+Math.sin(a)*72,y1=148-Math.cos(a)*72,x2=725+Math.sin(a)*82,y2=148-Math.cos(a)*82;return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#4a3418" stroke-width="${i%3?3:6}"/>`}).join('')}
  <text x="725" y="92" text-anchor="middle" font-family="Georgia,serif" font-size="25" font-weight="bold" fill="#4a3418">XII</text>
  <text x="795" y="157" text-anchor="middle" font-family="Georgia,serif" font-size="21" font-weight="bold" fill="#4a3418">III</text>
  <text x="725" y="222" text-anchor="middle" font-family="Georgia,serif" font-size="21" font-weight="bold" fill="#4a3418">VI</text>
  <text x="657" y="157" text-anchor="middle" font-family="Georgia,serif" font-size="21" font-weight="bold" fill="#4a3418">IX</text>
  <line id="hourHand" x1="725" y1="148" x2="692" y2="179" stroke="#2c1d0c" stroke-width="9" stroke-linecap="round"/>
  <line id="minHand" x1="725" y1="148" x2="759" y2="207" stroke="#2c1d0c" stroke-width="6" stroke-linecap="round"/>
  <circle cx="725" cy="148" r="9" fill="#8a6d2f" stroke="#2c1d0c" stroke-width="3"/>
  <rect x="700" y="248" width="50" height="66" fill="#3d2c1c"/><rect x="706" y="254" width="38" height="54" fill="#141c2c"/>
  <g id="pendulum"><line x1="725" y1="256" x2="725" y2="296" stroke="#c9a85c" stroke-width="4"/><circle cx="725" cy="302" r="11" fill="#c9a85c"/></g>
 </g>
 ${gear(858, 92, 30, '#6e5a34', 'gearSlow')}${gear(900, 138, 20, '#54432a', 'gearRev')}${gear(318, 78, 24, '#54432a', 'gearSlow')}
 <!-- bookshelf -->
 <g data-hotspot="shelf" class="hot">
  <rect x="42" y="96" width="196" height="300" rx="6" fill="#3a2817"/><rect x="52" y="106" width="176" height="280" fill="#241809"/>
  ${books}
  <rect x="52" y="190" width="176" height="9" fill="#4e3420"/><rect x="52" y="252" width="176" height="9" fill="#4e3420"/><rect x="52" y="314" width="176" height="9" fill="#4e3420"/>
  <rect id="redBook" x="196" y="318" width="16" height="46" rx="2" fill="#a32733" transform="rotate(9 204 364)"/>
  <circle cx="86" cy="348" r="17" fill="#274156"/><path d="M72 348 a14 14 0 0 1 28 0" fill="#3c6a8a"/>
  <rect x="120" y="330" width="52" height="36" rx="3" fill="#5b3a6e"/><rect x="126" y="336" width="40" height="4" fill="#e8cf9a" opacity=".6"/>
 </g>
 <!-- painting that swings open -->
 <g data-hotspot="painting" class="hot">
  <rect x="262" y="120" width="128" height="162" rx="4" fill="#8a6d2f"/><rect x="272" y="130" width="108" height="142" fill="#1c2c47"/>
  <g id="paintingArt">
   <circle cx="348" cy="168" r="17" fill="#f4ead0"/><path d="M272 272 L316 196 L344 238 L362 210 L380 272 Z" fill="#101c30"/>
   <path d="M272 272 L300 222 L326 272 Z" fill="#0a1424"/>
   <circle cx="296" cy="152" r="2.4" fill="#fff"/><circle cx="322" cy="142" r="1.8" fill="#fff"/><circle cx="366" cy="196" r="2" fill="#fff"/>
   <text x="326" y="292" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-style="italic" fill="#e8cf9a">“the hour he left”</text>
  </g>
  <g id="paintingSafe" opacity="0"><rect x="286" y="146" width="80" height="96" rx="6" fill="#20242c" stroke="#c9a85c" stroke-width="3"/><circle cx="326" cy="194" r="24" fill="none" stroke="#c9a85c" stroke-width="5"/><circle cx="326" cy="194" r="6" fill="#c9a85c"/><text x="326" y="262" text-anchor="middle" font-size="15" fill="#ffd98a">☾ ⚙ ⚿</text></g>
 </g>
 <!-- desk with locked drawer (lock 1) -->
 <g>
  <ellipse cx="345" cy="512" rx="215" ry="20" fill="#000" opacity=".35"/>
  <rect x="150" y="392" width="390" height="20" rx="5" fill="url(#wood)"/>
  <rect x="166" y="412" width="26" height="96" fill="#3d2817"/><rect x="498" y="412" width="26" height="96" fill="#3d2817"/>
  <g data-hotspot="drawer" class="hot">
   <rect id="drawerFront" x="210" y="416" width="270" height="58" rx="6" fill="#5d4128" stroke="#2c1d0c" stroke-width="3"/>
   <rect x="224" y="428" width="242" height="34" rx="4" fill="none" stroke="#c9a85c" stroke-width="2" opacity=".55"/>
   <circle cx="345" cy="445" r="10" fill="#c9a85c"/><circle id="drawerKeyhole" cx="345" cy="442" r="3.6" fill="#241a10"/><rect x="343" y="444" width="4" height="7" fill="#241a10"/>
   <g id="drawerOpen" opacity="0"><rect x="210" y="416" width="270" height="58" rx="6" fill="#180f06"/><rect x="228" y="432" width="110" height="30" rx="3" fill="#e8dcc0" transform="rotate(-3 283 447)"/><text x="283" y="452" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-style="italic" fill="#5a4632">time is the key…</text></g>
  </g>
  <!-- lamp -->
  <ellipse cx="215" cy="330" rx="150" ry="120" fill="url(#lampGlow)" pointer-events="none"/>
  <g data-hotspot="lamp" class="hot"><path d="M188 392 L204 322 H226 L242 392 Z" fill="#2c1d0c"/><path d="M176 326 L192 282 H238 L254 326 Z" fill="#c96f2e"/><path d="M176 326 L192 282 H238 L254 326 Z" fill="#ffb85c" opacity=".45"/><circle cx="215" cy="318" r="9" fill="#ffe9b0"/></g>
  <!-- papers, mug, pocket watch on desk -->
  <g data-hotspot="desk" class="hot">
   <rect x="292" y="374" width="92" height="20" rx="2" fill="#e8dcc0" transform="rotate(-4 338 384)"/>
   <rect x="296" y="364" width="104" height="20" rx="2" fill="#f2e6c8" transform="rotate(3 346 375)"/>
   <text x="346" y="380" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-style="italic" fill="#5a4632">7 : 25 — do not wind</text>
   <rect x="428" y="368" width="30" height="26" rx="4" fill="#7a2e35"/><path d="M458 374 q16 6 0 15" fill="none" stroke="#7a2e35" stroke-width="5"/>
   <circle cx="500" cy="382" r="15" fill="#c9a85c"/><circle cx="500" cy="382" r="11" fill="#f2e6c8"/><line x1="500" y1="382" x2="500" y2="374" stroke="#2c1d0c" stroke-width="2.4"/><line x1="500" y1="382" x2="506" y2="385" stroke="#2c1d0c" stroke-width="2.4"/>
  </g>
 </g>
 <!-- plant hiding the small key -->
 <g data-hotspot="plant" class="hot">
  <path d="M586 508 h64 l-8 44 h-48 Z" fill="#8a4a2e"/><rect x="580" y="496" width="76" height="16" rx="4" fill="#a35a36"/>
  <path d="M618 496 q-44-58-70-62 q30 44 52 66 M618 496 q-8-72 14-102 q14 52 2 102 M618 496 q40-52 72-54 q-26 42-54 60 M618 496 q-30-40-58-40 q22 30 44 44" fill="#2e6a48"/>
  <circle id="plantKey" cx="652" cy="492" r="7" fill="none" stroke="#ffd98a" stroke-width="4"/><line x1="657" y1="497" x2="668" y2="508" stroke="#ffd98a" stroke-width="4"/>
 </g>
 <!-- safe with keypad (lock 2) -->
 <g data-hotspot="safe" class="hot">
  <ellipse cx="838" cy="516" rx="105" ry="15" fill="#000" opacity=".35"/>
  <rect x="756" y="356" width="164" height="152" rx="12" fill="#232a36" stroke="#0d1118" stroke-width="4"/>
  <rect id="safeDoor" x="768" y="368" width="140" height="128" rx="9" fill="#2e3747" stroke="#c9a85c" stroke-width="2.5"/>
  <rect x="782" y="380" width="66" height="26" rx="4" fill="#0d1a14"/><text id="safeDisplay" x="815" y="399" text-anchor="middle" font-family="monospace" font-size="19" fill="#7dffb0">_ _ _ _</text>
  ${[0,1,2].map(r=>[0,1,2].map(c=>`<rect x="${784+c*23}" y="${414+r*23}" width="19" height="19" rx="4" fill="#171e2a"/><text x="${793.5+c*23}" y="${428.5+r*23}" text-anchor="middle" font-size="12" fill="#cfe0ff">${r*3+c+1}</text>`).join('')).join('')}
  <circle cx="884" cy="432" r="17" fill="none" stroke="#c9a85c" stroke-width="5"/><circle cx="884" cy="432" r="5" fill="#c9a85c"/>
  <text x="838" y="492" text-anchor="middle" font-family="Georgia,serif" font-size="13" letter-spacing="3" fill="#8fa3c4">MERIDIAN SAFE</text>
  <g id="safeOpen" opacity="0"><rect x="768" y="368" width="140" height="128" rx="9" fill="#0a0e14"/><rect x="792" y="404" width="92" height="58" rx="5" fill="#4e3420"/><rect x="792" y="404" width="92" height="16" fill="#7c5638"/><circle cx="838" cy="440" r="9" fill="#ffd98a"/><text x="838" y="392" text-anchor="middle" font-size="16" fill="#ffd98a">✦ open ✦</text></g>
 </g>
 <!-- rug + sleeping cat -->
 <g data-hotspot="rug" class="hot">
  <polygon points="250,560 330,506 640,506 720,560" fill="#5e2430"/><polygon points="290,560 356,518 614,518 676,560" fill="none" stroke="#c9a85c" stroke-width="3" opacity=".6"/>
  <ellipse cx="470" cy="536" rx="46" ry="15" fill="#1c2230"/><circle cx="508" cy="528" r="14" fill="#1c2230"/>
  <path d="M498 518 l-4-11 11 6 M514 517 l3-11 7 10" fill="#1c2230"/><path d="M428 536 q-26 4-34-12" fill="none" stroke="#1c2230" stroke-width="8" stroke-linecap="round"/>
  <text x="530" y="512" font-family="Georgia,serif" font-size="16" font-style="italic" fill="#8fa3c4">z z</text>
 </g>
 <!-- the door: three locks -->
 <g data-hotspot="door" class="hot">
  <ellipse cx="1085" cy="522" rx="130" ry="15" fill="#000" opacity=".4"/>
  <rect x="972" y="84" width="226" height="438" rx="10" fill="#241809"/>
  <g id="doorLeaf">
   <rect x="986" y="98" width="198" height="424" rx="7" fill="url(#door)"/>
   ${[0,1,2,3].map(i=>`<rect x="${1002+i*46}" y="98" width="4" height="424" fill="#33200f" opacity=".7"/>`).join('')}
   <rect x="1006" y="126" width="158" height="150" rx="8" fill="none" stroke="#33200f" stroke-width="6"/>
   <rect x="1006" y="318" width="158" height="150" rx="8" fill="none" stroke="#33200f" stroke-width="6"/>
   <rect x="1032" y="150" width="106" height="102" rx="52" fill="#16263f" stroke="#8a6d2f" stroke-width="6"/>
   ${stars.replaceAll('430','1040').replaceAll('52','160')}
   <circle cx="1104" cy="182" r="15" fill="#f4ead0"/>
   <circle cx="1152" cy="322" r="13" fill="#c9a85c" stroke="#2c1d0c" stroke-width="3"/>
   <!-- lock A: padlock -->
   <g id="lockPad"><path d="M1018 300 v-16 a14 14 0 0 1 28 0 v16" fill="none" stroke="#9aa7ba" stroke-width="7"/><rect x="1010" y="298" width="44" height="38" rx="7" fill="#c9a85c" stroke="#7c5a1e" stroke-width="3"/><circle cx="1032" cy="314" r="5.5" fill="#2c1d0c"/><rect x="1030" y="317" width="4.5" height="9" fill="#2c1d0c"/></g>
   <!-- lock B: symbol dial -->
   <g id="lockDial"><circle cx="1085" cy="300" r="27" fill="#232a36" stroke="#c9a85c" stroke-width="4"/><text id="dialFace" x="1085" y="310" text-anchor="middle" font-size="27" fill="#ffd98a">☾</text></g>
   <!-- lock C: keyhole plate -->
   <g id="lockKey"><rect x="1132" y="282" width="34" height="54" rx="8" fill="#8a6d2f" stroke="#4a3418" stroke-width="3"/><circle cx="1149" cy="302" r="6" fill="#1c1206"/><rect x="1146.5" y="306" width="5" height="13" fill="#1c1206"/></g>
   <text x="1085" y="502" text-anchor="middle" font-family="Georgia,serif" font-size="15" letter-spacing="4" fill="#e8cf9a">THREE LOCKS</text>
  </g>
  <g id="doorOpenGlow" opacity="0"><rect x="986" y="98" width="198" height="424" fill="#ffe9b0"/><polygon points="986,522 1184,522 1280,560 900,560" fill="#ffd98a" opacity=".35"/></g>
 </g>
 <rect width="1280" height="560" fill="url(#vign)" pointer-events="none"/>
</svg>`;
}
