import re,sys
f=sys.argv[1]; s=open(f,encoding='utf8').read()
def rep(a,b,cnt=1):
    global s
    assert s.count(a)>=1, a[:60]
    s=s.replace(a,b,cnt)
CSS='''
/* V2.2: sticky nav, global search, posting queue */
html{scroll-padding-top:120px}
.topnav{position:sticky;top:env(safe-area-inset-top,0px);z-index:20;background:var(--bg);display:grid;gap:8px;padding:10px 0;border-bottom:1px solid var(--line);margin-top:-14px}
.navlinks{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none}.navlinks::-webkit-scrollbar{display:none}
.navlinks a{flex:none;font-size:14px;font-weight:700;color:var(--ink);text-decoration:none;padding:8px 12px;border:1px solid var(--line);border-radius:999px;background:var(--surface);min-height:36px;display:inline-flex;align-items:center}
.navlinks a:hover{border-color:var(--accent);color:var(--accent)}
#gq{font-size:16px;padding:10px 12px;width:100%}
#gres{padding:6px 0;max-height:70vh;overflow:auto}
.gr{display:grid;gap:3px;padding:10px 16px;border-bottom:1px solid var(--line);font-size:14px}
.gr:last-child{border-bottom:0}.gr h4{margin:0;font-size:15px}
.gr .sn{color:var(--muted);font-size:13px}.gr mark{background:var(--warn-soft);color:var(--ink);padding:0 1px}
.queue{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px}
.qday{display:grid;gap:8px;padding:12px;align-content:start}
.qday.today{border-color:var(--accent);box-shadow:inset 0 3px 0 var(--accent)}
.qd{font-size:13px;color:var(--muted)}.qd b{font-family:var(--mono);font-size:17px;color:var(--ink);margin-right:6px}
.qslot{display:grid;gap:6px}.qslot>.meta{font-weight:700}
.qcard{display:grid;grid-template-columns:72px minmax(0,1fr);gap:10px;align-items:center;text-align:left;font-weight:400;padding:6px;width:100%;background:var(--bg)}
.qcard img{width:72px;height:40px;object-fit:cover;border-radius:3px;display:block}
.qcard .qt{font-weight:700;font-size:14px;line-height:1.4;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.qcard .row{grid-column:2}
.qcard.many{outline:2px solid var(--warn);outline-offset:-2px}
.qempty{font-size:13px;color:var(--muted);padding:6px;border:1px dashed var(--line);border-radius:4px}
.unsched{padding:12px 16px;display:grid;gap:6px;margin-top:12px}
.prev{opacity:.8}
'''
rep('.jump:hover{text-decoration:underline}\n</style>', '.jump:hover{text-decoration:underline}\n'+CSS+'</style>')
rep('''  </header>
''','''  </header>
  <nav class="topnav" aria-label="快速跳轉">
    <div class="navlinks"><a href="#queue">發文排程</a><a href="#radar">新聞雷達</a><a href="#picks">今日推薦</a><a href="#win">成功案例</a><a href="#events">事件日曆</a><a href="#arc">文章存檔</a><a href="#perfs">成效</a><a href="#feeds">TG 題材</a></div>
    <input type="search" id="gq" placeholder="搜尋全部：文章、晨晚報、案例、事件（例如 Tether、Coinbase）" aria-label="搜尋全部" autocomplete="off">
  </nav>
  <section class="panel" id="gres" hidden aria-live="polite"></section>
''')
rep('''  <section aria-labelledby="l-radar">''','''  <section aria-labelledby="l-queue" id="queue">
    <div class="section-head"><p class="label" id="l-queue">發文排程｜未來 7 天</p><span class="note">每天 11:00、19:30 各一篇；點卡片直接打開全文</span></div>
    <div class="queue" id="queueBox"><div class="panel empty">讀取中…</div></div>
    <div class="panel unsched" id="unsched" hidden></div>
  </section>

  <section aria-labelledby="l-radar" id="radar">''')
rep('<section aria-labelledby="l-feed">','<section aria-labelledby="l-feed" id="feeds">')
rep('<section aria-labelledby="l-post">','<section aria-labelledby="l-post" id="picks">')
rep('<section aria-labelledby="l-ev">','<section aria-labelledby="l-ev" id="events">')
rep('<section aria-labelledby="l-perf">','<section aria-labelledby="l-perf" id="perfs">')
rep('<section aria-labelledby="l-arc">','<section aria-labelledby="l-arc" id="arc">')
rep('''<select id="aStatus" aria-label="狀態"><option value="">全部狀態</option><option>待審</option><option>已審核</option><option>已發布</option><option>需要更新</option></select>''',
 '''<select id="aStatus" aria-label="狀態"><option value="">全部狀態</option><option>待審</option><option>已審核</option><option>已發布</option><option>需要更新</option></select>
          <select id="aSort" aria-label="排序"><option value="new">最新建立</option><option value="pub">依發文時間</option></select>
          <label class="note"><input type="checkbox" id="aImg"> 只看有配圖</label>
          <span class="count" id="aCount"></span>''')
# brief image fallback by title or titlePrev
rep('const pp=(typeof posts!=="undefined"?posts:[]).find(p=>p.title===it.title);','const pp=(typeof posts!=="undefined"?posts:[]).find(p=>p.title===it.title||p.titlePrev===it.title);')
# card: friendly publish time + previous version
rep('${p.publishAt?` · 建議發布 ${esc(p.publishAt)}`:""}','${p.publishAt?` · 發文 ${isISO(p.publishAt)?twLabel(p.publishAt):esc(p.publishAt)}`:""}')
rep('''      ${changed?`<div><b>已發布的原始版本</b>''','''      ${p.bodyPrev?`<div class="prev"><b>優化前版本</b>（標題：${esc(p.titlePrev||"")}）<div class="body">${esc(p.bodyPrev)}</div>${p.optimizeNote?`<p class="note">${esc(p.optimizeNote)}</p>`:""}</div>`:""}
      ${changed?`<div><b>已發布的原始版本</b>''')
# archive filtering/sorting
rep('''  const list = posts.filter(p => (!q || (p.title+p.body).toLowerCase().includes(q)) && (!ds || (p.domain||p.category)===ds) && (!ss || normStatus(p.status)===ss) && slotOk(p));''',
'''  const im = $("aImg").checked, so = $("aSort").value;
  const list = posts.filter(p => (!q || [p.title,p.body,p.comment,p.titlePrev,p.storyId].join(" ").toLowerCase().includes(q)) && (!ds || (p.domain||p.category)===ds) && (!ss || normStatus(p.status)===ss) && slotOk(p) && (!im || (p.images||[]).length));
  if(so==="pub") list.sort((a,b)=>String(isISO(b.publishAt)?b.publishAt:"").localeCompare(String(isISO(a.publishAt)?a.publishAt:"")));
  $("aCount").textContent = `${list.length} / ${posts.length} 篇`;''')
rep('''<span class="ti">${esc(p.title||"")}</span>${statusChip(p.status)}</button>`)''','''<span class="ti">${esc(p.title||"")}${isISO(p.publishAt)?` <span class="meta">・發文 ${twLabel(p.publishAt)}</span>`:""}</span>${statusChip(p.status)}</button>`)''')
rep('''["aq","aDomain","aStatus","aSlot"].forEach(id => $(id).addEventListener("input", renderArchive));''','''["aq","aDomain","aStatus","aSlot","aSort","aImg"].forEach(id => $(id).addEventListener("input", renderArchive));''')
rep('''$("archive").addEventListener("click", e => { const b = e.target.closest(".arow"); if(!b) return; selected = selected===b.dataset.id ? null : b.dataset.id; renderPost(); renderArchive(); if(selected) $("detail").scrollIntoView({behavior:"smooth",block:"start"}); });''',
'''$("archive").addEventListener("click", e => { const b = e.target.closest(".arow"); if(!b) return; if(selected===b.dataset.id){ selected=null; renderPost(); renderArchive(); } else openPost(b.dataset.id); });''')
JS=r'''
/* ---------- V2.2: open post, posting queue, global search ---------- */
function openPost(id){
  if(!posts.some(p=>p.id===id)) return;
  selected = id; setTab(false); renderPost(); renderArchive();
  try{ if(location.hash !== "#p-"+id) history.replaceState(null, "", "#p-"+id); }catch{}
  requestAnimationFrame(()=>$("detail").scrollIntoView({behavior:"smooth",block:"start"}));
}
function routeHash(){ const h = decodeURIComponent(location.hash||""); if(h.startsWith("#p-")) openPost(h.slice(3)); }
window.addEventListener("hashchange", routeHash);
const dayKey = t => { const q = twParts(t); return `${q.y}-${pad(q.m)}-${pad(q.d)}`; };
function qcard(p, many){
  const im = (p.images||[])[0];
  return `<button class="qcard ${many?"many":""}" data-open="${esc(p.id)}">${im?`<img src="${esc(im.src)}" alt="" loading="lazy">`:`<span class="qempty">無圖</span>`}<span class="qt">${esc(p.title||"")}</span><span class="row">${statusChip(p.status)}${(p.domain||p.category)?`<span class="chip mini">${esc(p.domain||p.category)}</span>`:""}</span></button>`;
}
function renderQueue(){
  const box = $("queueBox"); if(!box) return;
  const p0 = twParts(Date.now()), today = `${p0.y}-${pad(p0.m)}-${pad(p0.d)}`;
  const days = [];
  for(let i=0;i<7;i++){ const q = twParts(Date.UTC(p0.y,p0.m-1,p0.d+i,4)); days.push({k:`${q.y}-${pad(q.m)}-${pad(q.d)}`, m:q.m, d:q.d, w:q.w}); }
  const keys = new Set(days.map(d=>d.k));
  const sch = posts.filter(p => isISO(p.publishAt) && keys.has(dayKey(p.publishAt)));
  box.innerHTML = days.map(d => {
    const slot = am => sch.filter(p => dayKey(p.publishAt)===d.k && (twParts(p.publishAt).h < 15) === am).sort((a,b)=>String(a.publishAt).localeCompare(String(b.publishAt)));
    const cell = (lab, l) => `<div class="qslot"><span class="meta">${lab}${l.length>1?` <span class="stale">排了 ${l.length} 篇</span>`:""}</span>${l.length ? l.map(p=>qcard(p, l.length>1)).join("") : `<span class="qempty">空檔，可從存檔挑一篇</span>`}</div>`;
    return `<div class="panel qday ${d.k===today?"today":""}"><div class="qd"><b>${d.m}/${d.d}</b>週${WD[d.w]}${d.k===today?"・今天":""}</div>${cell("11:00", slot(true))}${cell("19:30", slot(false))}</div>`;
  }).join("");
  const wk = Date.now() - 4*86400e3;
  const un = posts.filter(p => !isISO(p.publishAt) && ["待審","需要更新"].includes(normStatus(p.status)) && new Date(p.createdAt||0).getTime() > wk);
  $("unsched").hidden = !un.length;
  $("unsched").innerHTML = un.length ? `<p class="label" style="margin:0">近 4 天還沒排時間的文章（${un.length}）</p>` + un.map(p=>qcard(p)).join("") : "";
}
document.addEventListener("click", e => { const b = e.target.closest("[data-open]"); if(!b) return; e.preventDefault(); openPost(b.dataset.open); });
function snip(text, q){
  const t = String(text||"").replace(/\s+/g," "), i = t.toLowerCase().indexOf(q);
  const a = Math.max(0, i-36), part = i<0 ? t.slice(0,90) : t.slice(a, i+q.length+60);
  const j = part.toLowerCase().indexOf(q);
  const pre = (a>0&&i>=0?"…":"");
  return j<0 ? pre+esc(part) : pre+esc(part.slice(0,j))+`<mark>${esc(part.slice(j,j+q.length))}</mark>`+esc(part.slice(j+q.length))+"…";
}
function gsearch(){
  const q = $("gq").value.trim().toLowerCase(), box = $("gres");
  if(!q){ box.hidden = true; box.innerHTML = ""; return; }
  const has = (...xs) => xs.some(x => String(x||"").toLowerCase().includes(q));
  const R = [];
  posts.forEach(p => { if(has(p.title,p.body,p.comment,p.titlePrev,p.domain,p.storyId)) R.push({t:"文章", d:p.date||"", ti:p.title, sn:has(p.title)?p.body:[p.body,p.comment].join(" "), open:p.id, st:p.status}); });
  briefs.forEach(b => (b.items||[]).forEach(it => { if(has(it.title,it.summary,it.article,it.domain)) R.push({t:edOf(b), d:b.date||"", ti:it.title, sn:it.summary||it.article, url:((it.sources||[]).find(s=>/^https:\/\//.test(s?.url||""))||{}).url}); }));
  wins.forEach(w => { if(has(w.title,w.body,w.person,w.org)) R.push({t:"成功案例", d:String(w.createdAt||"").slice(0,10), ti:w.title, sn:w.body, go:"win"}); });
  stories.forEach(s => { if(has(s.name,s.latest,s.id)) R.push({t:"追蹤事件", d:String(s.updatedAt||"").slice(0,10), ti:s.name, sn:s.latest, go:"storiesBox"}); });
  events.forEach(e => { if(has(e.name,e.detail)) R.push({t:"日曆", d:String(e.at||"").slice(0,10), ti:e.name, sn:e.detail, go:"events"}); });
  (feed?.items||[]).forEach(x => { if(has(x.title)) R.push({t:"TG 題材", d:String(x.publishedAt||"").slice(0,10), ti:x.title, sn:x.source, url:/^https:\/\//.test(x.link||"")?x.link:""}); });
  R.sort((a,b)=>String(b.d).localeCompare(String(a.d)));
  box.hidden = false;
  box.innerHTML = `<div class="gr"><div class="row"><b>「${esc(q)}」找到 ${R.length} 筆</b>${R.length>40?`<span class="note">只顯示最新 40 筆</span>`:""}<span style="flex:1"></span><button class="mini" id="gclear">關閉</button></div></div>` +
    (R.length ? R.slice(0,40).map(r => `<div class="gr"><div class="row"><span class="chip mini">${esc(r.t)}</span><span class="meta">${esc(r.d)}</span>${r.st?statusChip(r.st):""}</div>
      <h4>${snip(r.ti,q)}</h4>${r.sn?`<div class="sn">${snip(r.sn,q)}</div>`:""}
      <div class="row">${r.open?`<button class="mini primary" data-open="${esc(r.open)}">打開全文</button>`:""}${r.go?`<button class="mini" data-go="${esc(r.go)}">跳到該區</button>`:""}${r.url?`<a class="jump" href="${esc(r.url)}" target="_blank" rel="noopener">看原始來源</a>`:""}</div></div>`).join("")
     : `<div class="empty">沒有符合的內容，換個關鍵字試試（中英文都可以）。</div>`);
}
let gT;
$("gq").addEventListener("input", () => { clearTimeout(gT); gT = setTimeout(gsearch, 150); });
$("gq").addEventListener("keydown", e => { if(e.key==="Escape"){ $("gq").value=""; gsearch(); } });
$("gres").addEventListener("click", e => {
  if(e.target.closest("#gclear")){ $("gq").value=""; gsearch(); return; }
  const g = e.target.closest("[data-go]"); if(!g) return;
  const el = $(g.dataset.go); if(!el) return; if(el.tagName==="DETAILS") el.open = true; el.scrollIntoView({behavior:"smooth",block:"start"});
});
'''
rep('function renderAll(){ renderWins();', JS+'\nfunction renderAll(){ renderQueue(); renderWins();')
rep('''  renderAll();
  $("sumUpd").textContent = snapAt ? `公開快照 ${snapAt}` : "";''','''  renderAll(); routeHash();
  $("sumUpd").textContent = snapAt ? `公開快照 ${snapAt}` : "";''')
rep('sub("posts", d => { if(!d.length) return; posts = d; renderAll(); }','sub("posts", d => { if(!d.length) return; posts = d; renderAll(); if($("gq").value) gsearch(); }')
rep('<meta name="claude:viewport-fit-sides" content="cover">','<meta name="claude:viewport-fit-sides" content="cover">\n<meta name="claude:search" content="個人用的加密貨幣與市場情報台，整理每日晨報晚報新聞、待發 Threads 文章、未來 7 天發文排程、成功案例與經濟事件日曆。上方有固定的快速跳轉列與全站搜尋，文章卡附資訊圖、走勢圖與官方截圖。像一份交易台早報加內容排程表。">')
open(f,'w',encoding='utf8').write(s)
print('ok')
