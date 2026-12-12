// 動區、TokenPost、TradingView 12/12：Tenev 宣布完成第一筆週末股票交易，期待盡快推出 7×24 交易；內部測試
const card=require('./lib-textcard.js');
POST({caption:'Robinhood 完成第一筆週末股票交易。',theme:'ink',width:1600,height:900,
  title:'美股也要像幣圈一樣，週末照常交易',titleSize:54,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['Robinhood 執行長 Tenev 發文',40,false],
    ['完成第一筆週末股票交易',48,true],
    ['目前是內部測試',40,false],
    ['下一步：7 天 24 小時交易',44,true],
    ['正式上線日期還沒公布',40,false],
  ],
  stats:[['現在','24×5','平日全天'],['目標','24×7','含週末'],['上線日期','未公布','內部測試中']]}),
});
