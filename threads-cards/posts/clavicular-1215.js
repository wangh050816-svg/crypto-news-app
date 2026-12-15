// Decrypt、CryptoSlate、CCN、TradingView：Clavicular（Braden Peters）12/8 Rasmr 直播稱兩週內揭曉中本聰；12/10 稱有確鑿證據、兩人分工；12/14 X 宣布不揭曉，稱一名家屬要求保密，未附證據；Community Note 標註無證據
const card=require('./lib-textcard.js');
POST({caption:'喊了兩週揭曉中本聰，結果收手。',theme:'ink',width:1600,height:900,
  title:'網紅喊兩週揭曉中本聰，六天後收手',titleSize:54,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['12/8 直播：兩週內公布中本聰是誰',40,false],
    ['12/10：手上有確鑿證據，是兩個人',40,false],
    ['12/14：我不會公布了',48,true],
    ['理由：其中一人的家屬拜託他別說',40,false],
    ['從頭到尾，沒拿出任何一份證據',44,true],
  ],
  stats:[['他是誰','Clavicular','20 歲直播主'],['X 上','社群註記','標註沒有證據'],['之前也有人','被指認是中本聰','有人因此躲起來']]}),
});
