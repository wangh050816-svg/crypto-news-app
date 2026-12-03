// 孫宇晨 2026/4 起訴 World Liberty，指其保留可凍結代幣的權限，約 3.2 億美元 WLFI 被凍（CoinDesk、Cybernews）；12/2 World Liberty 以同類權限凍結幣安駭客約 2,780 萬美元 USD1，已回流幣安（Yahoo Finance、Cointelegraph、動區）
const card=require('./lib-textcard.js');
POST({
  caption:'能凍駭客的錢，也能凍你的錢。',
  theme:'ink',width:1600,height:900,
  title:'孫宇晨告它亂凍幣，川普家族轉身凍了駭客 2,780 萬',titleSize:46,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['4 月：孫宇晨告 World Liberty',44,false],
    ['說它偷留後門，凍了他約 3.2 億美元的幣',32,false],
    ['12 月：World Liberty 用同一招',44,false],
    ['凍住幣安駭客約 2,780 萬美元 USD1',44,true],
    ['錢已經還給幣安',32,false],
  ],
  stats:[['孫宇晨被凍','約 3.2 億','美元 WLFI'],['駭客被凍','約 2,780 萬','美元 USD1'],['同一種權限','凍結代幣','發行方可控']]}),
});
