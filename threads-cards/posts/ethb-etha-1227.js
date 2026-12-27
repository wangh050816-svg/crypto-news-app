const card=require('./lib-textcard.js');
POST({caption:"貝萊德兩檔以太幣 ETF，資金反向",theme:'ink',width:1600,height:900,
  title:"貝萊德兩檔以太幣 ETF，資金反向",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["質押型 ETHB 吸金", 42, true], ["現貨 ETHA 今年淨流出", 38, false], ["ETHB 七到九成五部位拿去質押", 38, false], ["約 82% 質押收益每月配息", 38, false]],
  stats:[["ETHB 淨流入", "6.19 億", "美元，至 12/24"], ["ETHA 淨流出", "17.7 億", "美元，今年"], ["質押收益配發", "約 82%", "每月"]]}),
});
