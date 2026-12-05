// Yuga Labs 副總 Quit（X）、TokenPost、Bored Ape Gazette 12/5：攻擊者利用 buyTargetNFT 呼叫 Seaport，把整個金庫以每個 1 wei 掛單買走；366 Chimpers、37 Quirkies、15 Sweeps 共 418 個（各家數字略異）；黑名單鎖住 344 隻 Chimpers
const card=require('./lib-barcard.js');
POST({
  caption:'一個 1 wei，搬空整個金庫。',
  theme:'ink',width:1600,height:900,
  title:'每個 1 wei，整個 NFT 金庫被搬空',titleSize:56,titleY:100,
  footer:['',''],
  draw:card({
    bars:[['Chimpers','366','366 個',true],['Quirkies','37','37 個',false],['Sweeps','15','15 個',false]],
    range:[0,400],ticks:[0,100,200,300,400],fmt:v=>v+'',
    stats:[['每個買價','1 wei','幾乎等於零'],['被凍結','344 隻','Chimpers，暫時無法轉移'],['合計被拿走','418 個','Yuga 副總統計']]}),
});
