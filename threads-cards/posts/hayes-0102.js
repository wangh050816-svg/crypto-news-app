const card=require('./lib-textcard.js');
POST({caption:"三週前才加碼，Arthur Hayes 全部賣光",theme:'ink',width:1600,height:900,
  title:"三週前才加碼，Arthur Hayes 全部賣光",titleSize:44,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["Hayes：不知道美伊戰爭接下來會怎樣", 42, true], ["把整個投資組合賣光", 38, false], ["先停在短期美國公債", 38, false], ["部位大小與盈虧都沒公開", 38, false]],
  stats:[["12/14 長文", "加倍", "Maelstrom 方向性部位"], ["出場", "1/2", "在 X 上宣布"], ["資金去向", "美國公債", "短期"]]}),
});