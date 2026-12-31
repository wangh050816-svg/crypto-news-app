// 每週財經行事曆：週一到週五五欄，每欄列事件（時間、名稱、前值），重要的用重點色框
// days: [{d:'週一', date:'1/4', items:[{t:'23:00', name:'...', prev:'前值 55.4', hot:true}]}]
const C={bg:'#141210',card:'#1f1b18',line:'#302a25',acc:'#E3A07A',text:'#f2ebe4',dim:'#a89a8e'};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
module.exports=({kicker,title,days,note})=>({theme:'ink',width:1600,height:900,footer:['',''],draw:()=>{
  const W=1600,M=60,gap=18,cw=(W-2*M-gap*4)/5,top=200,H=900;
  let g=`<rect width="${W}" height="${H}" fill="${C.bg}"/>`;
  g+=`<text x="${M}" y="80" style="fill:${C.acc};font-size:28px;font-weight:700;letter-spacing:4px">${esc(kicker)}</text>`;
  g+=`<text x="${M}" y="150" style="fill:${C.text};font-size:58px;font-weight:700">${esc(title)}</text>`;
  if(note) g+=`<text x="${W-M}" y="150" text-anchor="end" style="fill:${C.dim};font-size:26px">${esc(note)}</text>`;
  days.forEach((d,i)=>{const x=M+i*(cw+gap);
    g+=`<rect x="${x}" y="${top}" width="${cw}" height="${H-top-M}" rx="20" fill="${C.card}" stroke="${C.line}" stroke-width="2"/>`;
    g+=`<text x="${x+24}" y="${top+52}" style="fill:${C.text};font-size:32px;font-weight:700">${esc(d.d)}<tspan dx="12" style="fill:${C.dim};font-size:26px;font-weight:400">${esc(d.date)}</tspan></text>`;
    g+=`<line x1="${x+24}" x2="${x+cw-24}" y1="${top+74}" y2="${top+74}" stroke="${C.line}" stroke-width="2"/>`;
    let y=top+100;
    if(!d.items.length) g+=`<text x="${x+24}" y="${y+30}" style="fill:${C.dim};font-size:26px">${esc(d.empty||'無重要數據')}</text>`;
    d.items.forEach(it=>{const lines=[].concat(it.name);const h=40+lines.length*36+(it.prev?34:0)+14;
      if(it.hot) g+=`<rect x="${x+12}" y="${y-6}" width="${cw-24}" height="${h}" rx="12" fill="rgba(227,160,122,.12)" stroke="${C.acc}" stroke-width="2"/>`;
      g+=`<text x="${x+24}" y="${y+28}" style="fill:${C.acc};font-size:28px;font-weight:700">${esc(it.t)}</text>`;
      lines.forEach((l,j)=>g+=`<text x="${x+24}" y="${y+66+j*36}" style="fill:${C.text};font-size:27px;font-weight:${it.hot?700:400}">${esc(l)}</text>`);
      if(it.prev) g+=`<text x="${x+24}" y="${y+66+lines.length*36}" style="fill:${C.dim};font-size:23px">${esc(it.prev)}</text>`;
      y+=h+18;});
  });
  return g;}});
