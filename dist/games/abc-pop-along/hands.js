/* The pointing hand, in several designs. Every design draws in the same 140x200 box
   with its pointing tip at (52,6), so the aim and the jab animation never change.
   Each species is built from its own anatomy: toe beans and claws on paws, discs and
   webbing on the frog, scales on the dino, suckers on the tentacle. */
window.HANDS=(function(){
const S=3.2, T=2;                                   // main outline, detail line
const LIST=[
 {id:'glove', kind:'human',    name:'Classic glove',   skin:'#ffc93c', cuff:'#e4483a', band:'#fffaf0', tip:'#fff1c2'},
 {id:'hand1', kind:'human',    name:'Hand 1',          skin:'#f6d6bd', cuff:'#4d86e8', band:'#ffffff', tip:'#ffeadd'},
 {id:'hand2', kind:'human',    name:'Hand 2',          skin:'#edbd91', cuff:'#35b9a2', band:'#ffffff', tip:'#ffe3cd'},
 {id:'hand3', kind:'human',    name:'Hand 3',          skin:'#cf9a66', cuff:'#f2c230', band:'#fffaf0', tip:'#f0c9a4'},
 {id:'hand4', kind:'human',    name:'Hand 4',          skin:'#a4703f', cuff:'#a56fdd', band:'#fffaf0', tip:'#caa077'},
 {id:'hand5', kind:'human',    name:'Hand 5',          skin:'#6d4526', cuff:'#f58a2e', band:'#fffaf0', tip:'#9a6e4a'},
 {id:'cat',   kind:'paw',      name:'Cat paw',         skin:'#f3a64b', fur:'#dd8a35', pad:'#f2869a', claw:'#fff6e4'},
 {id:'dog',   kind:'paw',      name:'Dog paw',         skin:'#b98455', fur:'#9c6a41', pad:'#6b4f3c', claw:'#f6ead6'},
 {id:'bear',  kind:'paw',      name:'Bear paw',        skin:'#8a5a38', fur:'#6f462a', pad:'#c98a5e', claw:'#f6ead6'},
 {id:'panda', kind:'paw',      name:'Panda paw',       skin:'#3b3b42', fur:'#26262b', pad:'#8d8d97', claw:'#efefef'},
 {id:'frog',  kind:'frog',     name:'Frog hand',       skin:'#6cc24a', fur:'#4ea033', pad:'#cdeb9a', claw:'#cdeb9a'},
 {id:'dino',  kind:'claw',     name:'Lizard hand',     skin:'#4fb86a', fur:'#3a9152', pad:'#8fdca1', claw:'#eafbe f'.replace(' ','')},
 {id:'alien', kind:'alien',    name:'Alien hand',      skin:'#9ae84f', fur:'#73c531', pad:'#dcfb9e', claw:'#ffffff'},
 {id:'squid', kind:'tentacle', name:'Space squid',     skin:'#7fd7f0', fur:'#49b2d4', pad:'#d9f6ff', claw:'#ffffff'},
 {id:'robot', kind:'robot',    name:'Robot hand',      skin:'#cbd4de', fur:'#8d9aa8', pad:'#53d6ea', claw:'#eef3f8'},
 {id:'mons',  kind:'fuzzy',    name:'Friendly monster',skin:'#9a6ae0', fur:'#7d4fc4', pad:'#e7d6ff', claw:'#fff4d6'}
];
const none=' stroke="none"';
// knuckles sit behind the palm, so they take a darker shade of the skin
const shade=(h,f)=>{const n=parseInt(h.slice(1),16);
  const r=Math.round((n>>16&255)*f), g=Math.round((n>>8&255)*f), b=Math.round((n&255)*f);
  return '#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1);};
// a furry sleeve: scalloped top edge where the limb meets the hand
const legFur=d=>`<path d="M46 198 L46 168 q0 -12 14 -12 l48 0 q14 0 14 12 l0 30" fill="${d.fur}"/>`+
  `<path d="M44 170 q8 -10 16 0 q8 -10 16 0 q8 -10 16 0 q8 -10 16 0 q8 -10 16 0 l0 10 l-80 0 Z" fill="${d.fur}"/>`;

const BODY={
 // ---- human: a glove or a hand, five skin tones
 human:d=>`<rect x="44" y="160" width="72" height="36" fill="${d.cuff}"/>`+
  `<rect x="33" y="142" width="92" height="24" rx="11" fill="${d.band}"/>`+
  `<g fill="${shade(d.skin,.86)}">`+
  `<rect x="70" y="70" width="19" height="32" rx="9"/><rect x="88" y="74" width="18" height="30" rx="9"/>`+
  `<rect x="105" y="80" width="16" height="27" rx="8"/></g>`+
  `<path d="M34 96 Q34 80 50 80 L104 84 Q122 86 122 102 L120 132 Q118 148 102 148 L52 148 Q34 148 34 130 Z"/>`+
  `<rect x="37" y="6" width="30" height="104" rx="15"/>`+
  `<rect x="39.5" y="84" width="25" height="30"${none}/>`+
  `<path d="M36 104 Q15 100 17 118 Q20 135 42 130"/>`+
  `<rect x="44" y="11" width="16" height="17" rx="7" fill="${d.tip}" stroke-width="${T}"/>`+
  `<path d="M80 104 q0 8 -2 14 M97 106 q0 8 -2 14" fill="none" stroke-width="${T}"/>`,

 // ---- paw: four toes with beans and claws over a big metacarpal pad, fur cuff
 paw:d=>legFur(d)+
  // toes sit behind the pad, so only their round tops show
  `<rect x="34" y="6" width="36" height="106" rx="18"/>`+
  `<ellipse cx="96" cy="80" rx="22" ry="24"/><ellipse cx="128" cy="96" rx="18" ry="20"/>`+
  // the pad itself: big and round
  `<path d="M22 138 q0 -42 36 -40 l46 4 q36 2 36 42 q0 36 -40 36 l-40 -2 q-38 -2 -38 -40 Z"/>`+
  // beans
  `<ellipse cx="52" cy="52" rx="13" ry="17" fill="${d.pad}"${none}/>`+
  `<ellipse cx="96" cy="74" rx="12" ry="13" fill="${d.pad}"${none}/>`+
  `<ellipse cx="128" cy="90" rx="10" ry="11" fill="${d.pad}"${none}/>`+
  `<path d="M58 140 q6 -20 24 -18 q18 -2 24 18 q10 22 -6 34 q-20 12 -38 0 q-14 -12 -4 -34 Z" fill="${d.pad}"${none}/>`+
  // soft fur along the outside
  `<path d="M24 128 q-10 -6 -7 -16 M21 150 q-12 -1 -13 10 M28 170 q-9 8 -4 16" fill="none" stroke-width="${T}"/>`,

 // ---- frog: four long fingers with round toe discs and webbing between them
 frog:d=>`<path d="M52 196 L52 162 q0 -12 16 -12 l40 0 q16 0 16 12 l0 34" fill="${d.fur}"/>`+
  `<path d="M34 120 q0 -20 22 -18 l58 10 q20 4 18 24 q-2 20 -22 20 l-54 -2 q-22 -2 -22 -22 Z"/>`+
  // webbing
  `<path d="M58 60 q14 22 26 30 M86 76 q14 16 24 22" fill="none" stroke-width="${T}" opacity=".5"/>`+
  `<path d="M56 46 q18 30 36 44 q16 12 30 16 l0 16 l-72 -6 Z" fill="${d.fur}"${none}/>`+
  // fingers
  `<path d="M52 18 q-11 3 -11 15 l0 92 l22 0 l0 -92 q0 -12 -11 -15 Z"/><circle cx="52" cy="17" r="13"/>`+
  `<path d="M86 66 q-10 3 -10 14 l0 50 l20 0 l0 -50 q0 -11 -10 -14 Z"/><circle cx="86" cy="65" r="12"/>`+
  `<path d="M114 84 q-9 3 -9 13 l0 42 l18 0 l0 -42 q0 -10 -9 -13 Z"/><circle cx="114" cy="83" r="11"/>`+
  `<path d="M36 122 q-18 -4 -20 10 q-2 14 16 16" /><circle cx="22" cy="126" r="11"/>`+
  `<circle cx="52" cy="17" r="6.5" fill="${d.pad}"${none}/><circle cx="86" cy="65" r="6" fill="${d.pad}"${none}/>`+
  `<circle cx="114" cy="83" r="5.5" fill="${d.pad}"${none}/><circle cx="22" cy="126" r="5.5" fill="${d.pad}"${none}/>`,

 // ---- dino: three scaly digits with long curved claws and knuckle scales
 claw:d=>`<path d="M50 196 L50 170 q0 -12 15 -12 l44 0 q15 0 15 12 l0 26" fill="${d.fur}"/>`+
  // long fingers
  `<rect x="40" y="6" width="25" height="118" rx="12.5"/>`+
  `<rect x="75" y="36" width="22" height="88" rx="11"/>`+
  `<rect x="103" y="54" width="20" height="70" rx="10"/>`+
  `<path d="M36 120 q-20 -6 -24 10 q-4 18 16 22" />`+
  // small palm
  `<path d="M32 136 q0 -24 28 -22 l54 6 q26 2 26 26 q0 26 -30 26 l-48 -2 q-30 -2 -30 -34 Z"/>`+
  // soft rounded nails
  `<ellipse cx="52.5" cy="15" rx="9" ry="8" fill="${d.claw}" stroke-width="1.8"/>`+
  `<ellipse cx="86" cy="45" rx="8" ry="7" fill="${d.claw}" stroke-width="1.8"/>`+
  `<ellipse cx="113" cy="63" rx="7" ry="6.5" fill="${d.claw}" stroke-width="1.8"/>`+
  // scales
  `<path d="M42 44 q11 -6 22 0 M42 70 q11 -6 22 0 M42 96 q11 -6 22 0" fill="none" stroke-width="1.8" opacity=".75"/>`+
  `<path d="M77 72 q9 -5 18 0 M77 96 q9 -5 18 0" fill="none" stroke-width="1.8" opacity=".75"/>`+
  `<path d="M46 152 q14 -9 28 0 q14 -9 28 0 M46 170 q14 -9 28 0 q14 -9 28 0" fill="none" stroke-width="${T}"/>`+
  `<ellipse cx="104" cy="140" rx="14" ry="10" fill="${d.pad}"${none}/>`,

 // ---- alien: three very long slim fingers with suction tips, narrow palm, glowing band
 alien:d=>`<path d="M54 196 L54 164 q0 -10 14 -10 l36 0 q14 0 14 10 l0 32" fill="${d.fur}"/>`+
  `<rect x="46" y="150" width="62" height="12" rx="6" fill="${d.pad}" stroke-width="${T}"/>`+
  `<path d="M40 122 q0 -16 18 -14 l50 10 q16 3 15 19 q-1 16 -18 16 l-46 -2 q-19 -2 -19 -19 Z"/>`+
  `<path d="M52 14 q-9 2 -9 12 l0 100 l18 0 l0 -100 q0 -10 -9 -12 Z"/><ellipse cx="52" cy="13" rx="11.5" ry="12.5"/>`+
  `<path d="M88 58 q-8 2 -8 11 l0 62 l16 0 l0 -62 q0 -9 -8 -11 Z"/><ellipse cx="88" cy="57" rx="10.5" ry="11.5"/>`+
  `<path d="M116 76 q-7 2 -7 10 l0 52 l14 0 l0 -52 q0 -8 -7 -10 Z"/><ellipse cx="116" cy="75" rx="9.5" ry="10.5"/>`+
  `<path d="M42 126 q-18 -2 -19 12 q-1 14 16 15"/><ellipse cx="25" cy="132" rx="10" ry="11"/>`+
  `<ellipse cx="52" cy="13" rx="5.5" ry="6" fill="${d.pad}"${none}/>`+
  `<ellipse cx="88" cy="57" rx="5" ry="5.5" fill="${d.pad}"${none}/>`+
  `<ellipse cx="116" cy="75" rx="4.5" ry="5" fill="${d.pad}"${none}/>`+
  `<ellipse cx="25" cy="132" rx="4.5" ry="5" fill="${d.pad}"${none}/>`,

 // ---- space squid: no fingers at all, one tapering tentacle with a row of suckers
 tentacle:d=>
  `<path d="M52 6 c-7 3 -10 13 -11 24 c-2 18 -5 34 -11 50 c-8 22 -14 42 -14 62 c0 26 16 42 42 42 c26 0 42 -16 40 -42 c-2 -22 -10 -40 -16 -62 c-5 -17 -7 -33 -8 -50 c-1 -11 -5 -21 -11 -24 Z"/>`+
  `<path d="M40 176 q18 12 38 0 l0 20 l-38 0 Z" fill="${d.fur}"${none}/>`+
  `<path d="M60 16 c6 16 10 44 18 70 c7 22 12 42 12 60" fill="none" stroke-width="${T}" opacity=".4"/>`+
  `<circle cx="49" cy="30" r="4" fill="${d.pad}" stroke-width="1.6"/>`+
  `<circle cx="46" cy="52" r="5.5" fill="${d.pad}" stroke-width="1.8"/>`+
  `<circle cx="42" cy="78" r="7" fill="${d.pad}" stroke-width="${T}"/>`+
  `<circle cx="38" cy="108" r="8.5" fill="${d.pad}" stroke-width="${T}"/>`+
  `<circle cx="38" cy="140" r="10" fill="${d.pad}" stroke-width="${T}"/>`+
  `<circle cx="48" cy="168" r="9" fill="${d.pad}" stroke-width="${T}"/>`+
  `<circle cx="70" cy="150" r="7.5" fill="${d.pad}" stroke-width="${T}"/>`+
  `<circle cx="74" cy="176" r="6.5" fill="${d.pad}" stroke-width="${T}"/>`,

 // ---- robot: segmented digit on pins, vented chassis, piston thumb, cables
 robot:d=>`<path d="M52 196 L52 168 l56 0 l0 28" fill="${d.fur}"/>`+
  `<path d="M50 172 q13 -9 26 0 q13 -9 26 0" fill="none" stroke-width="${T}"/>`+
  // folded fingers, then the pointing one, then the chassis over their bases
  `<rect x="76" y="74" width="23" height="40" rx="11.5"/><rect x="103" y="84" width="21" height="32" rx="10.5"/>`+
  `<rect x="38" y="6" width="28" height="52" rx="14"/>`+
  `<rect x="38" y="62" width="28" height="52" rx="14"/>`+
  `<circle cx="52" cy="60" r="9" fill="${d.fur}" stroke-width="${T}"/>`+
  `<rect x="28" y="104" width="100" height="58" rx="24"/>`+
  // rounded thumb on a short piston
  `<rect x="24" y="120" width="14" height="9" rx="4" fill="${d.fur}" stroke-width="1.8"/>`+
  `<rect x="4" y="112" width="24" height="26" rx="12"/>`+
  // face plate
  `<rect x="43" y="13" width="18" height="13" rx="6" fill="${d.pad}" stroke-width="1.8"/>`+
  `<circle cx="56" cy="133" r="11" fill="${d.pad}" stroke-width="${T}"/>`+
  `<path d="M78 124 h32 M78 138 h24 M78 152 h32" fill="none" stroke-width="${T}"/>`+
  `<circle cx="37" cy="113" r="3" fill="${d.fur}"${none}/><circle cx="119" cy="113" r="3" fill="${d.fur}"${none}/>`+
  `<circle cx="37" cy="153" r="3" fill="${d.fur}"${none}/><circle cx="119" cy="153" r="3" fill="${d.fur}"${none}/>`,

 // ---- monster: shaggy outline, three clawed fingers, big soft palm
 fuzzy:d=>`<path d="M48 196 L48 166 q0 -12 15 -12 l44 0 q15 0 15 12 l0 30" fill="${d.fur}"/>`+
  `<path d="M44 168 q9 -11 18 0 q9 -11 18 0 q9 -11 18 0 q9 -11 18 0 l0 8 l-72 0 Z" fill="${d.fur}"/>`+
  `<path d="M26 128 q-8 -10 2 -18 q-8 -12 6 -16 l62 10 q14 2 16 14 q12 4 8 16 q10 8 0 18 q4 14 -12 16 l-54 -2 q-20 -2 -22 -18 q-12 -6 -6 -20 Z"/>`+
  `<path d="M52 22 q-16 4 -16 20 l0 76 l32 0 l0 -76 q0 -16 -16 -20 Z"/>`+
  `<ellipse cx="52" cy="16" rx="11" ry="10" fill="${d.claw}" stroke-width="1.8"/>`+
  `<path d="M90 82 q-15 4 -15 19 l0 38 l30 0 l0 -38 q0 -15 -15 -19 Z"/>`+
  `<ellipse cx="90" cy="79" rx="9.5" ry="8.5" fill="${d.claw}" stroke-width="1.8"/>`+
  `<path d="M120 98 q-13 4 -13 18 l0 30 l26 0 l0 -30 q0 -14 -13 -18 Z"/>`+
  `<ellipse cx="120" cy="95" rx="8.5" ry="7.5" fill="${d.claw}" stroke-width="1.8"/>`+
  `<ellipse cx="76" cy="134" rx="24" ry="17" fill="${d.pad}"${none}/>`
};
function svg(d,thumb){
  const vb=thumb?'12 0 124 176':'0 0 140 200';
  return `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" fill="${d.skin}" stroke="#2b1d12" `+
         `stroke-width="${S}" stroke-linejoin="round" stroke-linecap="round"`+
         (thumb?'':' overflow="visible"')+`>${BODY[d.kind](d)}</svg>`;
}
return {list:LIST, svg:svg, byId:id=>LIST.find(x=>x.id===id)||LIST[0]};
})();
