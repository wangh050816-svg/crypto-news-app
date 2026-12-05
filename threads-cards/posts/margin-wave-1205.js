// The Block、Cointelegraph（引路透）12/5：Trump Media 轉 2,500 萬美元給 Blockchain.com 補保證金，2 億美元比特幣抵押貸款；CoinDesk：Maple CEO Sid Powell 稱整個產業都在發追繳，借款人目前都有回應
const card=require('./lib-textcard.js');
POST({
  caption:'追繳通知，開始一封一封寄出去。',
  theme:'ink',width:1600,height:900,
  title:'追繳通知，開始一封一封寄出去',titleSize:56,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['川普媒體被追繳，匯了 2,500 萬美元補保證金',40,true],
    ['那筆貸款本金是 2 億美元',40,false],
    ['Maple 執行長：整個產業都在發追繳',48,true],
    ['目前借款人都還補得上',40,false],
    ['問題是，下一次還補不補得上',40,false],
  ],
  stats:[['補進保證金','2,500 萬','美元，路透報導'],['貸款金額','2 億','美元，Blockchain.com'],['比特幣','約 4.46 萬','美元，今天傍晚']]}),
});
