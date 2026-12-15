// Vitalik X 與 Ethereum Magicians 論壇（第一手）：長期安全目標定 160 bits，128 bits 不保證抗 AI 密碼分析；"rip that band-aid off"；成本：資料與運算增加約 25% 到 50%，雜湊 32→40 bytes；leanSPHINCS、leanXMSS 已採更高標準。The Block、Cointelegraph、crypto.news 同報
const card=require('./lib-textcard.js');
POST({caption:'V 神要把以太坊加密強度拉高。',theme:'ink',width:1600,height:900,
  title:'V 神：以太坊加密強度要從 128 拉到 160',titleSize:54,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['現在的業界標準是 128 位元安全',40,false],
    ['他說 AI 破解密碼的速度，可能超出預期',40,false],
    ['既然要撕掉 OK 繃，就一次撕到 160',46,true],
    ['代價是資料和運算多出 25% 到 50%',44,true],
    ['雜湊從 32 位元組變成 40 位元組',40,false],
  ],
  stats:[['提案目標','160 位元','長期安全標準'],['已經採用','兩套抗量子簽章','leanSPHINCS 與 leanXMSS'],['這一週','又談 AI 資安','週末才說不賣 ETH']]}),
});
