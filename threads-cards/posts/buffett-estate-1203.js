// 24/7 Wall St.（12/2）：巴菲特剩餘 182,140 張 A 股、1,162 張 B 股，約 1,566 億美元，交給 Susan Thompson Buffett Foundation 與三名子女各自的基金會；蓋茲基金會不在其中（2024 年 AP：「我死後蓋茲基金會不會再拿到錢」）；B 股盤後 574.13 → 569.10（Nacionale、24/7 Wall St.、AP/ABC News）
const card=require('./lib-textcard.js');
POST({
  caption:'1,560 億美元的遺產去哪了。',
  theme:'ink',width:1600,height:900,
  title:'巴菲特 1,560 億美元遺產，蓋茲基金會一毛都拿不到',titleSize:48,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['約 1,560 億美元的波克夏股票',44,true],
    ['交給三個孩子各自的基金會',44,false],
    ['加上以亡妻命名的基金會',32,false],
    ['蓋茲基金會：不在名單上',44,true],
    ['2024 年他就說過死後不再捐',32,false],
  ],
  stats:[['遺產','約 1,560 億','美元，波克夏股票'],['蓋茲基金會','0','死後不再捐'],['B 股盤後','574 → 569','美元，幾乎沒動']]}),
});
