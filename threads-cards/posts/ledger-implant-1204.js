// Ledger 10 月證實 CryptoBilis 售出裝置遭植入；Karpelès 稱新發現晶片幾乎可確定與東南亞案例同款（Yahoo Tech、Forklog、Gizmodo）；Cointelegraph 12/4 may share a source
const card=require('./lib-textcard.js');
POST({
  caption:'冷錢包可能出廠前就被動過手腳。',
  theme:'ink',width:1600,height:900,
  title:'冷錢包，可能出廠前就被動過手腳',titleSize:54,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['前 Mt.Gox 執行長 Karpelès 拆開 Ledger',40,false],
    ['裡面藏著讀螢幕、偷傳助記詞的晶片',40,true],
    ['Ledger 證實：經銷商 CryptoBilis 售出的裝置被植入',30,false],
    ['他說幾台的晶片幾乎是同一款',40,false],
    ['風險可能出在你從哪裡買',44,true],
  ],
  stats:[['偷的東西','助記詞','開機設定時讀取'],['傳出方式','行動網路','內建 eSIM'],['Ledger','已證實','CryptoBilis 案']]}),
});
