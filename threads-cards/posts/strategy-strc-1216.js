// CJ Jain（Strategy IR 主管）Bitcoin Treasuries Podcast 第 100 集："Yes, we did overissue STRC when the markets were a bit enthusiastic"；重來會少調股息、保留部分現金（Decrypt、動區引 CoinDesk）。STRC 5 月中起低於 100 美元面值，最低 71.25；股息拉到 12%（Decrypt）。MSTR 12/15 收 56.76（Yahoo）
const card=require('./lib-textcard.js');
POST({caption:'Strategy 認錯。',theme:'ink',width:1600,height:900,
  title:'Strategy 高層認錯：特別股發太多了',titleSize:54,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['主持人問：STRC 是不是發太多了',40,false],
    ['對，市場太熱的時候，我們超額發行了',46,true],
    ['重來一次，股息不該一直往上調',40,false],
    ['募到的錢，也不該全部馬上買比特幣',44,true],
    ['應該留一些現金，付股息和回購',40,false],
  ],
  stats:[['說話的人','CJ Jain','Strategy 投資人關係主管'],['STRC 面值 100 美元','最低跌到 71.25','5 月中起一直低於面值'],['MSTR 週二收盤','56.76 美元','Yahoo 收盤價']]}),
});
