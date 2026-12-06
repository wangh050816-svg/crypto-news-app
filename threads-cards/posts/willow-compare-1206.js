// 2024/12/9 Google 發表 Willow（The Block 2024/12/10 Bernstein：威脅仍在數十年後，當天下跌主因是 10 萬附近槓桿過高）；2024/12/17 BTC 歷史高點 108,135（Quartz、Decrypt；各家 108,1xx～108,3xx）；2026/12/5 OpenAI、Anthropic 證實加密弱點（The Hacker News、Engadget）；CoinGecko 每日價：12/2 約 59,633 → 12/6 約 43,042（約 -28%）
const card=require('./lib-textcard.js');
POST({
  caption:'兩次量子恐慌，結局完全相反。',
  theme:'ink',width:1600,height:900,
  title:'兩次量子恐慌，結局完全相反',titleSize:56,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['2024 年 12 月，Google 發表 Willow',40,false],
    ['8 天後，比特幣創下 108,135 新高',48,true],
    ['2026 年 12 月，AI 實驗室證實加密弱點',40,false],
    ['比特幣一週跌掉快三成',48,true],
    ['同樣的疑慮，市場這次選擇相信',40,false],
  ],
  stats:[['2024 年','創新高','Willow 發表 8 天後'],['2026 年','約 -28%','12/2 到 12/6'],['比特幣今早','約 4.3 萬','美元']]}),
});
