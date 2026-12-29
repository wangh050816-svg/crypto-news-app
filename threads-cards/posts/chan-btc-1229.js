// 纏論結構圖：Coinbase BTC-USD 日收盤 11/28～12/28（12/29 未收完不畫）
// 中樞沿用 12/27 文：12/11～12/21 收盤 43,982～47,606；12/28 盤中低 47,646；12/9 高 51,134
const card=require('./lib-linecard.js');
const R=[38000,62000], X0=190,X1=960,Y0=690,Y1=200, N=30;
const y=v=>Y0-(v-R[0])/(R[1]-R[0])*(Y0-Y1), x=i=>X0+i/N*(X1-X0);
const base=card({series:[{pts:[[0, 59316], [1, 59939], [2, 59540], [3, 59627], [4, 58857], [5, 52753], [6, 45429], [7, 43021], [8, 46391], [9, 47399], [10, 47284], [11, 50439], [12, 46884], [13, 46935], [14, 47606], [15, 47568], [16, 45703], [17, 44238], [18, 43982], [19, 44771], [20, 45697], [21, 47045], [22, 46403], [23, 44996], [24, 47976], [25, 47003], [26, 49181], [27, 49873], [28, 49304], [29, 49249], [30, 48965]],hl:true}],xl:[[0, "11/28"], [7, "12/05"], [18, "12/16"], [30, "12/28"]],range:R,ticks:[40000,45000,50000,55000,60000],fmt:v=>(v/1000)+'K',
  stats:[['空襲後盤中低點','47,646','12/28，差 40 美元碰中樞'],['守住 47,600','上看 51,134','站上才算離開中樞'],['收盤跌回 47,600 下方','回到中樞','下沿看 44,000']]});
POST({caption:'比特幣纏論結構',theme:'ink',width:1600,height:900,
  title:'空襲砸到中樞上沿，比特幣的兩種劇本',titleSize:48,titleY:100,footer:['',''],
  draw:T=>{
    let g=`<rect x="${x(13)}" y="${y(47606)}" width="${x(23)-x(13)}" height="${y(43982)-y(47606)}" fill="${T.fg}" fill-opacity="0.12" stroke="${T.fg}" stroke-opacity="0.5" stroke-width="2"/>`;
    g+=base(T);
    g+=`<text x="${x(13)+8}" y="${y(43982)+36}" font-size="26" font-weight="700" fill="${T.fg}">中樞 約 43,982～47,606</text>`;
    const L=[[51134,'51,134 前高',-14,x(14)],[47646,'47,646 空襲後低點',-14,x(13)+8]];
    for(const [v,t,dy,tx] of L){g+=`<line x1="${X0}" x2="${X1}" y1="${y(v)}" y2="${y(v)}" stroke="${T.text}" stroke-width="3" stroke-dasharray="12 10" stroke-opacity="0.7"/>`;
      g+=`<text x="${tx}" y="${y(v)+dy}" font-size="26" font-weight="700" fill="${T.text}">${t}</text>`;}
    g+=`<circle cx="${x(N)}" cy="${y(47646)}" r="9" fill="${T.fg}"/>`;
    const lx=x(N), ly=y(48965);
    g+=`<path d="M${lx-6} ${ly-22} Q${lx-6} ${y(52500)} ${lx-36} ${y(54000)}" fill="none" stroke="${T.fg}" stroke-width="4" stroke-dasharray="8 8"/>`;
    g+=`<path d="M${lx+14} ${y(47646)+18} Q${lx+14} ${y(45500)} ${lx-16} ${y(44000)}" fill="none" stroke="${T.text}" stroke-opacity="0.7" stroke-width="4" stroke-dasharray="8 8"/>`;
    return g;}
});