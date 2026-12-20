// Character generation and derived statistics (5th edition, SRD 5.1 rules).
export const ABIL = ['str', 'dex', 'con', 'int', 'wis', 'cha'];
export const SKILLS = ['acrobatics', 'animal-handling', 'arcana', 'athletics', 'deception', 'history', 'insight', 'intimidation', 'investigation', 'medicine', 'nature', 'perception', 'performance', 'persuasion', 'religion', 'sleight-of-hand', 'stealth', 'survival'];
export const RACES = ['dwarf', 'elf', 'halfling', 'human', 'dragonborn', 'gnome', 'half-elf', 'half-orc', 'tiefling'];
export const CLASSES = ['barbarian', 'bard', 'cleric', 'druid', 'fighter', 'monk', 'paladin', 'ranger', 'rogue', 'sorcerer', 'warlock', 'wizard'];
export const ALIGNS = ['lg', 'ng', 'cg', 'ln', 'n', 'cn', 'le', 'ne', 'ce'];
export const XP = [0, 300, 900, 2700, 6500, 14000, 23000, 34000, 48000, 64000, 85000, 100000, 120000, 140000, 165000, 195000, 225000, 265000, 305000, 355000];

// Backgrounds: "acolyte" is from the SRD; the others are original to this site.
export const BACKGROUNDS = {
  acolyte: { skills: ['insight', 'religion'], langs: 2, tools: [], kit: ['amulet'], gold: 15 },
  mercenary: { skills: ['athletics', 'intimidation'], langs: 0, tools: ['p-gaming', 'p-vehicles'], kit: [], gold: 10 },
  scholar: { skills: ['arcana', 'history'], langs: 2, tools: [], kit: [], gold: 10 },
  street: { skills: ['sleight-of-hand', 'stealth'], langs: 0, tools: ['p-disguise', 'p-thieves-tools'], kit: [], gold: 10 },
  wanderer: { skills: ['survival', 'nature'], langs: 1, tools: ['p-instrument'], kit: [], gold: 10 },
  performer: { skills: ['acrobatics', 'performance'], langs: 0, tools: ['p-disguise', 'p-instrument'], kit: [], gold: 15 },
  heir: { skills: ['history', 'persuasion'], langs: 1, tools: ['p-gaming'], kit: [], gold: 25 },
  sailor: { skills: ['athletics', 'perception'], langs: 0, tools: ['p-navigator', 'p-vehicles'], kit: [], gold: 10 },
  healer: { skills: ['medicine', 'animal-handling'], langs: 1, tools: ['p-herbalism-kit'], kit: [], gold: 10 },
  artisan: { skills: ['insight', 'persuasion'], langs: 1, tools: ['p-artisan'], kit: [], gold: 15 },
};

const PRIORITY = {
  barbarian: ['str', 'con', 'dex', 'wis', 'cha', 'int'], bard: ['cha', 'dex', 'con', 'wis', 'int', 'str'],
  cleric: ['wis', 'con', 'str', 'cha', 'int', 'dex'], druid: ['wis', 'con', 'dex', 'int', 'cha', 'str'],
  fighter: ['str', 'con', 'dex', 'wis', 'cha', 'int'], monk: ['dex', 'wis', 'con', 'str', 'int', 'cha'],
  paladin: ['str', 'cha', 'con', 'wis', 'int', 'dex'], ranger: ['dex', 'wis', 'con', 'str', 'int', 'cha'],
  rogue: ['dex', 'int', 'con', 'wis', 'cha', 'str'], sorcerer: ['cha', 'con', 'dex', 'wis', 'int', 'str'],
  warlock: ['cha', 'con', 'dex', 'wis', 'int', 'str'], wizard: ['int', 'con', 'dex', 'wis', 'cha', 'str'],
};
const KITS = {
  barbarian: [['greataxe', 1], ['handaxe', 2], ['javelin', 4], ['explorers-pack', 1]],
  bard: [['rapier', 1], ['dagger', 1], ['lute', 1], ['entertainers-pack', 1]],
  cleric: [['mace', 1], ['crossbow-light', 1], ['crossbow-bolt', 20], ['amulet', 1], ['priests-pack', 1]],
  druid: [['scimitar', 1], ['sprig-of-mistletoe', 1], ['explorers-pack', 1]],
  fighter: [['longsword', 1], ['crossbow-light', 1], ['crossbow-bolt', 20], ['dungeoneers-pack', 1]],
  monk: [['shortsword', 1], ['dart', 10], ['explorers-pack', 1]],
  paladin: [['longsword', 1], ['javelin', 5], ['amulet', 1], ['priests-pack', 1]],
  ranger: [['shortsword', 2], ['longbow', 1], ['arrow', 20], ['explorers-pack', 1]],
  rogue: [['rapier', 1], ['shortbow', 1], ['arrow', 20], ['dagger', 2], ['thieves-tools', 1], ['burglars-pack', 1]],
  sorcerer: [['crossbow-light', 1], ['crossbow-bolt', 20], ['dagger', 2], ['crystal', 1], ['dungeoneers-pack', 1]],
  warlock: [['crossbow-light', 1], ['crossbow-bolt', 20], ['dagger', 2], ['crystal', 1], ['scholars-pack', 1]],
  wizard: [['quarterstaff', 1], ['wand', 1], ['spellbook', 1], ['scholars-pack', 1]],
};
const SHIELD = { cleric: 1, druid: 1, fighter: 1, paladin: 1 };
const RACE_BODY = { // age [min,max] years, height cm, weight kg
  dwarf: [40, 250, 120, 150, 60, 90], elf: [100, 600, 150, 185, 45, 70], halfling: [20, 120, 85, 100, 18, 22], human: [17, 60, 155, 195, 50, 100],
  dragonborn: [15, 70, 180, 215, 100, 140], gnome: [40, 350, 90, 115, 18, 22], 'half-elf': [20, 150, 155, 185, 50, 85], 'half-orc': [15, 60, 165, 200, 70, 120], tiefling: [18, 90, 155, 190, 50, 90],
};
const DRAGONS = [['black', 'acid'], ['blue', 'lightning'], ['brass', 'fire'], ['bronze', 'lightning'], ['copper', 'acid'], ['gold', 'fire'], ['green', 'poison'], ['red', 'fire'], ['silver', 'cold'], ['white', 'cold']];
const NAME_PARTS = {
  dwarf: [['Bar', 'Dur', 'Gor', 'Thor', 'Bal', 'Kil', 'Run', 'Grim', 'Brom', 'Dag', 'Har', 'Vond'], ['in', 'ak', 'ur', 'grim', 'dek', 'rik', 'dor', 'nar'], ['ra', 'da', 'hild', 'wyn', 'ris', 'dis', 'gra', 'lin'], ['Brakk', 'Dolg', 'Hamm', 'Torv', 'Gund', 'Kraz', 'Orm', 'Steg'], ['ar', 'rund', 'ersk', 'ek', 'har', 'dun', 'mok']],
  elf: [['Ae', 'Ela', 'Fae', 'Gal', 'Ith', 'Lia', 'Myr', 'Syl', 'Tha', 'Vae', 'Eri', 'Cel'], ['riel', 'nor', 'lan', 'thas', 'dris', 'andor', 'ion'], ['lith', 'wyn', 'ra', 'nara', 'elle', 'ssa', 'thiel'], ['Ama', 'Ili', 'Nai', 'Sila', 'Tal', 'Yla', 'Xil', 'Gala'], ['kiir', 'thanil', 'stari', 'nodel', 'ranthi', 'valen']],
  halfling: [['Pip', 'Mer', 'Ros', 'Cal', 'Tob', 'Lil', 'Fen', 'Wil', 'Bel', 'Cor'], ['pin', 'ry', 'wick', 'do', 'ric', 'ble'], ['ie', 'la', 'bell', 'lo', 'nna', 'sy'], ['Tumble', 'Green', 'Tealeaf', 'Under', 'Brush', 'Good', 'High', 'Thorn'], ['hill', 'bottle', 'foot', 'barrel', 'gather', 'well', 'brook']],
  human: [['Al', 'Bren', 'Cas', 'Dar', 'El', 'Gar', 'Is', 'Jor', 'Lu', 'Mar', 'Ner', 'Or', 'Ser', 'Tom', 'Val', 'Ad'], ['ric', 'en', 'ius', 'o', 'an', 'el', 'mund', 'win'], ['a', 'ina', 'ia', 'elle', 'ra', 'wen', 'issa'], ['Ash', 'Bran', 'Cor', 'Del', 'Fal', 'Hal', 'Mor', 'Ren', 'Stor', 'Vel'], ['ford', 'well', 'mont', 'avi', 'ricci', 'stad', 'ley', 'ard']],
  dragonborn: [['Ar', 'Bal', 'Dra', 'Ghe', 'Kri', 'Med', 'Nal', 'Rho', 'Sha', 'Tor', 'Vrek'], ['jhan', 'asar', 'rinn', 'ux', 'ath', 'khar', 'gon'], ['ra', 'sha', 'vys', 'ina', 'ethra', 'iss'], ['Kerr', 'Myas', 'Ophin', 'Dela', 'Turn', 'Yarj', 'Clet', 'Nemm'], ['hylon', 'tikk', 'shax', 'mirev', 'uth', 'erik']],
  gnome: [['Bim', 'Fon', 'Glim', 'Nim', 'Orl', 'Wren', 'Zook', 'Til', 'Bod', 'Dim'], ['ble', 'kin', 'wick', 'bo', 'zle', 'nock'], ['la', 'nee', 'bi', 'lina', 'wyn', 'ella'], ['Beren', 'Daer', 'Folk', 'Garr', 'Nack', 'Murn', 'Scheppen', 'Timber'], ['gel', 'gil', 'or', 'ick', 'le', 'ers']],
  'half-orc': [['Gru', 'Kra', 'Mog', 'Thok', 'Ush', 'Bor', 'Sha', 'Vol', 'Dren', 'Hol'], ['ash', 'gar', 'nak', 'um', 'thar', 'rok'], ['ka', 'ra', 'tha', 'ga', 'una', 'eth'], ['Skull', 'Iron', 'Ash', 'Grim', 'Stone'], ['', '', '', '']],
  tiefling: [['Ak', 'Bel', 'Cri', 'Dam', 'Ere', 'Kal', 'Lev', 'Mor', 'Nem', 'Ori', 'Zar'], ['menos', 'ekos', 'us', 'thai', 'arn', 'ion'], ['ith', 'aia', 'iah', 'ona', 'ira', 'eris'], ['', '', ''], ['', '', '']],
};

// ---------- random helpers ----------
export function rng(seed) { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
let R = Math.random;
const ri = (a, b) => a + Math.floor(R() * (b - a + 1));
const pick = (arr) => arr[Math.floor(R() * arr.length)];
const shuffle = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const wpick = (items, w) => { let s = w.reduce((x, y) => x + y, 0), r = R() * s; for (let i = 0; i < items.length; i++) { r -= w[i]; if (r < 0) return items[i]; } return items[items.length - 1]; };
export const mod = (v) => Math.floor((v - 10) / 2);
const tail = (url) => (url || '').split('/').filter(Boolean).pop();

// ---------- generation ----------
export function generate(D, opts = {}) {
  const seed = opts.seed ?? Math.floor(Math.random() * 2 ** 31);
  R = rng(seed);
  const level = Math.min(20, Math.max(1, +opts.level || 1));
  const race = opts.race && RACES.includes(opts.race) ? opts.race : pick(RACES);
  const cls = opts.cls && CLASSES.includes(opts.cls) ? opts.cls : pick(CLASSES);
  const bg = opts.bg && BACKGROUNDS[opts.bg] ? opts.bg : pick(Object.keys(BACKGROUNDS));
  const C = D.classes[cls], RA = D.races[race], L = C.levels[level - 1];
  const ch = { v: 1, seed, level, race, cls, sub: C.sub, bg, gender: R() < 0.5 ? 'm' : 'f', picks: {}, ov: {}, text: {}, player: '' };

  // ability scores
  let rolls = opts.method === 'array' ? [15, 14, 13, 12, 10, 8] : Array.from({ length: 6 }, () => { const d = [ri(1, 6), ri(1, 6), ri(1, 6), ri(1, 6)].sort((a, b) => a - b); return d[1] + d[2] + d[3]; });
  rolls.sort((a, b) => b - a);
  const pr = PRIORITY[cls].slice();
  if (R() < 0.35) { const i = ri(2, 4); [pr[i], pr[i + 1]] = [pr[i + 1], pr[i]]; }
  const ab = {}; pr.forEach((a, i) => ab[a] = rolls[i]);
  for (const [a, b] of Object.entries(RA.bon)) ab[a] += b;
  if (race === 'half-elf') pr.filter(a => a !== 'cha').slice(0, 2).forEach(a => ab[a] += 1);
  // ability score improvements
  for (let n = 0; n < (L.asi || 0); n++) {
    const tgt = pr.find(a => ab[a] <= 18);
    if (tgt) ab[tgt] += 2; else { const t2 = pr.filter(a => ab[a] < 20).slice(0, 2); t2.forEach(a => ab[a] += 1); }
  }
  ch.ab = ab; ch.base = { ...ab };

  // subclass choices first (they shape the rest)
  const feats = classFeatureList(D, cls, level);
  for (const f of feats) {
    const F = D.features[f]; if (!F || !F.opt) continue;
    const o = F.opt;
    if (o.type === 'feat') {
      let from = o.from.filter(x => D.features[x]);
      if (/fighting-style/.test(f)) {
        const prefer = cls === 'ranger' ? ['archery', 'two-weapon', 'defense'] : ['defense', 'dueling', 'protection'];
        const already = Object.values(ch.picks).flat();
        const good = from.filter(x => prefer.some(p => x.endsWith(p)) && !already.includes(x));
        if (good.length) from = good; else from = from.filter(x => !already.includes(x));
      }
      const already = Object.values(ch.picks).flat();
      ch.picks[f] = shuffle(from.filter(x => !already.includes(x))).slice(0, o.n);
    } else if (o.type === 'str') {
      const prev = Object.entries(ch.picks).filter(([k]) => D.features[k]?.opt?.kind === o.kind).flatMap(([, v]) => v);
      ch.picks[f] = shuffle(o.from.filter(x => !prev.includes(x))).slice(0, o.n || 1);
    }
  }
  if (race === 'dragonborn') ch.dragon = pick(DRAGONS)[0];

  // skills
  const B = BACKGROUNDS[bg];
  const skills = new Set(B.skills);
  if (race === 'elf') skills.add('perception');
  if (race === 'half-orc') skills.add('intimidation');
  const byScore = (list) => shuffle(list).sort((a, b) => (ab[D.skills[b]] - ab[D.skills[a]]) + (R() - 0.5) * 3);
  for (const s of byScore(C.skills.from.filter(s => !skills.has(s))).slice(0, C.skills.n)) skills.add(s);
  if (race === 'half-elf') for (const s of byScore(SKILLS.filter(s => !skills.has(s))).slice(0, 2)) skills.add(s);
  ch.skills = [...skills];
  ch.expertise = [];
  const expN = (cls === 'rogue' ? (level >= 6 ? 4 : 2) : 0) + (cls === 'bard' ? (level >= 10 ? 4 : level >= 3 ? 2 : 0) : 0);
  if (expN) ch.expertise = byScore(ch.skills).slice(0, expN);

  // languages and tools
  const langs = new Set(RA.lang);
  let extra = (RA.langPick || 0) + (RA.tr.includes('extra-language') ? 1 : 0) + B.langs;
  const pool = shuffle(D.langs.map(l => l.i).filter(l => l !== 'common'));
  for (const l of pool) { if (extra <= 0) break; if (!langs.has(l)) { langs.add(l); extra--; } }
  if (cls === 'druid') langs.add('druidic');
  if (cls === 'rogue') langs.add('thieves-cant');
  ch.langs = [...langs];
  ch.tools = [...B.tools];
  if (race === 'dwarf') ch.tools.push(pick(['p-smith', 'p-mason']));
  if (race === 'gnome') ch.tools.push('p-tinker');
  if (cls === 'monk') ch.tools.push(pick(['p-artisan', 'p-instrument']));

  // equipment and armor
  ch.equip = KITS[cls].map(([i, q]) => ({ i, q }));
  ch.armor = chooseArmor(D, ch);
  ch.shield = !!SHIELD[cls] || (cls === 'cleric');
  const gold = B.gold + (level > 1 ? Math.floor(R() * level * level * 25) + level * 10 : 0);
  ch.coins = { cp: ri(0, 40), sp: ri(0, 30), ep: 0, gp: gold, pp: level >= 11 ? ri(1, level) : 0 };
  ch.equip.push({ i: 'clothes', q: 1 });

  // spells
  ch.spells = chooseSpells(D, ch);

  // appearance basics
  const body = RACE_BODY[race];
  ch.body = { age: ri(body[0], Math.round(body[0] + (body[1] - body[0]) * 0.6)), h: ri(body[2], body[3]), w: ri(body[4], body[5]), eyes: ri(0, 7), hair: ri(0, 7), skin: ri(0, 7) };
  ch.name = makeName(race, ch.gender);
  ch.align = chooseAlign(cls);
  ch.xp = XP[level - 1];
  ch.portraitSeed = ri(1, 999999);
  return ch;
}

export function classFeatureList(D, cls, level) {
  const C = D.classes[cls], out = [];
  for (let l = 1; l <= level; l++) {
    out.push(...C.levels[l - 1].f);
    out.push(...(C.subLevels[l] || []));
    if (cls === 'druid' && l === 2) out.push('circle-of-the-land');
    if (cls === 'druid' && l === 3) out.push('circle-spells-1');
  }
  return out;
}

function chooseArmor(D, ch) {
  const { cls, level, ab } = ch;
  const dex = mod(ab.dex);
  if (['barbarian', 'monk', 'sorcerer', 'wizard'].includes(cls)) return null;
  if (cls === 'fighter' || cls === 'paladin' || cls === 'cleric') {
    if (level >= 9 && ab.str >= 15) return 'plate-armor';
    if (level >= 5 && ab.str >= 15) return 'splint-armor';
    if (ab.str >= 13) return 'chain-mail';
    return cls === 'cleric' ? 'scale-mail' : 'chain-mail';
  }
  if (cls === 'ranger') {
    const med = level >= 6 ? 15 : 14, light = (level >= 3 ? 12 : 11) + dex;
    return med + Math.min(dex, 2) > light ? (level >= 6 ? 'half-plate-armor' : 'scale-mail') : (level >= 3 ? 'studded-leather-armor' : 'leather-armor');
  }
  return level >= 3 ? 'studded-leather-armor' : 'leather-armor'; // bard, druid, rogue, warlock
}

function chooseAlign(cls) {
  let w = [10, 14, 12, 8, 12, 10, 3, 3, 2];
  if (cls === 'paladin') w = [40, 15, 3, 10, 3, 1, 0, 0, 0];
  if (cls === 'warlock') w = [4, 8, 10, 6, 10, 12, 7, 7, 4];
  return wpick(ALIGNS, w);
}

function makeName(race, g) {
  const key = race === 'half-elf' ? (R() < 0.5 ? 'elf' : 'human') : race;
  const P = NAME_PARTS[key];
  const first = pick(P[0]) + pick(g === 'm' ? P[1] : P[2]);
  const last = (pick(P[3]) + pick(P[4])).trim();
  return last ? `${first} ${last}` : first;
}

// ---------- spells ----------
function spellsOf(D, c) { return Object.entries(D.spells).filter(([, s]) => s.c.includes(c)).map(([k]) => k); }
function maxSpellLevel(sc) { let m = 0; for (let i = 1; i <= 9; i++) if ((sc?.[`spell_slots_level_${i}`] || 0) > 0) m = i; return m; }
function pickSpells(D, pool, count, slots, maxL, exclude) {
  const out = [], ex = new Set(exclude);
  const byL = {}; for (const k of pool) { const s = D.spells[k]; if (!s || s.l < 1 || s.l > maxL || ex.has(k)) continue; (byL[s.l] ||= []).push(k); }
  for (const l in byL) byL[l] = shuffle(byL[l]);
  let guard = 0;
  while (out.length < count && guard++ < 500) {
    const ls = Object.keys(byL).filter(l => byL[l].length).map(Number); if (!ls.length) break;
    const w = ls.map(l => (slots[l] || 1) + (l === maxL ? 1 : 0) + (out.some(k => D.spells[k].l === l) ? 0 : 2));
    out.push(byL[wpick(ls, w)].pop());
  }
  return out;
}
function pickCantrips(D, pool, n, exclude = [], first = []) {
  const ex = new Set(exclude); const out = first.filter(k => !ex.has(k));
  for (const k of shuffle(pool.filter(k => D.spells[k]?.l === 0 && !ex.has(k) && !out.includes(k)))) { if (out.length >= n) break; out.push(k); }
  return out.slice(0, n);
}

function chooseSpells(D, ch) {
  const { cls, level, race, ab } = ch, C = D.classes[cls], L = C.levels[level - 1];
  const res = { cantrips: [], known: [], prepared: [], always: [], arcanum: [], racial: [] };
  // racial spells
  if (race === 'elf') res.racial.push(pickCantrips(D, spellsOf(D, 'wizard'), 1)[0]);
  if (race === 'tiefling') { res.racial.push('thaumaturgy'); if (level >= 3) res.racial.push('hellish-rebuke'); if (level >= 5) res.racial.push('darkness'); }
  const sc = L.sc; if (!C.sc || !sc) return res;
  const abMod = mod(ab[C.sc.ab]);
  const slots = {}; for (let i = 1; i <= 9; i++) slots[i] = sc[`spell_slots_level_${i}`] || 0;
  const maxL = maxSpellLevel(sc);
  let list = spellsOf(D, cls);
  const feats = classFeatureList(D, cls, level);
  // subclass always-prepared / expanded lists
  if (C.subSpells) {
    for (const e of C.subSpells) {
      if (e.lvl && e.lvl > level) continue;
      if (e.feat && !Object.values(ch.picks).flat().includes(e.feat)) continue;
      if (cls === 'warlock') { if (!list.includes(e.sp)) list.push(e.sp); continue; }
      res.always.push(e.sp);
    }
  }
  // cantrips
  let nC = sc.cantrips_known || 0;
  if (cls === 'druid' && level >= 2 && feats.includes('bonus-cantrip')) nC += 1;
  const firstC = cls === 'warlock' ? ['eldritch-blast'] : cls === 'wizard' ? ['fire-bolt'] : cls === 'sorcerer' ? [pick(['fire-bolt', 'ray-of-frost', 'shocking-grasp'])] : cls === 'cleric' ? ['sacred-flame'] : cls === 'bard' ? ['vicious-mockery'] : cls === 'druid' ? [pick(['produce-flame', 'shillelagh'])] : [];
  res.cantrips = pickCantrips(D, list, nC, res.racial, firstC);
  // pact of the tome: three cantrips from any class
  if (Object.values(ch.picks).flat().includes('pact-of-the-tome')) {
    const any = Object.keys(D.spells).filter(k => D.spells[k].l === 0);
    res.cantrips.push(...pickCantrips(D, any, 3, [...res.cantrips, ...res.racial]));
  }
  // leveled spells
  if (maxL > 0) {
    if (['bard', 'sorcerer', 'warlock', 'ranger'].includes(cls)) {
      let n = sc.spells_known || 0;
      let secrets = cls === 'bard' ? (level >= 18 ? 6 : level >= 14 ? 4 : level >= 10 ? 2 : 0) : 0;
      res.known = pickSpells(D, list, n - secrets, slots, maxL, [...res.always, ...res.racial]);
      if (cls === 'bard') {
        const any = Object.keys(D.spells);
        const extraLore = level >= 6 ? 2 : 0;
        res.known.push(...pickSpells(D, any, secrets + extraLore, slots, maxL, [...res.known, ...res.racial]));
      }
    } else if (cls === 'wizard') {
      const book = pickSpells(D, list, 6 + 2 * (level - 1), slots, maxL, res.racial);
      const nPrep = Math.max(1, abMod + level);
      res.known = book; res.prepared = shuffle(book).slice(0, nPrep);
    } else {
      const n = Math.max(1, abMod + (cls === 'paladin' ? Math.floor(level / 2) : level));
      res.known = pickSpells(D, list, n, slots, maxL, [...res.always, ...res.racial]); res.prepared = res.known.slice();
    }
  }
  if (cls === 'warlock') {
    for (const [lv, sl] of [[11, 6], [13, 7], [15, 8], [17, 9]]) if (level >= lv) { const c = list.filter(k => D.spells[k].l === sl && !res.arcanum.includes(k)); if (c.length) res.arcanum.push(pick(c)); }
  }
  return res;
}

// ---------- invocations (need spells first) ----------
export function warlockInvocations(D, ch) {
  if (ch.cls !== 'warlock') return [];
  if (ch.picks._inv) return ch.picks._inv;
  const n = D.classes.warlock.levels[ch.level - 1].cs?.invocations_known || 0;
  const all = Object.values(ch.picks).flat();
  const ok = D.features['eldritch-invocations']?.opt?.from.filter(k => {
    const F = D.features[k]; if (!F) return false;
    return (F.pre || []).every(p => p.type === 'level' ? ch.level >= p.level : p.type === 'spell' ? ch.spells.cantrips.includes(tail(p.spell)) : p.type === 'feature' ? all.includes(tail(p.feature)) : true);
  }) || [];
  const first = ok.includes('eldritch-invocation-agonizing-blast') ? ['eldritch-invocation-agonizing-blast'] : [];
  const rest = (() => { const r0 = R; R = rng(ch.seed + 7); const s = shuffle(ok.filter(k => !first.includes(k))); R = r0; return s; })();
  ch.picks._inv = [...first, ...rest].slice(0, n);
  return ch.picks._inv;
}

// ---------- derived statistics ----------
export function derive(D, ch) {
  const C = D.classes[ch.cls], RA = D.races[ch.race], L = C.levels[ch.level - 1];
  const ab = ch.ab, m = {}; ABIL.forEach(a => m[a] = mod(ab[a]));
  const pb = L.pb, lvl = ch.level;
  const picks = Object.values(ch.picks).flat();
  const feats = classFeatureList(D, ch.cls, lvl);
  const has = (f) => feats.includes(f);
  const inv = warlockInvocations(D, ch);
  const d = { m, pb };
  // saves
  const auraP = ch.cls === 'paladin' && lvl >= 6 ? Math.max(1, m.cha) : 0;
  d.saves = {}; ABIL.forEach(a => { const p = C.saves.includes(a) || (ch.cls === 'monk' && lvl >= 14); d.saves[a] = { prof: p, v: m[a] + (p ? pb : 0) + auraP }; });
  // skills
  const jack = ch.cls === 'bard' && lvl >= 2;
  const athlete = ch.cls === 'fighter' && lvl >= 7;
  d.skills = {};
  for (const s of SKILLS) {
    const a = D.skills[s], prof = ch.skills.includes(s), exp = ch.expertise.includes(s);
    let v = m[a] + (prof ? pb * (exp ? 2 : 1) : 0);
    if (!prof && jack) v += Math.floor(pb / 2);
    else if (!prof && athlete && ['str', 'dex', 'con'].includes(a)) v += Math.ceil(pb / 2);
    d.skills[s] = { v, prof, exp, a };
  }
  d.passive = 10 + d.skills.perception.v;
  d.init = m.dex + (jack ? Math.floor(pb / 2) : athlete ? Math.ceil(pb / 2) : 0);
  // speed (feet)
  let sp = RA.speed;
  if (ch.cls === 'monk') sp += L.cs?.unarmored_movement || 0;
  const heavy = ch.armor && D.eq[ch.armor]?.ac_cat === 'Heavy';
  if (ch.cls === 'barbarian' && lvl >= 5 && !heavy) sp += 10;
  if (heavy && ch.ab.str < (D.eq[ch.armor].str || 0) && ch.race !== 'dwarf') sp -= 10;
  d.speedFt = sp;
  // armor class
  let ac, acNote = '';
  const A = ch.armor ? D.eq[ch.armor] : null;
  if (A) { ac = A.ac + (A.dex ? (A.max ? Math.min(m.dex, A.max) : m.dex) : 0); if (A.st) acNote = 'stealthDis'; }
  else if (ch.cls === 'barbarian') ac = 10 + m.dex + m.con;
  else if (ch.cls === 'monk') ac = 10 + m.dex + m.wis;
  else if (ch.cls === 'sorcerer') ac = 13 + m.dex;
  else { ac = 10 + m.dex; if (ch.cls === 'wizard') acNote = 'mageArmorNote'; }
  if (ch.cls === 'warlock' && inv.includes('eldritch-invocation-armor-of-shadows')) ac = Math.max(ac, 13 + m.dex);
  if (ch.shield && ch.cls !== 'monk') ac += 2;
  const style = picks.filter(p => /fighting-style-/.test(p));
  if (A && style.some(s => s.endsWith('defense'))) ac += 1;
  d.ac = ac; d.acNote = acNote;
  // hit points
  let hp = C.hd + m.con + (lvl - 1) * (C.hd / 2 + 1 + m.con);
  hp = Math.max(lvl, hp);
  if (ch.race === 'dwarf') hp += lvl;
  if (ch.cls === 'sorcerer') hp += lvl;
  d.hpMax = hp; d.hitDice = `${lvl}d${C.hd}`;
  // attacks
  d.attacks = attacks(D, ch, d, style, inv);
  // features shown on sheet
  d.features = featureEntries(D, ch, feats, inv);
  // proficiencies
  const pf = new Set(C.prof);
  if (ch.cls === 'cleric') pf.add('heavy-armor');
  if (ch.race === 'dwarf') ['battleaxes', 'handaxes', 'light-hammers', 'warhammers'].forEach(x => pf.add(x));
  if (ch.race === 'elf') ['longswords', 'shortswords', 'shortbows', 'longbows'].forEach(x => pf.add(x));
  d.armorProf = [...pf].filter(x => /armor|shields/.test(x));
  d.weaponProf = [...pf].filter(x => !/armor|shields|kit|tools/.test(x));
  d.toolProf = [...[...pf].filter(x => /kit|tools/.test(x)).map(x => 'p-' + x), ...(ch.cls === 'bard' ? ['p-musical'] : []), ...ch.tools];
  // spellcasting
  d.spell = null;
  if (C.sc && (ch.spells.cantrips.length || ch.spells.known.length || ch.spells.always.length)) {
    const sab = C.sc.ab, sc = L.sc || {};
    const slots = []; for (let i = 1; i <= 9; i++) slots.push(sc[`spell_slots_level_${i}`] || 0);
    d.spell = { ab: sab, dc: 8 + pb + m[sab], atk: pb + m[sab], slots };
  }
  if (ch.spells.racial.length && !d.spell) d.spell = { ab: ch.race === 'elf' ? 'int' : 'cha', dc: 8 + pb + m[ch.race === 'elf' ? 'int' : 'cha'], atk: pb + m[ch.race === 'elf' ? 'int' : 'cha'], slots: Array(9).fill(0), racialOnly: true };
  return d;
}

function dmgStr(dice, bonus) { return bonus ? `${dice}${bonus > 0 ? '+' : ''}${bonus}` : dice; }
function cantripDice(S, lvl) { const ch = S.dmg?.ch; if (!ch) return null; let best = null; for (const [k, v] of Object.entries(ch)) if (+k <= lvl) best = v; return best; }

function attacks(D, ch, d, style, inv) {
  const out = [], m = d.m, pb = d.pb, lvl = ch.level, L = D.classes[ch.cls].levels[lvl - 1];
  const seen = new Set();
  const isMonk = ch.cls === 'monk';
  const maDie = L.cs?.martial_arts ? `${L.cs.martial_arts.dice_count}d${L.cs.martial_arts.dice_value}` : null;
  for (const { i } of ch.equip) {
    const W = D.eq[i]; if (!W || W.cat !== 'weapon' || seen.has(i)) continue; seen.add(i);
    if (i === 'crossbow-bolt' || i === 'arrow') continue;
    const ranged = W.wr === 'Ranged', fin = W.p.includes('finesse');
    let a = ranged ? 'dex' : (fin || (isMonk && (W.wc === 'Simple' || i === 'shortsword')) ? (m.dex > m.str ? 'dex' : 'str') : 'str');
    let bonus = m[a] + pb + (ranged && style.some(s => s.endsWith('archery')) ? 2 : 0);
    let dice = W.dmg, dm = m[a];
    if (isMonk && maDie && !ranged && parseInt(maDie.split('d')[1]) > parseInt(dice.split('d')[1])) dice = maDie;
    if (!ranged && style.some(s => s.endsWith('dueling')) && !W.p.includes('two-handed') && ch.shield) dm += 2;
    if (W.p.includes('versatile') && !ch.shield && W.dmg2) dice = W.dmg2;
    const rage = ch.cls === 'barbarian' && !ranged ? (L.cs?.rage_damage_bonus || 2) : 0;
    out.push({ n: 'e-' + i, b: bonus, d: dmgStr(dice, dm), t: W.dt, rage, r: W.rng });
  }
  if (isMonk) out.unshift({ n: 'unarmed', b: Math.max(m.dex, m.str) + pb, d: dmgStr(maDie || '1', Math.max(m.dex, m.str)), t: 'bludgeoning' });
  if (ch.race === 'dragonborn') {
    const dt = DRAGONS.find(x => x[0] === ch.dragon)?.[1];
    const n = lvl >= 16 ? 5 : lvl >= 11 ? 4 : lvl >= 6 ? 3 : 2;
    out.push({ n: 'breath', b: null, d: `${n}d6`, t: dt, save: ['cold', 'poison'].includes(dt) ? 'con' : 'dex', dc: 8 + m.con + pb });
  }
  // damaging cantrips
  const sab = D.classes[ch.cls].sc?.ab;
  const cands = [...ch.spells.cantrips, ...ch.spells.racial].filter(k => D.spells[k]?.l === 0 && D.spells[k].dmg?.ch);
  for (const k of cands.slice(0, 2)) {
    const S = D.spells[k]; const a = ch.spells.racial.includes(k) && ch.race === 'elf' ? 'int' : (sab || 'cha');
    let dice = cantripDice(S, lvl); if (!dice) continue;
    let dmgb = 0, note = '';
    if (k === 'eldritch-blast') { const beams = lvl >= 17 ? 4 : lvl >= 11 ? 3 : lvl >= 5 ? 2 : 1; dice = '1d10'; note = beams > 1 ? ` ×${beams}` : ''; if (inv.includes('eldritch-invocation-agonizing-blast')) dmgb = m.cha; }
    if (ch.cls === 'wizard' && lvl >= 10 && S.s === 'evocation') dmgb += m.int;
    const e = { n: 'sp-' + k, d: dmgStr(dice, dmgb) + note, t: S.dmg.t };
    if (S.atk) e.b = pb + m[a]; else { e.b = null; e.save = S.dc; e.dc = 8 + pb + m[a]; }
    out.push(e);
  }
  return out.slice(0, 6);
}

const SUBCLASS_PICK = new Set(['primal-path', 'bard-college', 'divine-domain', 'druid-circle', 'martial-archetype', 'monastic-tradition', 'sacred-oath', 'ranger-archetype', 'roguish-archetype', 'sorcerous-origin', 'otherworldly-patron', 'arcane-tradition']);
function featureEntries(D, ch, feats, inv) {
  const out = [], seenBase = new Map();
  const add = (e) => { const base = e.base; if (base && seenBase.has(base)) { out[seenBase.get(base)] = e; return; } if (base) seenBase.set(base, out.length); out.push(e); };
  for (const t of D.races[ch.race].tr) add({ k: 'tr', id: t, src: 'race' });
  for (const f of feats) {
    const F = D.features[f]; if (!F) continue;
    if (/ feature$/.test(F.n) || SUBCLASS_PICK.has(f) || F.n === 'Ability Score Improvement') continue;
    const base = F.n.replace(/\s*\(.*\)$/, '');
    if (F.opt?.type === 'feat') { for (const p of ch.picks[f] || []) add({ k: 'f', id: p, src: 'class' }); if (f === 'eldritch-invocations') continue; if (/fighting-style|dragon-ancestor|circle-of-the-land$|pact-boon|metamagic|hunters-prey|defensive-tactics|multiattack|superior-hunters/.test(f)) continue; }
    if (f === 'eldritch-invocations') { add({ k: 'f', id: f, src: 'class', base }); for (const p of inv) add({ k: 'f', id: p, src: 'class' }); continue; }
    if (F.opt?.type === 'str') {
      const kind = F.opt.kind; const all = Object.entries(ch.picks).filter(([k]) => D.features[k]?.opt?.kind === kind && feats.indexOf(k) <= feats.indexOf(f)).flatMap(([, v]) => v);
      add({ k: 'f', id: f, src: 'class', base, picks: all.map(x => 'x-' + x) }); continue;
    }
    add({ k: 'f', id: f, src: 'class', base });
  }
  add({ k: 'bg', id: ch.bg, src: 'bg' });
  return out;
}
