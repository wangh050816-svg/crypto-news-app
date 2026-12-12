// Cointelegraph（引 Bloomberg）、TokenPost、The Crypto Basic 12/12：Scaramucci：could get into the 30s very easily；未放空；Coinbase 17:35 BTC 47,652；前高約 126,000（2025/10）
const card=require('./lib-barcard.js');
POST({caption:'Scaramucci：比特幣可能跌到 3 萬多。',theme:'ink',width:1600,height:900,
  title:'Scaramucci：比特幣可能跌到 3 萬多',titleSize:56,titleY:100,footer:['',''],
  draw:card({bars:[['2025/10 前高',126000,'約 12.6 萬',false],['現在',47652,'約 4.77 萬',false],['他說的區間',30000,'3 萬多',true]],range:[0,140000],ticks:[0,35000,70000,105000,140000],fmt:v=>(v/10000)+' 萬',
  stats:[['說話的人','Scaramucci','SkyBridge 創辦人'],['他的看法','3 萬多','可能投降式下跌'],['他的部位','沒有放空','仍持有比特幣']]}),
});
