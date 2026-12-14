// The Block、Crypto Briefing、BeInCrypto、cryptonews.net 12/13 引 FT 調查：俄國 A7 透過 169 個錢包經手逾 108 億美元 USDT，其中 2025 年半年 104 億；A7 由 Ilan Shor（51%）與 Promsvyazbank 持有；Tether 2025 年 8 月與 11 月凍結其中 6 個
const card=require('./lib-textcard.js');
POST({caption:'FT：俄國公司用 USDT 搬百億美元。',theme:'ink',width:1600,height:900,
  title:'FT 調查：俄國公司用 USDT 搬了 108 億美元',titleSize:52,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['主角是俄國公司 A7',40,false],
    ['169 個錢包，經手逾 108 億美元 USDT',44,true],
    ['光 2025 年半年就跑了 104 億',40,false],
    ['老闆是被制裁的 Ilan Shor 與俄國國營銀行',40,false],
    ['Tether 只凍結了其中 6 個',44,true],
  ],
  stats:[['經手金額','逾 108 億','美元 USDT'],['錢包數','169 個','Tether 凍結 6 個'],['持股','Shor 51%','另有俄國國營銀行']]}),
});
