// 資料：Coinbase BTC-USD 每年 12/31 日線收盤（UTC）：{"2015": 430.35, "2016": 973.37, "2017": 13863.13, "2018": 3691.86, "2019": 7165.72, "2020": 28990.08, "2021": 46211.24, "2022": 16530.35, "2023": 42288.06, "2024": 93354.22, "2025": 87497.94}；2026 至今用 12/21 收盤 44,995.99。CoinDesk 12/21：比特幣從未連兩年收黑
const ROWS=[["2016", 126.2], ["2017", 1324.2], ["2018", -73.4], ["2019", 94.1], ["2020", 304.6], ["2021", 59.4], ["2022", -64.2], ["2023", 155.8], ["2024", 120.8], ["2025", -6.3], ["2026 至今", -48.6]];
POST({caption:'比特幣每年漲跌',theme:'ink',width:1600,height:900,
  title:'比特幣每年漲跌：第一次連兩年收黑？',titleSize:48,titleY:96,footer:['',''],
  draw:T=>{
    let g='';const X0=300,X1=1440,LO=-80,HI=330,Z=X0+(X1-X0)*(-LO)/(HI-LO);
    const x=v=>X0+(X1-X0)*(Math.max(LO,Math.min(HI,v))-LO)/(HI-LO);
    const top=160,rh=54;
    for(const t of [-50,0,100,200,300]){g+=`<line x1="${x(t)}" x2="${x(t)}" y1="${top-10}" y2="${top+rh*ROWS.length}" stroke="${T.grid}" stroke-opacity="${t===0?0.6:0.13}" stroke-width="2"/>`;
      g+=`<text x="${x(t)}" y="${top+rh*ROWS.length+38}" class="ax" text-anchor="middle">${t>0?'+':''}${t}%</text>`;}
    ROWS.forEach(([lab,v],i)=>{
      const yy=top+rh*i+8,h=rh-16,neg=v<0,hl=neg;
      const a=Math.min(x(v),Z),w=Math.abs(x(v)-Z);
      g+=`<rect x="${a}" y="${yy}" width="${Math.max(w,4)}" height="${h}" rx="8" fill="${hl?T.fg:T.dim}" fill-opacity="${hl?1:0.45}"/>`;
      if(v>HI){const bx=x(HI)-40;g+=`<line x1="${bx}" x2="${bx+14}" y1="${yy+h+4}" y2="${yy-4}" stroke="${T.bg||'#1b1b1d'}" stroke-width="7"/><line x1="${bx+12}" x2="${bx+26}" y1="${yy+h+4}" y2="${yy-4}" stroke="${T.bg||'#1b1b1d'}" stroke-width="7"/>`;}
      g+=`<text x="${X0-150}" y="${yy+h/2+11}" class="yr" text-anchor="start" fill="${hl?T.fg:T.text}">${lab}</text>`;
      const txt=(v>0?'+':'')+v.toLocaleString('en-US')+'%';
      g+=neg?`<text x="${Z+16}" y="${yy+h/2+11}" class="vl" fill="${T.fg}">${txt}</text>`:(v>HI?`<text x="${x(HI)-70}" y="${yy+h/2+11}" class="vl" text-anchor="end" fill="${T.text}">${txt}</text>`:`<text x="${x(v)+14}" y="${yy+h/2+11}" class="vl" fill="${T.text}">${txt}</text>`);
    });
    g+=`<style>.vl{font-size:30px;font-weight:700}.yr{font-size:30px;font-weight:700}.sm{fill:${T.dim};font-size:28px}.big{font-size:52px;font-weight:700}.ax{font-size:26px!important}</style>`;
    return g;}
});
