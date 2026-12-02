// 紐時 12/1：幣安拉美高管 Roa Santana 與向販毒集團（含 Tren de Aragua）匯款的用戶交易數十萬美元；幣安知情一年多，6 月限制帳戶、8/19 才開除；幣安承認開除拖太久；2023 年曾與美國達成 43 億美元和解（CoinDesk、Cointelegraph）
const card=require('./lib-textcard.js');
POST({
  caption:'知道一年多，才開除。',
  theme:'ink',width:1600,height:900,
  title:'紐時：幣安高管經手販毒相關資金，一年多才開除',titleSize:50,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['拉美高管和販毒集團的匯款人交易',44,false],
    ['金額達數十萬美元',32,false],
    ['幣安知情超過一年',44,true],
    ['6 月限制帳戶，8 月才開除',44,false],
    ['幣安承認：開除拖太久了',32,false],
  ],
  stats:[['知情時間','一年多','紐時根據內部紀錄'],['2023 年和解','43 億美元','違反反洗錢法'],['幣安回應','承認太慢','檢討流程']]}),
});
