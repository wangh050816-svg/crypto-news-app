// KBW 銀行指數（^BKX）近一年每日收盤，Yahoo Finance chart API 12/13 擷取；12/11 收 150.98 與動區引 Nasdaq 一致；收盤高點 8/14 193.91；熊市線 = 高點 ×0.8
const d=require('./bkx-1y-1213.json');
POST({caption:'KBW 銀行指數近一年走勢。',theme:'ink',width:1600,height:900,footer:['',''],
  title:'美國銀行股一年走勢：從高點跌掉兩成二',titleSize:54,titleY:96,
  draw:T=>{
    const X0=140,X1=1120,Y0=170,Y1=760,lo=130,hi=200;
    const sx=i=>X0+i/(d.length-1)*(X1-X0), sy=v=>Y1-(v-lo)/(hi-lo)*(Y1-Y0);
    let g='';
    for(const t of [140,160,180,200]){g+=`<line x1="${X0}" x2="${X1}" y1="${sy(t)}" y2="${sy(t)}" stroke="#333" stroke-width="1.5"/><text x="${X0-16}" y="${sy(t)+8}" fill="${T.dim}" font-size="22" text-anchor="end">${t}</text>`}
    let lastM='';d.forEach(([dt],i)=>{const m=dt.slice(0,7);if(m!==lastM){lastM=m;const mm=+dt.slice(5,7);if([1,3,5,7,9,11].includes(mm)&&i>0)g+=`<text x="${sx(i)}" y="${Y1+38}" fill="${T.dim}" font-size="22" text-anchor="middle">${mm===1?'26/1':mm+' 月'}</text>`}});
    const H=Math.max(...d.map(x=>x[1])),hiI=d.findIndex(x=>x[1]===H),bear=H*0.8;
    g+=`<line x1="${sx(hiI)}" x2="${X1}" y1="${sy(bear)}" y2="${sy(bear)}" stroke="#e5484d" stroke-width="2.5" stroke-dasharray="10 8"/><text x="${sx(hiI)-90}" y="${sy(bear)-14}" fill="#e5484d" font-size="24" font-weight="700">熊市線 ${bear.toFixed(1)}（高點跌 20%）</text>`;
    const pts=d.map(([,v],i)=>`${sx(i).toFixed(1)},${sy(v).toFixed(1)}`).join(' ');
    g+=`<polygon points="${sx(0)},${Y1} ${pts} ${sx(d.length-1)},${Y1}" fill="rgba(242,163,58,.12)"/><polyline points="${pts}" fill="none" stroke="${T.fg}" stroke-width="4" stroke-linejoin="round"/>`;
    const L=d.length-1;
    g+=`<circle cx="${sx(hiI)}" cy="${sy(H)}" r="9" fill="${T.text}"/><text x="${sx(hiI)}" y="${sy(H)-22}" fill="${T.text}" font-size="26" font-weight="700" text-anchor="middle">8/14 高點 ${H.toFixed(2)}</text>`;
    g+=`<circle cx="${sx(L)}" cy="${sy(d[L][1])}" r="9" fill="${T.fg}"/><text x="${sx(L)-14}" y="${sy(d[L][1])+46}" fill="${T.fg}" font-size="26" font-weight="700" text-anchor="end">12/11 收 ${d[L][1].toFixed(2)}</text>`;
    const box=(y,a,b,c,col)=>`<rect x="1170" y="${y}" width="380" height="170" rx="18" fill="#262628" stroke="#3a3a3c"/><text x="1196" y="${y+42}" fill="${T.dim}" font-size="22">${a}</text><text x="1196" y="${y+100}" fill="${col}" font-size="46" font-weight="800">${b}</text><text x="1196" y="${y+140}" fill="${T.dim}" font-size="22">${c}</text>`;
    g+=box(170,'KBW 銀行指數','-22.1%','8/14 高點到 12/11 收盤',T.fg)+box(370,'區域銀行指數 KRX','約 -20.7%','7/16 收盤高點到 12/11','#f1f1f1')+box(570,'背景','Fed 升息一碼','12 月 9 日','#f1f1f1');
    return g;
  }});
