// Delving Bitcoin（Antoine Poinsot 12/7 22:53 UTC，十名開發者）＋Cointelegraph、The Block、動區 12/8：新輸出型別類似 P2MR，簽章用 SHRINCS 或 SHRINCS＋P-521，橢圓曲線樹葉只支援 P-521，不保留 secp256k1；SHRINCS 無狀態簽章最大 5,777 位元組；討論串對拿掉 secp256k1 有異議
const card=require('./lib-textcard.js');
POST({
  caption:'比特幣用了 17 年的曲線，開發者提議拿掉。',
  theme:'ink',width:1600,height:900,
  title:'比特幣用了 17 年的曲線，開發者提議拿掉',titleSize:56,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['十名核心開發者公布比特幣密碼學升級設計',40,false],
    ['現行的 secp256k1 不再保留',48,true],
    ['新簽章改用雜湊式 SHRINCS',40,false],
    ['另一條路用更大的 P-521 曲線',40,false],
    ['開發者圈還在吵',40,true],
  ],
  stats:[['提出設計','10 人','核心開發者'],['新簽章','SHRINCS','雜湊式、抗量子'],['舊曲線','退場','secp256k1']]}),
});
