// 查證：The Block 12/24，單一來源
const card=require('./lib-textcard.js');
POST({caption:'山寨幣 ETF 資金',theme:'ink',width:1600,height:900,
  title:'今年山寨幣 ETF 最吸金：XRP 和 SOL',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['XRP 現貨 ETF 累計淨流入 17.6 億美元',42,true],
    ['其中約 6.15 億在 2026 年',38,false],
    ['ZEC、HYPE ETF 合計超過 4 億',38,false],
    ['比特幣、以太幣 ETF 同年淨流出',38,false],
  ],
  stats:[['XRP ETF 累計','17.6 億','美元，5 檔'],['ZEC＋HYPE','4 億+','美元，年中上市'],['以太幣 ETF','-18 億','美元，2026 年']]}),
});
