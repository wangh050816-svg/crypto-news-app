// Cointelegraph、The Block 12/6：以太坊基金會研究員 Justin Drake、Antonio Sanso 稱 BN254 即使對一般電腦也應視為不安全，建議 Tornado Cash 用戶在未來幾週提領；BN254 寫死在合約、無法升級；RAILGUN、Privacy Pools 也依賴 BN254；以太坊 L1 不受影響；Vitalik 稱警告並非基於新攻擊
const card=require('./lib-textcard.js');
POST({
  caption:'以太坊基金會叫大家把錢從 Tornado Cash 領出來。',
  theme:'ink',width:1600,height:900,
  title:'以太坊基金會：Tornado Cash 的錢先領出來',titleSize:56,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['基金會研究員：BN254 曲線應該當成不安全',40,false],
    ['就算一般電腦也一樣',48,true],
    ['曲線寫死在合約裡，沒辦法升級',40,false],
    ['Vitalik：這次警告並非來自新的攻擊',40,false],
    ['一般 ETH 持有者不用動作，以太坊主網不受影響',40,true],
  ],
  stats:[['建議提領','未來幾週','Tornado Cash 用戶'],['同樣依賴','RAILGUN 等','隱私應用'],['以太坊主網','不受影響','基金會說明']]}),
});
