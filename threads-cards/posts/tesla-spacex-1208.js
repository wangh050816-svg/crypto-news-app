// CNBC、Fox Business、Electrek 12/7：Tesla、SpaceX 因估值等條件談不攏終止合併討論；Tesla 常規盤收跌 10.36%、SpaceX 跌 2.89%（CNBC）；AP：那斯達克 -1.49%、標普 -1.02%；當天為 23/5 延長交易首日
const card=require('./lib-textcard.js');
POST({
  caption:'特斯拉和 SpaceX，合併談破了。',
  theme:'ink',width:1600,height:900,
  title:'特斯拉和 SpaceX，合併談破了',titleSize:56,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['兩家公司週一宣布終止合併討論',40,false],
    ['估值等條件談不攏',48,true],
    ['特斯拉單日跌掉一成',40,false],
    ['同一天，美股第一次延長到 23 小時交易',40,false],
    ['那斯達克收跌 1.49%',40,true],
  ],
  stats:[['特斯拉','-10.36%','12/7 收盤'],['SpaceX','-2.89%','12/7 收盤'],['那斯達克','-1.49%','12/7 收盤']]}),
});
