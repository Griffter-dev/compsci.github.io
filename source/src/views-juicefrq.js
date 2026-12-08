/* ================= JuiceFrq: FRQ practice with step-by-step walkthroughs and answers ================= */
const JUICE_FRQS = window.JUICE_FRQS || [];
const JF = {}; JUICE_FRQS.forEach(f => JF[f.id] = f);
route('/juicefrq', (view) => {
  S.jfDone = S.jfDone || {};
  const topics = [...new Set(JUICE_FRQS.map(f => f.topic))];
  view.innerHTML = `<div class="wrap"><span class="eyebrow">// juicefrq</span><h1 style="font-size:2.2rem">🧃 JuiceFrq</h1>
    <p class="muted">FRQ practice from class. Try each one yourself, then use the step-by-step walkthrough and the answer to check your work. ${JUICE_FRQS.length} FRQ${JUICE_FRQS.length === 1 ? '' : 's'} so far.</p>
    ${JUICE_FRQS.length ? topics.map(t => `<h2 style="margin-top:22px">${esc(t)}</h2><div class="grid g2" style="gap:12px">${JUICE_FRQS.filter(f => f.topic === t).map(f => { const d = S.jfDone[f.id]; return `<a class="card hover" href="#/juicefrq/${f.id}" style="text-decoration:none;color:var(--fg)"><small class="muted">${f.num ? '#' + f.num + ' · ' : ''}${esc(f.topic)} · ⏱ ${f.mins} min · ${f.points} pts</small><h3 style="margin:6px 0">${esc(f.title)}</h3><div class="row" style="gap:6px;flex-wrap:wrap">${f.skills.map(s => `<span class="pill">${esc(s)}</span>`).join('')}${d != null ? `<span class="pill accent">✓ Best: ${d}/${f.points}</span>` : ''}</div></a>`; }).join('')}</div>`).join('') : '<div class="empty card">No FRQs yet.</div>'}
  </div>${footer()}`;
});
route('/juicefrq/:id', (view, p) => {
  const f = JF[p.id]; if (!f) return go('/juicefrq');
  S.jfDone = S.jfDone || {}; S.jfDrafts = S.jfDrafts || {};
  const draft = S.jfDrafts[f.id] ?? f.starter;
  view.innerHTML = `<div class="wrap narrow jf-page"><div class="crumb"><a href="#/juicefrq">JuiceFrq</a> / <span>${esc(f.topic)}</span></div>
    <span class="eyebrow">// ${esc(f.topic)}</span><h1 style="font-size:2rem;margin:4px 0">🧃 ${esc(f.title)}</h1>
    <div class="row" style="gap:6px;flex-wrap:wrap;margin-bottom:14px"><span class="pill">⏱ ${f.mins} min</span><span class="pill">${f.points} pts</span>${f.skills.map(s => `<span class="pill">${esc(s)}</span>`).join('')}</div>
    <section class="card"><h2 style="margin-top:0">📝 The problem</h2>${f.prompt}<h3>Expected output</h3><pre class="console">${esc(f.output)}</pre></section>
    <section class="card" style="margin-top:16px"><div class="spread"><h2 style="margin:0">💻 Your answer</h2><button class="btn sm ghost" id="jf-reset">↺ Reset to starter code</button></div><p class="muted">Write your code here. It saves automatically on this device. Then check it with the steps, the answer and the scoring guide below.</p><div id="jf-ed"></div></section>
    <section class="card" style="margin-top:16px"><h2 style="margin-top:0">🪜 Step-by-step walkthrough</h2><p class="muted">Stuck? Open one step at a time and try the next part yourself before peeking further.</p>
      ${f.steps.map((s, i) => `<details class="jf-step" style="border-top:1px solid var(--border);padding:10px 0"><summary style="cursor:pointer;font-weight:600">Step ${i + 1}: ${esc(s.t)}</summary><div style="margin-top:8px">${s.h}</div></details>`).join('')}</section>
    <section class="card" style="margin-top:16px"><h2 style="margin-top:0">✅ Answer</h2><details><summary class="btn" style="display:inline-flex;list-style:none;cursor:pointer">👀 Show the full answer</summary><div style="margin-top:12px">${codeBlock(f.solution, 'java')}</div></details></section>
    <section class="card" style="margin-top:16px"><h2 style="margin-top:0">🎯 Score yourself (${f.points} pts)</h2><p class="muted">Compare your code with the answer and check each point you earned.</p>
      <div class="stack" style="gap:6px">${f.rubric.map(([t, pts], i) => `<label style="display:flex;gap:10px;align-items:flex-start;cursor:pointer"><input type="checkbox" data-jr="${i}" data-pts="${pts}" style="margin-top:4px"><span>${t} <small class="muted">(+${pts})</small></span></label>`).join('')}</div>
      <p style="margin-top:12px"><b>Your score: <span id="jf-score">0</span> / ${f.points}</b>${S.jfDone[f.id] != null ? ` <small class="muted">(best so far: ${S.jfDone[f.id]})</small>` : ''}</p></section>
    ${f.mistakes?.length ? `<section class="card" style="margin-top:16px"><h2 style="margin-top:0">⚠️ Common mistakes</h2><ul>${f.mistakes.map(m => `<li>${m}</li>`).join('')}</ul></section>` : ''}
    <div class="lesson-nav noprint" style="margin-top:20px">${(() => { const i = JUICE_FRQS.indexOf(f), pv = JUICE_FRQS[i - 1], nx = JUICE_FRQS[i + 1]; return (pv ? `<a class="btn" href="#/juicefrq/${pv.id}">← ${esc(pv.title)}</a>` : '<a class="btn" href="#/juicefrq">← All FRQs</a>') + (nx ? `<a class="btn" href="#/juicefrq/${nx.id}">${esc(nx.title)} →</a>` : '<span></span>'); })()}</div>
  </div>${footer()}`;
  enhanceCode(view);
  let ed;
  try { ed = mountEditor($('#jf-ed', view), { code: draft, lang: 'java', onChange: v => { S.jfDrafts[f.id] = v; save(); } }); }
  catch (e) { $('#jf-ed', view).innerHTML = `<textarea class="input" id="jf-ta" rows="22" spellcheck="false" style="font-family:var(--mono);width:100%">${esc(draft)}</textarea>`; const ta = $('#jf-ta', view); ta.oninput = () => { S.jfDrafts[f.id] = ta.value; save(); }; }
  $('#jf-reset', view).onclick = async () => { if (await confirmBox('Reset your code?', 'This replaces your code with the starter code.', 'Reset')) { delete S.jfDrafts[f.id]; save(); render(); } };
  const boxes = $$('[data-jr]', view);
  boxes.forEach(b => b.onchange = () => { const sc = boxes.filter(x => x.checked).reduce((n, x) => n + +x.dataset.pts, 0); $('#jf-score', view).textContent = sc; const first = S.jfDone[f.id] == null; S.jfDone[f.id] = Math.max(S.jfDone[f.id] || 0, sc); save(); if (first && sc) addXP(30, `JuiceFrq: ${f.title}`); });
});
