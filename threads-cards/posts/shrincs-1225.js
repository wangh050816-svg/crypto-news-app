// 查證：CoinDesk 12/24（引 Delving Bitcoin 論壇分析），單一來源
const card=require('./lib-textcard.js');
POST({caption:'比特幣抗量子手續費',theme:'ink',width:1600,height:900,
  title:'比特幣抗量子方案，小額手續費可能超過 1%',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['SHRINCS 簽章較大，手續費變高',42,true],
    ['花一筆 20 美元的幣約付 1.4 美元',38,false],
    ['低於約 140 美元的幣費用超過 1%',38,false],
    ['至少 75% 的未花費輸出低於這個門檻',38,false],
  ],
  stats:[['單筆手續費','約 1.4','美元（估算）'],['20 美元那筆','7%','被手續費吃掉'],['低於門檻','75%+','未花費輸出']]}),
});
