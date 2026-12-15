// mempool.space 第一手：區塊 980,072（AntPool）tx_count 11,423，weight 3,993,937，totalFees 166,644 sats；區塊 367,853 tx 12,239。Alex Thorn X：11,400 筆為 Runes 鑄造；動區：UNCOMMON•GOODS 免費鑄造，約 73 美元（以 4.38 萬計）
const card=require('./lib-barcard.js');
POST({caption:'11 年來最忙的比特幣區塊。',theme:'ink',width:1600,height:900,
  title:'11 年來最忙的比特幣區塊，手續費只收 73 美元',titleSize:50,titleY:100,footer:['',''],
  draw:card({bars:[['2015 年 8 月',12239,'12,239 筆',false],['12 月 14 日',11423,'11,423 筆',true]],range:[0,14000],ticks:[0,4000,8000,12000],fmt:v=>(v/1000)+' 千',
  stats:[['整塊手續費','約 73 美元','0.0017 枚比特幣'],['其中','11,400 筆','都是 Runes 免費鑄造'],['區塊空間','用掉 99.85%','史上第二多筆數']]}),
});
