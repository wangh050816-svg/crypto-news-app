const card=require('./lib-textcard.js');
POST({caption:'比特幣抗量子提案讓步，同天美國點名同類曲線',theme:'ink',width:1600,height:900,
  title:'比特幣抗量子提案讓步，同天美國點名同類曲線',titleSize:44,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[['Waystone 改版', 42, true], ['新地址可只用 secp256k1', 38, false], ['向對手方案靠攏', 38, false], ['Corallo：新錢包只靠它是大錯', 38, false]],
  stats:[['草案時程', '1 月底', 'CoinDesk 報導'], ['美國發聲機構', '5 個', '要求加速汰換'], ['啟用時間', '未定', '還沒有時間表']]}),
});
