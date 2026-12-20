// The Block 12/19：EVAA 用約 90 美元抵押借走約 121 萬美元 USDT 與 GRAM；Panoptic V2 被提走 351,024 USDC；兩者合計逾 150 萬美元，都做過多次審計。動區：EVAA 90 美元抵押借走百萬美元。Gala Games 跨鏈橋被駭，GALA 8 分鐘跌 22%（The Block），損失估計 450 萬（The Block）至 580 萬（Coinpaper）不一，圖不寫
const card=require('./lib-textcard.js');
POST({caption:'週末三起駭客。',theme:'ink',width:1600,height:900,
  title:'做過審計也沒用，週末三個協議被駭',titleSize:52,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['TON 借貸協議 EVAA',44,true],
    ['用約 90 美元抵押，借走約 121 萬美元',40,false],
    ['以太坊選擇權協議 Panoptic 也被提走 35 萬 USDC',40,false],
    ['Gala Games 跨鏈橋被駭',48,true],
    ['GALA 8 分鐘跌 22%',36,false],
  ],
  stats:[['EVAA 抵押','約 90 美元','借走 121 萬'],['Panoptic','35.1 萬 USDC','轉進混幣器'],['GALA','8 分鐘 -22%','跨鏈橋被駭']]}),
});
