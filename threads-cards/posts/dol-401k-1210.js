// 聯邦公報 2026-25049（EBSA，Rule，12/10 刊登）；Cointelegraph、Decrypt 12/8-9：六項安全港因素、65 天後生效、逾 9,000 萬美國人、雇主無義務提供
const card=require('./lib-textcard.js');
POST({caption:'401(k) 打開加密貨幣的門。',theme:'ink',width:1600,height:900,
  title:'401(k) 打開加密貨幣的門',titleSize:56,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['美國勞工部公布 401(k) 新規則',40,false],
    ['照六項標準評估，雇主拿到法律安全港',40,false],
    ['加密貨幣可以放進退休選單',48,true],
    ['雇主沒有義務一定要提供',40,false],
    ['今天刊登聯邦公報，65 天後生效',40,true],
  ],
  stats:[['可能受惠','9,000 萬+','美國上班族'],['評估標準','6 項','績效、費用、流動性等'],['生效時間','65 天後','約 2027 年 2 月中']]}),
});
