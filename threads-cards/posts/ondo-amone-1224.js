// 查證：The Block 12/24（引新聞稿）、KuCoin 新聞；Asset Management One 由瑞穗與第一生命合資，管理資產約 5,000 億美元、超過 500 檔基金；產品、鏈、時程未公布
const card=require('./lib-textcard.js');
POST({caption:'Ondo 與 Asset Management One',theme:'ink',width:1600,height:900,
  title:'5,000 億美元日本資管，研究把 ETF 上鏈',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['Ondo 與 Asset Management One 簽合作備忘錄',40,true],
    ['研究把 ETF 等產品代幣化',38,false],
    ['對象：美國與日本以外的合格投資人',38,false],
    ['產品、區塊鏈、上線時間都未公布',38,false],
  ],
  stats:[['管理資產','約 5,000 億','美元'],['旗下基金','500+','檔'],['合資股東','瑞穗','與第一生命']]}),
});
