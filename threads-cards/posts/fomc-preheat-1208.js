// Fed 行事曆：12/9 14:00 ET 決議＝台灣 12/10 03:00；目前利率 3.75%～4.00%；Admiral Markets 12/4：FedWatch 升 1 碼機率 94.6%、2 碼 5.4%；TradingView／Seeking Alpha：市場已完全定價 12 月升息；11 月非農 -6,000
const card=require('./lib-textcard.js');
POST({
  caption:'週四凌晨 3 點，Fed 很可能再升息。',
  theme:'ink',width:1600,height:900,
  title:'週四凌晨 3 點，Fed 很可能再升息',titleSize:56,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['市場超過九成押注升 1 碼',40,false],
    ['利率區間可能升到 4%～4.25%',48,true],
    ['11 月非農還少了 6,000 人',40,false],
    ['決議之外，更要看點陣圖對明年怎麼寫',40,false],
    ['結果要等週四凌晨才知道',40,true],
  ],
  stats:[['公布時間','12/10 03:00','台灣，週四'],['目前利率','3.75%～4%','10 月維持'],['市場押升 1 碼','逾九成','CME FedWatch']]}),
});
