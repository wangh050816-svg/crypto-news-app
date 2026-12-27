// 纏論結構圖：Coinbase BTC-USD 日收盤 11/28～12/26，最後一點 12/27 為盤中
// 中樞 12/11～12/21 收盤 43,982～47,606；12/26 回抽低點 48,619.65；12/25 高 50,681.33；12/9 高 51,134.41
const card=require('./lib-linecard.js');
const R=[38000,62000], X0=190,X1=960,Y0=690,Y1=200, N=29;
const y=v=>Y0-(v-R[0])/(R[1]-R[0])*(Y0-Y1), x=i=>X0+i/N*(X1-X0);
const base=card({series:[{pts:[[0, 59316], [1, 59939], [2, 59540], [3, 59627], [4, 58857], [5, 52753], [6, 45429], [7, 43021], [8, 46391], [9, 47399], [10, 47284], [11, 50439], [12, 46884], [13, 46935], [14, 47606], [15, 47568], [16, 45703], [17, 44238], [18, 43982], [19, 44771], [20, 45697], [21, 47045], [22, 46403], [23, 44996], [24, 47976], [25, 47003], [26, 49181], [27, 49873], [28, 49304], [29, 49711]],hl:true}],xl:[[0, "11/28"], [11, "12/9"], [18, "12/16"], [27, "12/25"]],range:R,ticks:[40000,45000,50000,55000,60000],fmt:v=>(v/1000)+'K',
  stats:[['回抽低點','48,620','12/26，沒回中樞'],['守住 47,600','上看 50,681','再看 51,134'],['跌回 47,600 下方','回到中樞','44,424 再測']]});
POST({caption:'比特幣纏論結構',theme:'ink',width:1600,height:900,
  title:'回抽沒進中樞，比特幣的兩種劇本',titleSize:48,titleY:100,footer:['',''],
  draw:T=>{
    let g=`<rect x="${x(13)}" y="${y(47606)}" width="${x(23)-x(13)}" height="${y(43982)-y(47606)}" fill="${T.fg}" fill-opacity="0.12" stroke="${T.fg}" stroke-opacity="0.5" stroke-width="2"/>`;
    g+=base(T);
    g+=`<text x="${x(13)+8}" y="${y(43982)+36}" font-size="26" font-weight="700" fill="${T.fg}">中樞 約 44,000～47,600</text>`;
    const L=[[51134,'51,134 前高',-14,x(14)],[48620,'48,620 回抽低點',-14,x(14)],[44424,'44,424 前低',36,X0+12]];
    for(const [v,t,dy,tx] of L){g+=`<line x1="${X0}" x2="${X1}" y1="${y(v)}" y2="${y(v)}" stroke="${T.text}" stroke-width="3" stroke-dasharray="12 10" stroke-opacity="0.7"/>`;
      g+=`<text x="${tx}" y="${y(v)+dy}" font-size="26" font-weight="700" fill="${T.text}">${t}</text>`;}
    const lx=x(N), ly=y(49711);
    g+=`<path d="M${lx-6} ${ly-22} Q${lx-6} ${y(52500)} ${lx-36} ${y(54000)}" fill="none" stroke="${T.fg}" stroke-width="4" stroke-dasharray="8 8"/>`;
    g+=`<path d="M${lx-6} ${ly+22} Q${lx-6} ${y(46000)} ${lx-36} ${y(44000)}" fill="none" stroke="${T.text}" stroke-opacity="0.7" stroke-width="4" stroke-dasharray="8 8"/>`;
    return g;}
});
