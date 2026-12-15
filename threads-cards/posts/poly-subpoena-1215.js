// 12/14 紐約市議會預測市場聽證：議長 Julie Menin 稱 Polymarket、Coinbase 未提供紐約用戶年齡與損益資料，「不提供就發傳票」；Polymarket 代表 Malea Otranto 稱會回報法務。PIX11、The Block、Crain's、Sportico、Crypto Briefing。Kalshi 21 歲以下紐約用戶 2026 前 10 月淨虧 890 萬美元（Menin 公布，Bloomberg Government、Yahoo）
const card=require('./lib-textcard.js');
POST({caption:'紐約市議會對 Polymarket 嗆傳票。',theme:'ink',width:1600,height:900,
  title:'紐約市議長當場嗆 Polymarket：不給資料就發傳票',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['預測市場聽證會，五家公司到場',40,false],
    ['議會要紐約用戶的年齡和賺賠資料',40,false],
    ['只有 Polymarket 和 Coinbase 沒交',44,true],
    ['不提供，我們就發傳票',48,true],
    ['Polymarket 代表：會再問公司法務',40,false],
  ],
  stats:[['議長','Julie Menin','紐約市議會'],['另一組數字','890 萬美元','Kalshi 21 歲以下今年淨虧'],['同一天','麻州最高法院','維持 Kalshi 體育合約禁令']]}),
});
