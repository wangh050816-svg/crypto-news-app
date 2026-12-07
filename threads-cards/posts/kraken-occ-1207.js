// Kraken 官方部落格 12/4、Cointelegraph 12/6：Payward（Kraken 母公司）獲 OCC 有條件核准設立 Payward National Trust Company；5/8 提出申請；正式營運前須完成 OCC 其餘條件；提供聯邦監管的機構託管，不收存款、不放貸
const card=require('./lib-textcard.js');
POST({
  caption:'Kraken 拿到美國聯邦信託銀行的門票。',
  theme:'ink',width:1600,height:900,
  title:'Kraken 拿到聯邦信託銀行的門票',titleSize:56,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['美國貨幣監理署有條件核准 Kraken 母公司',40,false],
    ['設立全國性信託銀行',48,true],
    ['做機構託管，不收存款，也不放貸',40,false],
    ['還要補完監理署的條件，才能開始營運',40,false],
    ['交易所正在變成受銀行監管的機構',40,true],
  ],
  stats:[['提出申請','5/8','2026 年'],['有條件核准','12/4','官方公告'],['營運時間','未定','條件完成後公布']]}),
});
