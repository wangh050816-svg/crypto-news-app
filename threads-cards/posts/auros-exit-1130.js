// CoinDesk 11/26 引述兩位知情人士：香港做市商 Auros 正在收掉業務，公司未證實；共同創辦人 2024 年 7 月稱占全球交易所成交量約 4%；2022 年受 FTX 拖累，2023 年 3 月獲 1,700 萬美元紓困；9/29 才推出 OTC 平台 Aurora（crypto.news、ForkLog、FinanceFeeds）
const card=require('./lib-textcard.js');
POST({
  caption:'市場少了一個掛單的人。',
  theme:'ink',width:1600,height:900,
  title:'做市商 Auros 傳出收攤，公司還沒證實',titleSize:54,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['曾自稱占全球成交量約 4%',44,true],
    ['2024 年共同創辦人的說法',32,false],
    ['2022 年被 FTX 拖垮過一次',44,false],
    ['2 個月前才推出新的 OTC 平台',44,false],
    ['做市商一走，小幣的買賣盤會變薄',32,false],
  ],
  stats:[['成交量占比','約 4%','2024 年自稱'],['消息來源','兩位知情人士','公司未證實'],['影響','買賣盤變薄','小幣最明顯']]}),
});
