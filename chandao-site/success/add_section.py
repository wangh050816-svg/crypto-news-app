import sys
f=sys.argv[1]; h=open(f,encoding='utf-8').read()
def rep(a,b):
    global h
    assert h.count(a)==1,(a,h.count(a)); h=h.replace(a,b)
rep('<section aria-labelledby="l-ev">','''<section aria-labelledby="l-win" id="win">
    <div class="section-head"><p class="label" id="l-win">成功案例庫｜激勵人心的翻身故事</p><span class="note">每則附查證來源與可學的經驗；文章一律人工審核後才發布</span></div>
    <div class="panel">
      <div class="filters">
        <div class="seg" id="fWin" role="group" aria-label="案例類別"><button data-v="" aria-pressed="true">全部</button><button data-v="crypto">加密圈相關</button><button data-v="平凡人翻身">平凡人翻身</button><button data-v="年輕創業">年輕創業</button></div>
        <span class="count" id="winCount"></span>
      </div>
      <div class="picks3 wins" id="wins"><div class="empty">讀取中…</div></div>
    </div>
  </section>

  <section aria-labelledby="l-ev">''')
rep('<p class="sub">排程更新，非即時監控','<p class="sub"><a href="#win" class="jump">成功案例庫</a>｜排程更新，非即時監控')
rep('</style>\n\n<div class="wrap">','''.wins{padding:16px}
.win{padding:18px 20px;display:grid;gap:12px;align-content:start}
.win h2{font-family:var(--display);font-weight:900;font-size:19px;margin:0;line-height:1.4;text-wrap:balance}
.win .who{font-size:13px;color:var(--muted)}
.win .body{font-size:15px}
.win ol{margin:0;padding-left:20px;font-size:14px}
.chip.cat{background:var(--ink);color:var(--surface)}
.jump{color:var(--accent);font-weight:700;text-decoration:none}
.jump:hover{text-decoration:underline}
</style>

<div class="wrap">''')
rep('let feed = null;','let feed = null, wins = [], winF = "";')
rep('function renderAll(){ renderFeed();','''function renderWins(){
  const box=$("wins"); if(!box) return;
  const rows=wins.filter(w=>!winF || (winF==="crypto" ? w.crypto : w.category===winF)).sort((a,b)=>String(b.createdAt||"").localeCompare(String(a.createdAt||"")));
  $("winCount").textContent = `${rows.length} / ${wins.length} 則`;
  box.innerHTML = rows.length ? rows.map(w=>{
    const n=charCount(w.body);
    return `<article class="panel win" data-w="${esc(w.id)}">
      <div class="row"><span class="chip cat">${esc(w.category||"案例")}</span>${w.crypto?`<span class="chip">加密圈相關</span>`:""}${statusChip(w.status)}<span class="chip mini vf-可靠媒體報導">${esc(w.verifyLevel||"")}</span></div>
      <h2>${esc(w.title)}</h2>
      <div class="who">${esc(w.person||"")}${w.org?`｜${esc(w.org)}`:""}</div>
      <div class="body">${esc(w.body)}</div>
      <div class="row"><button class="primary mini" data-copy>複製文案</button><span class="count ${n<100||n>180?"bad":""}">${n} 字</span></div>
      ${(w.lessons||[]).length?`<div class="extra"><h3>可學的經驗</h3><ol>${w.lessons.map(x=>`<li>${esc(x)}</li>`).join("")}</ol></div>`:""}
      <details class="vbox"><summary>查證與來源</summary>
        ${(w.facts||[]).length?`<div><b>已確認</b><ul>${w.facts.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`:""}
        ${(w.unconfirmed||[]).length?`<div><b>未確認</b><ul>${w.unconfirmed.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`:""}
        <ul>${(w.sources||[]).map(s=>`<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)}</a></li>`).join("")}</ul>
      </details>
    </article>`;
  }).join("") : `<div class="empty">這個分類還沒有案例。</div>`;
}
$("fWin").addEventListener("click", e => { const b=e.target.closest("button[data-v]"); if(!b) return; winF=b.dataset.v; $("fWin").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed", x===b)); renderWins(); });
$("wins").addEventListener("click", async e => {
  const b=e.target.closest("button[data-copy]"); if(!b) return;
  const w=wins.find(x=>x.id===b.closest("[data-w]").dataset.w); if(!w) return;
  try{ await navigator.clipboard.writeText(w.body); toast("已複製文案"); }catch{ toast("瀏覽器不允許複製，請手動選取"); }
});
function renderAll(){ renderWins(); renderFeed();''')
rep('runs = S.runs || [];','runs = S.runs || []; wins = S.success || [];')
rep('  sub("runs", d =>','  sub("success", d => { wins = d; renderWins(); });\n  sub("runs", d =>')
open(f,'w',encoding='utf-8').write(h); print('patched')
