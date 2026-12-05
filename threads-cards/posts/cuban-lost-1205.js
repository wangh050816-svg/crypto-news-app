// Decrypt 12/4、The Block 12/3：Mark Cuban 稱 BTC 與多數加密貨幣 lost their way；智能合約 App Store 浪潮 never happened；仍持有數百萬美元加密資產 just in case I'm wrong
const card=require('./lib-textcard.js');
POST({
  caption:'嘴上說幣圈迷路了，手上還留著幾百萬。',
  theme:'ink',width:1600,height:900,
  title:'他說幣圈迷路了，卻還留著幾百萬',titleSize:56,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['Mark Cuban：比特幣和大部分加密貨幣迷路了',40,false],
    ['曾經以為智能合約會帶來 App Store 浪潮',40,false],
    ['他自己說：我錯了，那從沒發生',48,true],
    ['但他手上還有幾百萬美元的幣',40,false],
    ['理由是：萬一我錯了',40,true],
  ],
  stats:[['他的評價','最令人失望','美國主流科技裡'],['持有部位','數百萬美元','只剩過去一小部分'],['比特幣今早','約 4.5 萬','美元']]}),
});
