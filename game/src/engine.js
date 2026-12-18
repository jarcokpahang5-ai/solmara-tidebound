// Solmara Tidebound — pure game engine (no DOM). Original design & names.
// A roguelike deckbuilder: sail a node map, fight with a growing deck,
// trigger suit Resonances, collect relics, and face the Drowned Bellkeeper.

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const SUITS = {
  tide:  { name: 'Tide',  icon: '🌊', color: '#2fb7c9', resonance: 'Draw 2 cards and gain 1 Energy.' },
  ember: { name: 'Ember', icon: '🔥', color: '#f0763a', resonance: 'Deal 8 damage to ALL enemies and apply 2 Burn.' },
  gale:  { name: 'Gale',  icon: '🍃', color: '#57c785', resonance: 'Draw 2 cards; your next card this turn costs 0.' },
  stone: { name: 'Stone', icon: '🪨', color: '#c9a45c', resonance: 'Gain 14 Block and 1 Dexterity.' },
};

// fx keys: dmg, hits, all, block, draw, energy, heal, vuln, weak, burn,
// strength, dex, regen, selfDmg, exhaust, freeNext, pearls
// up: upgraded fx overrides. text uses {dmg} style placeholders from fx.
const C = (id, name, suit, cost, type, rarity, fx, text, up, icon) =>
  ({ id, name, suit, cost, type, rarity, fx, text, up: up || {}, icon });

export const CARDS = [
  // starter
  C('slash','Cutlass Slash','gale',1,'attack','starter',{dmg:6},'Deal {dmg} damage.',{dmg:9},'🗡️'),
  C('guard','Driftwood Guard','stone',1,'skill','starter',{block:5},'Gain {block} Block.',{block:8},'🛡️'),
  C('splash','Splash','tide',0,'attack','starter',{dmg:3,draw:1},'Deal {dmg} damage. Draw {draw}.',{dmg:5},'💦'),
  C('spark','Cinder Spark','ember',0,'attack','starter',{dmg:2,burn:2},'Deal {dmg} damage. Apply {burn} Burn.',{dmg:4,burn:3},'✨'),
  // tide
  C('undertow','Undertow','tide',1,'attack','common',{dmg:7,weak:1},'Deal {dmg} damage. Apply {weak} Weak.',{dmg:10,weak:2},'🌀'),
  C('riptide','Riptide','tide',2,'attack','uncommon',{dmg:5,hits:3},'Deal {dmg} damage {hits} times.',{dmg:7},'🌊'),
  C('spring','Hidden Spring','tide',1,'skill','common',{heal:4,draw:1},'Heal {heal}. Draw {draw}.',{heal:7},'⛲'),
  C('deluge','Deluge','tide',2,'attack','rare',{dmg:11,all:true,weak:1},'Deal {dmg} damage to ALL enemies. Apply {weak} Weak to all.',{dmg:15},'🌧️'),
  C('moonpool','Moonpool','tide',1,'power','uncommon',{regen:2,exhaust:true},'Gain {regen} Regen. Exhaust.',{regen:3},'🌙'),
  C('harpoon','Harpoon','tide',2,'attack','common',{dmg:13,vuln:1},'Deal {dmg} damage. Apply {vuln} Vulnerable.',{dmg:17,vuln:2},'🔱'),
  C('mistveil','Mist Veil','tide',1,'skill','uncommon',{block:7,draw:1},'Gain {block} Block. Draw {draw}.',{block:10},'🌫️'),
  C('secondwind','Second Wind','tide',0,'skill','rare',{energy:2,exhaust:true},'Gain {energy} Energy. Exhaust.',{energy:3},'🐚'),
  // ember
  C('flamearc','Flame Arc','ember',1,'attack','common',{dmg:8},'Deal {dmg} damage.',{dmg:12},'🔥'),
  C('kindle','Kindle','ember',1,'skill','common',{burn:4},'Apply {burn} Burn.',{burn:6},'🪵'),
  C('pyre','Pyre Wave','ember',2,'attack','uncommon',{dmg:9,all:true,burn:2},'Deal {dmg} damage to ALL enemies. Apply {burn} Burn to all.',{dmg:12,burn:3},'🌋'),
  C('emberheart','Ember Heart','ember',1,'power','rare',{strength:2,exhaust:true},'Gain {strength} Strength. Exhaust.',{strength:3},'❤️‍🔥'),
  C('backdraft','Backdraft','ember',0,'attack','uncommon',{dmg:4,selfDmg:2,draw:1},'Deal {dmg} damage. Take {selfDmg} damage. Draw {draw}.',{dmg:7},'💨'),
  C('magma','Magma Fist','ember',3,'attack','rare',{dmg:24,burn:3},'Deal {dmg} damage. Apply {burn} Burn.',{dmg:32},'👊'),
  C('ashguard','Ash Guard','ember',1,'skill','common',{block:6,burn:1,all:true},'Gain {block} Block. Apply {burn} Burn to ALL enemies.',{block:9,burn:2},'🌫️'),
  C('wildfire','Wildfire','ember',2,'attack','uncommon',{dmg:6,vuln:2},'Deal {dmg} damage. Apply {vuln} Vulnerable.',{dmg:9,vuln:3},'☄️'),
  // gale
  C('gust','Gust Cut','gale',0,'attack','common',{dmg:4},'Deal {dmg} damage.',{dmg:6},'🍃'),
  C('flurry','Flurry','gale',1,'attack','uncommon',{dmg:3,hits:4},'Deal {dmg} damage {hits} times.',{dmg:4},'🌪️'),
  C('tailwind','Tailwind','gale',1,'skill','common',{draw:2},'Draw {draw} cards.',{draw:3},'🪁'),
  C('cyclone','Cyclone','gale',2,'attack','rare',{dmg:7,all:true,draw:1},'Deal {dmg} damage to ALL enemies. Draw {draw}.',{dmg:10},'🌀'),
  C('featherstep','Featherstep','gale',0,'skill','uncommon',{block:4,freeNext:true},'Gain {block} Block. Your next card costs 0.',{block:7},'🪶'),
  C('skyfall','Skyfall','gale',2,'attack','uncommon',{dmg:16},'Deal {dmg} damage.',{dmg:22},'🦅'),
  C('zephyr','Zephyr Dance','gale',1,'power','uncommon',{dex:2,exhaust:true},'Gain {dex} Dexterity. Exhaust.',{dex:3},'💃'),
  C('pinwheel','Pinwheel','gale',1,'attack','common',{dmg:5,draw:1},'Deal {dmg} damage. Draw {draw}.',{dmg:8},'🎐'),
  // stone
  C('boulder','Boulder','stone',2,'attack','common',{dmg:14},'Deal {dmg} damage.',{dmg:19},'🪨'),
  C('bulwark','Bulwark','stone',2,'skill','uncommon',{block:16},'Gain {block} Block.',{block:22},'🧱'),
  C('quake','Quake','stone',2,'attack','uncommon',{dmg:8,all:true,vuln:1},'Deal {dmg} damage to ALL enemies. Apply {vuln} Vulnerable to all.',{dmg:11},'🌍'),
  C('graniteskin','Granite Skin','stone',1,'power','rare',{dex:1,strength:1,exhaust:true},'Gain {dex} Dexterity and {strength} Strength. Exhaust.',{dex:2,strength:2},'🗿'),
  C('anchor','Anchor Drop','stone',1,'attack','common',{dmg:7,block:4},'Deal {dmg} damage. Gain {block} Block.',{dmg:10,block:6},'⚓'),
  C('fortify','Fortify','stone',1,'skill','common',{block:8},'Gain {block} Block.',{block:12},'🏰'),
  C('landslide','Landslide','stone',3,'attack','rare',{dmg:20,all:true},'Deal {dmg} damage to ALL enemies.',{dmg:27},'⛰️'),
  C('gemfind','Gemfind','stone',0,'skill','uncommon',{pearls:12,exhaust:true},'Gain {pearls} Pearls. Exhaust.',{pearls:20},'💎'),
];
export const CARD_BY_ID = Object.fromEntries(CARDS.map(c => [c.id, c]));
export const STARTER_DECK = ['slash','slash','slash','guard','guard','guard','splash','splash','spark','spark'];

export function cardFx(card) { return card.upgraded ? { ...card.def.fx, ...card.def.up } : card.def.fx; }
export function cardText(card) {
  const fx = cardFx(card);
  return card.def.text.replace(/\{(\w+)\}/g, (_, k) => fx[k] ?? '');
}
export function makeCard(id, upgraded = false) { return { uid: Math.random().toString(36).slice(2, 9), id, def: CARD_BY_ID[id], upgraded }; }

export const RELICS = [
  { id:'compass', icon:'🧭', name:'Brass Compass', text:'Start each battle with 8 Block.' },
  { id:'lantern', icon:'🏮', name:'Storm Lantern', text:'Gain 1 extra Energy on your first turn of each battle.' },
  { id:'pearlstring', icon:'📿', name:'Pearl String', text:'Heal 6 HP after each battle.' },
  { id:'sailcloth', icon:'⛵', name:'Sailcloth Cloak', text:'Draw 1 extra card on your first turn of each battle.' },
  { id:'bellshard', icon:'🔔', name:'Bell Shard', text:'Resonances are stronger (+50% numbers, rounded up).' },
  { id:'krakenheart', icon:'🐙', name:'Kraken Heart', text:'+12 Max HP. Heal 12 now.' },
  { id:'merchantscale', icon:'⚖️', name:"Merchant's Scale", text:'Shop prices are 25% lower.' },
  { id:'warconch', icon:'🐚', name:'War Conch', text:'Start each battle with 1 Strength.' },
];
export const RELIC_BY_ID = Object.fromEntries(RELICS.map(r => [r.id, r]));

// moves: {kind:'atk',dmg,hits} {kind:'def',block} {kind:'buff',str} {kind:'debuff',weak|frail} {kind:'atkdef',dmg,block}
export const ENEMIES = {
  crab:    { name:'Reef Crab', icon:'🦀', hp:[26,32], moves:[{kind:'atk',dmg:7},{kind:'def',block:8},{kind:'atk',dmg:9}] },
  gull:    { name:'Knife Gull', icon:'🕊️', hp:[20,26], moves:[{kind:'atk',dmg:4,hits:2},{kind:'atk',dmg:8},{kind:'debuff',weak:1}] },
  eel:     { name:'Lantern Eel', icon:'🐍', hp:[30,38], moves:[{kind:'atk',dmg:10},{kind:'debuff',frail:1},{kind:'atk',dmg:6,hits:2}] },
  pirate:  { name:'Salt Pirate', icon:'🏴‍☠️', hp:[38,46], moves:[{kind:'atk',dmg:11},{kind:'buff',str:2},{kind:'atk',dmg:7,hits:2},{kind:'def',block:10}] },
  jelly:   { name:'Glass Jelly', icon:'🪼', hp:[24,30], moves:[{kind:'debuff',weak:2},{kind:'atk',dmg:9},{kind:'def',block:12}] },
  golem:   { name:'Coral Golem', icon:'🗿', hp:[55,65], moves:[{kind:'atk',dmg:14},{kind:'def',block:16},{kind:'atk',dmg:18}] },
  siren:   { name:'Tide Siren', icon:'🧜‍♀️', hp:[44,52], moves:[{kind:'atk',dmg:8,hits:2},{kind:'debuff',frail:2},{kind:'buff',str:3},{kind:'atk',dmg:15}] },
  kraken:  { name:'Young Kraken', icon:'🦑', hp:[70,82], moves:[{kind:'atk',dmg:6,hits:3},{kind:'atk',dmg:16},{kind:'def',block:14},{kind:'buff',str:2}] },
  bellkeeper:{ name:'The Drowned Bellkeeper', icon:'🔔', hp:[112,112], boss:true,
    moves:[{kind:'atk',dmg:12,hits:2},{kind:'debuff',weak:2},{kind:'atk',dmg:20},{kind:'def',block:20},{kind:'buff',str:2},{kind:'atk',dmg:8,hits:3}] },
};
const ENCOUNTERS = {
  early: [['crab'],['gull','gull'],['eel'],['crab','gull']],
  mid:   [['pirate'],['jelly','eel'],['golem'],['siren'],['pirate','gull']],
  late:  [['kraken'],['siren','jelly'],['golem','pirate'],['kraken','gull']],
  elite: [['golem','jelly'],['kraken'],['siren','pirate']],
};

export const ROWS = 9; // last row = boss
export function newRun(seed) {
  const rng = mulberry32(seed);
  const map = [];
  for (let r = 0; r < ROWS; r++) {
    const cols = r === ROWS - 1 ? 1 : 3;
    const row = [];
    for (let c = 0; c < cols; c++) {
      let type = 'battle';
      if (r === ROWS - 1) type = 'boss';
      else if (r === ROWS - 2) type = 'rest';
      else if (r === 0) type = 'battle';
      else {
        const roll = rng();
        type = roll < 0.52 ? 'battle' : roll < 0.66 ? 'elite' : roll < 0.78 ? 'rest' : roll < 0.9 ? 'shop' : 'chest';
        if (type === 'elite' && r < 2) type = 'battle'; // no elite trap before row 2
      }
      row.push({ row: r, col: c, type, done: false });
    }
    map.push(row);
  }
  // guarantee at least one shop and one rest mid-run
  map[3][1].type = 'shop'; map[5][1].type = 'rest';
  return {
    seed, rngState: seed, rng, screen: 'map', map, pos: null,
    hp: 80, maxHp: 80, pearls: 60, score: 0, battlesWon: 0,
    deck: STARTER_DECK.map(id => makeCard(id)), relics: [],
    combat: null, reward: null, shop: null, log: ['Your skiff leaves Solmara harbour. The bell tolls under the waves…'],
    over: null,
  };
}
export function reachable(run) {
  if (!run.pos) return run.map[0];
  const { row, col } = run.pos;
  if (row >= ROWS - 1) return [];
  const next = run.map[row + 1];
  if (next.length === 1) return next;
  return next.filter(n => Math.abs(n.col - col) <= 1);
}
function pick(run, arr) { return arr[Math.floor(run.rng() * arr.length)]; }
function shuffle(run, arr) {
  for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(run.rng() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; }
  return arr;
}
export function hasRelic(run, id) { return run.relics.includes(id); }

export function chooseNode(run, node) {
  if (!reachable(run).includes(node)) return false;
  run.pos = { row: node.row, col: node.col };
  node.done = true;
  if (node.type === 'battle' || node.type === 'elite' || node.type === 'boss') startCombat(run, node.type);
  else if (node.type === 'rest') run.screen = 'rest';
  else if (node.type === 'shop') { run.screen = 'shop'; rollShop(run); }
  else if (node.type === 'chest') {
    const pool = RELICS.filter(r => !hasRelic(run, r.id));
    const relic = pool.length ? pick(run, pool) : null;
    if (relic) gainRelic(run, relic.id);
    run.pearls += 25; run.score += 50;
    run.reward = { kind: 'chest', relic: relic?.id || null, pearls: 25 };
    run.screen = 'reward';
  }
  return true;
}
export function gainRelic(run, id) {
  if (hasRelic(run, id)) return;
  run.relics.push(id);
  if (id === 'krakenheart') { run.maxHp += 12; run.hp = Math.min(run.maxHp, run.hp + 12); }
}

function spawnEnemy(run, key, scale) {
  const def = ENEMIES[key];
  const hp = Math.round((def.hp[0] + run.rng() * (def.hp[1] - def.hp[0])) * scale);
  return { key, def, name: def.name, icon: def.icon, hp, maxHp: hp, block: 0,
           str: 0, vuln: 0, weak: 0, burn: 0, moveIdx: Math.floor(run.rng() * def.moves.length), intent: null, enraged: false };
}
export function startCombat(run, kind) {
  const row = run.pos.row;
  const tier = kind === 'boss' ? null : kind === 'elite' ? 'elite' : row <= 3 ? 'early' : row <= 5 ? 'mid' : 'late';
  const keys = kind === 'boss' ? ['bellkeeper'] : pick(run, ENCOUNTERS[tier]);
  const scale = 1 + row * 0.012 + (kind === 'elite' ? 0.05 : 0);
  const drawPile = shuffle(run, run.deck.map(c => ({ ...c })));
  run.combat = {
    kind, enemies: keys.map(k => spawnEnemy(run, k, kind === 'boss' ? 1 : scale)),
    drawPile, hand: [], discard: [], exhaustPile: [],
    energy: 3, maxEnergy: 3, block: hasRelic(run, 'compass') ? 8 : 0,
    strength: hasRelic(run, 'warconch') ? 1 : 0, dex: 0, regen: 0,
    weak: 0, frail: 0, turn: 0, suitCounts: {}, resonated: {}, freeNext: false, over: false,
  };
  run.screen = 'combat';
  for (const e of run.combat.enemies) rollIntent(run, e);
  startTurn(run);
  return run.combat;
}
function rollIntent(run, e) { e.intent = e.def.moves[e.moveIdx % e.def.moves.length]; e.moveIdx++; }
export function intentText(e) {
  const m = e.intent; if (!m) return '';
  const dmg = Math.max(0, Math.floor((m.dmg + e.str) * (e.weak > 0 ? 0.75 : 1)));
  switch (m.kind) {
    case 'atk': return `⚔️ ${dmg}${m.hits ? '×' + m.hits : ''}`;
    case 'def': return `🛡️ ${m.block}`;
    case 'buff': return `💪 +${m.str} Str`;
    case 'debuff': return m.weak ? `🌀 Weak ${m.weak}` : `🍂 Frail ${m.frail}`;
    default: return '?';
  }
}
function drawCards(run, n, events) {
  const cb = run.combat;
  for (let i = 0; i < n; i++) {
    if (!cb.drawPile.length) {
      if (!cb.discard.length) break;
      cb.drawPile = shuffle(run, cb.discard); cb.discard = [];
      events?.push({ t: 'shuffle' });
    }
    if (cb.hand.length < 10) cb.hand.push(cb.drawPile.pop());
    else cb.discard.push(cb.drawPile.pop());
  }
}
export function startTurn(run) {
  const cb = run.combat; const events = [];
  cb.turn++;
  cb.block = cb.turn === 1 ? cb.block : 0;
  cb.energy = cb.maxEnergy + (cb.turn === 1 && hasRelic(run, 'lantern') ? 1 : 0);
  cb.suitCounts = {}; cb.resonated = {}; cb.freeNext = false;
  if (cb.regen > 0) { run.hp = Math.min(run.maxHp, run.hp + cb.regen); events.push({ t: 'heal', amt: cb.regen }); }
  drawCards(run, 5 + (cb.turn === 1 && hasRelic(run, 'sailcloth') ? 1 : 0), events);
  return events;
}
function damageEnemy(run, e, raw, events, source) {
  const cb = run.combat;
  let amt = Math.max(0, Math.round(raw * (e.vuln > 0 ? 1.5 : 1)));
  const blocked = Math.min(e.block, amt); e.block -= blocked; amt -= blocked;
  e.hp -= amt;
  events.push({ t: 'hit', target: e, amt, blocked, source });
  if (e.hp <= 0 && !e.dead) { e.dead = true; events.push({ t: 'kill', target: e }); run.score += e.def.boss ? 1000 : 40; }
  if (e.def.boss && !e.enraged && e.hp > 0 && e.hp <= e.maxHp / 2) {
    e.enraged = true; e.str += 2; events.push({ t: 'enrage', target: e });
  }
}
function damagePlayer(run, raw, events) {
  const cb = run.combat;
  let amt = Math.max(0, raw);
  const blocked = Math.min(cb.block, amt); cb.block -= blocked; amt -= blocked;
  run.hp -= amt;
  events.push({ t: 'phit', amt, blocked });
  if (run.hp <= 0) { run.hp = 0; cb.over = true; run.over = 'loss'; run.screen = 'over'; }
}
export function effectiveCost(run, card) { return run.combat.freeNext ? 0 : card.def.cost; }
export function canPlay(run, card) { return !run.combat.over && effectiveCost(run, card) <= run.combat.energy; }
export function needsTarget(card) {
  const fx = cardFx(card);
  return (fx.dmg || fx.burn || fx.vuln || fx.weak) && !fx.all && card.def.type === 'attack' || ((fx.burn || fx.vuln) && !fx.all && card.def.type !== 'attack');
}

export function playCard(run, handIdx, targetIdx = 0) {
  const cb = run.combat; const events = [];
  const card = cb.hand[handIdx];
  if (!card || cb.over || !canPlay(run, card)) return events;
  const fx = cardFx(card);
  cb.energy -= effectiveCost(run, card);
  if (cb.freeNext) cb.freeNext = false;
  cb.hand.splice(handIdx, 1);
  const alive = cb.enemies.filter(e => !e.dead);
  let target = cb.enemies[targetIdx];
  if (!target || target.dead) target = alive[0];
  const targets = fx.all ? alive : (target ? [target] : []);
  events.push({ t: 'play', card });
  if (fx.dmg) for (const e of targets) for (let h = 0; h < (fx.hits || 1); h++)
    if (!e.dead) damageEnemy(run, e, Math.floor((fx.dmg + cb.strength) * (cb.weak>0?0.75:1)), events, card.def.name);
  for (const e of targets) {
    if (e.dead) continue;
    if (fx.burn) e.burn += fx.burn;
    if (fx.vuln) { e.vuln += fx.vuln; e.vulnFresh = (e.vulnFresh || 0) + fx.vuln; }
    if (fx.weak && card.def.type === 'attack') e.weak += fx.weak;
  }
  if (fx.block) { const b = Math.floor((fx.block + cb.dex) * (cb.frail>0?0.75:1)); cb.block += b; events.push({ t: 'block', amt: b }); }
  if (fx.heal) { run.hp = Math.min(run.maxHp, run.hp + fx.heal); events.push({ t: 'heal', amt: fx.heal }); }
  if (fx.energy) cb.energy += fx.energy;
  if (fx.strength) cb.strength += fx.strength;
  if (fx.dex) cb.dex += fx.dex;
  if (fx.regen) cb.regen += fx.regen;
  if (fx.pearls) run.pearls += fx.pearls;
  if (fx.selfDmg) damagePlayer(run, fx.selfDmg, events);
  if (fx.draw) drawCards(run, fx.draw, events);
  if (fx.freeNext) cb.freeNext = true;
  (fx.exhaust ? cb.exhaustPile : cb.discard).push(card);
  // Resonance: 3 cards of one suit in a turn
  const suit = card.def.suit;
  cb.suitCounts[suit] = (cb.suitCounts[suit] || 0) + 1;
  if (cb.suitCounts[suit] >= 3 && !cb.resonated[suit]) {
    cb.resonated[suit] = true;
    const boost = hasRelic(run, 'bellshard') ? 1.5 : 1;
    const n = x => Math.ceil(x * boost);
    events.push({ t: 'resonance', suit });
    run.score += 15;
    if (suit === 'tide') { drawCards(run, n(2), events); cb.energy += n(1); }
    if (suit === 'ember') for (const e of cb.enemies.filter(e => !e.dead)) { damageEnemy(run, e, n(8), events, 'Resonance'); if (!e.dead) e.burn += n(2); }
    if (suit === 'gale') { drawCards(run, n(2), events); cb.freeNext = true; }
    if (suit === 'stone') { cb.block += n(14); cb.dex += n(1); }
  }
  checkCombatEnd(run, events);
  return events;
}
function checkCombatEnd(run, events) {
  const cb = run.combat;
  if (cb.over || run.over) return;
  if (cb.enemies.every(e => e.dead)) {
    cb.over = true; run.battlesWon++;
    const kind = cb.kind;
    const pearls = kind === 'boss' ? 150 : kind === 'elite' ? 55 + Math.floor(run.rng() * 20) : 22 + Math.floor(run.rng() * 14);
    run.pearls += pearls; run.score += kind === 'boss' ? 500 : kind === 'elite' ? 150 : 60;
    run.hp = Math.min(run.maxHp, run.hp + (kind === 'elite' ? 12 : 8) + (hasRelic(run, 'pearlstring') ? 6 : 0));
    events.push({ t: 'victory', pearls });
    if (kind === 'boss') { run.over = 'win'; run.screen = 'over'; run.score += run.hp * 5; return; }
    const choices = rollCardChoices(run, kind === 'elite' ? 0.35 : 0.12);
    let relic = null;
    if (kind === 'elite') {
      const pool = RELICS.filter(r => !hasRelic(run, r.id));
      if (pool.length) { relic = pick(run, pool).id; gainRelic(run, relic); }
    }
    run.reward = { kind, pearls, choices, relic };
    run.screen = 'reward';
  }
}
export function rollCardChoices(run, rareBoost = 0.12) {
  const pool = CARDS.filter(c => c.rarity !== 'starter');
  const out = [];
  while (out.length < 3) {
    const roll = run.rng();
    const rarity = roll < rareBoost ? 'rare' : roll < rareBoost + 0.38 ? 'uncommon' : 'common';
    const cands = pool.filter(c => c.rarity === rarity && !out.includes(c.id));
    if (cands.length) out.push(pick(run, cands).id);
  }
  return out;
}
export function takeReward(run, cardId) {
  if (cardId) run.deck.push(makeCard(cardId));
  run.reward = null; run.screen = 'map';
}
export function endTurn(run) {
  const cb = run.combat; const events = [];
  if (cb.over) return events;
  cb.discard.push(...cb.hand); cb.hand = [];
  // Player Weak/Frail tick down at the END of the player's turn, so a
  // Weak 1 applied by an enemy still weakens your full next turn.
  if (cb.weak > 0) cb.weak--;
  if (cb.frail > 0) cb.frail--;
  for (const e of cb.enemies) {
    if (e.dead || run.over) continue;
    if (e.burn > 0) { const b = e.burn; e.hp -= b; events.push({ t: 'burn', target: e, amt: b }); e.burn = Math.max(0, e.burn - 1);
      if (e.hp <= 0) { e.dead = true; events.push({ t: 'kill', target: e }); run.score += 40; continue; } }
    e.block = 0;
    const m = e.intent;
    if (m.kind === 'atk') {
      const per = Math.max(0, Math.floor((m.dmg + e.str) * (e.weak > 0 ? 0.75 : 1)));
      for (let h = 0; h < (m.hits || 1); h++) { damagePlayer(run, per, events); if (run.over) break; }
      events.push({ t: 'eatk', target: e, dmg: per, hits: m.hits || 1 });
    } else if (m.kind === 'def') { e.block += m.block; events.push({ t: 'edef', target: e, amt: m.block }); }
    else if (m.kind === 'buff') { e.str += m.str; events.push({ t: 'ebuff', target: e, amt: m.str }); }
    else if (m.kind === 'debuff') {
      if (m.weak) cb.weak += m.weak;
      if (m.frail) cb.frail += m.frail;
      events.push({ t: 'edebuff', target: e, move: m });
    }
    // Vulnerable applied this player turn (vulnFresh) does not tick yet:
    // Vuln 1 boosts the rest of this turn AND your whole next turn.
    if (e.vuln > 0) { const fresh = e.vulnFresh || 0; e.vuln = fresh + Math.max(0, e.vuln - fresh - 1); }
    e.vulnFresh = 0;
    if (e.weak > 0) e.weak--;
    rollIntent(run, e);
  }
  checkCombatEnd(run, events);
  if (!cb.over && !run.over) events.push(...startTurn(run));
  return events;
}

// ---- rest / shop ----
export function restHeal(run) { run.hp = Math.min(run.maxHp, run.hp + Math.round(run.maxHp * 0.35)); run.screen = 'map'; }
export function restUpgrade(run, deckIdx) {
  const c = run.deck[deckIdx];
  if (c && !c.upgraded) { c.upgraded = true; run.score += 25; }
  run.screen = 'map';
}
export function rollShop(run) {
  const disc = hasRelic(run, 'merchantscale') ? 0.75 : 1;
  const price = base => Math.round(base * disc);
  const seen = new Set(); const shopIds = [];
  for (let guard = 0; shopIds.length < 5 && guard < 40; guard++)
    for (const id of rollCardChoices(run, 0.2)) if (!seen.has(id) && shopIds.length < 5) { seen.add(id); shopIds.push(id); }
  const cards = shopIds
    .map(id => ({ id, price: price(CARD_BY_ID[id].rarity === 'rare' ? 150 : CARD_BY_ID[id].rarity === 'uncommon' ? 95 : 60), sold: false }));
  const pool = RELICS.filter(r => !hasRelic(run, r.id));
  run.shop = { cards, relic: pool.length ? { id: pick(run, pool).id, price: price(160), sold: false } : null,
               removePrice: price(75), removed: false };
}
export function shopBuyCard(run, i) {
  const item = run.shop.cards[i];
  if (!item || item.sold || run.pearls < item.price) return false;
  run.pearls -= item.price; item.sold = true; run.deck.push(makeCard(item.id)); return true;
}
export function shopBuyRelic(run) {
  const r = run.shop.relic;
  if (!r || r.sold || run.pearls < r.price) return false;
  run.pearls -= r.price; r.sold = true; gainRelic(run, r.id); return true;
}
export function shopRemove(run, deckIdx) {
  if (run.shop.removed || run.pearls < run.shop.removePrice || run.deck.length <= 5) return false;
  run.pearls -= run.shop.removePrice; run.shop.removed = true;
  run.deck.splice(deckIdx, 1); return true;
}
export function leaveShop(run) { run.shop = null; run.screen = 'map'; }
