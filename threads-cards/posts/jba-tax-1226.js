const card=require('./lib-textcard.js');
POST({caption:'日本加密稅改要望',theme:'ink',width:1600,height:900,
  title:'日本區塊鏈協會：質押稅率降到 20%',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['12/25 提交 2027 年度稅改要望',42,true],
    ['質押、借貸報酬最高約 56% 綜合課稅',38,false],
    ['幣換幣延到換回法幣才課稅',38,false],
    ['交易所代扣稅款，免報稅',38,false],
  ],
  stats:[['建議項目','9 項','JBA 要望書'],['現貨分離課稅','20.315%','預計 2028 年起'],['加密帳戶','1,492 萬','戶（10 月底）']]}),
});
