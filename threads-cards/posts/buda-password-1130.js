// Buda（智利、秘魯、哥倫比亞）11/26 公告：駭客猜中外部合作夥伴在會計平台的帳號密碼，取得約 19 萬名客戶的帳單資料（姓名、身分證號、手續費；哥倫比亞客戶含 email、電話、多數含住址）；11/19 已阻斷；官網列 80 萬以上帳戶；稱資金與錢包未受影響（Cointelegraph、GNcrypto、The Currency Analytics）
const card=require('./lib-textcard.js');
POST({
  caption:'駭客沒寫程式，只是猜密碼。',
  theme:'ink',width:1600,height:900,
  title:'猜中一組密碼，19 萬名交易所客戶資料外洩',titleSize:52,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['破口：外部合作夥伴的會計平台帳號',40,false],
    ['駭客是用猜的',32,false],
    ['外洩：約 19 萬名客戶的帳單資料',44,true],
    ['姓名、身分證號，部分含住址',44,false],
    ['交易所說：資金和錢包沒受影響',32,false],
  ],
  stats:[['受影響','約 19 萬人','Buda 公告'],['帳戶總數','80 萬以上','官網數字'],['資金','未受影響','公司說法']]}),
});
