// OPEC+ 11/29 會議：2027 年 Q1 產量目標維持不變；產能基準決定延到 2027/6/6 或更早；理由為市場不確定、伊朗與烏克蘭戰事（France24、Washington Times、FX Leaders）；布蘭特 11/27 結算 90.84（2 月合約）／95.44（1 月合約）
const card=require('./lib-textcard.js');
POST({
  caption:'產油國選擇先不動。',
  theme:'ink',width:1600,height:900,
  title:'OPEC+ 產量不動，最難的產能基準延到明年 6 月',titleSize:50,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['2027 年第一季：產量目標不變',44,true],
    ['各國產能基準：延到 6 月前',44,false],
    ['理由：市場不確定性太高',32,false],
    ['伊朗、烏克蘭戰事都還在',44,false],
    ['布蘭特油價仍在 90 美元以上',32,false],
  ],
  stats:[['產量目標','維持不變','2027 Q1'],['產能基準','延到 6 月','最晚 6/6'],['布蘭特','90 美元以上','11/27 結算']]}),
});
