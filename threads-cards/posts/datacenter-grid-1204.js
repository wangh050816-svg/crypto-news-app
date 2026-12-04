// Cointelegraph、Benzinga、FinScans 12/4：川普簽署 Bipartisan American Affordability and Jobs Act，資料中心與加密礦場需自付電網成本，FERC 90 天內提規則，公用事業不得轉嫁；落實 3/4 科技巨頭簽署的承諾
const card=require('./lib-textcard.js');
POST({
  caption:'AI 吃電吃到總統出手。',
  theme:'ink',width:1600,height:900,
  title:'AI 吃電吃到總統出手',titleSize:56,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['川普簽署新法',40,false],
    ['資料中心、比特幣礦場自付電網成本',42,true],
    ['電力公司不能轉嫁給一般用戶',32,false],
    ['科技巨頭 3 月就簽過承諾',40,false],
    ['多一筆帳的，是比特幣跌到 5 萬的礦工',38,true],
  ],
  stats:[['適用','AI＋礦場','大型運算設施'],['FERC 提規則','90 天內','聯邦能源監管'],['比特幣','約 5.08 萬','CoinGecko 17:45']]}),
});
