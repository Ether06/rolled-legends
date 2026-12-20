// AI text (story, translation) and AI portrait.
import { CONFIG } from './config.js';

const DAY_KEY = 'rl.ai.day';
function today() { return new Date().toISOString().slice(0, 10); }
function readDay() { try { const v = JSON.parse(localStorage.getItem(DAY_KEY) || '{}'); return v.d === today() ? v : { d: today(), n: 0 }; } catch { return { d: today(), n: 0 }; } }
export function aiLeft() { return Math.max(0, CONFIG.AI_DAILY_LIMIT - readDay().n); }
export function aiSpend() { const v = readDay(); v.n++; try { localStorage.setItem(DAY_KEY, JSON.stringify(v)); } catch { /* storage off */ } }

async function withTimeout(p, ms, ctrl) { const t = setTimeout(() => ctrl.abort(), ms); try { return await p; } finally { clearTimeout(t); } }

async function viaEndpoint(system, user) {
  if (!CONFIG.AI_ENDPOINT) throw new Error('no endpoint');
  const ctrl = new AbortController();
  const r = await withTimeout(fetch(CONFIG.AI_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ system, user }), signal: ctrl.signal }), 45000, ctrl);
  if (!r.ok) throw new Error('endpoint ' + r.status);
  const j = await r.json(); if (!j.text) throw new Error('empty'); return j.text;
}
async function viaPollinationsPost(system, user) {
  const ctrl = new AbortController();
  const r = await withTimeout(fetch('https://text.pollinations.ai/openai', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: ctrl.signal,
    body: JSON.stringify({ model: 'openai', referrer: CONFIG.POLLINATIONS_REFERRER, messages: [{ role: 'system', content: system }, { role: 'user', content: user }] }),
  }), 60000, ctrl);
  if (!r.ok) throw new Error('pollinations ' + r.status);
  const j = await r.json(); const c = j?.choices?.[0]?.message?.content; if (!c) throw new Error('empty'); return c;
}
async function viaPollinationsGet(system, user) {
  const ctrl = new AbortController();
  const u = `https://text.pollinations.ai/${encodeURIComponent(user)}?model=openai&referrer=${encodeURIComponent(CONFIG.POLLINATIONS_REFERRER)}&system=${encodeURIComponent(system)}`;
  const r = await withTimeout(fetch(u, { signal: ctrl.signal }), 60000, ctrl);
  if (!r.ok) throw new Error('pollinations get ' + r.status);
  return await r.text();
}
export async function aiText(system, user) {
  for (const f of [viaEndpoint, viaPollinationsPost, viaPollinationsGet]) {
    try { const t = await f(system, user); if (t && t.trim()) return t; } catch (e) { console.warn('[ai]', f.name, e.message); }
  }
  return null;
}
export function parseJSON(text) {
  if (!text) return null;
  const s = text.indexOf('{'), e = text.lastIndexOf('}');
  if (s < 0 || e <= s) return null;
  try { return JSON.parse(text.slice(s, e + 1)); } catch { return null; }
}

const LANG_FULL = { it: 'Italian', en: 'English', fr: 'French', es: 'Spanish', de: 'German', pt: 'Portuguese' };
export async function aiStory(summary, lang) {
  const system = 'You write original character material for tabletop fantasy role-playing games. Never use names, places, gods or characters from published settings or real people. Keep content suitable for teenagers. Reply with one valid JSON object and nothing else.';
  const user = `Create the personality, appearance and backstory for this playable character.
Character: ${JSON.stringify(summary)}
Write every text value in ${LANG_FULL[lang] || 'English'}, except "portrait_prompt", which must be in English.
Return JSON with exactly these keys:
{"name": "keep the given name or improve it, same culture", "age": "number with unit", "height": "with unit ${lang === 'en' ? '(feet and inches)' : '(metres)'}", "weight": "with unit ${lang === 'en' ? '(pounds)' : '(kilograms)'}", "eyes": "", "skin": "", "hair": "",
"appearance": "2-3 sentences on look, clothing and distinctive marks",
"traits": ["personality trait", "personality trait"], "ideal": "one sentence", "bond": "one sentence", "flaw": "one sentence",
"backstory": "160-220 words that explain how the background, class and level fit together, in 2-3 paragraphs",
"allies": "1-3 allies or organizations with one line each", "symbol": "name of the organization's symbol or emblem",
"treasure": "1-3 personal keepsakes or treasures fitting the level",
"portrait_prompt": "max 45 words: physical description for a painted fantasy portrait: race, gender, age, face, hair, clothing, gear, mood"}
Make the ideal fit the alignment, and the flaw a real weakness that creates interesting play.`;
  const text = await aiText(system, user);
  return parseJSON(text);
}

export async function aiTranslate(text, lang) {
  const system = 'You translate tabletop role-playing game rules text faithfully and concisely. Keep dice notation and numbers unchanged. Reply with the translation only.';
  return aiText(system, `Translate into ${LANG_FULL[lang] || 'English'}:\n\n${text}`);
}

export function portraitUrl(prompt, seed) {
  const p = `${prompt}, fantasy character portrait, detailed digital painting, soft dramatic lighting, upper body, plain dark background, no text, no watermark`;
  return `https://image.pollinations.ai/prompt/${encodeURIComponent(p)}?width=512&height=640&seed=${seed}&nologo=true&model=flux&referrer=${encodeURIComponent(CONFIG.POLLINATIONS_REFERRER)}`;
}
