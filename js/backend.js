// GRAVITON · backend adapter.
// Offline mode: everything in localStorage. Online mode: Supabase (see supabase/schema.sql).
window.Backend = (() => {
  const cfg = window.GRAVITON_CONFIG || {};
  const sb = (cfg.SUPABASE_URL && cfg.SUPABASE_ANON_KEY && window.supabase)
    ? window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY) : null;
  const ls = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  };
  const uuid = () => (crypto.randomUUID ? crypto.randomUUID() :
    'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => { const r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16); }));
  let playerId = ls.get('graviton:player', null);
  if (!playerId) { playerId = uuid(); ls.set('graviton:player', playerId); }
  let user = null; const listeners = [];
  const redirect = () => location.origin + location.pathname;

  // Turn a list of daily results into histogram bins of width 5.
  const toBins = rows => {
    const bins = {}; let lost = 0;
    rows.forEach(r => { if (!r.won) lost++; else { const b = Math.min(19, Math.floor(r.score / 5)) * 5; bins[b] = (bins[b] || 0) + 1; } });
    return { bins: Object.entries(bins).map(([b, n]) => ({ bucket: +b, n })), lost };
  };

  return {
    online: !!sb,
    playerId,
    get user() { return user; },
    onAuth(f) { listeners.push(f); },
    async init() {
      if (!sb) return;
      const { data } = await sb.auth.getSession();
      user = data.session ? data.session.user : null;
      sb.auth.onAuthStateChange((_e, s) => { user = s ? s.user : null; listeners.forEach(f => f(user)); });
    },
    async signInEmail(email) {
      const { error } = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: redirect() } });
      if (error) throw error;
    },
    async signInGoogle() {
      const { error } = await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: redirect() } });
      if (error) throw error;
    },
    async signOut() { if (sb) await sb.auth.signOut(); },

    async submitScore(row) {
      const local = ls.get('graviton:scores', []);
      if (!local.some(r => r.puzzle_no === row.puzzle_no)) { local.push(row); ls.set('graviton:scores', local); }
      if (!sb) return;
      const { error } = await sb.from('scores').insert({ ...row, player_id: playerId, user_id: user ? user.id : null });
      if (error && error.code !== '23505') console.warn('score not saved', error); // 23505 = already submitted
    },
    // Returns {source:'global'|'local', bins:[{bucket,n}], lost}
    async distribution(puzzleNo) {
      if (sb) {
        const { data, error } = await sb.rpc('score_histogram', { p_no: puzzleNo });
        if (!error && data) {
          const lostRow = data.find(r => r.bucket < 0);
          return { source: 'global', bins: data.filter(r => r.bucket >= 0).map(r => ({ bucket: r.bucket, n: Number(r.n) })), lost: lostRow ? Number(lostRow.n) : 0 };
        }
        console.warn('histogram unavailable, using local data', error);
      }
      return { source: 'local', ...toBins(ls.get('graviton:scores', [])) };
    },
    async loadProfile() {
      if (!sb || !user) return null;
      const { data, error } = await sb.from('profiles').select('callsign, mass, data').eq('id', user.id).maybeSingle();
      if (error) { console.warn(error); return null; }
      return data;
    },
    async saveProfile(callsign, P) {
      if (!sb || !user) return;
      const { error } = await sb.from('profiles').upsert({ id: user.id, callsign, mass: P.mass, data: P, updated_at: new Date().toISOString() });
      if (error) console.warn('profile not saved', error);
    },
    async leaderboard() {
      if (!sb) return null;
      const { data, error } = await sb.rpc('top_pilots', { p_limit: 50 });
      if (error) { console.warn(error); return null; }
      return data;
    },
    async feedback(obj) {
      const local = ls.get('graviton:feedback', []); local.push(obj); ls.set('graviton:feedback', local);
      if (!sb) return;
      const { error } = await sb.from('feedback').insert({
        player_id: playerId, kind: obj.kind, word: obj.word || null, puzzle_no: obj.puzzle_no || null,
        direction: obj.direction || null, message: (obj.message || '').slice(0, 2000),
      });
      if (error) console.warn('feedback not sent', error);
    },
  };
})();
