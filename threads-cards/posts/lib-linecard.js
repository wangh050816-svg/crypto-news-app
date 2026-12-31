// 共用版型：左邊走勢折線（不用 K 棒）、右邊三格重點數字（中文、16:9）
// series: [{pts:[[i,值],...], hl:是否強調, name:圖例}], xl: [[i,'標籤']], range:[lo,hi], ticks, fmt, last: 最後一點文字, stats
module.exports=({series,xl,range,ticks,fmt,stats,last})=>T=>{
  let g='';
  const X0=190,X1=960,Y0=690,Y1=200,[lo,hi]=range;
  const n=Math.max(...series.flatMap(s=>s.pts.map(p=>p[0])));
  const x=i=>X0+i/n*(X1-X0), y=v=>Y0-(v-lo)/(hi-lo)*(Y0-Y1);
  for(const v of ticks){
    g+=`<line x1="${X0}" x2="${X1}" y1="${y(v)}" y2="${y(v)}" stroke="${T.grid}" stroke-opacity="${v===0?0.6:0.13}" stroke-width="2"/>`;
    g+=`<text x="${X0-16}" y="${y(v)+9}" class="ax" text-anchor="end">${fmt(v)}</text>`;
  }
  for(const [i,t] of xl) g+=`<text x="${x(i)}" y="${Y0+46}" class="ax" text-anchor="middle">${t}</text>`;
  series.forEach((s,k)=>{
    const c=s.hl?T.fg:T.text;
    g+=`<polyline points="${s.pts.map(([i,v])=>`${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ')}" fill="none" stroke="${c}" stroke-opacity="${s.hl?1:0.55}" stroke-width="${s.hl?6:4}" stroke-linejoin="round" stroke-linecap="round"${s.dash?' stroke-dasharray="14 10"':''}/>`;
    const [li,lv]=s.pts.at(-1);
    g+=`<circle cx="${x(li)}" cy="${y(lv)}" r="10" fill="${c}" stroke="${T.bg}" stroke-width="4"/>`;
    if(s.name) g+=`<text x="${X0+10+k*230}" y="${Y1-30}" class="lg" fill="${c}">${s.dash?'┅':'●'} ${s.name}</text>`;
  });
  if(last){const s=series[0],[li,lv]=s.pts.at(-1);g+=`<text x="${x(li)-14}" y="${y(lv)+(last.below?58:-24)}" class="vl" text-anchor="end" fill="${T.fg}">${last.text}</text>`;}
  stats.forEach(([a,b,c],i)=>{
    const xx=1040,yy=150+i*205,w=520,h=185;
    g+=`<rect x="${xx}" y="${yy}" width="${w}" height="${h}" rx="22" fill="${T.text}" fill-opacity="0.07" stroke="${T.grid}" stroke-opacity="0.25"/>`;
    g+=`<text x="${xx+32}" y="${yy+48}" class="sm">${a}</text>`;
    g+=`<text x="${xx+32}" y="${yy+122}" class="big" fill="${i===0?T.fg:T.text}">${b}</text>`;
    g+=`<text x="${xx+32}" y="${yy+164}" class="sm">${c}</text>`;
  });
  g+=`<style>.vl{font-size:40px;font-weight:700}.lg{font-size:28px;font-weight:600}.sm{fill:${T.dim};font-size:29px}.big{font-size:58px;font-weight:700}.ax{font-size:26px!important}</style>`;
  return g;
};
