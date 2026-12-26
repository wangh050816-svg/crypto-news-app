const card=require('./lib-textcard.js');
POST({caption:'東京電力賣掉挖礦子公司',theme:'ink',width:1600,height:900,
  title:'日本最大電力公司，悄悄賣掉比特幣礦場',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['Agile Energy X 全部股份轉給社長的公司',42,true],
    ['東電沒另外公告，售價與原因保密',38,false],
    ['當初要消化電網用不完的太陽能',38,false],
    ['下一步改用北海道溫泉冒出的天然氣',38,false],
  ],
  stats:[['股份轉讓','8/18','2026 年'],['設立資本','3.5 億','日圓，含資本準備金'],['東電持股','0%','轉讓後']]}),
});
