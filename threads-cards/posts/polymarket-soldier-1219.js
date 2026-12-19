// DOJ 4/23 起訴新聞稿：Van Dyke 涉用機密資訊在 Polymarket 獲利逾 40 萬美元，電信詐欺最高 20 年。CNN 12/18：陪審團電信詐欺有罪、其餘 4 項無罪；檢方稱市場當時估 7%。Reuters、AP、BBC 標題同報；動區：量刑 2027/6/25
const card=require('./lib-textcard.js');
POST({caption:'押注馬杜羅的特種兵。',theme:'ink',width:1600,height:900,
  title:'參與抓捕馬杜羅的美軍，在 Polymarket 押注被判詐欺',titleSize:48,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['紐約聯邦陪審團 12 月 18 日判決',44,true],
    ['行動前在 Polymarket 押「馬杜羅下台」',40,false],
    ['市場當時估機率約 7%',40,false],
    ['電信詐欺有罪，其餘 4 項無罪',48,true],
    ['電信詐欺最高可判 20 年',36,false],
  ],
  stats:[['獲利','逾 40 萬美元','Polymarket'],['罪名','1 有罪 4 無罪','陪審團'],['最高刑期','20 年','電信詐欺']]}),
});
