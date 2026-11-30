// 11/25 KOSPI -6.16% 收 4,697.5；11/30 +6.21% 收 5,221.17，連三天上漲，盤中觸發買方 sidecar；監管與金融機構同意擴大股市穩定基金（現有 10.76 兆韓元）；外資大買（Korea Times、SBS、JKN）
const card=require('./lib-barcard.js');
POST({
  caption:'跌 6% 之後，又漲 6%。',
  theme:'ink',width:1600,height:900,
  title:'韓股五天前跌 6%，今天漲回 6%',titleSize:54,titleY:100,
  footer:['',''],
  draw:card({
    bars:[['11/25',-6.16,'-6.16%',false],['11/30',6.21,'+6.21%',true]],
    range:[-8,8],ticks:[-8,-4,0,4,8],fmt:v=>v+'%',
    stats:[['今天收盤','5,221.17','KOSPI'],['推手','穩定基金','要擴大規模'],['盤中','觸發 sidecar','程式單暫停 5 分鐘']],
  }),
});
