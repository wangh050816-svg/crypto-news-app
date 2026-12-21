// 查證：The Block 12/20（引 WSJ）＋ The Defiant（cryptonews.net 轉載）：德拉瓦衡平法院 12/18（週五）裁定 Kathleen Allman 自任執行長、組董事會有效，De Bode 不再擔任任何職位；9 月維持現狀命令仍有效，De Bode 仍代理執行長；三人臨時董事會 Allman、Tahnee Towill、De Bode。Nathan Allman 5 月過世，32 歲，未留簽署遺囑。Ondo 資產 40 億美元、逾 50 萬持有人。遺產約 11 億美元（ONDO 0.44 美元時估）。ONDO 24 小時跌近 14%（The Block）。
const card=require('./lib-textcard.js');
POST({caption:'Ondo 控制權裁決',theme:'ink',width:1600,height:900,
  title:'32 歲創辦人過世，媽媽拿下 Ondo 執行長',titleSize:52,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['德拉瓦衡平法院 12/18 裁定',44,true],
    ['母親 Kathleen Allman 自任執行長、組董事會有效',40,false],
    ['長期擔任總裁的 De Bode 失去所有職位',40,false],
    ['但 9 月的維持現狀命令還在',48,true],
    ['De Bode 目前仍代理執行長',36,false],
  ],
  stats:[['平台資產','40 億美元','逾 50 萬持有人'],['遺產估值','約 11 億美元','ONDO 0.44 美元時'],['ONDO','約 -14%','消息後 24 小時']]}),
});
