// ETF：Farside Investors 美國現貨比特幣 ETF 每日淨流入（百萬美元），11/2–11/27 共 19 個交易日，合計 -5,780.1、IBIT -4,826.9、17 天淨流出、最大單日 11/20 -669.2
// BTC：Binance BTCUSDT 日 K 收盤（UTC）；11 月漲跌依月 K 11/30 中午 -22.7%（未收盤）
const D=require('./etf-nov-1130.json');
POST({caption:'比特幣 11 月跌 23%，ETF 流出 57.8 億美元。',theme:'bulletin',width:1600,height:900,scale:2.4,footer:['',''],
draw:T=>{
  let g=`<defs><pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#fff" stroke-opacity="0.035"/></pattern></defs><rect width="1600" height="900" fill="url(#grid)"/>`;
  g+=`<text x="76" y="112" class="ti">比特幣 11 月跌 <tspan fill="${T.fg}">23%</tspan></text>`;
  g+=`<text x="76" y="196" class="ti">ETF 流出 <tspan fill="${T.fg}">57.8 億美元</tspan></text>`;
  const x0=130,x1=1020,yMid=560,sc=0.34; // 百萬美元 → px
  const n=D.flows.length,bw=(x1-x0)/n*0.62,step=(x1-x0)/n;
  g+=`<text x="${x0}" y="290" class="ph">比特幣 ETF 每日淨流入（百萬美元）</text>`;
  for(const v of [-600,-300,0]){const y=yMid-v*sc;g+=`<line x1="${x0}" x2="${x1}" y1="${y}" y2="${y}" stroke="#fff" stroke-opacity="${v===0?0.35:0.08}"/><text x="${x0-12}" y="${y+8}" class="ax" text-anchor="end">${v}</text>`;}
  D.flows.forEach((d,i)=>{const x=x0+step*i+(step-bw)/2,h=Math.abs(d.flow)*sc,y=d.flow<0?yMid:yMid-h;
    g+=`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(h,2).toFixed(1)}" fill="${d.flow<0?T.red:'#3fb950'}" rx="3"/>`;
    if(i%3===0||i===n-1) g+=`<text x="${(x+bw/2).toFixed(1)}" y="${yMid+268}" class="ax" text-anchor="middle">${d.d.slice(0,2)}</text>`;});
  g+=`<text x="${x1}" y="${yMid+268}" class="ax" text-anchor="end" dx="40">日</text>`;
  // BTC 收盤線（右軸）
  const lo=56000,hi=80000,Y=v=>335+(hi-v)/(hi-lo)*200;
  const pts=D.flows.filter(d=>d.px).map((d,i)=>`${(x0+step*D.flows.indexOf(d)+step/2).toFixed(1)},${Y(d.px).toFixed(1)}`);
  g+=`<polyline points="${pts.join(' ')}" fill="none" stroke="${T.fg}" stroke-width="4" stroke-linejoin="round"/>`;
  const f0=D.flows[0],fl=D.flows[n-1];
  g+=`<text x="${x0}" y="${Y(f0.px)+44}" class="an" style="fill:${T.fg}">BTC ${(f0.px/10000).toFixed(2)} 萬</text>`;
  g+=`<text x="${x0+step*(n-1)+step/2}" y="${Y(fl.px)-18}" class="an" style="fill:${T.fg}" text-anchor="end">${Math.round(fl.px/1000)/10} 萬</text>`;
  g+=`<text x="${x0}" y="${yMid+300}" class="src">橘線：比特幣收盤價；柱狀：ETF 每日淨流入（紅＝流出）</text>`;
  // 右側數據
  const RX=1110,RW=440,box=(y,h,top)=>`<rect x="${RX}" y="${y}" width="${RW}" height="${h}" fill="#0c0d10" fill-opacity="0.72"/><line x1="${RX}" x2="${RX+RW}" y1="${y}" y2="${y}" stroke="${T.text}" stroke-opacity="0.18"/>${top?`<rect x="${RX}" y="${y}" width="${RW}" height="3" fill="${T.fg}"/>`:''}`;
  const B=[['ETF 11 月淨流出','-57.8 億','IBIT 就佔 48.3 億美元',1],['19 個交易日','17 天流出','最慘 11/20 一天流出 6.7 億',0],['BTC 11 月','-22.7%','連跌 8 週',0]];
  B.forEach(([a,b,c,top],i)=>{const y=240+i*205;g+=box(y,185,top)+`<text x="${RX+28}" y="${y+46}" class="lb">${a}</text><text x="${RX+24}" y="${y+120}" class="big" style="fill:${top?T.fg:T.text}">${b}</text><text x="${RX+28}" y="${y+164}" class="lb">${c}</text>`;});
  g+=`<text x="1550" y="870" class="src" text-anchor="end">數據截至 11/30（台灣時間）</text>`;
  g+=`<style>.ti{fill:${T.text};font-size:70px;font-weight:900}.ph{fill:${T.text};font-size:28px;font-weight:700}.ax{fill:${T.dim};font-size:22px;font-family:Inter}.an{font-size:28px;font-weight:800;font-family:Inter,'Noto Sans TC'}.src{fill:${T.dim};font-size:20px;opacity:.8}.lb{fill:${T.dim};font-size:28px}.big{font-size:60px;font-weight:900;font-family:Inter,'Noto Sans TC'}</style>`;
  return g;
}});
