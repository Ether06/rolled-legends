import { CONFIG } from './config.js';
import { LANGS, LANG_NAMES, setLang, lang, t, has, personality } from './i18n.js';
import { generate, derive, ABIL, SKILLS, SPECIES, CLASSES, BACKGROUNDS, VERSION } from './engine.js';
import { aiLeft, aiSpend, aiStory, aiTranslate, portraitUrl } from './ai.js';

const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const sgn = (n) => (n >= 0 ? '+' : '') + n;
const store = { get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* full or blocked */ } } };

// Inside claude.ai the page cannot reach outside services: hide AI, portrait and print there.
const SANDBOX = !!window.claude || /claudeusercontent|claude\.ai|claude\.site/.test(location.hostname);
if (SANDBOX) document.documentElement.classList.add('sandbox');
let D = null, OV = { spells: {}, features: {}, traits: {}, feats: {}, subs: {}, invocations: {}, metamagic: {}, mastery: {} }, ch = null, dv = null;
const EN = (key) => { const cur = lang(); setLang('en'); const v = t(key); setLang(cur); return v; };

// ---------- names in the current language ----------
const nSpell = (k) => OV.spells[k]?.n || D.spells[k]?.n || k;
const nFeat = (k) => OV.features[k]?.n || D.features[k]?.n || k;
const nTrait = (k) => OV.traits[k]?.n || D.traits[k]?.n || k;
const nEq = (k) => has('e-' + k) ? t('e-' + k) : (D.eq[k]?.n || k);
const nDmg = (k) => k ? (has('d-' + k) ? t('d-' + k) : k) : '';
const abS = (a) => t(a + '_s');
const DC = { it: 'CD', en: 'DC', fr: 'DD', es: 'CD', de: 'SG', pt: 'CD' };
const raceName = (r) => t('r-' + r), className = (c) => t('c-' + c);
const fullRace = (c) => raceName(c.race) + (c.subsp ? ` (${has('ss-' + c.subsp) ? t('ss-' + c.subsp) : (has('dc-' + c.subsp.replace('draconic-ancestor-', '')) ? t('dc-' + c.subsp.replace('draconic-ancestor-', '')) : c.subsp)})` : '');
const nSub = (k) => OV.subs?.[k] || D.subNames[k] || k;
const nFeatName = (k) => OV.feats?.[k]?.n || D.feats[k]?.n || k;
const nMastery = (k) => OV.mastery?.[k] || D.mastery[k]?.n || k;
const nInv = (k) => OV.invocations?.[k] || D.invocations[k]?.n || k;
const nMeta = (k) => OV.metamagic?.[k] || D.metamagic[k] || k;
const nPick = (p) => p.startsWith('inv:') ? nInv(p.slice(4)) : p.startsWith('mm:') ? nMeta(p.slice(3)) : t(p);
function fmtSpeed(ft) { return lang() === 'en' ? `${ft} ft` : `${(ft / 5 * 1.5).toLocaleString(lang(), { maximumFractionDigits: 1 })} m`; }
function fmtHeight(cm) { if (lang() === 'en') { const inch = Math.round(cm / 2.54); return `${Math.floor(inch / 12)}'${inch % 12}"`; } return `${(cm / 100).toLocaleString(lang(), { minimumFractionDigits: 2, maximumFractionDigits: 2 })} m`; }
function fmtWeight(kg) { return lang() === 'en' ? `${Math.round(kg * 2.2)} lb` : `${kg} kg`; }

// ---------- boot ----------
async function boot() {
  const url = new URL(location.href);
  const l = url.searchParams.get('lang') || store.get('rl.lang') || (navigator.language || 'en').slice(0, 2);
  setLang(LANGS.includes(l) ? l : 'en');
  D = await (await fetch('data/rules.json')).json();
  await loadOverlay();
  buildControls();
  staticTexts();
  mountAds();
  let loaded = false;
  if (location.hash.startsWith('#c=')) { try { ch = await decodeChar(location.hash.slice(3)); loaded = true; } catch (e) { console.warn(e); } }
  if (!loaded) { const draft = store.get('rl.draft'); if (draft?.v === VERSION && D.classes[draft.cls]) { ch = draft; loaded = true; } }
  if (!loaded) { ch = generate(D, { level: 1 }); fillFallbackText(); }
  refresh();
}
async function loadOverlay() {
  OV = { spells: {}, features: {}, traits: {}, feats: {}, subs: {}, invocations: {}, metamagic: {}, mastery: {} };
  if (lang() === 'it' || lang() === 'fr') { try { OV = { ...OV, ...(await (await fetch(`data/rules.${lang()}.json`)).json()) }; } catch { /* keep English */ } }
}

// ---------- controls ----------
function opt(v, label, sel) { return `<option value="${esc(v)}"${sel ? ' selected' : ''}>${esc(label)}</option>`; }
function buildControls() {
  const c = $('#controls');
  const last = store.get('rl.opts', { level: 1, race: '', cls: '', bg: '', method: 'roll', ai: true });
  c.innerHTML = `
    <label>${t('level')}<select id="o-level">${Array.from({ length: 20 }, (_, i) => opt(i + 1, i + 1, last.level == i + 1)).join('')}</select></label>
    <label>${t('race')}<select id="o-race">${opt('', t('random'))}${SPECIES.map(r => opt(r, raceName(r), last.race === r)).join('')}</select></label>
    <label>${t('class')}<select id="o-cls">${opt('', t('random'))}${CLASSES.map(x => opt(x, className(x), last.cls === x)).join('')}</select></label>
    <label>${t('subclass')}<select id="o-sub"></select></label>
    <label>${t('background')}<select id="o-bg">${opt('', t('random'))}${Object.keys(BACKGROUNDS).map(b => opt(b, t('b-' + b), last.bg === b)).join('')}</select></label>
    <label>${t('abilityMethod')}<select id="o-method">${opt('roll', t('roll4d6'), last.method === 'roll')}${opt('array', t('stdArray'), last.method === 'array')}</select></label>
    ${SANDBOX ? '' : `<label class="chk"><input type="checkbox" id="o-ai" ${last.ai ? 'checked' : ''}> ${t('useAI')} <small id="ai-left"></small></label>`}
    <button id="b-gen" class="primary">🎲 ${t('generate')}</button>
    <p class="hint">${t('lockHint')}</p>`;
  $('#b-gen').onclick = onGenerate;
  const fillSubs = () => {
    const c = $('#o-cls').value, sel = $('#o-sub');
    const list = c ? D.subList[c] : [];
    sel.innerHTML = opt('', t('random')) + list.map(k => opt(k, nSub(k) + (D.subclasses[k] ? ` ✦ ${t('complete')}` : ''), last.sub === k)).join('');
    sel.disabled = !c;
  };
  $('#o-cls').onchange = fillSubs; fillSubs();
  const ls = $('#lang');
  ls.innerHTML = LANGS.map(l => opt(l, LANG_NAMES[l], l === lang())).join('');
  ls.onchange = async () => {
    setLang(ls.value); store.set('rl.lang', ls.value);
    const u = new URL(location.href); u.searchParams.set('lang', ls.value); history.replaceState(null, '', u);
    await loadOverlay(); buildControls(); staticTexts(); mountAds(); refresh();
  };
  updateAiLeft();
}
function updateAiLeft() { const e = $('#ai-left'); if (e) e.textContent = `(${aiLeft()} ${t('aiLeft')})`; }
function readOpts() { return { level: +$('#o-level').value, race: $('#o-race').value, cls: $('#o-cls').value, sub: $('#o-sub').value, bg: $('#o-bg').value, method: $('#o-method').value, ai: !SANDBOX && !!$('#o-ai')?.checked }; }

function staticTexts() {
  document.documentElement.lang = lang();
  document.title = `${CONFIG.SITE_NAME} — ${t('tagline')}`;
  $('meta[name="description"]').setAttribute('content', t('metaDesc'));
  $('#site-name').textContent = CONFIG.SITE_NAME;
  $('#tagline').textContent = t('tagline');
  $('#how-title').textContent = t('howTitle'); $('#how').textContent = t('how');
  $('#faq-title').textContent = t('faqTitle');
  $('#faq').innerHTML = t('faq').map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('');
  $('#f-credits').textContent = t('credits'); $('#f-privacy').textContent = t('privacy');
  $('#f-legal').textContent = t('notAffiliated');
  $('#disclaimer').textContent = t('disclaimer');
  $('#actions').innerHTML = `
    <button id="b-save">💾 ${t('save')}</button>
    <button id="b-list">📜 ${t('myChars')}</button>
    ${SANDBOX ? '' : `<button id="b-share">🔗 ${t('share')}</button>
    <button id="b-print">🖨️ ${t('print')}</button>`}
    <span class="hint">${t('editHint')}</span>`;
  $('#b-save').onclick = saveChar; $('#b-list').onclick = showList; if (!SANDBOX) { $('#b-share').onclick = shareChar; $('#b-print').onclick = () => window.print(); }
  $('#tabs').innerHTML = `<a href="#p1">${t('page1')}</a><a href="#p2">${t('page2')}</a><a href="#p3">${t('page3')}</a>`;
}

// ---------- generation ----------
async function onGenerate() {
  const o = readOpts(); store.set('rl.opts', o);
  ch = generate(D, { level: o.level, race: o.race, cls: o.cls, sub: o.sub, bg: o.bg, method: o.method });
  fillFallbackText();
  history.replaceState(null, '', location.pathname + location.search);
  refresh();
  if (o.ai) {
    if (aiLeft() <= 0) { toast(t('aiLimit')); return; }
    await runAI(true);
  }
}
function summary() {
  const top = [...ABIL].sort((a, b) => ch.ab[b] - ch.ab[a]).slice(0, 2).map(a => EN(a));
  return {
    name: ch.name, gender: ch.gender === 'm' ? 'male' : 'female', species: EN('r-' + ch.race) + (ch.subsp ? ` (${ch.subsp.replace(/-/g, ' ')})` : ''),
    class: `${EN('c-' + ch.cls)}${ch.level >= 3 ? ` (${D.subNames[ch.sub]})` : ''}`, level: ch.level, background: EN('b-' + ch.bg), alignment: EN(ch.align), rules: 'fifth edition, 2024 rules',
    best_abilities: top, key_features: dv.features.filter(f => f.k === 'f').slice(-6).map(f => D.features[f.id]?.n), feats: ch.feats.map(f => D.feats[f.id]?.n),
    signature_spells: [...ch.spells.cantrips.slice(0, 2), ...ch.spells.known.slice(0, 3)].map(k => D.spells[k]?.n),
  };
}
async function runAI(newPortrait) {
  busy(true);
  const res = await aiStory(summary(), lang());
  busy(false);
  if (res) {
    aiSpend(); updateAiLeft();
    const T = ch.text;
    for (const k of ['age', 'height', 'weight', 'eyes', 'skin', 'hair', 'appearance', 'ideal', 'bond', 'flaw', 'backstory', 'allies', 'symbol', 'treasure']) if (res[k]) T[k] = String(res[k]);
    if (Array.isArray(res.traits)) T.traits = res.traits.join('\n'); else if (res.traits) T.traits = String(res.traits);
    if (res.name && String(res.name).length < 40) ch.name = String(res.name);
    if (res.portrait_prompt) ch.portraitPrompt = `${RACE_LOOK[ch.race]}, ${String(res.portrait_prompt).slice(0, 400)}`;
    if (newPortrait) ch.portraitOn = true;
  } else toast(t('aiFailed'));
  ch.portraitOn = true;
  refresh();
}
function busy(on) { document.body.classList.toggle('ai-busy', on); const b = $('#busy'); if (b) b.textContent = on ? t('aiWorking') : ''; }

function fillFallbackText() {
  const P = personality();
  const R = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const tr = [...P.traits].sort(() => Math.random() - 0.5).slice(0, 2);
  const law = ch.align[0], good = ch.align[1] || ch.align;
  const ideals = P.ideals.filter(([, tag]) => tag === law || tag === good || (ch.align === 'n' && tag === 'n'));
  const ideal = (ideals.length ? R(ideals) : R(P.ideals))[0];
  const bond = R(P.bonds), flaw = R(P.flaws);
  const isIt = lang() === 'it';
  const rc = fullRace(ch), cl = className(ch.cls), bgn = t('b-' + ch.bg);
  const backstory = isIt
    ? `${ch.name} (${rc}, ${cl} di livello ${ch.level}) ha alle spalle un passato da ${bgn.toLowerCase()}. ${bond} È stato proprio questo a ${ch.gender === 'f' ? 'spingerla' : 'spingerlo'} sulla strada dell'avventura e ad ${ch.gender === 'f' ? 'avvicinarla' : 'avvicinarlo'} alla via del ${cl.toLowerCase()}.\n\n${ideal} Chi ${ch.gender === 'f' ? 'la' : 'lo'} conosce sa però che ha un punto debole: ${flaw.charAt(0).toLowerCase() + flaw.slice(1)}`
    : `${ch.name} (${EN('r-' + ch.race)}, level ${ch.level} ${EN('c-' + ch.cls)}) comes from a past as a ${EN('b-' + ch.bg).toLowerCase()}. ${bond} That is what set them on the road to adventure and the path of the ${EN('c-' + ch.cls).toLowerCase()}.\n\n${ideal} Those who know them, though, know their weak spot: ${flaw.charAt(0).toLowerCase() + flaw.slice(1)}`;
  ch.text = {
    age: `${ch.body.age} ${t('years')}`, height: fmtHeight(ch.body.h), weight: fmtWeight(ch.body.w),
    eyes: t('colorsEyes')[ch.body.eyes], hair: t('colorsHair')[ch.body.hair], skin: t('colorsSkin')[ch.body.skin],
    appearance: '', traits: tr.join('\n'), ideal, bond, flaw, backstory, allies: '', symbol: '', treasure: '', extra: '',
  };
  ch.portraitOn = false; ch.portraitPrompt = '';
}

// ---------- editing ----------
function val(key, def) { return ch.ov[key] ?? def; }
function setKey(key, v) {
  if (key.startsWith('text.')) ch.text[key.slice(5)] = v;
  else if (key.startsWith('ab.')) { const n = parseInt(v, 10); if (Number.isFinite(n) && n > 0 && n < 31) { ch.ab[key.slice(3)] = n; refreshNumbers(); } }
  else if (key.startsWith('coin.')) ch.coins[key.slice(5)] = v;
  else if (key === 'name') { ch.name = v; document.querySelectorAll('[data-mirror="name"]').forEach(e => { if (e !== document.activeElement) e.value = v; }); }
  else if (key === 'player') ch.player = v;
  else ch.ov[key] = v;
  saveDraft();
}
let draftT = 0;
function saveDraft() { clearTimeout(draftT); draftT = setTimeout(() => store.set('rl.draft', ch), 400); }
function inp(key, value, cls = '', attrs = '') { return `<input class="f ${cls}" data-k="${key}" value="${esc(value)}" ${attrs}>`; }
function area(key, value, cls = '', rows = 3) { return `<textarea class="f ${cls}" data-k="${key}" rows="${rows}">${esc(value)}</textarea>`; }

// ---------- render ----------
function refresh() { dv = derive(D, ch); render(); saveDraft(); }
function refreshNumbers() { dv = derive(D, ch); const focus = document.activeElement?.dataset?.k; render(); if (focus) { const e = document.querySelector(`[data-k="${focus}"]`); if (e) { e.focus(); const l = e.value.length; try { e.setSelectionRange(l, l); } catch { /* number */ } } } }

function profText() {
  const lines = [];
  lines.push(`${t('armorLbl')}: ${dv.armorProf.map(x => t('p-' + x)).join(', ') || '—'}`);
  lines.push(`${t('weaponsLbl')}: ${dv.weaponProf.map(x => has('p-' + x) ? t('p-' + x) : D.profs[x] || x).join(', ')}`);
  if (ch.masteries?.length) lines.push(`${t('masteries')}: ${ch.masteries.map(i => `${nEq(i)} (${nMastery(D.eq[i].m)})`).join(', ')}`);
  if (dv.toolProf.length) lines.push(`${t('toolsLbl')}: ${[...new Set(dv.toolProf)].map(x => has(x) ? t(x) : (D.profs[x.slice(2)] || x)).join(', ')}`);
  lines.push(`${t('languagesLbl')}: ${ch.langs.map(l => t('l-' + l)).join(', ')}`);
  return lines.join('\n');
}
function equipText() {
  const items = [];
  if (ch.armor) items.push(nEq(ch.armor));
  if (ch.shield) items.push(nEq('shield'));
  for (const { i, q } of ch.equip) items.push((q > 1 ? `${q}× ` : '') + nEq(i));
  return items.join('\n');
}
function atkRows() {
  const rows = dv.attacks.map(a => {
    const name = a.n.startsWith('e-') ? nEq(a.n.slice(2)) : a.n.startsWith('sp-') ? nSpell(a.n.slice(3)) : t(a.n);
    const bonus = a.b != null ? sgn(a.b) : `${DC[lang()]} ${a.dc} ${abS(a.save)}`;
    const dmg = `${a.d} ${nDmg(a.t)}${a.rage ? ` (+${a.rage} ${t('rage')})` : ''}${a.ms ? ` · ${nMastery(a.ms)}` : ''}${a.r ? ` · ${a.r} ft` : ''}`;
    return [name, bonus, dmg];
  });
  while (rows.length < 5) rows.push(['', '', '']);
  return rows.map((r, i) => `<div class="atk">${inp(`atk.${i}.n`, val(`atk.${i}.n`, r[0]))}${inp(`atk.${i}.b`, val(`atk.${i}.b`, r[1]), 'c')}${inp(`atk.${i}.d`, val(`atk.${i}.d`, r[2]))}</div>`).join('');
}
function featureData(f) {
  let name = '', desc = '', kind = 'feat';
  if (f.k === 'tr') { name = nTrait(f.id); desc = OV.traits[f.id]?.d || D.traits[f.id]?.d; kind = 'trait'; }
  else if (f.k === 'feat') { name = `${nFeatName(f.id)}${f.list && f.id === 'magic-initiate' ? ` (${className(f.list)})` : ''} — ${t(f.src === 'class' || f.src === 'sub' ? 'featClass' : 'featOrigin')}`; desc = D.feats[f.id]?.d; kind = 'featx'; }
  else if (f.k === 'sub') { name = nSub(f.id); desc = t('subNotSrd'); kind = 'bg'; }
  else { name = nFeat(f.id); desc = OV.features[f.id]?.d || D.features[f.id]?.d; }
  if ((f.id === 'draconic-ancestry' || f.id === 'elven-lineage' || f.id === 'gnomish-lineage' || f.id === 'giant-ancestry' || f.id === 'fiendish-legacy') && ch.subsp) name += ` — ${fullRace(ch).replace(/^[^(]*\(|\)$/g, '')}`;
  if (f.picks?.length) name += `: ${f.picks.map(nPick).join(', ')}`;
  const tk = `${kind}:${f.id}`, cached = cachedTr(kind, f.id);
  const tr = kind !== 'bg' && !!desc && !cached && !(lang() === 'en' || (lang() === 'fr' && OV.features?.[f.id]?.d));
  return { n: name, d: cached || desc || '', tk, tr };
}
const featList = () => ch.edit?.feats || dv.features.map(featureData);
function featRow(e, i) {
  return `<div class="ed feat"><div class="erow"><button class="tog" aria-label="+">▸</button><input class="en" data-fe="${i}" value="${esc(e.n)}"><button class="x" data-fdel="${i}" title="${t('remove')}">✕</button></div>
    <div class="ebody" hidden><textarea class="f ed-d" data-fd="${i}" rows="5">${esc(e.d)}</textarea>${e.tr && e.d ? `<button class="mini tr" data-trf="${i}" data-tk="${esc(e.tk)}">🌐 ${t('translate')}</button>` : ''}</div></div>`;
}
function cachedTr(kind, id) { return store.get(`rl.tr.${lang()}.${kind}.${id}`, null); }

function render() {
  const C = D.classes[ch.cls];
  const cl = `${className(ch.cls)} ${ch.level}${ch.level >= 3 ? ` (${nSub(ch.sub)})` : ''}`;
  const coins = t('coins');
  const page1 = `
  <section class="page" id="p1">
    <header class="sh-head">
      <div class="namebox">${inp('name', ch.name, 'big', 'data-mirror="name"')}<label>${t('charName')}</label></div>
      <div class="infobox">
        <div>${inp('classLevel', val('classLevel', cl))}<label>${t('classLevel')}</label></div>
        <div>${inp('bgName', val('bgName', t('b-' + ch.bg)))}<label>${t('background')}</label></div>
        <div>${inp('player', ch.player)}<label>${t('playerName')}</label></div>
        <div>${inp('raceName', val('raceName', fullRace(ch)))}<label>${t('race')}</label></div>
        <div>${inp('alignName', val('alignName', t(ch.align)))}<label>${t('alignment')}</label></div>
        <div>${inp('xp', val('xp', ch.xp.toLocaleString(lang())))}<label>${t('xp')}</label></div>
      </div>
    </header>
    <div class="grid1">
      <div class="colA">
        <div class="abilities">${ABIL.map(a => `<div class="abil"><label>${t(a)}</label>${inp('ab.' + a, ch.ab[a], 'score', 'inputmode="numeric"')}<div class="mod">${sgn(dv.m[a])}</div></div>`).join('')}</div>
        <div class="colB">
          <div class="pill"><span class="circ">${inp('insp', val('insp', ''), 'c')}</span><label>${t('inspiration')}</label></div>
          <div class="pill"><span class="circ">${inp('pb', val('pb', sgn(dv.pb)), 'c')}</span><label>${t('profBonus')}</label></div>
          <div class="box"><ul class="checks">${ABIL.map(a => `<li><i class="${dv.saves[a].prof ? 'on' : ''}"></i>${inp('sv.' + a, val('sv.' + a, sgn(dv.saves[a].v)), 'n')}<span>${t(a)}</span></li>`).join('')}</ul><h4>${t('savingThrows')}</h4></div>
          <div class="box"><ul class="checks">${SKILLS.map(s => { const S = dv.skills[s]; return `<li><i class="${S.exp ? 'on exp' : S.prof ? 'on' : ''}"></i>${inp('sk.' + s, val('sk.' + s, sgn(S.v)), 'n')}<span>${t(s)} <em>(${abS(S.a)})</em></span></li>`; }).join('')}</ul><h4>${t('skillsLbl')}</h4></div>
        </div>
        <div class="pill wide"><span class="circ">${inp('passive', val('passive', dv.passive), 'c')}</span><label>${t('passive')}</label></div>
        <div class="box">${area('profs', val('profs', profText()), '', 7)}<h4>${t('otherProf')}</h4></div>
      </div>
      <div class="colM">
        <div class="trio">
          <div class="shield">${inp('ac', val('ac', dv.ac), 'c big')}<label>${t('ac')}</label>${dv.acNote ? `<small>${t(dv.acNote)}</small>` : ''}</div>
          <div class="sq">${inp('init', val('init', sgn(dv.init)), 'c big')}<label>${t('initiative')}</label></div>
          <div class="sq">${inp('speed', val('speed', fmtSpeed(dv.speedFt)), 'c big')}<label>${t('speed')}</label></div>
        </div>
        <div class="box hp"><div class="row"><span>${t('hpMax')}</span>${inp('hpMax', val('hpMax', dv.hpMax), 'c')}</div>${inp('hpCur', val('hpCur', dv.hpMax), 'c big')}<h4>${t('hpCur')}</h4></div>
        <div class="box hp">${inp('hpTemp', val('hpTemp', ''), 'c big')}<h4>${t('hpTemp')}</h4></div>
        <div class="duo">
          <div class="box"><div class="row"><span>${t('total')}</span>${inp('hdTot', val('hdTot', dv.hitDice), 'c')}</div>${inp('hd', val('hd', dv.hitDice), 'c big')}<h4>${t('hitDice')}</h4></div>
          <div class="box death"><div>${t('successes')} <i></i><i></i><i></i></div><div>${t('failures')} <i></i><i></i><i></i></div><h4>${t('deathSaves')}</h4></div>
        </div>
        <div class="box"><div class="atk head"><span>${t('atkName')}</span><span>${t('atkBonus')}</span><span>${t('dmgType')}</span></div>${atkRows()}
          ${area('atkNotes', val('atkNotes', atkNotes()), 'small', 3)}<h4>${t('attacks')}</h4></div>
        <div class="box equip"><div class="coins">${['cp', 'sp', 'ep', 'gp', 'pp'].map((c, i) => `<div><label>${coins[i]}</label>${inp('coin.' + c, ch.coins[c], 'c')}</div>`).join('')}</div>${area('equip', val('equip', equipText()), '', 9)}<h4>${t('equipment')}</h4></div>
      </div>
      <div class="colR">
        <div class="box">${area('text.traits', ch.text.traits, '', 3)}<h4>${t('traitsLbl')}</h4></div>
        <div class="box">${area('text.ideal', ch.text.ideal, '', 2)}<h4>${t('ideals')}</h4></div>
        <div class="box">${area('text.bond', ch.text.bond, '', 2)}<h4>${t('bonds')}</h4></div>
        <div class="box">${area('text.flaw', ch.text.flaw, '', 2)}<h4>${t('flaws')}</h4></div>
        <div class="box feats">${featList().map(featRow).join('')}<button class="mini add no-print" data-fadd>+ ${t('add')}</button><h4>${t('features')}</h4></div>
      </div>
    </div>
  </section>`;

  const portrait = ch.portraitOn && !SANDBOX ? `<img id="portrait" alt="${esc(ch.name)}" src="${esc(portraitUrl(ch.portraitPrompt || defaultPortraitPrompt(), ch.portraitSeed))}">` : crestSVG();
  const page2 = `
  <section class="page" id="p2">
    <header class="sh-head">
      <div class="namebox">${inp('name', ch.name, 'big', 'data-mirror="name"')}<label>${t('charName')}</label></div>
      <div class="infobox">${['age', 'height', 'weight', 'eyes', 'skin', 'hair'].map(k => `<div>${inp('text.' + k, ch.text[k])}<label>${t(k)}</label></div>`).join('')}</div>
    </header>
    <div class="grid2">
      <div>
        <div class="box portrait-box"><div class="frame">${portrait}<div class="busy-ov">${t('aiPortrait')}</div></div>${area('text.appearance', ch.text.appearance, '', 3)}
          <div class="btnrow no-print sb-hide"><button id="b-portrait" class="mini">🖼️ ${t('newPortrait')}</button></div><h4>${t('appearance')}</h4></div>
        <div class="box">${area('text.backstory', ch.text.backstory, 'story', 16)}<div class="btnrow no-print sb-hide"><button id="b-story" class="mini">✨ ${t('newStory')}</button></div><h4>${t('backstory')}</h4></div>
      </div>
      <div>
        <div class="box allies"><div>${area('text.allies', ch.text.allies, '', 8)}</div><div class="sym">${inp('text.symbol', ch.text.symbol)}<label>${t('symbol')}</label></div><h4>${t('allies')}</h4></div>
        <div class="box">${area('text.extra', ch.text.extra || '', '', 8)}<h4>${t('addFeatures')}</h4></div>
        <div class="box">${area('text.treasure', ch.text.treasure, '', 6)}<h4>${t('treasure')}</h4></div>
      </div>
    </div>
  </section>`;

  $('#sheet').innerHTML = page1 + `<div class="ad-slot no-print" data-slot="middle"></div>` + page2 + page3(C);
  bindSheet();
  mountAds();
}

function atkNotes() {
  const out = [], L = D.classes[ch.cls].levels[ch.level - 1];
  if (ch.cls === 'rogue') out.push(`${t('sneak')}: ${L.cs.sneak_attack.dice_count}d${L.cs.sneak_attack.dice_value}`);
  const nAtk = ch.cls === 'fighter' ? (ch.level >= 20 ? 4 : ch.level >= 11 ? 3 : ch.level >= 5 ? 2 : 1) : (['barbarian', 'monk', 'paladin', 'ranger'].includes(ch.cls) && ch.level >= 5 ? 2 : 1);
  if (nAtk > 1) out.push(`${nAtk} ${t('attacksN')}`);
  if (dv.spell && !dv.spell.racialOnly) out.push(`${t('spellDC')} ${dv.spell.dc} · ${t('spellAtk')} ${sgn(dv.spell.atk)}`);
  return out.join('\n');
}
const RACE_LOOK = {
  dwarf: 'stocky short dwarf with a thick braided beard', elf: 'slender elf with long pointed ears', halfling: 'small cheerful halfling, child-sized adult',
  human: 'human', dragonborn: 'dragonborn, humanoid dragon with a reptilian dragon head, scales and no hair', gnome: 'tiny gnome with a big nose and bright curious eyes',
  goliath: 'towering goliath with grey stone-like skin and dark tattoo-like markings', orc: 'orc with grey-green skin, strong jaw and small tusks', tiefling: 'tiefling with curved horns, a tail and solid-coloured eyes',
};
const CLASS_LOOK = {
  barbarian: 'barbarian with furs and a greataxe', bard: 'bard with a lute and colourful clothes', cleric: 'cleric in armour with a holy symbol', druid: 'druid with leaves, wooden staff and nature motifs',
  fighter: 'armoured fighter with sword and shield', monk: 'monk in simple robes, martial arts stance', paladin: 'paladin in shining plate armour', ranger: 'ranger with longbow and hooded cloak',
  rogue: 'rogue in dark leather armour with daggers', sorcerer: 'sorcerer with crackling magic in the hands', warlock: 'warlock with eerie eldritch energy and dark robes', wizard: 'wizard with robes, wand and spellbook',
};
function defaultPortraitPrompt() {
  const scales = ch.race === 'dragonborn' && ch.subsp ? `, ${ch.subsp.replace('draconic-ancestor-', '')} scales` : ch.subsp === 'elven-lineage-drow' ? ', dark skin and white hair' : '';
  const hair = ch.race === 'dragonborn' ? '' : `, ${EN('colorsHair')[ch.body.hair]} hair`;
  return `${ch.gender === 'm' ? 'male' : 'female'} ${RACE_LOOK[ch.race]}${scales}, ${CLASS_LOOK[ch.cls]}${hair}, ${EN('colorsEyes')[ch.body.eyes]} eyes`;
}
function crestSVG() {
  const ini = esc((ch.name || '?').trim().charAt(0).toUpperCase());
  return `<svg viewBox="0 0 200 250" class="crest" role="img" aria-label="${esc(ch.name)}"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a2e1f"/><stop offset="1" stop-color="#3d150e"/></linearGradient></defs><path d="M100 12 L178 40 V120 C178 175 140 212 100 236 C60 212 22 175 22 120 V40 Z" fill="url(#g)" stroke="#c9a55a" stroke-width="5"/><text x="100" y="150" text-anchor="middle" font-family="Georgia,serif" font-size="96" fill="#f3e6c4">${ini}</text></svg>`;
}

const spellMeta = (S) => `${has('sc-' + S.s) ? t('sc-' + S.s) : S.s} · ${S.ct} · ${S.r} · ${S.du}${S.co ? ' · C' : ''}${S.ri ? ' · R' : ''} · ${S.cp}`;
function spellData(k, tag, filled) {
  const S = D.spells[k]; if (!S) return null;
  const cached = cachedTr('spell', k);
  return { k, n: nSpell(k), d: cached || OV.spells[k]?.d || S.d, m: spellMeta(S), tag: tag || '', p: !!filled, tr: !cached && !(lang() === 'en' || (lang() === 'fr' && OV.spells[k]?.d)) };
}
function spellLists() {
  if (ch.edit?.spells) return ch.edit.spells;
  const byL = Array.from({ length: 10 }, () => []), S = ch.spells;
  const prep = ['cleric', 'druid', 'paladin', 'wizard'].includes(ch.cls);
  const add = (k, tag, filled) => { const x = spellData(k, tag, filled); if (x) byL[D.spells[k].l].push(x); };
  S.cantrips.forEach(k => add(k, '', true));
  S.racial.forEach(k => add(k, fullRace(ch), true));
  const featTag = ch.feats.some(f => f.id === 'magic-initiate') ? nFeatName('magic-initiate') : nInv('pact-of-the-tome');
  (S.feat || []).forEach(k => add(k, featTag, true));
  S.always.forEach(k => add(k, t('always'), true));
  S.known.forEach(k => add(k, '', prep ? S.prepared.includes(k) : true));
  S.arcanum.forEach(k => add(k, 'Arcanum', true));
  return byL;
}
function spellRow(x, l, i) {
  const id = `${l}:${i}`;
  return `<li class="ed"><i class="pt ${x.p ? 'on' : ''}" data-sp="${id}" title="${t('prepared')}"></i><div><div class="erow"><button class="tog" aria-label="+">▸</button><input class="en" list="dl-spells" data-sn="${id}" value="${esc(x.n)}">${x.tag ? `<em>${esc(x.tag)}</em>` : ''}<button class="x" data-sdel="${id}" title="${t('remove')}">✕</button></div>
    <div class="ebody" hidden>${x.m ? `<p class="meta">${esc(x.m)}</p>` : ''}<textarea class="f ed-d" data-sd="${id}" rows="4">${esc(x.d)}</textarea>${x.tr && x.d ? `<button class="mini tr" data-trs="${id}" data-tk="spell:${esc(x.k || '')}">🌐 ${t('translate')}</button>` : ''}</div></div></li>`;
}
function page3(C) {
  const head = (inner) => `<section class="page" id="p3"><header class="sh-head">${inner}</header>`;
  const sp = dv.spell || (ch.edit?.spells ? { ab: '', dc: '', atk: '', slots: Array(9).fill(0), none: true } : null);
  if (!sp) return head(`<div class="namebox">${inp('spClass', val('spClass', className(ch.cls)), 'big')}<label>${t('spellClass')}</label></div>`) + `<p class="empty">${t('noSpells')}</p><p class="no-print" style="text-align:center"><button class="mini add" data-sinit>+ ${t('addSpell')}</button></p></section>`;
  const lists = spellLists();
  const maxShown = Math.max(1, ...lists.map((r, l) => (r.length || sp.slots[l - 1]) ? l : 0));
  const blocks = lists.map((rows, l) => {
    const show = l === 0 || rows.length || sp.slots[l - 1] || (ch.edit?.spells && l === maxShown + 1);
    if (!show) return '';
    const hd = l === 0 ? `<div class="lvl"><b>0</b><span>${t('cantrips')}</span></div>` : `<div class="lvl"><b>${l}</b>${inp('slot.' + l, val('slot.' + l, sp.slots[l - 1] || ''), 'c')}<span>${t('slotsTotal')}</span>${inp('slotu.' + l, val('slotu.' + l, ''), 'c')}<span>${t('slotsUsed')}</span></div>`;
    return `<div class="spl">${hd}<ul class="spells">${rows.map((x, i) => spellRow(x, l, i)).join('')}</ul><button class="mini add no-print" data-sadd="${l}">+ ${t('addSpell')}</button></div>`;
  }).join('');
  const dl = `<datalist id="dl-spells">${Object.keys(D.spells).map(k => `<option value="${esc(nSpell(k))}">`).join('')}</datalist>`;
  return head(`<div class="namebox">${inp('spClass', val('spClass', sp.none ? className(ch.cls) : sp.racialOnly ? fullRace(ch) : className(ch.cls) + (sp.pact ? ` · ${t('pactSlots')}` : '')), 'big')}<label>${t('spellClass')}</label></div>
      <div class="infobox three"><div>${inp('spAb', val('spAb', sp.ab ? t(sp.ab) : ''), 'c')}<label>${t('spellAbility')}</label></div><div>${inp('spDC', val('spDC', sp.dc), 'c')}<label>${t('spellDC')}</label></div><div>${inp('spAtk', val('spAtk', sp.atk === '' ? '' : sgn(sp.atk)), 'c')}<label>${t('spellAtk')}</label></div></div>`)
    + `<div class="spgrid">${blocks}</div>${dl}${area('spNotes', val('spNotes', ''), 'small', 3)}</section>`;
}

// ---------- editing features and spells ----------
function ensureEdit() {
  if (!ch.edit) ch.edit = {};
  if (!ch.edit.feats) ch.edit.feats = JSON.parse(JSON.stringify(featList()));
  if (!ch.edit.spells) ch.edit.spells = JSON.parse(JSON.stringify(spellLists()));
}
const spellAt = (id) => { const [l, i] = id.split(':').map(Number); return { l, i, x: ch.edit.spells[l][i] }; };
function findSpell(name) {
  const q = name.trim().toLowerCase(); if (!q) return null;
  return Object.keys(D.spells).find(k => nSpell(k).toLowerCase() === q || D.spells[k].n.toLowerCase() === q) || null;
}
function rerenderKeepScroll(focusSel) { const y = scrollY; render(); scrollTo(0, y); if (focusSel) { const e = document.querySelector(focusSel); if (e) e.focus(); } saveDraft(); }
function onEditInput(e) {
  const d = e.target.dataset;
  if (d.fe !== undefined) { ensureEdit(); ch.edit.feats[+d.fe].n = e.target.value; saveDraft(); return true; }
  if (d.fd !== undefined) { ensureEdit(); ch.edit.feats[+d.fd].d = e.target.value; saveDraft(); return true; }
  if (d.sn !== undefined) { ensureEdit(); spellAt(d.sn).x.n = e.target.value; saveDraft(); return true; }
  if (d.sd !== undefined) { ensureEdit(); spellAt(d.sd).x.d = e.target.value; saveDraft(); return true; }
  return false;
}
function onEditChange(e) {
  const d = e.target.dataset; if (d.sn === undefined) return;
  ensureEdit(); const { l, i, x } = spellAt(d.sn); const k = findSpell(e.target.value);
  if (k && k !== x.k) {
    const fresh = spellData(k, x.tag, x.p); const nl = D.spells[k].l;
    if (nl === l) ch.edit.spells[l][i] = fresh; else { ch.edit.spells[l].splice(i, 1); ch.edit.spells[nl].push(fresh); }
    rerenderKeepScroll();
  }
}
async function onEditClick(e) {
  const tg = e.target.closest('.tog');
  if (tg) { const body = tg.closest('.ed').querySelector('.ebody'); body.hidden = !body.hidden; tg.textContent = body.hidden ? '▸' : '▾'; return true; }
  const el = e.target.closest('[data-fdel],[data-fadd],[data-sp],[data-sdel],[data-sadd],[data-sinit],[data-trf],[data-trs]');
  if (!el) return false;
  const d = el.dataset; e.preventDefault(); ensureEdit();
  if (d.fdel !== undefined) { ch.edit.feats.splice(+d.fdel, 1); rerenderKeepScroll(); }
  else if (d.fadd !== undefined) { ch.edit.feats.push({ n: '', d: '' }); rerenderKeepScroll(`[data-fe="${ch.edit.feats.length - 1}"]`); }
  else if (d.sp !== undefined) { const { x } = spellAt(d.sp); x.p = !x.p; el.classList.toggle('on', x.p); saveDraft(); }
  else if (d.sdel !== undefined) { const { l, i } = spellAt(d.sdel); ch.edit.spells[l].splice(i, 1); rerenderKeepScroll(); }
  else if (d.sadd !== undefined) { const l = +d.sadd; ch.edit.spells[l].push({ k: null, n: '', d: '', m: '', tag: '', p: true }); rerenderKeepScroll(`[data-sn="${l}:${ch.edit.spells[l].length - 1}"]`); }
  else if (d.sinit !== undefined) { rerenderKeepScroll(); }
  else if (d.trf !== undefined || d.trs !== undefined) {
    const item = d.trf !== undefined ? ch.edit.feats[+d.trf] : spellAt(d.trs).x;
    el.disabled = true; el.textContent = '…';
    const out = await aiTranslate(item.d, lang());
    if (out) { item.d = out.trim(); item.tr = false; const [kind, id] = (d.tk || '').split(':'); if (id) store.set(`rl.tr.${lang()}.${kind}.${id}`, item.d); rerenderKeepScroll(); }
    else { el.disabled = false; el.textContent = '🌐 ' + t('translate'); toast(t('aiFailed')); }
  }
  return true;
}

function bindSheet() {
  const sheet = $('#sheet');
  sheet.oninput = (e) => { if (onEditInput(e)) return; const k = e.target.dataset?.k; if (k) setKey(k, e.target.value); };
  sheet.onchange = onEditChange;
  sheet.onclick = onEditClick;
  const bs = $('#b-story'); if (bs) bs.onclick = async () => { if (aiLeft() <= 0) { toast(t('aiLimit')); return; } await runAI(false); };
  const bp = $('#b-portrait'); if (bp) bp.onclick = () => { ch.portraitSeed = Math.floor(Math.random() * 999999); ch.portraitOn = true; refresh(); };
  const img = $('#portrait');
  if (img) { document.body.classList.add('img-loading'); img.onload = () => document.body.classList.remove('img-loading'); img.onerror = () => { document.body.classList.remove('img-loading'); img.replaceWith(Object.assign(document.createElement('div'), { innerHTML: crestSVG() }).firstChild); }; }
}

// ---------- save / list / share ----------
function saveChar() {
  const list = store.get('rl.chars', []);
  const id = ch.id || (ch.id = Date.now().toString(36));
  const entry = { id, name: ch.name, cls: ch.cls, race: ch.race, level: ch.level, ts: Date.now(), data: ch };
  const i = list.findIndex(x => x.id === id); if (i >= 0) list[i] = entry; else list.unshift(entry);
  store.set('rl.chars', list.slice(0, 50)); toast(t('saved'));
}
function showList() {
  const list = store.get('rl.chars', []);
  const m = $('#modal');
  m.innerHTML = `<div class="card"><h3>${t('myChars')}</h3>${list.length ? `<ul class="clist">${list.map(x => `<li><b>${esc(x.name)}</b> — ${esc(D.species[x.race] ? raceName(x.race) : x.race)}, ${esc(className(x.cls))} ${x.level}<span><button class="mini" data-open="${x.id}">${t('open')}</button><button class="mini" data-del="${x.id}">${t('delete')}</button></span></li>`).join('')}</ul>` : `<p>${t('noChars')}</p>`}<button class="mini" id="m-close">${t('close')}</button></div>`;
  m.hidden = false;
  m.onclick = (e) => {
    if (e.target === m || e.target.id === 'm-close') { m.hidden = true; return; }
    const o = e.target.dataset.open, d = e.target.dataset.del;
    if (o) { const c = list.find(x => x.id === o).data; if (c.v !== VERSION) { toast(t('oldVersion')); return; } ch = c; m.hidden = true; refresh(); scrollTo({ top: $('#sheet').offsetTop - 10, behavior: 'smooth' }); }
    if (d) { store.set('rl.chars', list.filter(x => x.id !== d)); showList(); }
  };
}
const b64u = (bytes) => btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64u = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
async function encodeChar(obj) {
  const raw = new TextEncoder().encode(JSON.stringify(obj));
  if (!window.CompressionStream) return 'j' + b64u(raw);
  const buf = new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer());
  let s = ''; for (let i = 0; i < buf.length; i += 8192) s += String.fromCharCode(...buf.subarray(i, i + 8192));
  return 'z' + btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
async function decodeChar(s) {
  const bytes = unb64u(s.slice(1));
  const txt = s[0] === 'z' ? await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text() : new TextDecoder().decode(bytes);
  const o = JSON.parse(txt); if (o.v !== VERSION || !D.classes[o.cls] || !D.species[o.race]) throw new Error('bad'); return o;
}
async function shareChar() {
  const { id, ...rest } = ch;
  const code = await encodeChar(rest);
  const url = `${location.origin}${location.pathname}?lang=${lang()}#c=${code}`;
  history.replaceState(null, '', url);
  try { await navigator.clipboard.writeText(url); toast(t('linkCopied')); } catch { prompt(t('share'), url); }
}

// ---------- ads ----------
let adsScript = !!document.querySelector('script[src*="adsbygoogle.js"]');
function mountAds() {
  document.querySelectorAll('.ad-slot').forEach(el => {
    if (el.dataset.done === lang()) return;
    el.dataset.done = lang();
    const slot = CONFIG.ADSENSE_SLOTS[el.dataset.slot];
    if (CONFIG.ADSENSE_CLIENT && slot) {
      if (!adsScript) { const s = document.createElement('script'); s.async = true; s.crossOrigin = 'anonymous'; s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${CONFIG.ADSENSE_CLIENT}`; document.head.appendChild(s); adsScript = true; }
      el.innerHTML = `<ins class="adsbygoogle" style="display:block" data-ad-client="${CONFIG.ADSENSE_CLIENT}" data-ad-slot="${slot}" data-ad-format="auto" data-full-width-responsive="true"></ins>`;
      try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch { /* blocked */ }
    } else if (CONFIG.ADSENSE_CLIENT) { el.style.display = 'none'; } // Auto ads place themselves until slot ids are set
    else el.innerHTML = `<span>${t('ad')}</span>`;
  });
}

function toast(msg) { const e = $('#toast'); e.textContent = msg; e.classList.add('show'); clearTimeout(e._t); e._t = setTimeout(() => e.classList.remove('show'), 3500); }

boot().catch(e => { console.error(e); document.body.insertAdjacentHTML('afterbegin', `<p style="padding:1em;background:#fdd">Error: ${esc(e.message)}</p>`); });
