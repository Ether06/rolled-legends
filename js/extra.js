// Plugs the options of extra-data.js into the rules data and the interface texts.
import { SRC, XSPECIES, XSUBS, PHB_DESC, XCLASSES, ARTIFICER_SPELLS } from './extra-data.js';
import { addTexts, LANGS } from './i18n.js';

const L = (s) => s; // [it, en, fr, es, de, pt]
const W = {
  size: L(['Taglia', 'Size', 'Taille', 'Tamaño', 'Größe', 'Tamanho']),
  S: ['Piccola', 'Small', 'Petite', 'Pequeño', 'Klein', 'Pequeno'], M: ['Media', 'Medium', 'Moyenne', 'Mediano', 'Mittelgroß', 'Médio'],
  SM: ['Media o Piccola', 'Medium or Small', 'Moyenne ou Petite', 'Mediano o Pequeño', 'Mittelgroß oder Klein', 'Médio ou Pequeno'],
  speed: ['Velocità', 'Speed', 'Vitesse', 'Velocidad', 'Bewegungsrate', 'Deslocamento'],
  fly: ['volare', 'fly', 'vol', 'vuelo', 'Fliegen', 'voo'], swim: ['nuotare', 'swim', 'nage', 'natación', 'Schwimmen', 'natação'], climb: ['scalare', 'climb', 'escalade', 'trepar', 'Klettern', 'escalada'],
  res: ['Resistenza ai danni', 'Damage resistance', 'Résistance aux dégâts', 'Resistencia al daño', 'Schadensresistenz', 'Resistência a dano'],
  imm: ['Immunità ai danni', 'Damage immunity', 'Immunité aux dégâts', 'Inmunidad al daño', 'Schadensimmunität', 'Imunidade a dano'],
  na: ['Armatura naturale: CA', 'Natural armor: AC', 'Armure naturelle : CA', 'Armadura natural: CA', 'Natürliche Rüstung: RK', 'Armadura natural: CA'],
  acb: ['+1 alla CA', '+1 to AC', '+1 à la CA', '+1 a la CA', '+1 auf die RK', '+1 na CA'],
  src: ['Fonte', 'Source', 'Source', 'Fuente', 'Quelle', 'Fonte'],
  noteSp: ['Qui trovi i dati di base e una descrizione scritta per questo sito. I tratti speciali sono nel manuale indicato: leggili lì e aggiungili alla scheda.',
    'These are the basic facts and a description written for this site. The special traits are in the book named above: read them there and add them to the sheet.',
    'Vous trouvez ici les données de base et une description écrite pour ce site. Les traits spéciaux sont dans l\'ouvrage indiqué : ajoutez-les à la fiche.',
    'Aquí tienes los datos básicos y una descripción escrita para este sitio. Los rasgos especiales están en el manual indicado: añádelos a la ficha.',
    'Hier stehen die Grunddaten und eine für diese Seite geschriebene Beschreibung. Die besonderen Merkmale findest du im genannten Buch: Trage sie ein.',
    'Aqui estão os dados básicos e uma descrição escrita para este site. Os traços especiais estão no livro indicado: adicione-os à ficha.'],
  noteSub: ['I privilegi non sono riportati perché non fanno parte delle regole libere: leggili nella fonte indicata e aggiungili alla scheda.',
    'Its features are not shown because they are not part of the free rules: read them in the source named above and add them to the sheet.',
    'Ses capacités ne sont pas reproduites car elles ne font pas partie des règles libres : consultez la source indiquée et ajoutez-les à la fiche.',
    'Sus rasgos no se muestran porque no forman parte de las reglas libres: consúltalos en la fuente indicada y añádelos a la ficha.',
    'Die Merkmale stehen hier nicht, weil sie nicht zu den freien Regeln gehören: Lies sie in der genannten Quelle nach und trage sie ein.',
    'As características não aparecem porque não fazem parte das regras livres: consulte a fonte indicada e adicione-as à ficha.'],
};
const AB3 = { dex: ['Des', 'Dex', 'Dex', 'Des', 'Ges', 'Des'], con: ['Cos', 'Con', 'Con', 'Con', 'Kon', 'Con'] };

const six = (n) => LANGS.map((_, i) => n[i] || n[1] || n[0]);
addTexts({
  ...Object.fromEntries(Object.entries(XSPECIES).map(([k, s]) => ['r-' + k, six(s.n)])),
  ...Object.fromEntries(Object.entries(XCLASSES).map(([k, c]) => ['c-' + k, six(c.n)])),
  'g-free': ['Regole libere 2024 · complete ✦', 'Free 2024 rules · complete ✦', 'Règles libres 2024 · complètes ✦', 'Reglas libres 2024 · completas ✦', 'Freie Regeln 2024 · vollständig ✦', 'Regras livres 2024 · completas ✦'],
  'g-common': ['Comuni', 'Common', 'Communes', 'Comunes', 'Gewöhnlich', 'Comuns'], 'g-exotic': ['Esotiche', 'Exotic', 'Exotiques', 'Exóticas', 'Exotisch', 'Exóticas'],
  'g-monstrous': ['Mostruose', 'Monstrous', 'Monstrueuses', 'Monstruosas', 'Monströs', 'Monstruosas'], 'g-custom': ['Personalizzata', 'Custom', 'Personnalisée', 'Personalizada', 'Eigene', 'Personalizada'],
  'p-tinkers-tools': ['Attrezzi da inventore', "Tinker's tools", 'Outils de bricoleur', 'Herramientas de manitas', 'Tüftlerwerkzeug', 'Ferramentas de inventor'],
  'e-tinkers-tools': ['Attrezzi da inventore', "Tinker's tools", 'Outils de bricoleur', 'Herramientas de manitas', 'Tüftlerwerkzeug', 'Ferramentas de inventor'],
  'p-alchemists-supplies': ['Scorte da alchimista', "Alchemist's supplies", "Matériel d'alchimiste", 'Suministros de alquimista', 'Alchemistenausrüstung', 'Suprimentos de alquimista'],
  'e-alchemists-supplies': ['Scorte da alchimista', "Alchemist's supplies", "Matériel d'alchimiste", 'Suministros de alquimista', 'Alchemistenausrüstung', 'Suprimentos de alquimista'],
  'e-light-crossbow': ['Balestra leggera', 'Light crossbow', 'Arbalète légère', 'Ballesta ligera', 'Leichte Armbrust', 'Besta leve'], 'e-bolts': ['Quadrelli', 'Bolts', 'Carreaux', 'Virotes', 'Bolzen', 'Virotes'],
  'e-dungeoneer-pack': ['Dotazione da avventuriero', "Dungeoneer's pack", "Sac d'exploration souterraine", 'Paquete de explorador de mazmorras', 'Gewölbeforscherausrüstung', 'Pacote de explorador de masmorras'],
});

export const GROUPS = [...new Set(Object.values(XSPECIES).map(s => s.g))];
export const speciesIn = (g) => Object.keys(XSPECIES).filter(k => XSPECIES[k].g === g);
export const isHomebrew = (cls) => !!XCLASSES[cls]?.hb;

// Adds the extra species, classes and subclasses to the rules data (once, after loading).
export function extendRules(D) {
  for (const [k, s] of Object.entries(XSPECIES)) {
    D.species[k] = { speed: s.sp, size: s.z, na: s.na, acb: s.acb, sk: s.sk, sks: s.sks, nm: s.nm, body: s.b, tr: ['x-' + k, ...(s.dv ? [`darkvision-${s.dv}`] : []), ...(s.tr || [])], subs: {}, x: 1 };
    D.traits['x-' + k] = { n: s.n[1] || s.n[0], d: speciesText(k, 1) };
  }
  for (const [cls, c] of Object.entries(XCLASSES)) {
    const levels = Array.from({ length: 20 }, (_, i) => {
      const l = i + 1, base = D.classes.paladin.levels[i];
      const f = c.f.filter(x => x[0] === l).map(x => `${cls}-${x[1]}`);
      if (c.asi.includes(l)) f.push(`${cls}-ability-score-improvement`);
      if (c.sub.includes(l)) f.push(`${cls}-subclass`);
      if (l === 19) f.push(`${cls}-epic-boon`);
      const o = { pb: base.pb, f, cs: {} };
      if (c.sc) o.sc = { ...base.sc, cantrips_known: l >= 14 ? 4 : l >= 10 ? 3 : 2 }; // half caster, rounding up
      return o;
    });
    D.classes[cls] = { hd: c.hd, saves: c.saves, skills: c.skills, prof: c.prof, levels, ...(c.sc ? { sc: c.sc } : {}), x: 1 };
    for (const [, id, en, , , dEn] of c.f) D.features[`${cls}-${id}`] = { n: en, d: `${dEn}\n${W.src[1]}: ${SRC[c.src]}` };
    D.subList[cls] = [];
  }
  for (const [k, s] of Object.entries(XSUBS)) { D.subList[s[0]].push(k); D.subNames[k] = s[1]; }
  for (const k of ARTIFICER_SPELLS) if (D.spells[k] && !D.spells[k].c.includes('artificer')) D.spells[k].c.push('artificer');
}

const dist = (ft, li) => li === 1 ? `${ft} ft` : `${String(ft * 0.3).replace(/(\.\d).*/, '$1').replace('.', ',')} m`;
const DMG = { acid: ['acido', 'acid', 'acide', 'ácido', 'Säure', 'ácido'], cold: ['freddo', 'cold', 'froid', 'frío', 'Kälte', 'frio'], fire: ['fuoco', 'fire', 'feu', 'fuego', 'Feuer', 'fogo'], lightning: ['fulmine', 'lightning', 'foudre', 'relámpago', 'Blitz', 'elétrico'], necrotic: ['necrotici', 'necrotic', 'nécrotiques', 'necrótico', 'nekrotisch', 'necrótico'], poison: ['veleno', 'poison', 'poison', 'veneno', 'Gift', 'veneno'], psychic: ['psichici', 'psychic', 'psychiques', 'psíquico', 'psychisch', 'psíquico'], radiant: ['radiosi', 'radiant', 'radiants', 'radiante', 'gleißend', 'radiante'] };
function speciesText(k, li) {
  const s = XSPECIES[k], sp = [dist(s.sp, li)];
  if (s.fly) sp.push(`${W.fly[li]} ${dist(s.sp === 25 ? 30 : s.sp, li)}`);
  if (s.swim) sp.push(`${W.swim[li]} ${dist(s.swim, li)}`);
  if (s.climb) sp.push(`${W.climb[li]} ${dist(s.climb, li)}`);
  const facts = [`${W.size[li]}: ${W[s.z][li]}`, `${W.speed[li]}: ${sp.join(', ')}`];
  if (s.res) facts.push(`${W.res[li]}: ${s.res.map(x => DMG[x][li]).join(', ')}`);
  if (s.imm) facts.push(`${W.imm[li]}: ${s.imm.map(x => DMG[x][li]).join(', ')}`);
  if (s.na) facts.push(`${W.na[li]} ${s.na[0]}${s.na[1] ? ` + ${AB3[s.na[1]][li]}` : ''}`);
  if (s.acb) facts.push(W.acb[li]);
  return `${s.d[li === 0 ? 0 : 1]}\n${facts.join(' · ')}\n${W.src[li]}: ${SRC[s.src]}${s.full || k === 'custom' ? '' : `\n${W.noteSp[li]}`}`;
}
export function subText(k, l) {
  const li = Math.max(0, LANGS.indexOf(l)), s = XSUBS[k];
  const d = s ? [s[4], s[5]] : PHB_DESC[k], src = s ? s[3] : 'phb24';
  return `${d ? d[li === 0 ? 0 : 1] + '\n' : ''}${W.src[li]}: ${SRC[src]}\n${W.noteSub[li]}`;
}
// Names and texts of the extra options in the current language, on top of the translated rules.
export function extendOverlay(OV, l) {
  const li = Math.max(0, LANGS.indexOf(l)); if (li === 1) return;
  OV.traits = { ...OV.traits }; OV.features = { ...OV.features }; OV.subs = { ...OV.subs };
  for (const [k, s] of Object.entries(XSPECIES)) OV.traits['x-' + k] = { n: s.n[li] || s.n[1] || s.n[0], d: speciesText(k, li), own: li === 0 };
  if (li !== 0) return;
  for (const [cls, c] of Object.entries(XCLASSES)) for (const [, id, , it, dIt] of c.f) OV.features[`${cls}-${id}`] = { n: it, d: `${dIt}\n${W.src[0]}: ${SRC[c.src]}`, own: true };
  for (const [k, s] of Object.entries(XSUBS)) OV.subs[k] = s[2];
}
