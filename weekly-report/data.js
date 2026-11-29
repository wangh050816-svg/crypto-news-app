// 纏道漫長｜每週交易觀察 — 資料檔
// 只填真實紀錄。沒有的欄位留 null，卡片會顯示「—」，不會自動補數字。
module.exports = {
  period: null,          // 例如 '2026.11.07 — 11.13'；null 顯示「待確認」
  issue: null,           // 期數，例如 'No.46'

  // 正式報單：每筆給已實現 R 值（以該筆止損距離為 1R）
  // 例：{ pair: 'BTCUSDT', side: '空', r: 1.8 }
  trades: [],

  // 社群已提供規劃、但未正式報單的分析機會（不納入績效）
  // result: null = 後續走勢待確認；或填 'TP1' / 'TP2' / 'TP3' / 'SL' / '未觸發' / 'BE'（開倉價附近離場）
  ideas: [
    { pair: 'BTCUSDT', side: '空', lev: 25, entry: [61400, 61600], tp: [60700, 60350, 59900], sl: 62200, result: 'TP3' },
    { pair: 'ETHUSDT', side: '空', lev: 15, entry: [1640, 1650],   tp: [1605, 1580, 1536],    sl: 1679,  result: 'BE' },
    { pair: 'BTCUSDT', side: '空', lev: 25, entry: [60300, 60500], tp: [59400, 58800, 57800], sl: 61100, result: 'TP3' },
  ],
};
