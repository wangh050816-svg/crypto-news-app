// CME FedWatch（經 BTCC 12/3：91.9%；FrenzyCap、MarketIntelLabs 12/4：約 92%）；Fed 行事曆：12/9 14:00 ET 決議（台灣 12/10 03:00）；目前利率 3.75%～4.00%；CoinGecko 12/6 早 BTC 約 43,244
const card=require('./lib-textcard.js');
POST({
  caption:'幣圈跌掉三成，Fed 還可能升息。',
  theme:'ink',width:1600,height:900,
  title:'比特幣跌成這樣，Fed 還可能升息',titleSize:56,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['利率期貨押 Fed 下週升息一碼',40,false],
    ['機率大約九成',48,true],
    ['利率會從 3.75%～4.00% 往上調',40,false],
    ['非農剛轉負，市場還是押升息',40,false],
    ['週四凌晨 3 點揭曉',40,true],
  ],
  stats:[['升息機率','約 92%','12/4 利率期貨'],['決議時間','12/10（四）','台灣 03:00'],['比特幣今早','約 4.3 萬','美元']]}),
});
