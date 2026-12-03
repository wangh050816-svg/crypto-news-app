// NSA 12/2 呼籲國安系統加速轉向後量子密碼：盤點加密依賴、新採購優先抗量子硬體；起因包括 Anthropic 的晶格密碼分析研究；白宮稱 AI 進展不構成現有加密的立即、廣泛威脅；Coinbase 稱對 BTC、ETH 無立即威脅（CNBC、The Block、Yahoo）
const card=require('./lib-textcard.js');
POST({
  caption:'美國國安局說要加快換加密。',
  theme:'ink',width:1600,height:900,
  title:'AI 研究之後，美國國安局要求加快換成抗量子加密',titleSize:48,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['NSA：國安系統要加快轉換',44,true],
    ['先盤點，新採購優先買抗量子設備',32,false],
    ['白宮：現在沒有立即、廣泛的威脅',44,false],
    ['Coinbase：比特幣、以太坊暫時安全',44,false],
    ['起因之一是 AI 的晶格密碼研究',32,false],
  ],
  stats:[['對象','國安系統','先從政府開始'],['白宮評估','無立即威脅','現有加密'],['幣圈','暫時安全','Coinbase 說法']]}),
});
