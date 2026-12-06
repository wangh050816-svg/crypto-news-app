// The Defiant、Crypto Briefing（TradingView）、TokenPost、動區 12/6：有人指 Tether 暴跌中可能賣儲備；Galaxy Research 主管 Alex Thorn：Tether 標記地址持有 96,932 BTC，自 10/22 錢包輪換後未變，約占 9/30 揭露持倉 97%；另約 3,000 BTC 在未標記地址；Thorn 估儲備緩衝可能降到 20～30 億美元
const card=require('./lib-textcard.js');
POST({
  caption:'都說 Tether 在賣，鏈上一顆都沒動。',
  theme:'ink',width:1600,height:900,
  title:'都說 Tether 在賣，鏈上一顆都沒動',titleSize:56,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['傳言：暴跌時 Tether 賣比特幣應付贖回',40,false],
    ['鏈上：96,932 顆，從 10 月底到現在沒動',48,true],
    ['Galaxy 研究主管查完說，找不到賣的證據',40,false],
    ['但他也估，Tether 的安全墊',40,false],
    ['可能只剩 20 億到 30 億美元',48,true],
  ],
  stats:[['鏈上持有','96,932 顆','比特幣，10/22 後未變'],['占揭露持倉','約 97%','9/30 季報'],['儲備緩衝','20～30 億','美元，Thorn 估計']]}),
});
