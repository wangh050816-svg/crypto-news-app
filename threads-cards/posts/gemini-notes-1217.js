// SEC S-3/A（2026/12/14）：Gemini Premium Yield Notes，最高 5,000 萬美元浮動利率活期票據，最低 1,000 美元，資金用於保證金借貸與一般用途，贖回可能動用公司現金或出售未設押數位資產如比特幣；Cointelegraph：無存款保險、無到期日，9/30 未設押數位資產 5,120 萬美元，上市價 28 美元。GEMI 12/16 收 1.00（Yahoo）
const card=require('./lib-textcard.js');
POST({caption:'Gemini 跟用戶借錢。',theme:'ink',width:1600,height:900,
  title:'Gemini 要跟用戶借 5,000 萬美元，必要時賣比特幣',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['Gemini Premium Yield Notes',44,true],
    ['最多募 5,000 萬美元，最低投 1,000 美元',40,false],
    ['錢拿去做保證金借貸',40,false],
    ['贖回不夠，可能賣比特幣',48,true],
    ['沒有存款保險，沒有到期日',36,false],
  ],
  stats:[['GEMI 收盤','1.00 美元','週三'],['上市價','28 美元','2025 年 9 月'],['未設押數位資產','5,120 萬美元','9 月底']]}),
});
