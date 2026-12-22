// Character generation and derived statistics — 2024 rules (SRD 5.2).
export const ABIL = ['str', 'dex', 'con', 'int', 'wis', 'cha'];
export const SKILLS = ['acrobatics', 'animal-handling', 'arcana', 'athletics', 'deception', 'history', 'insight', 'intimidation', 'investigation', 'medicine', 'nature', 'perception', 'performance', 'persuasion', 'religion', 'sleight-of-hand', 'stealth', 'survival'];
export const SPECIES = ['dragonborn', 'dwarf', 'elf', 'gnome', 'goliath', 'halfling', 'human', 'orc', 'tiefling'];
// Classes outside the free rules (see extra-data.js)
export const EXTRA_CLASSES = ['artificer', 'blood-hunter'];
export const CLASSES = ['barbarian', 'bard', 'cleric', 'druid', 'fighter', 'monk', 'paladin', 'ranger', 'rogue', 'sorcerer', 'warlock', 'wizard'];
export const ALIGNS = ['lg', 'ng', 'cg', 'ln', 'n', 'cn', 'le', 'ne', 'ce'];
export const XP = [0, 300, 900, 2700, 6500, 14000, 23000, 34000, 48000, 64000, 85000, 100000, 120000, 140000, 165000, 195000, 225000, 265000, 305000, 355000];
export const VERSION = 2;

// Backgrounds: acolyte, criminal, sage and soldier are from SRD 5.2; the rest are original to this site.
export const BACKGROUNDS = {
  acolyte: { ab: ['int', 'wis', 'cha'], feat: 'magic-initiate', list: 'cleric', skills: ['insight', 'religion'], tools: ['p-calligrapher'], gold: 8 },
  criminal: { ab: ['dex', 'con', 'int'], feat: 'alert', skills: ['sleight-of-hand', 'stealth'], tools: ['p-thieves-tools'], gold: 16 },
  sage: { ab: ['con', 'int', 'wis'], feat: 'magic-initiate', list: 'wizard', skills: ['arcana', 'history'], tools: ['p-calligrapher'], gold: 8 },
  soldier: { ab: ['str', 'dex', 'con'], feat: 'savage-attacker', skills: ['athletics', 'intimidation'], tools: ['p-gaming'], gold: 14 },
  mercenary: { ab: ['str', 'con', 'wis'], feat: 'savage-attacker', skills: ['athletics', 'survival'], tools: ['p-gaming'], gold: 12 },
  street: { ab: ['dex', 'con', 'cha'], feat: 'alert', skills: ['deception', 'sleight-of-hand'], tools: ['p-disguise'], gold: 12 },
  wanderer: { ab: ['str', 'dex', 'wis'], feat: 'magic-initiate', list: 'druid', skills: ['survival', 'nature'], tools: ['p-instrument'], gold: 10 },
  performer: { ab: ['str', 'dex', 'cha'], feat: 'skilled', skills: ['acrobatics', 'performance'], tools: ['p-disguise'], gold: 12 },
  heir: { ab: ['str', 'int', 'cha'], feat: 'skilled', skills: ['history', 'persuasion'], tools: ['p-gaming'], gold: 25 },
  sailor: { ab: ['str', 'dex', 'wis'], feat: 'alert', skills: ['athletics', 'perception'], tools: ['p-navigator'], gold: 10 },
  healer: { ab: ['con', 'wis', 'cha'], feat: 'magic-initiate', list: 'cleric', skills: ['medicine', 'animal-handling'], tools: ['p-herbalism-kit'], gold: 10 },
  artisan: { ab: ['str', 'dex', 'int'], feat: 'skilled', skills: ['insight', 'persuasion'], tools: ['p-artisan'], gold: 15 },
};
const ORIGIN_FEATS = ['alert', 'magic-initiate', 'savage-attacker', 'skilled'];
const STYLE_FEATS = ['archery', 'defense', 'great-weapon-fighting', 'two-weapon-fighting'];
const BOONS = ['boon-of-combat-prowess', 'boon-of-dimensional-travel', 'boon-of-fate', 'boon-of-irresistible-offense', 'boon-of-spell-recall', 'boon-of-the-night-spirit', 'boon-of-truesight'];
const STD_LANGS = ['common-sign-language', 'draconic', 'dwarvish', 'elvish', 'giant', 'gnomish', 'goblin', 'halfling', 'orc'];
const RARE_LANGS = ['abyssal', 'celestial', 'deep-speech', 'infernal', 'primordial', 'sylvan', 'undercommon'];

const PRIORITY = {
  barbarian: ['str', 'con', 'dex', 'wis', 'cha', 'int'], bard: ['cha', 'dex', 'con', 'wis', 'int', 'str'],
  cleric: ['wis', 'con', 'str', 'cha', 'dex', 'int'], druid: ['wis', 'con', 'dex', 'int', 'cha', 'str'],
  fighter: ['str', 'con', 'dex', 'wis', 'cha', 'int'], monk: ['dex', 'wis', 'con', 'str', 'int', 'cha'],
  paladin: ['str', 'cha', 'con', 'wis', 'dex', 'int'], ranger: ['dex', 'wis', 'con', 'str', 'int', 'cha'],
  rogue: ['dex', 'con', 'int', 'wis', 'cha', 'str'], sorcerer: ['cha', 'con', 'dex', 'wis', 'int', 'str'],
  artificer: ['int', 'con', 'dex', 'wis', 'cha', 'str'], 'blood-hunter': ['dex', 'int', 'con', 'wis', 'str', 'cha'],
  warlock: ['cha', 'con', 'dex', 'wis', 'int', 'str'], wizard: ['int', 'con', 'dex', 'wis', 'cha', 'str'],
};
// Starting equipment, option A of each 2024 class (simplified where several choices exist).
const KITS = {
  artificer: [['dagger', 1], ['light-crossbow', 1], ['bolts', 20], ['thieves-tools', 1], ['tinkers-tools', 1], ['dungeoneer-pack', 1]],
  'blood-hunter': [['rapier', 1], ['dagger', 2], ['light-crossbow', 1], ['bolts', 20], ['alchemists-supplies', 1], ['explorers-pack', 1]],
  barbarian: [['greataxe', 1], ['handaxe', 4], ['explorers-pack', 1]],
  bard: [['dagger', 2], ['lute', 1], ['entertainers-pack', 1]],
  cleric: [['mace', 1], ['amulet', 1], ['priests-pack', 1]],
  druid: [['sickle', 1], ['quarterstaff', 1], ['herbalism-kit', 1], ['explorers-pack', 1]],
  fighter: [['greatsword', 1], ['flail', 1], ['javelin', 8], ['explorers-pack', 1]],
  monk: [['spear', 1], ['dagger', 5], ['explorers-pack', 1]],
  paladin: [['longsword', 1], ['javelin', 6], ['amulet', 1], ['priests-pack', 1]],
  ranger: [['scimitar', 1], ['shortsword', 1], ['longbow', 1], ['arrows', 20], ['sprig-of-mistletoe', 1], ['explorers-pack', 1]],
  rogue: [['dagger', 2], ['shortsword', 1], ['shortbow', 1], ['arrows', 20], ['thieves-tools', 1], ['burglars-pack', 1]],
  sorcerer: [['spear', 1], ['dagger', 2], ['crystal', 1], ['explorers-pack', 1]],
  warlock: [['sickle', 1], ['dagger', 2], ['orb', 1], ['book', 1], ['scholars-pack', 1]],
  wizard: [['dagger', 2], ['quarterstaff', 1], ['robe', 1], ['spellbook', 1], ['scholars-pack', 1]],
};
const SHIELD = { cleric: 1, druid: 1, paladin: 1 };
const BODY = { // age [min,max], height cm, weight kg
  dragonborn: [15, 70, 180, 215, 100, 140], dwarf: [40, 250, 120, 150, 60, 90], elf: [100, 600, 150, 185, 45, 70], gnome: [40, 350, 90, 115, 18, 22],
  goliath: [16, 70, 215, 245, 130, 170], halfling: [20, 120, 85, 100, 18, 22], human: [17, 60, 155, 195, 50, 100], orc: [14, 60, 170, 210, 80, 130], tiefling: [18, 90, 155, 190, 50, 90],
};
const SIZE_BODY = { S: [16, 90, 90, 118, 18, 32], M: [18, 80, 158, 195, 55, 95], SM: [18, 80, 150, 190, 45, 90] };
const NAME_PARTS = {
  gith: [['Dak', 'Fer', 'Kar', 'Lae', 'Shr', 'Vaa', 'Zer', 'Xam', 'Quor', 'Muur'], ['zith', 'gath', 'esh', 'rak', 'thun', 'ik'], ['ith', 'ara', 'essa', 'uul', 'indra', 'eth'], ['', '', ''], ['', '', '']],
  sea: [['Cor', 'Del', 'Mar', 'Nal', 'Ory', 'Pel', 'Sha', 'Tha', 'Uln', 'Vod'], ['os', 'an', 'rus', 'dun', 'ek', 'ir'], ['ath', 'ea', 'una', 'yn', 'issa', 'ola'], ['Ahl', 'Bry', 'Ondo', 'Rhe', 'Vuu', 'Sil'], ['orin', 'thys', 'mar', 'ada', 'enth']],
  goblin: [['Dro', 'Fik', 'Gnar', 'Klik', 'Mok', 'Nez', 'Rik', 'Snag', 'Vex', 'Zib'], ['g', 'bo', 'ket', 'zit', 'nik', 'rat'], ['ka', 'si', 'na', 'zi', 'ta', 'bee'], ['', '', ''], ['', '', '']],
  wild: [['Ak', 'Chi', 'Hara', 'Kee', 'Ouri', 'Quil', 'Rra', 'Saa', 'Tek', 'Zuu'], ['rik', 'tan', 'mau', 'kar', 'oth', 'li'], ['ra', 'ree', 'sha', 'mi', 'ya', 'nee'], ['', '', ''], ['', '', '']],
  construct: [['Bolt', 'Cog', 'Forge', 'Gear', 'Iron', 'Ket', 'Rivet', 'Spar', 'Tin', 'Vox'], ['', 'er', 'ton', 'wick', 'ix'], ['', 'a', 'elle', 'wyn', 'ix'], ['', '', ''], ['', '', '']],
  dwarf: [['Bar', 'Dur', 'Gor', 'Thor', 'Bal', 'Kil', 'Run', 'Grim', 'Brom', 'Dag', 'Har', 'Vond'], ['in', 'ak', 'ur', 'grim', 'dek', 'rik', 'dor', 'nar'], ['ra', 'da', 'hild', 'wyn', 'ris', 'dis', 'gra', 'lin'], ['Brakk', 'Dolg', 'Hamm', 'Torv', 'Gund', 'Kraz', 'Orm', 'Steg'], ['ar', 'rund', 'ersk', 'ek', 'har', 'dun', 'mok']],
  elf: [['Ae', 'Ela', 'Fae', 'Gal', 'Ith', 'Lia', 'Myr', 'Syl', 'Tha', 'Vae', 'Eri', 'Cel'], ['riel', 'nor', 'lan', 'thas', 'dris', 'andor', 'ion'], ['lith', 'wyn', 'ra', 'nara', 'elle', 'ssa', 'thiel'], ['Ama', 'Ili', 'Nai', 'Sila', 'Tal', 'Yla', 'Xil', 'Gala'], ['kiir', 'thanil', 'stari', 'nodel', 'ranthi', 'valen']],
  halfling: [['Pip', 'Mer', 'Ros', 'Cal', 'Tob', 'Lil', 'Fen', 'Wil', 'Bel', 'Cor'], ['pin', 'ry', 'wick', 'do', 'ric', 'ble'], ['ie', 'la', 'bell', 'lo', 'nna', 'sy'], ['Tumble', 'Green', 'Tealeaf', 'Under', 'Brush', 'Good', 'High', 'Thorn'], ['hill', 'bottle', 'foot', 'barrel', 'gather', 'well', 'brook']],
  human: [['Al', 'Bren', 'Cas', 'Dar', 'El', 'Gar', 'Is', 'Jor', 'Lu', 'Mar', 'Ner', 'Or', 'Ser', 'Tom', 'Val', 'Ad'], ['ric', 'en', 'ius', 'o', 'an', 'el', 'mund', 'win'], ['a', 'ina', 'ia', 'elle', 'ra', 'wen', 'issa'], ['Ash', 'Bran', 'Cor', 'Del', 'Fal', 'Hal', 'Mor', 'Ren', 'Stor', 'Vel'], ['ford', 'well', 'mont', 'avi', 'ricci', 'stad', 'ley', 'ard']],
  dragonborn: [['Ar', 'Bal', 'Dra', 'Ghe', 'Kri', 'Med', 'Nal', 'Rho', 'Sha', 'Tor', 'Vrek'], ['jhan', 'asar', 'rinn', 'ux', 'ath', 'khar', 'gon'], ['ra', 'sha', 'vys', 'ina', 'ethra', 'iss'], ['Kerr', 'Myas', 'Ophin', 'Dela', 'Turn', 'Yarj', 'Clet', 'Nemm'], ['hylon', 'tikk', 'shax', 'mirev', 'uth', 'erik']],
  gnome: [['Bim', 'Fon', 'Glim', 'Nim', 'Orl', 'Wren', 'Zook', 'Til', 'Bod', 'Dim'], ['ble', 'kin', 'wick', 'bo', 'zle', 'nock'], ['la', 'nee', 'bi', 'lina', 'wyn', 'ella'], ['Beren', 'Daer', 'Folk', 'Garr', 'Nack', 'Murn', 'Scheppen', 'Timber'], ['gel', 'gil', 'or', 'ick', 'le', 'ers']],
  goliath: [['Aun', 'Ere', 'Gae', 'Ilik', 'Kav', 'Mau', 'Pao', 'Thot', 'Vaun', 'Kel'], ['an', 'ak', 'ath', 'ian', 'eth', 'u'], ['ia', 'ra', 'ena', 'ai', 'ume', 'eni'], ['Anak', 'Kalag', 'Thulo', 'Vaimei', 'Gathak', 'Elaga'], ['athi', 'vu', 'eano', 'lath', 'olo', 'ugu']],
  orc: [['Gru', 'Kra', 'Mog', 'Thok', 'Ush', 'Bor', 'Sha', 'Vol', 'Dren', 'Hol'], ['ash', 'gar', 'nak', 'um', 'thar', 'rok'], ['ka', 'ra', 'tha', 'ga', 'una', 'eth'], ['Skull', 'Iron', 'Ash', 'Grim', 'Stone'], ['', '', '', '']],
  tiefling: [['Ak', 'Bel', 'Cri', 'Dam', 'Ere', 'Kal', 'Lev', 'Mor', 'Nem', 'Ori', 'Zar'], ['menos', 'ekos', 'us', 'thai', 'arn', 'ion'], ['ith', 'aia', 'iah', 'ona', 'ira', 'eris'], ['', '', ''], ['', '', '']],
};
const DRAGON_DMG = { black: 'acid', blue: 'lightning', brass: 'fire', bronze: 'lightning', copper: 'acid', gold: 'fire', green: 'poison', red: 'fire', silver: 'cold', white: 'cold' };

// ---------- random helpers ----------
export function rng(seed) { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
let R = Math.random;
const ri = (a, b) => a + Math.floor(R() * (b - a + 1));
const pick = (arr) => arr[Math.floor(R() * arr.length)];
const shuffle = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const wpick = (items, w) => { let s = w.reduce((x, y) => x + y, 0), r = R() * s; for (let i = 0; i < items.length; i++) { r -= w[i]; if (r < 0) return items[i]; } return items[items.length - 1]; };
export const mod = (v) => Math.floor((v - 10) / 2);

export function featureList(D, cls, level) {
  const out = []; for (let l = 1; l <= level; l++) out.push(...D.classes[cls].levels[l - 1].f); return out;
}
export function subFeatureList(D, sub, level) {
  const S = D.subclasses[sub]; if (!S || level < 3) return [];
  const out = []; for (const [l, fs] of Object.entries(S.f)) if (+l <= level) out.push(...fs); return out;
}
const count = (list, re) => list.filter(f => re.test(f)).length;

// ---------- generation ----------
export function generate(D, opts = {}) {
  const seed = opts.seed ?? Math.floor(Math.random() * 2 ** 31);
  R = rng(seed);
  const level = Math.min(20, Math.max(1, +opts.level || 1));
  // Random picks lean toward the options with complete rules, but anything can come up.
  const xSpecies = Object.keys(D.species).filter(k => D.species[k].x && k !== 'custom'), xClasses = EXTRA_CLASSES.filter(k => D.classes[k]);
  const sp = D.species[opts.race] ? opts.race : xSpecies.length && R() < 0.5 ? pick(xSpecies) : pick(SPECIES);
  const cls = D.classes[opts.cls] ? opts.cls : xClasses.length && R() < 0.1 ? pick(xClasses) : pick(CLASSES);
  const subs = D.subList[cls];
  const sub = subs.includes(opts.sub) ? opts.sub : R() < 0.3 && subs.some(k => D.subclasses[k]) ? subs.find(k => D.subclasses[k]) : pick(subs);
  const bg = BACKGROUNDS[opts.bg] ? opts.bg : pick(Object.keys(BACKGROUNDS));
  const B = BACKGROUNDS[bg], C = D.classes[cls], L = C.levels[level - 1], SP = D.species[sp];
  const subsp = Object.keys(SP.subs).length ? pick(Object.keys(SP.subs)) : null;
  const ch = { v: VERSION, seed, level, race: sp, subsp, cls, sub, bg, gender: R() < 0.5 ? 'm' : 'f', picks: {}, ov: {}, text: {}, player: '', feats: [] };
  const feats = featureList(D, cls, level);

  // ability scores: roll or standard array, then the background's +2/+1
  let rolls = opts.method === 'array' ? [15, 14, 13, 12, 10, 8] : Array.from({ length: 6 }, () => { const d = [ri(1, 6), ri(1, 6), ri(1, 6), ri(1, 6)].sort((a, b) => a - b); return d[1] + d[2] + d[3]; });
  rolls.sort((a, b) => b - a);
  const pr = PRIORITY[cls].slice();
  if (R() < 0.35) { const i = ri(2, 4); [pr[i], pr[i + 1]] = [pr[i + 1], pr[i]]; }
  const ab = {}; pr.forEach((a, i) => ab[a] = rolls[i]);
  const bgOrder = B.ab.slice().sort((a, b) => pr.indexOf(a) - pr.indexOf(b));
  ab[bgOrder[0]] += 2; ab[bgOrder[1]] += 1;
  ch.bgBonus = { [bgOrder[0]]: 2, [bgOrder[1]]: 1 };
  for (let n = 0; n < count(feats, /ability-score-improvement$/); n++) {
    const tgt = pr.find(a => ab[a] <= 18);
    if (tgt) ab[tgt] += 2; else pr.filter(a => ab[a] < 20).slice(0, 2).forEach(a => ab[a] += 1);
  }
  // feats: origin feat from the background (+ one more for humans), fighting style, epic boon
  ch.feats.push({ id: B.feat, src: 'bg', list: B.list });
  if (sp === 'human') ch.feats.push({ id: pick(ORIGIN_FEATS.filter(f => f !== B.feat)), src: 'species', list: pick(['cleric', 'druid', 'wizard']) });
  if (feats.some(f => /fighting-style$/.test(f))) {
    const pref = cls === 'ranger' ? ['archery', 'two-weapon-fighting'] : cls === 'paladin' ? ['defense'] : cls === 'blood-hunter' ? ['defense', 'archery'] : ['defense', 'great-weapon-fighting'];
    ch.feats.push({ id: pick(pref), src: 'class' });
  }
  if (sub === 'champion' && level >= 7) ch.feats.push({ id: pick(STYLE_FEATS.filter(f => !ch.feats.some(x => x.id === f) && f !== 'two-weapon-fighting')), src: 'sub' });
  if (level >= 19) { const boon = pick(BOONS.filter(b => b !== 'boon-of-spell-recall' || C.sc)); ch.feats.push({ id: boon, src: 'class' }); const tgt = pr.find(a => ab[a] < 30); ab[tgt] += 1; }
  ch.ab = ab;

  // class choices
  if (cls === 'cleric') ch.picks.order = pick(['protector', 'thaumaturge']);
  if (cls === 'druid') ch.picks.order = pick(['magician', 'warden']);
  if (sub === 'circle-of-the-land') ch.picks.land = pick(['arid', 'polar', 'temperate', 'tropical']);
  if (cls === 'sorcerer' && level >= 2) ch.picks.metamagic = shuffle(Object.keys(D.metamagic)).slice(0, level >= 17 ? 6 : level >= 10 ? 4 : 2);

  // skills
  const skills = new Set(B.skills);
  const byScore = (list) => shuffle(list).sort((a, b) => (ab[D.skills[b]] - ab[D.skills[a]]) + (R() - 0.5) * 3);
  for (const s of byScore(C.skills.from.filter(s => !skills.has(s))).slice(0, C.skills.n)) skills.add(s);
  if (sp === 'elf') skills.add(pick(['insight', 'perception', 'survival'].filter(s => !skills.has(s)).concat(['perception'])));
  if (sp === 'human') for (const s of byScore(SKILLS.filter(s => !skills.has(s))).slice(0, 1)) skills.add(s);
  for (const f of ch.feats) if (f.id === 'skilled') for (const s of byScore(SKILLS.filter(s => !skills.has(s))).slice(0, 3)) skills.add(s);
  for (const s of SP.sks || []) skills.add(s);
  if (SP.sk) for (const s of byScore(SKILLS.filter(s => !skills.has(s))).slice(0, SP.sk)) skills.add(s);
  if (ch.picks.order === 'thaumaturge' || ch.picks.order === 'magician') { /* bonus to checks, handled in derive */ }
  ch.skills = [...skills];
  let expN = 0;
  if (cls === 'rogue') expN += level >= 6 ? 4 : 2;
  if (cls === 'bard') expN += level >= 9 ? 4 : level >= 2 ? 2 : 0;
  if (cls === 'ranger') expN += level >= 9 ? 3 : level >= 2 ? 1 : 0;
  ch.expertise = byScore(ch.skills).slice(0, expN);
  if (cls === 'wizard' && level >= 2) { const sc = ['arcana', 'history', 'investigation', 'medicine', 'nature', 'religion'].filter(s => ch.skills.includes(s) && !ch.expertise.includes(s)); if (sc.length) ch.expertise.push(pick(sc)); }

  // languages and tools
  const langs = new Set(['common']);
  let extra = 2 + (cls === 'ranger' && level >= 2 ? 2 : 0);
  for (const l of shuffle(STD_LANGS)) { if (extra <= 0) break; if (!langs.has(l)) { langs.add(l); extra--; } }
  if (sp === 'tiefling' && R() < 0.5) langs.add(pick(['abyssal', 'infernal']));
  if (cls === 'druid') langs.add('druidic');
  if (cls === 'rogue') langs.add('thieves-cant');
  ch.langs = [...langs];
  ch.tools = [...B.tools];
  if (cls === 'monk') ch.tools.push(pick(['p-artisan', 'p-instrument']));

  // equipment and armor
  ch.equip = KITS[cls].map(([i, q]) => ({ i, q }));
  ch.armor = SP.na && SP.na[1] === null ? null : chooseArmor(D, ch); // a shell leaves no room for armor
  ch.shield = !!SHIELD[cls] && !(cls === 'druid' && ch.picks.order !== 'warden' && R() < 0.3);
  ch.coins = { cp: ri(0, 40), sp: ri(0, 30), ep: 0, gp: B.gold + (level > 1 ? Math.floor(R() * level * level * 25) + level * 10 : ri(0, 10)), pp: level >= 11 ? ri(1, level) : 0 };
  ch.equip.push({ i: 'clothes', q: 1 });
  // weapon mastery
  const wm = L.cs?.weapon_mastery || ({ paladin: 2, ranger: 2, rogue: 2 })[cls] || 0;
  const weapons = [...new Set(ch.equip.map(e => e.i).filter(i => D.eq[i]?.w && D.eq[i]?.m && !['arrows', 'bolts'].includes(i)))];
  ch.masteries = weapons.slice(0, wm);

  // spells and invocations
  ch.spells = chooseSpells(D, ch);
  if (cls === 'warlock') ch.picks.inv = chooseInvocations(D, ch, L.cs?.eldritch_invocations || 0);

  // appearance basics
  const body = SP.body || BODY[sp] || SIZE_BODY[SP.size] || BODY.human;
  ch.body = { age: ri(body[0], Math.round(body[0] + (body[1] - body[0]) * 0.6)), h: ri(body[2], body[3]), w: ri(body[4], body[5]), eyes: ri(0, 7), hair: ri(0, 7), skin: ri(0, 7) };
  ch.name = makeName(SP.nm || sp, ch.gender);
  ch.align = chooseAlign(cls);
  ch.xp = XP[level - 1];
  ch.portraitSeed = ri(1, 999999);
  return ch;
}

function chooseArmor(D, ch) {
  const { cls, level, ab } = ch, dex = mod(ab.dex);
  if (['barbarian', 'monk', 'sorcerer', 'wizard'].includes(cls)) return null;
  const heavyOk = cls === 'fighter' || cls === 'paladin' || (cls === 'cleric' && ch.picks.order === 'protector');
  if (heavyOk && ab.str >= 13) return level >= 9 && ab.str >= 15 ? 'plate-armor' : level >= 5 && ab.str >= 15 ? 'splint-armor' : 'chain-mail';
  const medium = ['cleric', 'druid', 'fighter', 'paladin', 'ranger', 'barbarian', 'artificer', 'blood-hunter'].includes(cls);
  const light = (level >= 3 ? 12 : 11) + dex;
  if (medium) {
    const med = (level >= 6 ? 15 : level >= 3 ? 14 : 13) + Math.min(dex, 2);
    if (med > light) return level >= 6 ? 'half-plate-armor' : level >= 3 ? 'breastplate' : 'chain-shirt';
  }
  return level >= 3 ? 'studded-leather-armor' : 'leather-armor';
}
function chooseAlign(cls) { let w = [10, 14, 12, 8, 12, 10, 3, 3, 2]; if (cls === 'paladin') w = [30, 18, 8, 10, 5, 3, 1, 0, 0]; if (cls === 'warlock') w = [4, 8, 10, 6, 10, 12, 7, 7, 4]; return wpick(ALIGNS, w); }
function makeName(sp, g) {
  const P = NAME_PARTS[sp] || NAME_PARTS.human;
  const first = pick(P[0]) + pick(g === 'm' ? P[1] : P[2]);
  const last = (pick(P[3]) + pick(P[4])).trim();
  return last ? `${first} ${last}` : first;
}

// ---------- spells ----------
const spellsOf = (D, c) => Object.keys(D.spells).filter(k => D.spells[k].c.includes(c));
function maxLevel(sc) { let m = 0; for (let i = 1; i <= 9; i++) if ((sc?.[`spell_slots_level_${i}`] || 0) > 0) m = i; return m; }
function pickSpells(D, pool, n, slots, maxL, exclude) {
  const out = [], ex = new Set(exclude), byL = {};
  for (const k of new Set(pool)) { const s = D.spells[k]; if (!s || s.l < 1 || s.l > maxL || ex.has(k)) continue; (byL[s.l] ||= []).push(k); }
  for (const l in byL) byL[l] = shuffle(byL[l]);
  let guard = 0;
  while (out.length < n && guard++ < 600) {
    const ls = Object.keys(byL).filter(l => byL[l].length).map(Number); if (!ls.length) break;
    const w = ls.map(l => (slots[l] || 1) + (l === maxL ? 1 : 0) + (out.some(k => D.spells[k].l === l) ? 0 : 2));
    out.push(byL[wpick(ls, w)].pop());
  }
  return out;
}
function pickCantrips(D, pool, n, exclude = [], first = []) {
  const ex = new Set(exclude), out = first.filter(k => D.spells[k] && !ex.has(k));
  for (const k of shuffle(pool.filter(k => D.spells[k]?.l === 0 && !ex.has(k) && !out.includes(k)))) { if (out.length >= n) break; out.push(k); }
  return out.slice(0, n);
}
const GNOME_SPELLS = { 'gnomish-lineage-forest-gnome': ['minor-illusion', 'speak-with-animals'], 'gnomish-lineage-rock-gnome': ['mending', 'prestidigitation'] };

function chooseSpells(D, ch) {
  const { cls, level, sub } = ch, C = D.classes[cls], L = C.levels[level - 1];
  const res = { cantrips: [], known: [], prepared: [], always: [], arcanum: [], racial: [], feat: [] };
  // species spells (lineages, legacies, gnomes)
  for (const t of D.species[ch.race].subs[ch.subsp] || []) if (t.t.startsWith('lineage-spell-') && t.l <= level) res.racial.push(t.t.slice(14));
  if (ch.subsp === 'elven-lineage-high-elf') res.racial.unshift(pickCantrips(D, spellsOf(D, 'wizard'), 1, res.racial)[0]);
  if (ch.race === 'tiefling') res.racial.unshift('thaumaturgy');
  if (GNOME_SPELLS[ch.subsp]) res.racial.push(...GNOME_SPELLS[ch.subsp]);
  res.racial = res.racial.filter((k, i, a) => k && D.spells[k] && a.indexOf(k) === i);
  // Magic Initiate: two cantrips and one level 1 spell from the chosen list
  for (const f of ch.feats.filter(f => f.id === 'magic-initiate')) {
    const list = spellsOf(D, f.list || 'wizard');
    const c2 = pickCantrips(D, list, 2, [...res.racial, ...res.feat]);
    const l1 = shuffle(list.filter(k => D.spells[k].l === 1 && !res.feat.includes(k)))[0];
    res.feat.push(...c2, l1);
  }
  const sc = L.sc; if (!C.sc || !sc) return dedupe(res);
  const slots = {}; for (let i = 1; i <= 9; i++) slots[i] = sc[`spell_slots_level_${i}`] || 0;
  const maxL = maxLevel(sc);
  let list = spellsOf(D, cls);
  // always prepared
  const always = [];
  for (const [l, ss] of (D.subSpells[sub] || [])) if (level >= l) always.push(...ss);
  if (sub === 'circle-of-the-land') for (const [l, ss] of D.landSpells[ch.picks.land]) if (level >= l) always.push(...ss);
  if (cls === 'ranger') always.push('hunters-mark');
  if (cls === 'artificer') always.push('mending');
  if (cls === 'paladin' && level >= 2) always.push('divine-smite');
  if (cls === 'paladin' && level >= 5) always.push('find-steed');
  res.always = [...new Set(always)].filter(k => D.spells[k]);
  // cantrips
  let nC = sc.cantrips_known || 0;
  if (ch.picks.order === 'thaumaturge' || ch.picks.order === 'magician') nC += 1;
  const first = { warlock: ['eldritch-blast'], wizard: ['fire-bolt'], sorcerer: [pick(['fire-bolt', 'sorcerous-burst', 'ray-of-frost'])], cleric: ['sacred-flame'], bard: ['vicious-mockery'], druid: [pick(['produce-flame', 'starry-wisp'])] }[cls] || [];
  const alwaysCantrips = res.always.filter(k => D.spells[k].l === 0);
  res.cantrips = pickCantrips(D, list, nC, [...res.racial, ...res.feat, ...alwaysCantrips], first.filter(k => !alwaysCantrips.includes(k)));
  // prepared spells (bards learn from other lists with Magical Secrets)
  if (cls === 'bard' && level >= 10) list = [...list, ...spellsOf(D, 'cleric'), ...spellsOf(D, 'druid'), ...spellsOf(D, 'wizard')];
  const n = sc.prepared_spells || 0;
  const ex = [...res.always, ...res.racial, ...res.feat];
  if (maxL > 0) {
    if (cls === 'wizard') {
      const book = pickSpells(D, list, Math.max(n, 6 + 2 * (level - 1)), slots, maxL, ex);
      res.known = book; res.prepared = shuffle(book).slice(0, n);
    } else { res.known = pickSpells(D, list, n, slots, maxL, ex); res.prepared = res.known.slice(); }
  }
  if (sub === 'college-of-lore' && level >= 6) {
    const any = [...spellsOf(D, 'cleric'), ...spellsOf(D, 'druid'), ...spellsOf(D, 'wizard')];
    const extra = pickSpells(D, any, 2, slots, maxL, [...ex, ...res.known]); res.always.push(...extra);
  }
  if (cls === 'warlock') for (const [lv, sl] of [[11, 6], [13, 7], [15, 8], [17, 9]]) if (level >= lv) { const c = list.filter(k => D.spells[k].l === sl && !res.arcanum.includes(k)); if (c.length) res.arcanum.push(pick(c)); }
  return dedupe(res);
}
// A spell is listed once: always-prepared wins, then class cantrips, species, feat, the rest.
function dedupe(res) {
  const seen = new Set();
  for (const k of ['always', 'cantrips', 'racial', 'feat', 'arcanum', 'known']) res[k] = res[k].filter(x => x && !seen.has(x) && seen.add(x));
  res.prepared = res.prepared.filter(x => res.known.includes(x));
  return res;
}

function chooseInvocations(D, ch, n) {
  const out = [];
  const ok = (k) => { const v = D.invocations[k]; if (v.l > ch.level || out.includes(k)) return false; if (k.startsWith('pact-of-') && out.some(x => x.startsWith('pact-of-'))) return false; if (v.pre === 'eb') return ch.spells.cantrips.includes('eldritch-blast'); return !v.pre || out.includes(v.pre); };
  if (ok('agonizing-blast')) out.push('agonizing-blast');
  const pact = pick(['pact-of-the-blade', 'pact-of-the-chain', 'pact-of-the-tome']); if (out.length < n) out.push(pact);
  let guard = 0;
  while (out.length < n && guard++ < 200) { const c = shuffle(Object.keys(D.invocations).filter(ok)); if (!c.length) break; out.push(c[0]); }
  if (out.includes('pact-of-the-tome')) { const any = Object.keys(D.spells).filter(k => D.spells[k].l === 0); ch.spells.feat.push(...pickCantrips(D, any, 3, [...ch.spells.cantrips, ...ch.spells.racial, ...ch.spells.feat, ...ch.spells.always])); }
  return out.slice(0, n);
}

// ---------- derived statistics ----------
export function derive(D, ch) {
  const C = D.classes[ch.cls], L = C.levels[ch.level - 1], lvl = ch.level;
  const ab = ch.ab, m = {}; ABIL.forEach(a => m[a] = mod(ab[a]));
  const pb = L.pb;
  const feats = featureList(D, ch.cls, lvl), subF = subFeatureList(D, ch.sub, lvl);
  const hasFeat = (id) => ch.feats.some(f => f.id === id);
  const inv = ch.picks.inv || [];
  const d = { m, pb };
  const auraP = ch.cls === 'paladin' && lvl >= 6 ? Math.max(1, m.cha) : 0;
  d.saves = {}; ABIL.forEach(a => { const p = C.saves.includes(a) || (ch.cls === 'monk' && lvl >= 14) || (ch.cls === 'rogue' && lvl >= 15 && (a === 'wis' || a === 'cha')); d.saves[a] = { prof: p, v: m[a] + (p ? pb : 0) + auraP }; });
  const jack = ch.cls === 'bard' && lvl >= 2;
  d.skills = {};
  for (const s of SKILLS) {
    const a = D.skills[s], prof = ch.skills.includes(s), exp = ch.expertise.includes(s);
    let v = m[a] + (prof ? pb * (exp ? 2 : 1) : 0);
    if (!prof && jack) v += Math.floor(pb / 2);
    if ((ch.picks.order === 'thaumaturge' && (s === 'arcana' || s === 'religion')) || (ch.picks.order === 'magician' && (s === 'arcana' || s === 'nature'))) v += Math.max(1, m.wis);
    d.skills[s] = { v, prof, exp, a };
  }
  d.passive = 10 + d.skills.perception.v;
  d.init = m.dex + (hasFeat('alert') ? pb : 0) + (jack ? Math.floor(pb / 2) : 0);
  // speed (feet)
  let sp = D.species[ch.race].speed;
  if (ch.subsp === 'elven-lineage-wood-elf') sp += 5;
  if (ch.cls === 'monk') sp += L.cs?.unarmored_movement_bonus || 0;
  const A = ch.armor ? D.eq[ch.armor] : null;
  if (ch.cls === 'barbarian' && lvl >= 5 && !A?.heavy) sp += 10;
  if (A?.heavy && ab.str < (A.str || 0)) sp -= 10;
  d.speedFt = sp;
  // armor class
  let ac, acNote = '';
  if (A) { ac = A.ac + (A.dex ? (A.max ? Math.min(m.dex, A.max) : m.dex) : 0); if (A.st) acNote = 'stealthDis'; }
  else if (ch.cls === 'barbarian') ac = 10 + m.dex + m.con;
  else if (ch.cls === 'monk') ac = 10 + m.dex + m.wis;
  else if (ch.sub === 'draconic-sorcery' && lvl >= 3) ac = 10 + m.dex + m.cha;
  else { ac = 10 + m.dex; if (ch.cls === 'wizard' || ch.cls === 'sorcerer') acNote = 'mageArmorNote'; }
  if (ch.cls === 'warlock' && inv.includes('armor-of-shadows') && !A) ac = Math.max(ac, 13 + m.dex);
  const SP = D.species[ch.race];
  if (SP.na) { const n = SP.na[0] + (SP.na[1] ? m[SP.na[1]] : 0); if (n > ac) { ac = n; acNote = ''; } }
  if (SP.acb) ac += SP.acb;
  if (ch.shield && ch.cls !== 'monk') ac += 2;
  if (A && hasFeat('defense')) ac += 1;
  d.ac = ac; d.acNote = acNote;
  // hit points
  let hp = C.hd + m.con + (lvl - 1) * (C.hd / 2 + 1 + m.con);
  hp = Math.max(lvl, hp);
  if (ch.race === 'dwarf') hp += lvl;
  if (ch.sub === 'draconic-sorcery' && lvl >= 3) hp += lvl;
  d.hpMax = hp; d.hitDice = `${lvl}d${C.hd}`;
  d.attacks = attacks(D, ch, d);
  d.features = featureEntries(D, ch, feats, subF);
  // proficiencies
  const pf = new Set(C.prof);
  if (ch.picks.order === 'protector') { pf.add('martial-weapons'); pf.add('heavy-armor'); }
  if (ch.picks.order === 'warden') { pf.add('martial-weapons'); pf.add('medium-armor'); }
  d.armorProf = [...pf].filter(x => /armor|shields/.test(x));
  d.weaponProf = [...pf].filter(x => /weapons|^[a-z-]+s$/.test(x) && !/armor|shields|tools|kit|supplies|instrument/.test(x));
  d.toolProf = [...new Set([...[...pf].filter(x => /tools|kit|supplies/.test(x)).map(x => 'p-' + x), ...(ch.cls === 'bard' ? ['p-musical'] : []), ...ch.tools])];
  // spellcasting
  d.spell = null;
  if (C.sc && (ch.spells.cantrips.length || ch.spells.known.length || ch.spells.always.length)) {
    const sab = C.sc, sc = L.sc || {};
    const slots = []; for (let i = 1; i <= 9; i++) slots.push(sc[`spell_slots_level_${i}`] || 0);
    d.spell = { ab: sab, dc: 8 + pb + m[sab], atk: pb + m[sab], slots, pact: ch.cls === 'warlock' };
  } else if (ch.spells.racial.length || ch.spells.feat.length) {
    const sab = ['int', 'wis', 'cha'].sort((a, b) => ab[b] - ab[a])[0];
    d.spell = { ab: sab, dc: 8 + pb + m[sab], atk: pb + m[sab], slots: Array(9).fill(0), racialOnly: true };
  }
  return d;
}

const dmgStr = (dice, b) => b ? `${dice}${b > 0 ? '+' : ''}${b}` : dice;
function cantripDice(base, lvl) { const [n, f] = base.split('d').map(Number); const t = lvl >= 17 ? 4 : lvl >= 11 ? 3 : lvl >= 5 ? 2 : 1; return `${n * t}d${f}`; }

function attacks(D, ch, d) {
  const out = [], m = d.m, pb = d.pb, lvl = ch.level, L = D.classes[ch.cls].levels[lvl - 1];
  const archery = ch.feats.some(f => f.id === 'archery'), monk = ch.cls === 'monk';
  const ma = L.cs?.martial_arts_die ? `1d${L.cs.martial_arts_die}` : null;
  for (const i of [...new Set(ch.equip.map(e => e.i))]) {
    const W = D.eq[i]; if (!W?.w || !W.dmg || i === 'arrows' || i === 'bolts') continue;
    const fin = W.p.includes('finesse'), ranged = W.ranged;
    const a = ranged ? 'dex' : (fin || (monk && !W.p.includes('heavy')) ? (m.dex > m.str ? 'dex' : 'str') : 'str');
    let dice = W.dmg;
    if (monk && ma && !ranged && parseInt(ma.split('d')[1]) > parseInt(dice.split('d')[1])) dice = ma;
    if (W.p.includes('versatile') && !ch.shield && W.dmg2) dice = W.dmg2;
    out.push({ n: 'e-' + i, b: m[a] + pb + (ranged && archery ? 2 : 0), d: dmgStr(dice, m[a]), t: W.dt, rage: ch.cls === 'barbarian' && !ranged ? (L.cs?.rage_damage_bonus || 2) : 0, r: W.rng, ms: ch.masteries.includes(i) ? W.m : null });
  }
  if (monk) out.unshift({ n: 'unarmed', b: Math.max(m.dex, m.str) + pb, d: dmgStr(ma || '1d4', Math.max(m.dex, m.str)), t: 'bludgeoning' });
  if (ch.race === 'dragonborn' && ch.subsp) {
    const col = ch.subsp.replace('draconic-ancestor-', ''), dt = DRAGON_DMG[col];
    const n = lvl >= 17 ? 4 : lvl >= 11 ? 3 : lvl >= 5 ? 2 : 1;
    out.push({ n: 'breath', b: null, d: `${n}d10`, t: dt, save: 'dex', dc: 8 + m.con + pb });
  }
  const sab = D.classes[ch.cls].sc || 'cha';
  const cands = [...ch.spells.cantrips, ...ch.spells.racial, ...ch.spells.feat].filter(k => D.spells[k]?.l === 0 && D.spells[k].dmg?.b);
  for (const k of [...new Set(cands)].slice(0, 2)) {
    const S = D.spells[k];
    let dice = cantripDice(S.dmg.b, lvl), b = 0, note = '';
    if (k === 'eldritch-blast') { const beams = lvl >= 17 ? 4 : lvl >= 11 ? 3 : lvl >= 5 ? 2 : 1; dice = '1d10'; note = beams > 1 ? ` ×${beams}` : ''; if ((ch.picks.inv || []).includes('agonizing-blast')) b = m.cha; }
    if (ch.sub === 'evoker' && lvl >= 6 && S.s === 'evocation') b += m.int;
    const e = { n: 'sp-' + k, d: dmgStr(dice, b) + note, t: S.dmg.t };
    if (S.atk) e.b = pb + m[sab]; else { e.b = null; e.save = S.dc || 'dex'; e.dc = 8 + pb + m[sab]; }
    out.push(e);
  }
  return out.slice(0, 6);
}

const SKIP = /-subclass$|ability-score-improvement$|epic-boon$/;
function featureEntries(D, ch, feats, subF) {
  const out = [], seen = new Set();
  for (const t of D.species[ch.race].tr) out.push({ k: 'tr', id: t });
  for (const x of D.species[ch.race].subs[ch.subsp] || []) if (x.l <= ch.level && !x.t.startsWith('lineage-spell-')) out.push({ k: 'tr', id: x.t });
  if (ch.subsp && D.traits[ch.subsp.replace('elven-lineage-', 'x').replace(/^draconic-ancestor-.*/, 'x')]) { /* lineage names come from the subspecies */ }
  for (const f of ch.feats) out.push({ k: 'feat', id: f.id, src: f.src, list: f.list });
  for (const f of feats) {
    if (SKIP.test(f) || seen.has(D.features[f]?.n)) continue; seen.add(D.features[f]?.n);
    const e = { k: 'f', id: f };
    if (/divine-order|primal-order/.test(f) && ch.picks.order) e.picks = ['o-' + ch.picks.order];
    if (/eldritch-invocations/.test(f)) e.picks = (ch.picks.inv || []).map(x => 'inv:' + x);
    if (/metamagic/.test(f)) e.picks = (ch.picks.metamagic || []).map(x => 'mm:' + x);
    out.push(e);
  }
  if (ch.level >= 3) {
    if (D.subclasses[ch.sub]) { for (const f of subF) { const e = { k: 'f', id: f, src: 'sub' }; if (/circle-of-the-land/.test(f) && ch.picks.land) e.picks = ['land-' + ch.picks.land]; out.push(e); } }
    else out.push({ k: 'sub', id: ch.sub });
  }
  return out;
}
