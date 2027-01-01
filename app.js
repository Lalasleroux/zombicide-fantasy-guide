(() => {
  const { products, sections, resolve } = GUIDE;
  const $ = id => document.getElementById(id);
  const byId = Object.fromEntries(products.map(p => [p.id, p]));
  const cores = products.filter(p => p.kind === 'core').map(p => p.id);
  const KEY = 'grimoire-de-table';
  const norm = s => String(s).replace(/<[^>]+>/g, ' ').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/’/g, "'").toLowerCase();

  const state = { base: 'bp', extra: [], mode: 'learn', step: 0, inv: { n: '', q: '', m: '', flip: [] } };
  let guest = null; // invitation reçue, lue dans l'adresse

  const decode = s => { try { return decodeURIComponent(s); } catch { return s; } };
  // L'adresse décrit la partie : #bp+gh+boss (la première boîte est la base).
  // Une invitation ajoute &i, puis n (nom), q (quand, où), m (message) et r (clés des règles, si la liste a été modifiée).
  function parse(text) {
    const [sel, ...rest] = (text || '').replace(/^#/, '').split('&');
    const ids = decode(sel).split(/[+ ]/).filter(i => byId[i]);
    if (!cores.includes(ids[0])) return false;
    state.base = ids[0];
    state.extra = [...new Set(ids.slice(1))].filter(i => i !== ids[0]);
    const f = Object.fromEntries(rest.map(x => { const [k, ...v] = x.split('='); return [k, decode(v.join('='))]; }));
    guest = 'i' in f ? { n: f.n || '', q: f.q || '', m: f.m || '', r: 'r' in f ? f.r.match(/.{4}/g) || [] : null } : null;
    return true;
  }
  const serial = () => [state.base, ...state.extra].join('+');
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify({ sel: serial(), mode: state.mode, inv: state.inv })); } catch { /* stockage indisponible */ }
    history.replaceState(null, '', '#' + serial());
  }

  const box = (p, type, checked) => `<label class="box" style="--c:${p.color}"><input type="${type}" name="${type === 'radio' ? 'base' : 'extra'}" value="${p.id}"${checked ? ' checked' : ''}><span><b>${p.name}</b><small>${p.d}</small></span></label>`;
  function drawBoxes() {
    const on = i => state.extra.includes(i);
    $('cores').innerHTML = cores.map(i => box(byId[i], 'radio', i === state.base)).join('');
    $('extras').innerHTML = products.filter(p => (p.kind === 'core' && p.id !== state.base) || p.kind === 'big').map(p => box(p, 'checkbox', on(p.id))).join('');
    const packs = products.filter(p => p.kind === 'pack');
    $('packs').innerHTML = packs.map(p => box(p, 'checkbox', on(p.id))).join('');
    countPacks();
  }
  function countPacks() {
    const n = state.extra.filter(i => byId[i].kind === 'pack').length;
    $('packCount').textContent = n ? `(${n} choisi${n > 1 ? 's' : ''})` : '';
  }

  const ruleHtml = r => `<section class="rule" style="--c:${byId[r.owner].color}"><h3>${r.t}</h3>${r.added ? `<p class="from">${byId[r.owner].name}</p>` : ''}<ul>${r.b.map(x => `<li>${x}</li>`).join('')}</ul></section>`;
  const rulesHtml = list => `<div class="rules">${list.map(ruleHtml).join('')}</div>`;

  function zombieTable(list, c) {
    const order = c.wd ? 'White Death' : 'Black Plague et Green Horde';
    return `<p class="note">À distance et en magie, les touches éliminent d’abord le rang 1, puis le suivant. Ordre des règles ${order}. À rang égal, les joueurs choisissent.</p>
    <div class="scroll"><table><thead><tr><th scope="col">Zombie</th><th scope="col">Rang</th><th scope="col">Act<span class="l">ions</span><span class="s">.</span></th><th scope="col"><span class="l">Dégâts pour tuer</span><span class="s">Pour tuer</span></th><th scope="col"><span class="l">Blessures infligées</span><span class="s">Inflige</span></th><th scope="col"><span class="l">Points</span><span class="s">Pts</span></th></tr></thead><tbody>
    ${list.map(z => `<tr style="--c:${byId[z.owner].color}"><th scope="row">${z.n}${z.en ? ` <span class="fr">${z.en}</span>` : ''}</th><td>${z.pos}</td><td>${z.a}</td><td>${z.k}</td><td>${z.wo}</td><td>${z.x}</td></tr>`).join('')}</tbody></table></div>`;
  }
  // Rangs 1, 2, 3… sans trou, calculés sur les zombies réellement en jeu
  function withPositions(list) {
    const ranks = [...new Set(list.map(z => z.rank).filter(r => r !== null && r < 99))];
    return list.map(z => ({ ...z, pos: z.rank === null ? 'Non précisé' : z.rank === 99 ? 'Dernier' : ranks.indexOf(z.rank) + 1 }));
  }
  const skillList = list => `<dl class="skills">${list.map(s => `<div><dt>${s.n}${s.n.endsWith('*') && data.c.wd ? ` <span class="fr">${s.en}</span>` : ''}</dt><dd>${s.d}</dd></div>`).join('')}</dl>`;

  let data, steps;
  function render() {
    data = resolve(state.base, state.extra);
    data.zombies = withPositions(data.zombies);
    $('mix').textContent = [state.base, ...state.extra].map(i => byId[i].name).join(' + ');
    $('notices').innerHTML = data.notices.map(n => `<li>${n}</li>`).join('');
    $('sources').innerHTML = [state.base, ...state.extra].map(i => `<li><a href="${byId[i].src}" target="_blank" rel="noopener">${byId[i].name}</a></li>`).join('');
    steps = sections.map(s => ({ ...s, rules: data.rules.filter(r => r.s === s.id && !r.x) })).filter(s => s.rules.length);
    state.step = Math.min(state.step, steps.length - 1);
    document.querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === state.mode));
    $('learn').hidden = state.mode !== 'learn';
    $('ref').hidden = state.mode !== 'ref';
    $('invite').hidden = state.mode !== 'invite';
    drawStep(); drawRef(); drawPicks();
  }

  // Invitation : les choix sont gardés comme écarts à l'essentiel, pour survivre à un changement de boîtes
  const TABLE = 'tabz';
  const pickable = () => sections.flatMap(s => [
    ...data.rules.filter(r => r.s === s.id).map(r => ({ key: r.key, s, t: r.t, e: !!r.e, r })),
    ...(s.id === 'combat' ? [{ key: TABLE, s, t: 'Tableau des zombies', e: true }] : [])
  ]);
  const picked = () => pickable().filter(p => p.e !== state.inv.flip.includes(p.key));
  const minutes = list => Math.max(1, Math.round(list.reduce((n, p) => n + (p.r ? norm(p.r.b.join(' ')).split(/\s+/).length : 60), 0) / 200));
  const size = list => `${list.length} règle${list.length > 1 ? 's' : ''}, environ ${minutes(list)} min de lecture`;
  // Certaines messageries coupent un lien sur ces caractères
  const enc = s => encodeURIComponent(s).replace(/[!'()*~.]/g, c => '%' + c.charCodeAt(0).toString(16).toUpperCase());

  function drawPicks() {
    const on = new Set(picked().map(p => p.key));
    const all = pickable();
    $('picks').innerHTML = sections.map(s => [s, all.filter(p => p.s === s)]).filter(([, l]) => l.length).map(([s, l]) =>
      `<fieldset><legend>${s.name}</legend>${l.map(p => `<label class="check"><input type="checkbox" value="${p.key}"${on.has(p.key) ? ' checked' : ''}> <span>${p.t}${p.r && p.r.added ? ` <small>${byId[p.r.owner].name}</small>` : ''}</span></label>`).join('')}</fieldset>`).join('');
    drawSend();
  }
  function drawSend() {
    const { n, q, m } = state.inv, list = picked();
    const changed = pickable().some(p => state.inv.flip.includes(p.key));
    const parts = [serial(), 'i'];
    for (const [k, v] of [['n', n], ['q', q], ['m', m]]) if (v.trim()) parts.push(k + '=' + enc(v.trim()));
    if (changed) parts.push('r=' + list.map(p => p.key).join(''));
    $('preview').href = location.href.split('#')[0] + '#' + parts.join('&');
    $('count').textContent = list.length ? size(list) : 'Cochez au moins une règle.';
    $('send').disabled = !list.length;
    $('reset').hidden = !changed;
  }

  // Page vue par les invités
  function drawGuest() {
    data = resolve(state.base, state.extra);
    data.zombies = withPositions(data.zombies);
    const known = pickable();
    const mine = known.filter(p => guest.r?.includes(p.key));
    const list = mine.length ? mine : known.filter(p => p.e); // liste absente ou illisible : l'essentiel
    const g = $('guest');
    g.innerHTML = `<header><h1></h1><p class="when"></p><p class="msg"></p>
      <p class="with">Nous jouons avec <b>${[state.base, ...state.extra].map(i => byId[i].name).join(', ')}</b>.</p>
      <p class="note">${list.length ? size(list) + '.' : ''}</p></header>
      ${sections.map(s => [s, list.filter(p => p.s === s)]).filter(([, l]) => l.length).map(([s, l]) =>
        `<section class="sec"><h2>${s.name}</h2>${rulesHtml(l.filter(p => p.r).map(p => p.r))}${l.some(p => p.key === TABLE) ? zombieTable(data.zombies, data.c) : ''}</section>`).join('')}
      <footer><p>Une question pendant la partie ? Le guide complet contient toutes les règles de ces boîtes, avec une recherche.</p>
      <a class="full" href="#${serial()}">Ouvrir le guide complet</a>
      ${data.c.classic ? '<p><a href="survivants.html">Voir les personnages et leurs compétences</a></p>' : ''}
      <p class="note">Aide de jeu non officielle. En cas de doute, le livret et la quête font foi.</p></footer>`;
    // Texte venu du lien : jamais interprété comme du HTML
    const put = (sel, v) => { const el = g.querySelector(sel); el.textContent = v; el.hidden = !v; };
    put('h1', guest.n || 'Notre partie de Zombicide'); put('.when', guest.q); put('.msg', guest.m);
    document.title = (guest.n || 'Notre partie de Zombicide') + ' : les règles à connaître';
  }
  const title = document.title;
  function show() {
    $('guest').hidden = !guest; $('app').hidden = !!guest;
    if (guest) return drawGuest();
    document.title = title;
    drawBoxes(); save(); render();
  }

  function drawStep() {
    const s = steps[state.step];
    $('steps').innerHTML = steps.map((x, i) => `<li><button type="button" data-step="${i}"${i === state.step ? ' aria-current="step"' : ''}>${x.name}</button></li>`).join('');
    $('step').innerHTML = `<h2>${s.name}</h2>${rulesHtml(s.rules)}${s.id === 'combat' ? zombieTable(data.zombies, data.c) : ''}`;
    $('pos').textContent = `${state.step + 1} sur ${steps.length}`;
    $('prev').disabled = state.step === 0;
    $('next').disabled = state.step === steps.length - 1;
  }
  function goStep(i) {
    state.step = i; drawStep();
    $('steps').querySelector('[aria-current]').scrollIntoView({ block: 'nearest', inline: 'center' });
    $('step').focus({ preventScroll: true });
    $('learn').scrollIntoView({ block: 'start' });
  }

  let only = '';
  function drawRef() {
    const words = norm($('q').value).split(/\s+/).filter(Boolean);
    // Filtre par boîte : ce qu'elle apporte en plus des règles communes
    const own = r => r.p !== 'base';
    const boxes = [state.base, ...state.extra].filter(i => data.rules.filter(r => own(r) && r.owner === i).length > (i === state.base ? 2 : 0));
    if (!boxes.includes(only)) only = '';
    $('only').innerHTML = boxes.length ? [['', 'Toutes les règles'], ...boxes.map(i => [i, 'Propres à ' + byId[i].name])].map(([i, n]) => `<button type="button" data-only="${i}" aria-pressed="${i === only}">${n}</button>`).join('') : '';
    const hit = text => { const t = norm(text); return words.every(w => t.includes(w)); };
    const out = [];
    const zs = data.zombies.filter(z => (!only || z.owner === only) && hit([z.n, z.en, ...z.p.map(i => byId[i].name)].join(' ')));
    for (const s of sections) {
      const list = data.rules.filter(r => r.s === s.id && (!only || (own(r) && r.owner === only)) && hit([s.name, r.t, byId[r.owner].name, ...r.b].join(' ')));
      if (list.length) out.push([s.id, s.name, rulesHtml(list)]);
      if (s.id === 'combat' && zs.length) out.push(['tableau', 'Tableau des zombies', zombieTable(zs, data.c)]);
    }
    const sk = only ? [] : data.skills.filter(k => hit('compétences ' + k.n + ' ' + k.en + ' ' + k.d));
    if (sk.length) out.push(['competences', 'Compétences', '<p class="note">Noms de l’édition française. Avec un *, c’est notre traduction : comparez avec votre fiche. Le texte complet se trouve dans le livret de votre boîte.' + (data.c.classic ? ' Explications détaillées et fiches à imprimer : <a href="survivants.html#competences">Personnages et compétences</a>.' : '') + '</p>' + skillList(sk)]);
    $('toc').innerHTML = out.map(([id, n]) => `<a href="#${id}" data-go="${id}">${n}</a>`).join('');
    $('all').innerHTML = out.map(([id, n, h]) => `<section class="sec" id="s-${id}"><h2>${n}</h2>${h}</section>`).join('')
      || '<p>Aucune règle ne correspond. Essayez un mot plus court, ou vérifiez que la bonne boîte est cochée.</p>';
  }

  document.querySelector('.setup').addEventListener('change', e => {
    const { name, value, checked } = e.target;
    if (name === 'base') {
      const old = state.base;
      state.base = value;
      // L'ancienne base reste dans le mélange si l'on joue déjà avec la nouvelle
      state.extra = state.extra.includes(value) ? state.extra.map(i => i === value ? old : i) : state.extra;
      drawBoxes();
      document.querySelector(`#cores input[value="${value}"]`).focus({ preventScroll: true });
    } else {
      state.extra = products.map(p => p.id).filter(i => i === value ? checked : state.extra.includes(i));
      countPacks();
    }
    save(); render();
  });
  document.querySelector('.modes').addEventListener('click', e => {
    const m = e.target.closest('[data-mode]'); if (!m) return;
    state.mode = m.dataset.mode; save(); render();
  });
  $('steps').addEventListener('click', e => { const b = e.target.closest('[data-step]'); if (b) goStep(+b.dataset.step); });
  $('prev').addEventListener('click', () => goStep(state.step - 1));
  $('next').addEventListener('click', () => goStep(state.step + 1));
  $('toc').addEventListener('click', e => {
    const a = e.target.closest('[data-go]'); if (!a) return;
    e.preventDefault(); $('s-' + a.dataset.go).scrollIntoView();
  });
  $('q').addEventListener('input', drawRef);
  $('only').addEventListener('click', e => {
    const b = e.target.closest('[data-only]'); if (!b) return;
    only = b.dataset.only; drawRef();
    $('only').querySelector('[aria-pressed=true]').focus({ preventScroll: true });
  });
  // L'impression sort toujours le guide complet, sans filtre
  addEventListener('beforeprint', () => { $('q').value = ''; only = ''; drawRef(); });
  const collapse = on => document.body.classList.toggle('picked', on);
  $('change').addEventListener('click', () => { collapse(false); scrollTo({ top: 0, behavior: 'instant' }); document.querySelector('#cores :checked').focus({ preventScroll: true }); });
  $('go').addEventListener('click', () => { collapse(true); $('guide').focus({ preventScroll: true }); $('guide').scrollIntoView(); });
  $('print').addEventListener('click', () => print());
  let timer;
  function toast(t) { $('toast').textContent = t; $('toast').classList.add('on'); clearTimeout(timer); timer = setTimeout(() => $('toast').classList.remove('on'), 2500); }
  $('share').addEventListener('click', async () => {
    save();
    try { await navigator.clipboard.writeText(location.href); toast('Lien copié'); }
    catch { toast('Copie bloquée par le navigateur. Copiez l’adresse de la page.'); }
  });
  $('picks').addEventListener('change', e => {
    const k = e.target.value, f = state.inv.flip;
    state.inv.flip = f.includes(k) ? f.filter(x => x !== k) : [...f, k];
    save(); drawSend();
  });
  $('reset').addEventListener('click', () => { state.inv.flip = []; save(); drawPicks(); $('picks').querySelector('input').focus({ preventScroll: true }); });
  for (const [id, k] of [['iName', 'n'], ['iWhen', 'q'], ['iMsg', 'm']]) $(id).addEventListener('input', e => { state.inv[k] = e.target.value; save(); drawSend(); });
  $('invite').addEventListener('submit', async e => {
    e.preventDefault();
    const url = $('preview').href;
    if (navigator.share && matchMedia('(pointer:coarse)').matches) {
      try { await navigator.share({ title: state.inv.n.trim() || 'Notre partie de Zombicide', url }); return; }
      catch (err) { if (err.name === 'AbortError') return; }
    }
    try { await navigator.clipboard.writeText(url); toast('Lien copié, prêt à envoyer'); }
    catch { toast('Copie bloquée. Ouvrez l’aperçu et copiez son adresse.'); }
  });
  addEventListener('hashchange', () => {
    const was = guest;
    if (!parse(location.hash)) return;
    if (was && !guest) { state.mode = 'ref'; collapse(true); }
    show(); scrollTo({ top: 0, behavior: 'instant' });
  });

  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { /* première visite */ }
  if (['learn', 'ref', 'invite'].includes(saved.mode)) state.mode = saved.mode;
  for (const k of ['n', 'q', 'm']) if (typeof saved.inv?.[k] === 'string') state.inv[k] = saved.inv[k];
  if (Array.isArray(saved.inv?.flip)) state.inv.flip = saved.inv.flip;
  $('iName').value = state.inv.n; $('iWhen').value = state.inv.q; $('iMsg').value = state.inv.m;
  // Boîtes déjà connues : sur téléphone, on arrive directement aux règles
  collapse(parse(location.hash) || parse(saved.sel));
  document.querySelector('.packs').open = state.extra.some(i => byId[i].kind === 'pack');
  show();
})();
