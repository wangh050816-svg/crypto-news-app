// 參院銀行委員會 12/15（美東）聽證（The Block、動區）：Alsobrooks 問 USD1 脫鉤到約 0.94 美元是否構成撤銷 WLF 有條件信託銀行執照的期中發展；OCC 局長 Gould 稱 USD1 準備充足；Warren 追問 Zachary Witkoff 銀行經驗，Gould 回限制人選會有歧視效果；阿聯酋 Tahnoon 方持有控股公司 49%（WSJ via The Block）
const card=require('./lib-textcard.js');
POST({caption:'WLF 的銀行執照，被參議員追問。',theme:'ink',width:1600,height:900,
  title:'川普家族的加密公司想當銀行，參議員輪流追問',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['8 月拿到 OCC 有條件信託銀行執照',40,false],
    ['USD1 上月一度跌到 0.94 美元',48,true],
    ['參議員問：這樣夠不夠撤銷執照',40,false],
    ['Warren 問：Witkoff 的兒子懂經營銀行嗎',44,true],
    ['OCC 局長：只找前銀行執行長，會變成歧視',36,false],
  ],
  stats:[['WLFI 代幣','11 月跌逾 50%','Dolomite 槓桿貸款疑慮'],['控股公司','49% 股權','阿聯酋 Tahnoon 方'],['OCC 說法','USD1 準備充足','可逐美元贖回']]}),
});
