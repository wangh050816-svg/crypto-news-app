// Incrypted、Interesting Engineering、Phemex 12/4～5：Shkreli 引 Godel Terminal 稱 OpenAI 證明 P=BQP、P-256 可破，未附證據；OpenAI 科學家 Dan Roberts 否認，前研究員 Will DePue 亦稱不實；比特幣用 secp256k1；BTC 週五晚低點約 41,6xx～42,000（各家不同）；CoinGecko 12/5 17:45 約 44,586
const card=require('./lib-textcard.js');
POST({
  caption:'一則沒證據的貼文，比特幣跌到 4.2 萬。',
  theme:'ink',width:1600,height:900,
  title:'一則沒證據的貼文，比特幣跌到 4.2 萬',titleSize:56,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['Shkreli 發文：OpenAI 證明了 P=BQP',40,false],
    ['沒有論文、沒有演算法、沒有證據',40,false],
    ['同一晚，比特幣跌到約 4.2 萬',48,true],
    ['OpenAI 科學家：我們沒有這個結果',40,false],
    ['他點名的曲線，跟比特幣用的不同條',40,true],
  ],
  stats:[['週五晚低點','約 4.2 萬','美元，各家略有差異'],['OpenAI','否認','科學家公開回應'],['今天傍晚','約 4.46 萬','美元']]}),
});
