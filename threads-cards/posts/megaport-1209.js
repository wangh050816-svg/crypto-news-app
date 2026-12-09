// Megaport ASX 公告（經 Cointelegraph、The Next Web）：Latitude.sh 20 台實體伺服器遭存取、5 台遭入侵；已分析 1.3 萬 / 1.6 萬台；12/8 停牌，12/9 公告後復牌；客戶稱加密資產被盜，公司未證實
const card=require('./lib-textcard.js');
POST({caption:'驗證者的機房出事了。',theme:'ink',width:1600,height:900,
  title:'替驗證者放伺服器的機房出事了',titleSize:56,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['Megaport 旗下 Latitude.sh 遭入侵',40,false],
    ['5 台實體伺服器被攻破',48,true],
    ['客戶有以太坊、Solana 驗證者',40,false],
    ['有客戶聲稱錢包被盜',40,false],
    ['公司尚未證實資金損失',40,true],
  ],
  stats:[['已檢查','1.3 萬台','共約 1.6 萬台'],['被存取','20 台','實體伺服器'],['遭入侵','5 台','實體伺服器']]}),
});
