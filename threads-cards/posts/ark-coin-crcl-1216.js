// The Block 12/16：ARKK 週二買進 Coinbase 89,660 股、Circle 198,403 股，各約 810 萬美元；COIN 收 90.30（-4.64%，年初至今 -60%），CRCL 收 40.77（-5.95%，-49%），兩者 52 週新低。ARK 官方 12/16 ARKK 持股檔：CRCL 3.39%、COIN 3.20%
const card=require('./lib-textcard.js');
POST({caption:'Cathie Wood 跌了又買。',theme:'ink',width:1600,height:900,
  title:'Coinbase、Circle 創一年新低，Cathie Wood 又買了',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['週二兩檔同時創 52 週新低',40,false],
    ['方舟 ARKK 各買約 810 萬美元',48,true],
    ['Coinbase 買 89,660 股',40,false],
    ['Circle 買 198,403 股',40,false],
    ['兩檔在 ARKK 的權重都約 3%',36,false],
  ],
  stats:[['Coinbase','90.30 美元','週二收盤，今年跌 60%'],['Circle','40.77 美元','週二收盤，今年跌 49%'],['ARKK 權重','3.39%、3.20%','Circle、Coinbase']]}),
});
