// 纏論結構圖：Coinbase BTC-USD 日收盤 12/04～12/30（12/31 未收完，只標盤中高點）
// 中樞沿用 12/27、12/29 文：12/11～12/21 收盤 43,982～47,606；12/9 盤中高 51,134；12/30 盤中低 47,640；12/31 盤中高 51,657
const card=require('./lib-linecard.js');
const R=[40000,56000], X0=190,X1=960,Y0=690,Y1=200, N=26;
const y=v=>Y0-(v-R[0])/(R[1]-R[0])*(Y0-Y1), x=i=>X0+i/N*(X1-X0);
const base=card({series:[{pts:[[0, 45429], [1, 43021], [2, 46391], [3, 47399], [4, 47284], [5, 50439], [6, 46884], [7, 46935], [8, 47606], [9, 47568], [10, 45703], [11, 44238], [12, 43982], [13, 44771], [14, 45697], [15, 47045], [16, 46403], [17, 44996], [18, 47976], [19, 47003], [20, 49181], [21, 49873], [22, 49304], [23, 49249], [24, 48965], [25, 48029], [26, 49949]],hl:true}],xl:[[0,"12/04"],[7,"12/11"],[17,"12/21"],[26,"12/30"]],range:R,ticks:[40000,44000,48000,52000,56000],fmt:v=>(v/1000)+'K',
  stats:[['12/31 盤中高點','51,657','衝過 51,134 前高'],['日收盤站上 51,134','離開中樞','往上的結構才確認'],['收回 47,600 下方','回到中樞','下沿看 44,000']]});
POST({caption:'比特幣纏論結構',theme:'ink',width:1600,height:900,
  title:'比特幣衝過前高，年線收盤是關鍵',titleSize:48,titleY:100,footer:['',''],
  draw:T=>{
    let g=`<rect x="${x(7)}" y="${y(47606)}" width="${x(17)-x(7)}" height="${y(43982)-y(47606)}" fill="${T.fg}" fill-opacity="0.12" stroke="${T.fg}" stroke-opacity="0.5" stroke-width="2"/>`;
    g+=base(T);
    g+=`<text x="${x(7)+8}" y="${y(43982)+36}" font-size="26" font-weight="700" fill="${T.fg}">中樞 約 43,982～47,606</text>`;
    for(const v of [51134,47640]) g+=`<line x1="${X0}" x2="${X1}" y1="${y(v)}" y2="${y(v)}" stroke="${T.text}" stroke-width="3" stroke-dasharray="12 10" stroke-opacity="0.7"/>`;
    g+=`<text x="${X0}" y="790" font-size="24" fill="${T.text}" fill-opacity="0.85">上虛線 51,134（12/9 前高）　下虛線 47,640（12/30 盤中低點）</text>`;
    const lx=x(N+1);
    g+=`<circle cx="${lx}" cy="${y(51657)}" r="9" fill="${T.fg}"/>`;
    g+=`<text x="${lx-14}" y="${y(51657)-46}" text-anchor="end" font-size="24" font-weight="700" fill="${T.fg}">12/31 盤中 51,657</text>`;
    g+=`<path d="M${lx} ${y(51657)-14} Q${lx} ${y(54200)} ${lx-26} ${y(55400)}" fill="none" stroke="${T.fg}" stroke-width="4" stroke-dasharray="8 8"/>`;
    g+=`<path d="M${lx+2} ${y(51657)+16} Q${lx+6} ${y(46500)} ${lx-14} ${y(44200)}" fill="none" stroke="${T.text}" stroke-opacity="0.7" stroke-width="4" stroke-dasharray="8 8"/>`;
    return g;}
});