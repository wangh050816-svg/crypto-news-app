const card=require('./lib-textcard.js');
POST({caption:'幣安簽約主體改到不丹',theme:'ink',width:1600,height:900,
  title:'幣安把部分用戶的簽約主體搬到不丹',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['新版使用條款 2027/1/1 生效',42,true],
    ['簽約對象：Binance Asia Pte. Ltd.',38,false],
    ['註冊在不丹格勒普正念之城',38,false],
    ['可代理阿布達比實體提供服務',38,false],
    ['條款沒寫哪些用戶適用',38,false],
  ],
  stats:[['生效日','1/1','2027 年'],['註冊地','不丹','格勒普正念之城'],['適用用戶','未載明','條款沒寫']]}),
});
