const card=require('./lib-textcard.js');
POST({caption:"門頭溝轉出 34,358 顆比特幣",theme:'ink',width:1600,height:900,
  title:"門頭溝轉出 34,358 顆比特幣",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["約 16.6 億美元分兩筆轉出", 42, true], ["6 月以來首次動用", 38, false], ["接收方還沒被辨識", 38, false], ["還款期限延到 2027/10", 38, false]],
  stats:[["轉出數量", "34,358 顆", "比特幣"], ["價值", "約 16.6 億", "美元"], ["若轉給外部", "約 28.8 顆", "Mt. Gox 剩餘"]]}),
});