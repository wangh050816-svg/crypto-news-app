// 纏論結構圖：Coinbase BTC-USD 日收盤 12/04～01/01（1/2 未收完，只標盤中低點 46,346）
// 中樞沿用 12/29、12/31 文：12/11～12/21 收盤 43,982～47,606；12/31 盤中高 51,657；12/16 盤中低 42,450
const card=require('./lib-linecard.js');
const R=[40000,54000], X0=190,X1=960,Y0=690,Y1=200, N=29;
const y=v=>Y0-(v-R[0])/(R[1]-R[0])*(Y0-Y1), x=i=>X0+i/N*(X1-X0);
const base=card({series:[{pts:[[0, 45429], [1, 43021], [2, 46391], [3, 47399], [4, 47284], [5, 50439], [6, 46884], [7, 46935], [8, 47606], [9, 47568], [10, 45703], [11, 44238], [12, 43982], [13, 44771], [14, 45697], [15, 47045], [16, 46403], [17, 44996], [18, 47976], [19, 47003], [20, 49181], [21, 49873], [22, 49304], [23, 49249], [24, 48965], [25, 48029], [26, 49949], [27, 49316], [28, 47320]],hl:true}],xl:[[0,"12/04"],[7,"12/11"],[17,"12/21"],[28,"01/01"]],range:R,ticks:[40000,44000,48000,52000],fmt:v=>(v/1000)+'K',
  stats:[['1/1 日收盤','47,320','收回中樞上沿下方'],['守住 43,982','中樞內震盪','還沒有新的下跌段'],['收破 43,982','看 42,450','12/16 盤中低點']]});
POST({caption:'比特幣纏論結構',theme:'ink',width:1600,height:900,
  title:'衝前高失敗，比特幣兩天跌回中樞',titleSize:48,titleY:100,footer:['',''],
  draw:T=>{
    let g=`<rect x="${x(7)}" y="${y(47606)}" width="${x(17)-x(7)}" height="${y(43982)-y(47606)}" fill="${T.fg}" fill-opacity="0.12" stroke="${T.fg}" stroke-opacity="0.5" stroke-width="2"/>`;
    g+=base(T);
    g+=`<text x="${x(7)+8}" y="${y(43982)+36}" font-size="26" font-weight="700" fill="${T.fg}">中樞 約 43,982～47,606</text>`;
    for(const v of [51657,42450]) g+=`<line x1="${X0}" x2="${X1}" y1="${y(v)}" y2="${y(v)}" stroke="${T.text}" stroke-width="3" stroke-dasharray="12 10" stroke-opacity="0.7"/>`;
    g+=`<text x="${X0}" y="790" font-size="24" fill="${T.text}" fill-opacity="0.85">上虛線 51,657（12/31 盤中高點）　下虛線 42,450（12/16 盤中低點）</text>`;
    const lx=x(N);
    g+=`<circle cx="${lx}" cy="${y(46346)}" r="9" fill="${T.fg}"/>`;
    g+=`<text x="${lx-14}" y="${y(46346)+44}" text-anchor="end" font-size="24" font-weight="700" fill="${T.fg}">1/2 盤中 46,346</text>`;
    g+=`<path d="M${lx+4} ${y(46346)-14} Q${lx+10} ${y(48500)} ${lx-6} ${y(49600)}" fill="none" stroke="${T.fg}" stroke-width="4" stroke-dasharray="8 8"/>`;
    g+=`<path d="M${lx+4} ${y(46346)+16} Q${lx+10} ${y(43500)} ${lx-8} ${y(41600)}" fill="none" stroke="${T.text}" stroke-opacity="0.7" stroke-width="4" stroke-dasharray="8 8"/>`;
    return g;}
});