// Zcash 持幣者投票 98.5% 支持出塊時間 25 秒縮到 20 秒（約 227 萬 / 230 萬 ZEC）；礦工投票多數未表態；最大礦池 Foundry 反對，稱孤塊率會上升，先降孤塊再說；投票不具約束力，需開發者納入 NU7.1；11 月 NU7 已由 75 秒降到 25 秒（Bloomingbit、Phemex、Coinotag，CoinDesk 引述 Foundry）
const card=require('./lib-textcard.js');
POST({
  caption:'持幣者說要快，礦工說等等。',
  theme:'ink',width:1600,height:900,
  title:'Zcash 想把出塊縮到 20 秒，最大礦池說不',titleSize:52,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['持幣者：98.5% 支持',44,true],
    ['出塊時間 25 秒縮到 20 秒',32,false],
    ['最大礦池 Foundry：先不要',44,false],
    ['理由：孤塊變多，成本算礦工的',44,false],
    ['投票沒有約束力，要看開發者',32,false],
  ],
  stats:[['持幣者支持','98.5%','約 230 萬 ZEC 投票'],['上次升級','75 → 25 秒','11 月 NU7'],['這次','25 → 20 秒','尚未定案']]}),
});
