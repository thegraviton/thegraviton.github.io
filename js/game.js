// GRAVITON · game engine
(() => {
const CFG = window.GRAVITON_CONFIG;
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[_\s]+/g, ' ').trim();
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
};
const toast = t => { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toast._t); toast._t = setTimeout(() => el.classList.remove('on'), 2400); };
const pick = (arr, seed) => arr[Math.abs(seed) % arr.length];
const fmtTime = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

// ───────── Vocabulary
const V = new Map();
(() => {
  let cur = null;
  VOCAB_CLUSTERS.split('\n').forEach(line => {
    line = line.trim(); if (!line) return;
    if (line[0] === '@') { const [t, d] = line.slice(1).split('|'); cur = { tags: t.split(','), d: [...d].map(Number) }; return; }
    line.split(/\s+/).forEach(tok => {
      const [raw, d] = tok.split(':'); const ov = d && /^\d{5}$/.test(d) ? [...d].map(Number) : null;
      const w = raw.replace(/_/g, ' '), k = norm(w), e = V.get(k);
      if (e) { cur.tags.forEach(t => e.tags.add(t)); if (ov && !e.explicit) { e.d = ov; e.explicit = true; } }
      else V.set(k, { w, tags: new Set(cur.tags), d: ov || cur.d.slice(), explicit: !!ov });
    });
  });
})();
const DIMS = [['bigger', 'smaller', 'size'], ['older', 'newer', 'age'], ['more abstract', 'more concrete', 'abstraction'], ['faster', 'slower', 'speed'], ['more everyday', 'rarer', 'everydayness']];

// ───────── Puzzles
const toPuzzle = (p, special) => ({ ...p, special, a: p.a || [], near: p.n.split(/\s+/).map(w => w.replace(/_/g, ' ')),
  body: { name: p.b[0], type: p.b[1], dist: p.b[2], fact: p.b[3], pun: p.b[4], kind: p.b[5], color: p.b[6] } });
const REGULAR = PUZZLES.map(p => toPuzzle(p, null));
const SPECIAL = Object.fromEntries(Object.entries(SPECIALS).map(([md, p]) => [md, toPuzzle(p, p.label)]));
const ALL = [...REGULAR, ...Object.values(SPECIAL)];
const byKey = Object.fromEntries(ALL.map(p => [p.t, p]));

const rankCache = {};
function ranking(p) {
  if (rankCache[p.t]) return rankCache[p.t];
  const tk = norm(p.t), T = V.get(tk);
  if (!T) throw new Error('Target missing from vocabulary: ' + p.t);
  const nearKeys = p.near.map(norm);
  p.near.forEach((w, i) => { if (!V.has(nearKeys[i])) { console.warn(`[${p.t}] near word missing from vocab: ${w}`); V.set(nearKeys[i], { w, tags: new Set(T.tags), d: T.d.slice() }); } });
  // The target's "field": its own tags (weight 3) plus the tags of its near words (weight 1 each),
  // so words that share the neighbourhood's themes rank closer even if they aren't hand-picked.
  const field = new Map(); const addF = (tags, w) => tags.forEach(t => field.set(t, (field.get(t) || 0) + w));
  addF(T.tags, 3); nearKeys.forEach(k => addF(V.get(k).tags, 1));
  const fNorm = Math.sqrt([...field.values()].reduce((s, v) => s + v * v, 0));
  const sim = e => {
    let dot = 0; e.tags.forEach(t => { dot += field.get(t) || 0; });
    const jac = dot / (fNorm * Math.sqrt(e.tags.size)); // cosine similarity to the field
    const dd = Math.sqrt(e.d.reduce((s, v, i) => s + (v - T.d[i]) ** 2, 0)) / Math.sqrt(5 * 81);
    return jac * 0.72 + (1 - dd) * 0.28;
  };
  const rest = [...V.keys()].filter(k => k !== tk && !nearKeys.includes(k)).map(k => [k, sim(V.get(k))]).sort((a, b) => b[1] - a[1]).map(x => x[0]);
  const map = new Map(); [tk, ...nearKeys, ...rest].forEach((k, i) => map.set(k, i + 1));
  return rankCache[p.t] = { map, total: map.size };
}
function lookup(raw) {
  const k = norm(raw); if (V.has(k)) return k;
  const tries = [k.replace(/ies$/, 'y'), k.replace(/ves$/, 'f'), k.replace(/es$/, ''), k.replace(/s$/, ''), k.replace(/ /g, ''), k.replace(/-/g, ' ')];
  return tries.find(t => t !== k && V.has(t)) || null;
}
const ZONES = [[1, '💥 Impact', '#ffd166', '💥'], [10, 'Orbital Capture', '#ff8a3d', '🌕'], [30, 'Stable Orbit', '#c77dff', '🌔'], [100, 'High Orbit', '#7c5cff', '🌓'], [300, 'Drift', '#4a6cd0', '🌒'], [1e9, 'Deep Space', '#3a4170', '🌑']];
const zone = r => ZONES.find(z => r <= z[0]);
function vectors(tk, gk) {
  const T = V.get(tk).d, G = V.get(gk).d;
  return DIMS.map((lab, i) => {
    const d = T[i] - G[i], a = Math.abs(d);
    if (a <= 1) return { c: 'eq', t: `≈ similar ${lab[2]}` };
    const n = a <= 3 ? 1 : a <= 6 ? 2 : 3, up = d > 0;
    return { c: up ? 'up' : 'down', n: a, t: `${n > 1 ? (n > 2 ? 'way ' : 'much ') : ''}${up ? lab[0] : lab[1]}`.replace(/^(much|way) more /, '$1 more ') };
  });
}

// ───────── Calendar & daily schedule
const params = new URLSearchParams(location.search);
const parseDate = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const FAKE_TODAY = params.get('date') ? parseDate(params.get('date')) : null; // ?date=2026-08-12 previews a day
const now = () => FAKE_TODAY ? new Date(FAKE_TODAY.getTime() + (Date.now() % 864e5)) : new Date();
const LAUNCH = parseDate(CFG.LAUNCH_DATE);
const dayStart = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const todayNo = () => Math.max(1, Math.floor((dayStart(now()) - LAUNCH) / 864e5 + 0.5) + 1);
const dateOf = no => new Date(LAUNCH.getFullYear(), LAUNCH.getMonth(), LAUNCH.getDate() + no - 1);
const mmdd = d => `${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const fmtDate = d => d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
const daySeed = no => (no * 2654435761) >>> 0;

// Rules: weekday sets difficulty (Mon–Tue easy, Wed–Fri medium, Sat–Sun hard), each tier is a
// shuffled deck dealt without repeats, the same category never runs two days in a row, nothing
// repeats within ~10 days even across decks, and special dates override the deck.
function mulberry32(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const TIER_BY_DOW = ['hard', 'easy', 'easy', 'medium', 'medium', 'medium', 'hard'];
const tierOf = p => p.d <= 2 ? 'easy' : p.d <= 5 ? 'medium' : 'hard';
const POOL = { easy: [], medium: [], hard: [] }; REGULAR.forEach(p => POOL[tierOf(p)].push(p));
const sched = []; const S = { rng: mulberry32(CFG.SEED || 1), decks: { easy: [], medium: [], hard: [] }, lastCat: null, recent: [] };
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(S.rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function dayInfo(no) {
  while (sched.length < no) {
    const n = sched.length + 1, date = dateOf(n), md = mmdd(date);
    let p = SPECIAL[md];
    if (!p) {
      const tier = TIER_BY_DOW[date.getDay()];
      if (!S.decks[tier].length) S.decks[tier] = shuffle(POOL[tier]);
      const deck = S.decks[tier];
      let i = deck.findIndex(q => q.c !== S.lastCat && !S.recent.includes(q.t));
      if (i < 0) i = deck.findIndex(q => !S.recent.includes(q.t));
      if (i < 0) i = 0;
      p = deck.splice(i, 1)[0];
    }
    S.recent.push(p.t); if (S.recent.length > 10) S.recent.shift(); S.lastCat = p.c;
    sched.push({ p, shower: SHOWERS[md] || null, date });
  }
  return sched[no - 1];
}

// ───────── Scoring
const FUEL_SCORE = [0, 100, 100, 94, 86, 77, 66, 54, 40];
const timePenalty = secs => Math.min(30, Math.max(0, secs - 45) / 6); // first 45 s are free, then −1 per 6 s (max −30)
const computeScore = (used, secs) => Math.max(5, Math.round((FUEL_SCORE[Math.min(used, 8)] || 40) - timePenalty(secs)));
function habitat(score, helps) {
  if (score >= 90) return ['🌍', 'Garden World', 'Goldilocks would approve: air, water and sunshine just right.'];
  if (score >= 70) return ['🌊', 'Ocean World', 'Plenty of water, not much land. Bring a boat.'];
  if (score >= 40) return ['🏜️', 'Desert World', 'Harsh, but life finds a way.'];
  if (score > 0) return helps ? ['🔥', 'Inferno World', 'You flew too close to the star.'] : ['🧊', 'Ice Rock', 'Too far from the star. Everything freezes.'];
  return ['🛰️', 'Lost in the Drift', 'Out of fuel. Floating until the next Big Bang.'];
}

// ───────── Profiles
const blank = () => ({ v: 3, mass: 0, streak: 0, best: 0, lastDay: 0, assists: 0, history: {}, atlas: [], feedback: [] });
let meta = store.get('graviton:meta', { active: 'guest', profiles: { guest: { name: 'Guest', guest: true } }, seenHelp: false });
let P = store.get('graviton:p:' + meta.active, blank());
let syncT = null;
function saveP() {
  store.set('graviton:p:' + meta.active, P);
  if (Backend.online && Backend.user && meta.active === 'u:' + Backend.user.id) {
    clearTimeout(syncT); syncT = setTimeout(() => Backend.saveProfile(meta.profiles[meta.active].name, P), 1500);
  }
}
const saveMeta = () => store.set('graviton:meta', meta);
const level = m => { let i = 0; LEVELS.forEach((l, j) => { if (m >= l[1]) i = j; }); return i; };
function mergeProfiles(a, b) { // keep the richer profile, add the other's missing days
  const [base, other] = a.mass >= b.mass ? [a, b] : [b, a]; const out = JSON.parse(JSON.stringify(base));
  Object.entries(other.history || {}).forEach(([no, h]) => { if (!out.history[no]) { out.history[no] = h; if (h.counted) out.mass += h.gain || 0; } });
  (other.atlas || []).forEach(t => { if (!out.atlas.includes(t)) out.atlas.push(t); });
  out.best = Math.max(out.best || 0, other.best || 0); return out;
}

// ───────── Game state
let G = null, eclipse = false, mode = 'daily';
function newGame(no, m, key) {
  const info = m === 'free' ? null : dayInfo(no);
  const p = key ? byKey[key] : info.p;
  const saved = m === 'daily' ? P.history[no] && P.history[no].state : null;
  if (saved && byKey[saved.key]) { G = saved; G.mode = 'daily'; if (G.running) G.startedAt = Date.now(); return; }
  G = { mode: m, no, key: p.t, guesses: [], fuel: 8, used: 0, helps: { scan: false, probe: false }, done: false, won: false, eclipse,
    ms: 0, running: false, startedAt: null, special: m === 'free' ? null : p.special, shower: m === 'daily' && info.shower ? info.shower : null };
}
const puzzle = () => byKey[G.key];
const elapsed = () => G.ms + (G.running && G.startedAt ? Date.now() - G.startedAt : 0);
function startClock() { if (!G.done && !G.running) { G.running = true; G.startedAt = Date.now(); } }
function stopClock() { if (G.running) { G.ms = elapsed(); G.running = false; G.startedAt = null; } }
document.addEventListener('visibilitychange', () => {
  if (!G || !G.running) return;
  if (document.hidden) { G.ms = elapsed(); G.startedAt = null; } else G.startedAt = Date.now();
});
function persist() {
  if (G.mode !== 'daily') return;
  const snap = { ...G, ms: elapsed(), startedAt: null };
  P.history[G.no] = Object.assign(P.history[G.no] || {}, { state: snap }); saveP();
}

// ───────── Rendering
function bodyBg(kind, c) {
  const dark = `color-mix(in srgb, ${c} 35%, #000)`, lite = `color-mix(in srgb, ${c} 45%, #fff)`, space = 'radial-gradient(circle, #0d0a26, #03020a)';
  return ({
    star: `radial-gradient(circle at 45% 42%, #fff 0, ${c} 34%, ${dark} 80%)`,
    planet: `radial-gradient(circle at 34% 30%, ${lite}, ${c} 42%, ${dark} 85%)`,
    moon: `radial-gradient(circle at 30% 30%, #ffffff22 0 8%, transparent 9%), radial-gradient(circle at 62% 64%, #00000033 0 10%, transparent 11%), radial-gradient(circle at 34% 30%, ${lite}, ${c} 45%, ${dark} 88%)`,
    ringed: `linear-gradient(162deg, transparent 44%, ${c}cc 46%, transparent 48.5%, transparent 50.5%, ${lite} 52%, transparent 54%), radial-gradient(circle at 34% 30%, ${lite}, ${c} 42%, ${dark} 85%)`,
    blackhole: `radial-gradient(circle, #000 0 28%, #fff 31%, ${c} 36%, ${dark} 52%, #03020a 70%)`,
    galaxy: `radial-gradient(ellipse 62% 20% at 50% 50%, #fff 0, ${c} 30%, transparent 70%), radial-gradient(circle, ${c}33, transparent 60%), ${space}`,
    nebula: `radial-gradient(circle at 34% 40%, ${c}dd 0, transparent 42%), radial-gradient(circle at 66% 62%, color-mix(in srgb, ${c} 55%, #7c5cff) 0, transparent 46%), radial-gradient(circle at 50% 50%, #fff 0 3%, transparent 4%), ${space}`,
    pulsar: `radial-gradient(circle, #fff 0 7%, ${c} 15%, transparent 30%), conic-gradient(from 35deg, transparent 0 14deg, ${c}aa 18deg, transparent 22deg 194deg, ${c}aa 198deg, transparent 202deg), ${space}`,
    void: `radial-gradient(circle, #000 0 42%, #0d0a1f 58%, ${c} 80%, #050310)`,
    double: `radial-gradient(circle at 34% 50%, #ffe7a3 0 13%, transparent 15%), radial-gradient(circle at 68% 50%, #a8d4ff 0 9%, transparent 11%), ${space}`,
    wave: `radial-gradient(circle, #fff 0 5%, transparent 6%), repeating-radial-gradient(circle, #0a0820 0 6px, ${c} 7px 8px, #0a0820 9px 14px)`,
  })[kind] || `radial-gradient(circle, ${c}, ${dark})`;
}
function renderEvent() {
  const el = $('#eventBanner'), bits = [];
  if (G.special) bits.push(`🎉 <b>${esc(G.special)}</b> special mission — rare Atlas card and <b>×1.5 mass</b>.`);
  if (G.shower) bits.push(`☄️ <b>${esc(G.shower[0])} meteor shower</b> tonight — debris from ${esc(G.shower[1])}. Make a wish: <b>×2 mass</b> today.`);
  el.innerHTML = bits.join('<br>'); el.classList.toggle('on', bits.length > 0);
}
function renderGame() {
  const p = puzzle();
  $('#mTitle').textContent = G.mode === 'daily' ? `Mission #${G.no}` : G.mode === 'wormhole' ? `Past mission #${G.no}` : 'Practice';
  $('#mDate').textContent = G.mode === 'free' ? 'Doesn\'t count for your streak' : fmtDate(dateOf(G.no));
  $$('.modes [data-mode]').forEach(b => b.classList.toggle('on', b.dataset.mode === G.mode));
  $('#eclipseBtn').textContent = '🌘 Hard mode: ' + (G.eclipse ? 'on' : 'off'); $('#eclipseBtn').classList.toggle('on', G.eclipse);
  // Clues simply appear: clue 1 always, clue 2 after guess 3, clue 3 after guess 6 (none in hard mode).
  const n = G.guesses.length, unlocked = G.eclipse && !G.done ? 1 : n >= 6 || G.done ? 3 : n >= 3 ? 2 : 1;
  const h = p.h.slice(0, unlocked).map((t, i) => `<div class="hint ${i > 0 ? 'intel' : ''} ${i === unlocked - 1 && i > 0 && G.freshClue ? 'new' : ''}"><small>Clue ${i + 1}</small>${esc(t)}</div>`);
  if (G.helps.scan || G.done) h.push(`<div class="hint intel"><small>Category</small>${esc(p.c)}</div>`);
  if (G.helps.probe || G.done) h.push(`<div class="hint intel"><small>Length</small>${G.done ? `“${p.t.toUpperCase()}” · ` : ''}${p.t.replace(/ /g, '').length} letters${p.t.includes(' ') ? ' (two words)' : ''}</div>`);
  $('#hints').innerHTML = h.join(''); G.freshClue = false;
  let cells = ''; for (let i = 0; i < 8; i++) cells += `<span class="cell ${i >= G.fuel ? 'empty' : ''}"></span>`;
  $('#fuelCells').innerHTML = cells; $('#fuelTxt').textContent = G.done ? '' : `${G.fuel} guess${G.fuel === 1 ? '' : 'es'} left`;
  document.body.classList.toggle('horizon', !G.done && G.fuel === 1);
  $('#guessIn').disabled = $('#launchBtn').disabled = G.done;
  const hb = $('#hintBtn'), next = !G.helps.scan ? ['category', 2] : !G.helps.probe ? ['word length', 3] : null;
  hb.style.display = G.done ? 'none' : '';
  hb.textContent = next ? `💡 Hint: ${next[0]} (costs ${next[1]} guesses)` : '💡 No hints left';
  hb.disabled = !next || G.fuel <= next[1];
  $('#resultBtn').style.display = G.done ? '' : 'none';
  const last = G.guesses[G.guesses.length - 1], R = ranking(p);
  $('#guesses').innerHTML = [...G.guesses].sort((a, b) => a.rank - b.rank).map(g => {
    const z = zone(g.rank), pct = Math.max(4, 100 - Math.log(g.rank) / Math.log(R.total) * 100);
    // Scale hints only on the latest guess, and only the two that differ most.
    const tips = (g === last && !G.eclipse && g.rank > 1 && !G.done) ? vectors(norm(p.t), g.key).filter(v => v.c !== 'eq').sort((a, b) => b.n - a.n).slice(0, 2) : [];
    const comp = tips.length ? `<div class="compass">The answer is ${tips.map(v => `<b>${v.t}</b>`).join(' and ')} than “${esc(g.w)}”.</div>` : '';
    return `<div class="g ${g === last ? 'last' : ''}"><div class="bar" style="width:${pct}%;background:${z[2]}"></div>
      <div class="row"><span class="w">${esc(g.w)}</span><span><span class="zone">${z[1]}</span> · <span class="dist mono">${g.rank === 1 ? '0' : g.rank.toLocaleString('en')}</span></span></div>${comp}</div>`;
  }).join('');
  $('#otRight').textContent = G.done ? (G.won ? '💥 ' + p.body.name : 'Signal lost') : `${n} guess${n === 1 ? '' : 'es'}`;
  $('#otLeft').textContent = G.done ? p.body.type : 'Hidden body';
  $('#fbMission').value = G.mode === 'free' ? 'Practice' : `#${G.no}`;
  renderEvent(); renderClock();
}
const renderClock = () => { $('#timer').textContent = '⏱ ' + fmtTime(elapsed() / 1000); };
const say = t => { $('#msg').textContent = t; };

// ───────── Playing
function spend(n) { G.fuel -= n; G.used += n; }
function launch(raw) {
  if (G.done || !raw.trim()) return;
  startClock();
  const p = puzzle(), tk = norm(p.t), rk = norm(raw);
  const key = (rk === tk || p.a.map(norm).includes(rk)) ? tk : lookup(raw);
  const seed = daySeed(G.no) + G.guesses.length;
  if (!key) { say(pick(PUNS.unknown, seed).replace('%', raw.trim())); return; }
  if (G.guesses.some(g => g.key === key)) { say(pick(PUNS.dup, seed)); return; }
  const rank = ranking(p).map.get(key);
  spend(1); G.guesses.push({ key, w: V.get(key).w, rank }); addTrail(rank);
  if (rank === 1) { finish(true); return; }
  const z = zone(rank), tele = (G.guesses.length === 3 || G.guesses.length === 6) && !G.eclipse;
  G.freshClue = tele;
  say(`${z[1]} · distance ${rank.toLocaleString('en')}.` + (tele ? ' 💡 New clue!' : G.fuel === 2 ? ' ' + pick(PUNS.low, seed) : ''));
  if (G.fuel <= 0) { finish(false); return; }
  persist(); renderGame();
}
function finish(won) {
  stopClock();
  G.done = true; G.won = won; G.secs = Math.round(G.ms / 1000);
  G.score = won ? computeScore(G.used, G.secs) : 0;
  let mult = (G.eclipse ? 1.25 : 1) * (G.special ? 1.5 : 1) * (G.shower ? 2 : 1);
  if (G.mode !== 'daily') mult *= 0.1;
  G.gain = Math.round(G.score * mult);
  const p = puzzle();
  if (G.mode === 'daily' && !(P.history[G.no] && P.history[G.no].counted)) {
    const gap = G.no - P.lastDay; G.assistUsed = false;
    if (P.lastDay === 0 || gap === 1) P.streak++;
    else if (gap === 2 && P.assists > 0) { P.assists--; P.streak++; G.assistUsed = true; }
    else if (gap > 1) P.streak = 1;
    if (P.streak > 0 && P.streak % 7 === 0) P.assists++;
    P.best = Math.max(P.best, P.streak); P.lastDay = G.no; P.mass += G.gain;
    P.history[G.no] = { counted: true, score: G.score, won, used: G.used, secs: G.secs, gain: G.gain, state: { ...G } };
    Backend.submitScore({ puzzle_no: G.no, puzzle_key: p.t, score: G.score, fuel_used: G.used, seconds: G.secs, won, eclipse: G.eclipse });
  } else if (G.mode !== 'daily') P.mass += G.gain;
  if (won && !P.atlas.includes(p.t)) P.atlas.push(p.t);
  persist(); saveP(); renderGame();
  say(won ? `💥 Impact! You've landed on ${p.body.name}.` : `Out of fuel. The concept was “${p.t}”.`);
  setTimeout(openResult, won ? 900 : 600);
}
function shareText() {
  const [e] = habitat(G.score, G.helps.scan || G.helps.probe);
  const head = G.mode === 'daily' ? `#${G.no}` : G.mode === 'wormhole' ? `#${G.no} (archive)` : '(free orbit)';
  const flags = (G.special ? ' 🎉' : '') + (G.shower ? ' ☄️' : '') + (G.eclipse ? ' 🌘' : '');
  return `GRAVITON ${head}${flags} · ${e} Habitability ${G.score}%\n${G.guesses.map(g => zone(g.rank)[3]).join('')}${G.won ? '' : '🛰️'}  ⛽ ${G.fuel} left · ⏱ ${fmtTime(G.secs || 0)}\n${pick(PUNS.taglines, daySeed(G.no))}${CFG.SITE_URL ? '\n' + CFG.SITE_URL : ''}`;
}
function openResult() {
  const p = puzzle(), B = p.body, [e, hn, hd] = habitat(G.score, G.helps.scan || G.helps.probe);
  const lv = level(P.mass), L = LEVELS[lv], next = LEVELS[lv + 1];
  const head = G.won ? pick(PUNS.win[G.score >= 90 ? 0 : G.score >= 70 ? 1 : G.score >= 40 ? 2 : 3], daySeed(G.no)) : pick(PUNS.lose, daySeed(G.no));
  const pen = Math.round(timePenalty(G.secs || 0));
  $('#resultBody').innerHTML = `
    <div class="result-hero">
      <div class="mono" style="color:var(--muted);font-size:12px;letter-spacing:.15em">${G.won ? 'LANDING CONFIRMED' : 'MISSION FAILED'}</div>
      <h3 style="color:var(--accent);margin-top:6px">${esc(head)}</h3>
      <div class="body-visual" style="background:${bodyBg(B.kind, B.color)};box-shadow:0 0 50px ${B.color}"></div>
      <h3>${esc(B.name)}</h3>
      <div style="color:var(--muted);font-size:13px">${esc(B.type)} · ${esc(B.dist)}</div>
      <p style="font-style:italic;color:var(--accent);margin:10px 0 4px">“${esc(B.pun)}”</p>
      <p style="font-size:14px;text-align:left">${esc(B.fact)}</p>
      <p style="margin:6px 0">The concept was <b style="text-transform:uppercase;letter-spacing:.1em">${esc(p.t)}</b></p>
    </div>
    <div class="habit"><span class="e">${e}</span><div><b>${hn} · ${G.score}%</b><div style="font-size:13px;color:var(--muted)">${hd}</div>
      ${G.won ? `<div class="score-break">${FUEL_SCORE[Math.min(G.used, 8)]} for ${G.used} guess${G.used === 1 ? '' : 'es'} · ${pen ? `−${pen} for ${fmtTime(G.secs)}` : `no time penalty (${fmtTime(G.secs)})`}</div>` : ''}</div></div>
    <div class="bell" id="bell"><h4>Today's pilots</h4><div class="sub">Plotting the curve…</div></div>
    <div style="display:flex;justify-content:space-between;font-size:14px;margin:6px 0;gap:8px;flex-wrap:wrap">
      <span>+${G.gain} mass${G.mode !== 'daily' ? ' (practice ×0.1)' : ''}${G.eclipse ? ' · 🌘×1.25' : ''}${G.special ? ' · 🎉×1.5' : ''}${G.shower ? ' · ☄️×2' : ''}</span>
      <span>${G.mode === 'daily' ? '🔁 Orbits in a row: ' + P.streak : ''}</span></div>
    ${G.assistUsed ? '<div class="note">🪐 A <b>gravity assist</b> saved your streak.</div>' : ''}
    <div style="font-size:13px;color:var(--muted)">${L[2]} ${L[0]} · ${P.mass} mass${next ? ` · ${next[1] - P.mass} to ${next[2]} ${next[0]}` : ' · maximum level!'}</div>
    <div class="progress"><i style="width:${next ? Math.min(100, (P.mass - L[1]) / (next[1] - L[1]) * 100) : 100}%"></i></div>
    <div class="share-pre mono" style="margin-top:12px">${esc(shareText())}</div>
    <div style="display:flex;gap:8px;margin-top:10px">
      <button class="btn" id="shareBtn" style="flex:1">Share</button>
      <button class="btn ghost" id="moreBtn" style="flex:1">🛰️ Practice</button>
    </div>
    <div class="countdown">Next mission (Big Bang) in <b class="cd">--:--:--</b></div>
    ${meta.profiles[meta.active].guest ? '<div class="note">👩‍🚀 Playing as a guest. <a href="#" id="toLogin">Get your pilot licence</a> to keep your mass, streak and Atlas on every device.</div>' : ''}`;
  $('#resultModal').classList.add('on'); tick();
  $('#shareBtn').onclick = async () => {
    const t = shareText();
    try { if (navigator.share && matchMedia('(pointer:coarse)').matches) await navigator.share({ text: t }); else { await navigator.clipboard.writeText(t); toast('Copied — now paste it anywhere 🚀'); } }
    catch (e) { toast('Could not share'); }
  };
  $('#moreBtn').onclick = () => { $('#resultModal').classList.remove('on'); setMode('free'); };
  const tl = $('#toLogin'); if (tl) tl.onclick = ev => { ev.preventDefault(); $('#resultModal').classList.remove('on'); openLogin(); };
  loadBell();
}

// ───────── Bell curve of the day's scores
async function loadBell() {
  const el = $('#bell'); if (!el) return;
  if (G.mode === 'free') { el.innerHTML = '<h4>Practice</h4><div class="sub">Practice games aren\'t ranked. The curve is for daily missions.</div>'; return; }
  const d = await Backend.distribution(G.no);
  if (!$('#bell')) return;
  renderBell(el, d, G.score);
}
function renderBell(el, d, mine) {
  const counts = Array(20).fill(0); d.bins.forEach(b => { counts[Math.min(19, Math.floor(b.bucket / 5))] += b.n; });
  const winners = counts.reduce((a, b) => a + b, 0), total = winners + d.lost;
  const W = 480, H = 170, L = 8, Rr = 8, T = 22, Bm = 24, pw = W - L - Rr, ph = H - T - Bm;
  const x = s => L + s / 100 * pw;
  let mean = 0, sd = 0;
  counts.forEach((c, i) => { mean += c * (i * 5 + 2.5); }); mean = winners ? mean / winners : 0;
  counts.forEach((c, i) => { sd += c * ((i * 5 + 2.5) - mean) ** 2; }); sd = winners > 1 ? Math.sqrt(sd / (winners - 1)) : 0;
  sd = Math.max(sd, 4);
  const pdf = s => Math.exp(-0.5 * ((s - mean) / sd) ** 2) / (sd * Math.sqrt(2 * Math.PI));
  const curveMax = winners * 5 * pdf(mean);
  const maxY = Math.max(1, ...counts, winners >= 3 ? curveMax : 0);
  const y = v => T + ph - v / maxY * ph;
  const bw = pw / 20;
  const bars = counts.map((c, i) => c ? `<path class="bar" data-i="${i}" d="M${L + i * bw + 1},${y(0)} V${y(c) + 3} q0,-3 3,-3 h${bw - 8} q3,0 3,3 V${y(0)} Z" fill="#7c5cff" fill-opacity="${i * 5 <= mine && mine < i * 5 + 5 ? .85 : .4}"/>
    <rect data-i="${i}" class="hit" x="${L + i * bw}" y="${T}" width="${bw}" height="${ph}" fill="transparent"/>` : '').join('');
  let curve = '', area = '';
  if (winners >= 3) {
    const pts = []; for (let s = 0; s <= 100; s += 1) pts.push([x(s), y(winners * 5 * pdf(s))]);
    curve = `<path d="M${pts.map(p => p.join(',')).join(' L')}" fill="none" stroke="#ffb347" stroke-width="2"/>`;
    if (mine > 0) { const sub = pts.slice(0, Math.round(mine) + 1); area = `<path d="M${x(0)},${y(0)} L${sub.map(p => p.join(',')).join(' L')} L${x(mine)},${y(0)} Z" fill="#ffb347" fill-opacity=".12"/>`; }
  }
  const myBin = Math.min(19, Math.floor(mine / 5));
  const below = d.lost * (mine > 0 ? 1 : 0.5) + counts.slice(0, myBin).reduce((a, b) => a + b, 0) + (mine > 0 ? (counts[myBin] - 1) / 2 : 0);
  const pct = total > 1 ? Math.round(Math.max(0, below) / (total - 1) * 100) : null;
  const ticks = [0, 25, 50, 75, 100].map(s => `<text x="${x(s)}" y="${H - 6}" text-anchor="middle" font-size="11" fill="#9a9fcc">${s}</text>`).join('');
  const marker = `<line x1="${x(mine)}" x2="${x(mine)}" y1="${T - 4}" y2="${y(0)}" stroke="#e8eaff" stroke-width="1.5" stroke-dasharray="3 3"/>
    <text x="${Math.min(W - 40, Math.max(30, x(mine)))}" y="${T - 8}" text-anchor="middle" font-size="12" font-weight="700" fill="#e8eaff">You · ${mine}</text>`;
  const global = d.source === 'global';
  const headline = global
    ? (total < 3 ? `You're one of the first ${total} pilot${total === 1 ? '' : 's'} today` : `You outscored ${pct}% of ${total.toLocaleString('en')} pilots`)
    : 'Your flights so far';
  const sub = global
    ? `Score = fewer guesses + faster time. Mean ${Math.round(mean)} · ${d.lost} lost in the drift${total < 3 ? ' · the curve fills in as more pilots land' : ''}`
    : `Offline mode: the community curve appears once the game is connected online. ${winners} landing${winners === 1 ? '' : 's'} · ${d.lost} lost.`;
  el.innerHTML = `<h4>${headline}</h4><div class="sub">${sub}</div>
    <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Score distribution from 0 to 100. Your score: ${mine}.${pct !== null ? ' Percentile ' + pct + '.' : ''}">
      ${area}${bars}${curve}<line x1="${L}" x2="${W - Rr}" y1="${y(0)}" y2="${y(0)}" stroke="#262b52"/>${ticks}${marker}</svg><div class="tip"></div>`;
  const tip = el.querySelector('.tip');
  el.querySelectorAll('.hit').forEach(r => {
    r.addEventListener('mousemove', ev => { const i = +r.dataset.i, box = el.getBoundingClientRect();
      tip.textContent = `${i * 5}–${i * 5 + 4}: ${counts[i]} pilot${counts[i] === 1 ? '' : 's'}`; tip.style.display = 'block';
      tip.style.left = Math.min(box.width - 120, ev.clientX - box.left + 10) + 'px'; tip.style.top = (ev.clientY - box.top - 30) + 'px'; });
    r.addEventListener('mouseleave', () => { tip.style.display = 'none'; });
  });
}

// ───────── Controls
$('#guessIn').addEventListener('keydown', () => { if (G && !G.done) startClock(); });
$('#guessForm').onsubmit = e => { e.preventDefault(); const v = $('#guessIn').value; $('#guessIn').value = ''; launch(v); };
$('#hintBtn').onclick = () => {
  if (G.done) return; startClock();
  if (!G.helps.scan) { if (G.fuel <= 2) return; spend(2); G.helps.scan = true; say('💡 Category revealed.'); }
  else if (!G.helps.probe) { if (G.fuel <= 3) return; spend(3); G.helps.probe = true; say('💡 Word length revealed.'); }
  persist(); renderGame();
};
$('#resultBtn').onclick = openResult;
$('#eclipseBtn').onclick = () => {
  if (G.guesses.length || G.done) { toast('Turn on hard mode before your first guess'); return; }
  eclipse = !eclipse; G.eclipse = eclipse; persist(); renderGame();
};
function setMode(m) {
  mode = m; $('#wormholePick').style.display = m === 'wormhole' ? '' : 'none';
  const t = todayNo();
  if (m === 'daily') newGame(t, 'daily');
  else if (m === 'free') newGame(t, 'free', pick(REGULAR, Math.floor(Math.random() * 1e6)).t);
  else { renderWormhole(); newGame(Math.max(1, t - 1), 'wormhole'); }
  trails = []; G.guesses.forEach(g => addTrail(g.rank, true)); say(''); renderGame();
}
function renderWormhole() {
  const t = todayNo(); let h = '';
  for (let n = t - 1; n >= Math.max(1, t - 14); n--) { const r = P.history[n]; h += `<button class="btn ghost" data-no="${n}">#${n}${r && r.counted ? (r.won ? ' 💥' : ' 🛰️') : ''}</button>`; }
  $('#wormholePick').innerHTML = h || '<span style="color:var(--muted)">No archive yet — come back tomorrow.</span>';
  $$('#wormholePick [data-no]').forEach(b => b.onclick = () => { newGame(+b.dataset.no, 'wormhole'); trails = []; say(''); renderGame(); });
}
$$('.modes [data-mode]').forEach(b => b.onclick = () => setMode(b.dataset.mode));
$$('[data-v]').forEach(b => b.onclick = () => { show(b.dataset.v); scrollTo(0, 0); });
function show(v) {
  $$('nav [data-v]').forEach(b => b.classList.toggle('on', b.dataset.v === v));
  $$('.view').forEach(s => s.classList.toggle('on', s.id === 'v-' + v));
  ({ atlas: renderAtlas, pilot: renderPilot, rank: renderRank, feedback: renderFb }[v] || (() => {}))();
}
$$('[data-close]').forEach(b => b.onclick = () => b.closest('.modal').classList.remove('on'));
$$('.modal').forEach(m => m.addEventListener('click', e => { if (e.target === m) m.classList.remove('on'); }));
$('#helpBtn').onclick = () => $('#helpModal').classList.add('on');
$('#privacyBtn').onclick = () => $('#privacyModal').classList.add('on');

// ───────── Atlas, Pilot, Constellation, Feedback
function renderAtlas() {
  const list = [...REGULAR, ...Object.values(SPECIAL)];
  $('#atlasLead').textContent = `You've charted ${P.atlas.length} of ${list.length} celestial bodies. Every impact unlocks a card; special days unlock rare ones.`;
  $('#atlasGrid').innerHTML = list.map(p => {
    const B = p.body, got = P.atlas.includes(p.t), rare = p.special ? `<span class="rare">★ ${esc(p.special)}</span>` : '';
    return got ? `<div class="card atlas-card">${rare}<div class="body-visual" style="background:${bodyBg(B.kind, B.color)};box-shadow:0 0 30px ${B.color}"></div><h4>${esc(B.name)}</h4><div class="t">${esc(B.type)}<br>${esc(B.dist)}</div><p>${esc(B.fact)}</p><div class="t">Concept: <b>${esc(p.t)}</b></div></div>`
      : `<div class="card atlas-card locked">${rare}<div class="body-visual"></div><h4>???</h4><div class="t">Uncharted body</div></div>`;
  }).join('');
}
function renderPilot() {
  const prof = meta.profiles[meta.active], lv = level(P.mass), L = LEVELS[lv], next = LEVELS[lv + 1];
  const days = Object.values(P.history).filter(h => h.counted), wins = days.filter(h => h.won);
  const avg = wins.length ? Math.round(wins.reduce((a, h) => a + h.score, 0) / wins.length) : 0;
  $('#pilotCard').innerHTML = `
    <div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap">
      <div style="font-size:64px">${L[2]}</div>
      <div style="flex:1;min-width:220px"><div style="color:var(--muted);font-size:13px">${prof.guest ? 'Guest pilot' : 'Pilot licence'} · ${esc(prof.name)}</div>
        <h2 style="margin:2px 0">${L[0]}</h2>
        <div class="mono" style="font-size:13px">${P.mass} mass ${next ? `· next: ${next[2]} ${next[0]} at ${next[1]}` : ''}</div>
        <div class="progress"><i style="width:${next ? (P.mass - L[1]) / (next[1] - L[1]) * 100 : 100}%"></i></div></div>
    </div>
    <div class="stats">
      <div class="stat"><b>${days.length}</b><span>Daily missions</span></div>
      <div class="stat"><b>${days.length ? Math.round(wins.length / days.length * 100) : 0}%</b><span>Impacts · avg score ${avg}</span></div>
      <div class="stat"><b>🔁 ${P.streak}</b><span>Orbits in a row (best ${P.best})</span></div>
      <div class="stat"><b>🪐 ${P.assists}</b><span>Gravity assists (1 per 7-day streak)</span></div>
    </div>
    <h3>Mass evolution</h3>
    <div class="levels">${LEVELS.map((l, i) => `<span class="${i <= lv ? 'got' : ''}">${l[2]} ${l[0]}</span>`).join('')}</div>
    ${prof.guest ? '' : '<button class="btn ghost" id="logoutBtn" style="margin-top:16px">Sign out</button>'}
    <div class="note">${Backend.online ? 'Your licence syncs across devices.' : 'Offline mode: progress is saved in this browser.'}</div>`;
  const lo = $('#logoutBtn'); if (lo) lo.onclick = signOut;
}
async function renderRank() {
  const card = $('#rankCard'); card.innerHTML = '<div class="sub">Scanning the sky…</div>';
  const rows = Backend.online ? await Backend.leaderboard() : null;
  const list = rows ? rows.map(r => ({ name: r.callsign, mass: r.mass, me: !meta.profiles[meta.active].guest && r.callsign === meta.profiles[meta.active].name }))
    : Object.entries(meta.profiles).map(([id, p]) => { const d = id === meta.active ? P : store.get('graviton:p:' + id, blank()); return { name: p.name, mass: d.mass, me: id === meta.active }; }).sort((a, b) => b.mass - a.mass);
  card.innerHTML = `<table style="width:100%;border-collapse:collapse;font-size:15px">
    <tr style="color:var(--muted);font-size:12px;text-align:left"><th>#</th><th>Pilot</th><th>Body</th><th>Mass</th></tr>
    ${list.map((r, i) => { const l = LEVELS[level(r.mass)]; return `<tr style="border-top:1px solid var(--line);${r.me ? 'color:var(--accent)' : ''}"><td style="padding:8px 0">${i + 1}</td><td>${esc(r.name)}</td><td>${l[2]} ${l[0]}</td><td class="mono">${r.mass}</td></tr>`; }).join('')}</table>
    <div class="note">${rows ? 'Global top 50 pilots by mass.' : 'Offline mode: pilots on this device. Online, this becomes the global leaderboard.'}</div>`;
}
function renderFb() {
  $('#fbCal').style.display = $('#fbType').value === 'calibration' ? '' : 'none';
  $('#fbNote').textContent = Backend.online ? 'Signals go straight to the base team. Calibration signals help us tune word distances.' : 'Offline mode: signals are saved in this browser until the game is connected online.';
  $('#fbList').innerHTML = P.feedback.length ? P.feedback.slice().reverse().map(f => `<div style="border-top:1px solid var(--line);padding:8px 0"><b style="color:var(--text)">${esc(f.kind)}</b> · ${new Date(f.t).toLocaleString('en-GB')}<br>${f.word ? `“${esc(f.word)}” → ${esc(f.direction)} (${esc(f.mission)})<br>` : ''}${esc(f.message)}</div>`).join('') : 'No signals sent yet.';
}
$('#fbType').onchange = renderFb;
$('#fbForm').onsubmit = e => {
  e.preventDefault();
  const kind = $('#fbType').value, message = $('#fbMsg').value.trim(), word = $('#fbWord').value.trim();
  if (!message && !word) { toast('That signal is empty'); return; }
  const f = { kind, message, t: Date.now(), ...(kind === 'calibration' ? { word, direction: $('#fbDir').value, mission: $('#fbMission').value, puzzle_no: G.mode === 'free' ? null : G.no } : {}) };
  P.feedback.push(f); saveP(); Backend.feedback(f);
  $('#fbMsg').value = ''; $('#fbWord').value = ''; renderFb(); toast('📡 Signal transmitted');
};

// ───────── Accounts
function openLogin() {
  const prof = meta.profiles[meta.active];
  if (!prof.guest) {
    $('#loginBody').innerHTML = `<h2 style="margin-top:0">🪪 ${esc(prof.name)}</h2><p style="color:var(--muted)">${esc(prof.mail || '')}</p><button class="btn ghost" id="lgOut" style="width:100%">Sign out</button>`;
    $('#lgOut').onclick = () => { signOut(); $('#loginModal').classList.remove('on'); };
  } else if (Backend.online) {
    $('#loginBody').innerHTML = `
      <h2 style="margin-top:0">🪪 Pilot licence</h2>
      <p style="color:var(--muted)">Keep your mass, streak and Atlas on every device and join the global leaderboard. Your guest progress comes with you.</p>
      <form id="lgForm"><label for="lgName">Callsign</label><input class="f" id="lgName" placeholder="e.g. Nebula_07" maxlength="20" minlength="2" required>
        <label for="lgMail">Email</label><input class="f" id="lgMail" type="email" placeholder="you@example.com" required>
        <button class="btn violet" style="width:100%;margin-top:14px">Email me a magic link</button></form>
      ${CFG.GOOGLE_AUTH ? '<button class="btn ghost" id="lgGoogle" style="width:100%;margin-top:8px">Continue with Google</button>' : ''}`;
    $('#lgForm').onsubmit = async e => {
      e.preventDefault(); store.set('graviton:pendingCallsign', $('#lgName').value.trim());
      try { await Backend.signInEmail($('#lgMail').value.trim()); $('#loginBody').innerHTML = '<h2 style="margin-top:0">📬 Check your inbox</h2><p>We sent you a magic link. Open it on this device to activate your licence.</p>'; }
      catch (err) { toast('Could not send the link: ' + err.message); }
    };
    if ($('#lgGoogle')) $('#lgGoogle').onclick = async () => { const n = prompt('Choose your callsign (2–20 characters):', ''); if (!n) return; store.set('graviton:pendingCallsign', n.trim().slice(0, 20)); try { await Backend.signInGoogle(); } catch (err) { toast(err.message); } };
  } else {
    $('#loginBody').innerHTML = `
      <h2 style="margin-top:0">🪪 Pilot licence</h2>
      <p style="color:var(--muted)">Give your progress a name. Your guest progress moves to the licence.</p>
      <form id="lgForm"><label for="lgName">Callsign</label><input class="f" id="lgName" placeholder="e.g. Nebula_07" maxlength="20" required>
        <button class="btn violet" style="width:100%;margin-top:14px">Issue licence</button></form>
      ${Object.keys(meta.profiles).length > 1 ? `<h4>Licences on this device</h4>${Object.entries(meta.profiles).filter(([, p]) => !p.guest).map(([id, p]) => `<button class="btn ghost" data-sw="${id}" style="margin:3px">${esc(p.name)}</button>`).join('')}` : ''}
      <div class="note">Offline mode: licences live in this browser. Once the game is connected online, licences sync across devices.</div>`;
    $('#lgForm').onsubmit = e => {
      e.preventDefault(); const name = $('#lgName').value.trim(); if (!name) return;
      const id = 'p' + Date.now().toString(36); meta.profiles[id] = { name };
      store.set('graviton:p:' + id, P); store.set('graviton:p:guest', blank());
      switchProfile(id); $('#loginModal').classList.remove('on'); toast(`Welcome aboard, ${name} 🚀`);
    };
    $$('[data-sw]').forEach(b => b.onclick = () => { switchProfile(b.dataset.sw); $('#loginModal').classList.remove('on'); });
  }
  $('#loginModal').classList.add('on');
}
async function onSignedIn(user) {
  const id = 'u:' + user.id; if (meta.active === id) return;
  const cloud = await Backend.loadProfile();
  const guest = store.get('graviton:p:guest', blank());
  const name = (cloud && cloud.callsign) || store.get('graviton:pendingCallsign', null) || (user.email || 'Pilot').split('@')[0].slice(0, 20);
  const merged = cloud && cloud.data && cloud.data.history ? mergeProfiles(cloud.data, guest) : mergeProfiles(store.get('graviton:p:' + id, blank()), guest);
  meta.profiles[id] = { name, mail: user.email };
  store.set('graviton:p:' + id, merged); store.set('graviton:p:guest', blank());
  switchProfile(id); await Backend.saveProfile(name, P); toast(`Welcome aboard, ${name} 🚀`);
}
async function signOut() { if (Backend.online) await Backend.signOut(); switchProfile('guest'); }
function switchProfile(id) {
  meta.active = id; saveMeta(); P = store.get('graviton:p:' + id, blank());
  $('#loginBtn').textContent = meta.profiles[id].guest ? 'Sign in' : '👩‍🚀 ' + meta.profiles[id].name;
  setMode(mode); const v = ($$('nav [data-v].on')[0] || {}).dataset; if (v) show(v.v);
}
$('#loginBtn').onclick = openLogin;

// ───────── Clock, Big Bang countdown
function tick() {
  const n = now(), nx = new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1), s = Math.floor((nx - n) / 1000);
  const t = [s / 3600, (s % 3600) / 60, s % 60].map(v => String(Math.floor(v)).padStart(2, '0')).join(':');
  $$('.cd').forEach(e => e.textContent = t);
  if (G && G.running) renderClock();
  if (G && G.mode === 'daily' && G.no !== todayNo() && !FAKE_TODAY) setMode('daily');
}
setInterval(tick, 1000);

// ───────── Starfield (+ meteors on shower days)
const sc = $('#stars'), sx = sc.getContext('2d'); let stars = [], meteors = [];
function sizeStars() { sc.width = innerWidth * devicePixelRatio; sc.height = innerHeight * devicePixelRatio; stars = Array.from({ length: 220 }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 1.4 + .2, p: Math.random() * 6 })); }
addEventListener('resize', sizeStars); sizeStars();
const oc = $('#orbit'), ox = oc.getContext('2d'); let trails = [];
function addTrail(rank, instant) { trails.push({ rank, a: Math.random() * Math.PI * 2, born: instant ? -1e9 : performance.now() }); }
function radiusFor(rank, R) { const tot = ranking(puzzle()).total; return rank === 1 ? 0 : R * 0.12 + R * 0.84 * Math.log(rank) / Math.log(tot); }
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
function draw(t) {
  const dpr = devicePixelRatio;
  sx.clearRect(0, 0, sc.width, sc.height);
  stars.forEach(s => { sx.globalAlpha = .35 + .35 * Math.sin(t / 900 + s.p); sx.fillStyle = '#fff'; sx.beginPath(); sx.arc(s.x * sc.width, s.y * sc.height, s.r * dpr, 0, 7); sx.fill(); });
  sx.globalAlpha = 1;
  if (G && G.shower && !reduceMotion) {
    if (Math.random() < 0.03) meteors.push({ x: Math.random() * sc.width, y: Math.random() * sc.height * .4, life: 0 });
    meteors = meteors.filter(m => m.life < 1); meteors.forEach(m => {
      m.life += 0.025; const len = 120 * dpr, dx = len * .8, dy = len * .5, px = m.x + m.life * 500 * dpr, py = m.y + m.life * 300 * dpr;
      const g = sx.createLinearGradient(px, py, px - dx, py - dy); g.addColorStop(0, `rgba(255,240,200,${1 - m.life})`); g.addColorStop(1, 'rgba(255,240,200,0)');
      sx.strokeStyle = g; sx.lineWidth = 2 * dpr; sx.beginPath(); sx.moveTo(px, py); sx.lineTo(px - dx, py - dy); sx.stroke();
    });
  }
  const w = oc.clientWidth; if (oc.width !== w * dpr) { oc.width = oc.height = w * dpr; }
  const c = ox; c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, w, w);
  if (!G) { requestAnimationFrame(draw); return; }
  const cx = w / 2, cy = w / 2, R = w / 2 - 18, B = puzzle().body, horizon = document.body.classList.contains('horizon');
  [10, 30, 100, 300].forEach((z, i) => {
    const r = radiusFor(z, R); c.strokeStyle = ZONES[i + 1][2] + '55'; c.setLineDash([3, 6]); c.lineWidth = 1; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.stroke();
    c.setLineDash([]); c.fillStyle = ZONES[i + 1][2] + 'bb'; c.font = '10px JetBrains Mono'; c.fillText(ZONES[i + 1][1], cx + 4, cy - r - 3);
  });
  const pulse = 1 + Math.sin(t / 600) * .06, cr = R * 0.09 * (horizon ? 1.6 + Math.sin(t / 300) * .15 : 1);
  const col = G.done && G.won ? B.color : (horizon ? '#ff5a2a' : '#7c5cff');
  const grd = c.createRadialGradient(cx, cy, 0, cx, cy, cr * 3.2 * pulse);
  grd.addColorStop(0, col + 'ff'); grd.addColorStop(.3, col + '66'); grd.addColorStop(1, col + '00');
  c.fillStyle = grd; c.beginPath(); c.arc(cx, cy, cr * 3.2 * pulse, 0, 7); c.fill();
  c.fillStyle = G.done && G.won ? B.color : '#000'; c.beginPath(); c.arc(cx, cy, cr, 0, 7); c.fill();
  c.strokeStyle = col; c.lineWidth = 1.5; c.beginPath(); c.arc(cx, cy, cr + 2, 0, 7); c.stroke();
  if (!G.done) { c.fillStyle = '#fff'; c.font = 'bold 14px Space Grotesk'; c.textAlign = 'center'; c.fillText('?', cx, cy + 5); c.textAlign = 'left'; }
  const last = G.guesses[G.guesses.length - 1];
  trails.forEach((tr, i) => {
    const g = G.guesses[i]; if (!g) return;
    const target = radiusFor(tr.rank, R), k = Math.min(1, (t - tr.born) / 900), ease = 1 - Math.pow(1 - k, 3);
    const r = R + (target - R) * ease, speed = reduceMotion ? 0 : 0.00035 * Math.pow(R / Math.max(r, R * .12), 1.5); // Kepler-ish
    tr.a += speed * 16; const x = cx + Math.cos(tr.a) * r, y = cy + Math.sin(tr.a) * r, z = zone(tr.rank);
    c.strokeStyle = z[2] + '33'; c.lineWidth = 1; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.stroke();
    c.fillStyle = z[2]; c.shadowColor = z[2]; c.shadowBlur = g === last ? 16 : 6; c.beginPath(); c.arc(x, y, g === last ? 6 : 4.5, 0, 7); c.fill(); c.shadowBlur = 0;
    c.fillStyle = '#e8eaffcc'; c.font = (g === last ? 'bold ' : '') + '11px Space Grotesk'; c.fillText(g.w, x + 8, y + 4);
  });
  requestAnimationFrame(draw);
}

// ───────── Boot
(async () => {
  const tag = pick(PUNS.taglines, daySeed(todayNo())); $('#tagline').textContent = tag;
  $('#footTag').textContent = pick(PUNS.taglines, daySeed(todayNo()) + 1);
  if (CFG.SPONSOR && CFG.SPONSOR.enabled) { $('#sponsor').classList.add('on'); $('#sponsorSlot').innerHTML = CFG.SPONSOR.html; }
  if (CFG.SPONSOR && CFG.SPONSOR.contact) $('#advertise').innerHTML = ` · <a href="${esc(CFG.SPONSOR.contact)}">Advertise here</a>`;
  if (!meta.profiles[meta.active]) meta.active = 'guest';
  try { await Backend.init(); } catch (e) { console.warn('backend init failed', e); }
  Backend.onAuth(u => { if (u) onSignedIn(u); });
  if (Backend.user) await onSignedIn(Backend.user);
  else if (meta.active.startsWith('u:')) meta.active = 'guest';
  switchProfile(meta.active);
  if (!meta.seenHelp) { $('#helpModal').classList.add('on'); meta.seenHelp = true; saveMeta(); }
  tick(); requestAnimationFrame(draw);
})();
window.GRAVITON_DEBUG = { V, ALL, dayInfo, ranking, byKey, todayNo, get G() { return G; } };
})();
