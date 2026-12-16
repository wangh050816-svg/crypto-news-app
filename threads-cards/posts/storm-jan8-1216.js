// The Block 12/16、ForkLog、Incrypted：SDNY 排定 2027/1/8 14:30 ET 口頭裁決 Roman Storm 無罪判決動議；2025/8 陪審團判無照匯款共謀成立，洗錢共謀與違反 IEEPA 制裁未達一致；動議 2025/9 提出，4 月言詞辯論
const card=require('./lib-textcard.js');
POST({caption:'Roman Storm 1 月 8 日見分曉。',theme:'ink',width:1600,height:900,
  title:'Tornado Cash 開發者，1 月 8 日聽裁決',titleSize:52,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['紐約南區法院排定口頭裁決',40,false],
    ['Roman Storm 能不能改判無罪',48,true],
    ['無照匯款共謀：陪審團判有罪',40,false],
    ['洗錢、違反制裁：陪審團沒有共識',40,false],
    ['開源程式的開發者，要不要為使用者負責',36,true],
  ],
  stats:[['裁決時間','1 月 9 日','台灣時間凌晨 3:30'],['陪審團判決','2025 年 8 月','一項成立'],['案子起點','2023 年 8 月','已經三年多']]}),
});
