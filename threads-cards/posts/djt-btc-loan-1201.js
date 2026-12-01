// Trump Media 以比特幣擔保借約 4.5 億美元，加上手上現金，買回全部 8.835 億美元 0% 可轉債（2028/5 到期，持有人可要求週一買回）；未揭露貸方、到期日、質押數量；9/30 持有約 15,649 BTC；代理執行長稱合併 TAE 後會賣出未質押的比特幣（Cointelegraph、Bitcoin Magazine、crypto.news）
const card=require('./lib-barcard.js');
POST({
  caption:'債少一半，比特幣押出去了。',
  theme:'ink',width:1600,height:900,
  title:'川普媒體押比特幣借錢，還掉 8.8 億美元可轉債',titleSize:50,titleY:100,
  footer:['',''],
  draw:card({
    bars:[['還掉的可轉債',8.835,'8.84 億美元',false],['新借的比特幣貸款',4.5,'約 4.5 億美元',true]],
    range:[0,10],ticks:[0,2,4,6,8,10],fmt:v=>v+' 億',
    stats:[['持有比特幣','約 1.56 萬顆','9/30 數字'],['貸款條件','未揭露','貸方、到期日'],['之後','賣未質押的幣','合併 TAE 後']],
  }),
});
