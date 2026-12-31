// 文字資訊卡（財經數據預告用），陶土配色，給 render.js 的 draw 模式使用
// 用法：const card=require('./lib-macrocard'); POST({...card({...}), caption:'...'})
const C={bg:'#141210',card:'#1f1b18',line:'#302a25',accent:'#E3A07A',text:'#f2ebe4',dim:'#a89a8e'};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');

module.exports=function textcard({kicker,title,time,stats=[],cases=[],width=1600,height=900}){
  return {theme:'ink',width,height,footer:['',''],draw:()=>{
    const W=width,H=height,M=70;
    let g=`<rect width="${W}" height="${H}" fill="${C.bg}"/>`;
    g+=`<style>.k{fill:${C.accent};font-size:30px;font-weight:700;letter-spacing:4px}
.t{fill:${C.text};font-size:64px;font-weight:700}.tm{fill:${C.dim};font-size:30px}
.sl{fill:${C.dim};font-size:28px}.sv{fill:${C.text};font-size:66px;font-weight:700}.su{fill:${C.dim};font-size:30px}
.ch{fill:${C.accent};font-size:32px;font-weight:700}.cb{fill:${C.text};font-size:29px}</style>`;
    g+=`<text x="${M}" y="100" class="k">${esc(kicker)}</text>`;
    g+=`<text x="${M}" y="185" class="t">${esc(title)}</text>`;
    g+=`<text x="${M}" y="238" class="tm">${esc(time)}</text>`;
    // 數字格
    const gap=28,bw=(W-2*M-gap*(stats.length-1))/stats.length,by=285,bh=190;
    stats.forEach((s,i)=>{const x=M+i*(bw+gap),hi=s.highlight;
      g+=`<rect x="${x}" y="${by}" width="${bw}" height="${bh}" rx="22" fill="${C.card}" stroke="${hi?C.accent:C.line}" stroke-width="${hi?3:2}"/>`;
      g+=`<text x="${x+36}" y="${by+58}" class="sl">${esc(s.label)}</text>`;
      g+=`<text x="${x+36}" y="${by+145}" class="sv" ${hi?`fill="${C.accent}"`:''}>${esc(s.value)}<tspan class="su" dx="12">${esc(s.unit||'')}</tspan></text>`;
    });
    // 情境格
    const cy=by+bh+36,chh=H-cy-M,cwid=(W-2*M-gap*(cases.length-1))/cases.length;
    cases.forEach((c,i)=>{const x=M+i*(cwid+gap);
      g+=`<rect x="${x}" y="${cy}" width="${cwid}" height="${chh}" rx="22" fill="${C.card}" stroke="${C.line}" stroke-width="2"/>`;
      g+=`<text x="${x+36}" y="${cy+64}" class="ch">${esc(c.head)}</text>`;
      c.lines.forEach((l,j)=>g+=`<text x="${x+36}" y="${cy+122+j*48}" class="cb">${esc(l)}</text>`);
    });
    return g;
  }};
};
