import json,math,sys
d=json.load(open('/tmp/claude-0/s/250981053043/scratchpad/img1220/data.json'))
P='/home/user/crypto-news-app/threads-cards/posts/'
def cut(s,start,end='2026-12-19 99'):
    return [(k,v) for k,v in d[s].items() if start<=k<=end]
def md(k): return f"{int(k[5:7])}/{int(k[8:10])}"
def nice(lo,hi,steps=4):
    span=hi-lo; raw=span/steps; mag=10**math.floor(math.log10(raw)); st=min([1,2,2.5,5,10],key=lambda m:abs(m*mag-raw))*mag
    a=math.floor(lo/st)*st; b=math.ceil(hi/st)*st; t=[]; x=a
    while x<=b+1e-9: t.append(round(x,10)); x+=st
    return [a,b],t
def fmtnum(v,dec):
    return f"{v:,.{dec}f}"
cards={}
def single(name,cid,sym,start,title,unit,dec,sub,note,end='2026-12-19 99',labels=5,last_label='收盤'):
    rows=cut(sym,start,end); vals=[v for _,v in rows]
    lo,hi=min(vals),max(vals); pad=(hi-lo)*0.12 or hi*0.05
    rg,tk=nice(max(lo-pad,0) if lo>=0 else lo-pad,hi+pad)
    pts=[[i,round(v,6)] for i,(_,v) in enumerate(rows)]
    step=max(1,(len(rows)-1)//(labels-1)); xl=[[i,md(rows[i][0])] for i in range(0,len(rows),step)]
    if xl[-1][0]!=len(rows)-1: xl[-1]=[len(rows)-1,md(rows[-1][0])]
    ch=(vals[-1]/vals[0]-1)*100
    tdec=dec if (tk[1]-tk[0])<1 else 0
    js=f"""// 資料：{note}；{rows[0][0]} 到 {rows[-1][0]} 共 {len(rows)} 筆，取收盤價
const card=require('./lib-linecard.js');
POST({{caption:'{title}',theme:'ink',width:1600,height:900,
  title:'{title}',titleSize:50,titleY:100,footer:['',''],
  draw:card({{series:[{{pts:{json.dumps(pts)},hl:true}}],xl:{json.dumps(xl,ensure_ascii=False)},range:{json.dumps(rg)},ticks:{json.dumps(tk)},fmt:v=>'{unit[0]}'+v.toLocaleString('en-US',{{maximumFractionDigits:{tdec+ (2 if tdec else 0)}}})+'{unit[1]}',
  stats:[['{md(rows[-1][0])} {last_label}','{unit[0]}{fmtnum(vals[-1],dec)}{unit[1]}','{sub}'],['區間漲跌','{ch:+.1f}%','{md(rows[0][0])} 起算'],['區間高點','{unit[0]}{fmtnum(hi,dec)}{unit[1]}','{md(rows[vals.index(hi)][0])}']]}}),
}});
"""
    open(P+name+'.js','w').write(js); cards[name]=dict(cap=title,src=note,last=vals[-1],ch=ch,first=rows[0][0],end=rows[-1][0])
single('trend-coin-1220','','COIN','2026-11-18','Coinbase 股價近一個月走勢',('','美元'),2,'Yahoo 收盤','Yahoo Finance COIN')
single('trend-eth-1220','','ETH','2026-11-19','以太坊近一個月走勢',('',''),0,'美元，Coinbase','Coinbase ETH-USD 日線')
single('trend-btc-1220','','BTC','2026-11-19','比特幣近一個月走勢',('',''),0,'美元，Coinbase','Coinbase BTC-USD 日線')
single('trend-hood-1220','','HOOD','2026-11-18','Robinhood 股價近一個月走勢',('','美元'),2,'Yahoo 收盤','Yahoo Finance HOOD')
single('trend-gemi-1220','','GEMI','2026-10-01','Gemini 股價近三個月走勢',('','美元'),2,'Yahoo 收盤','Yahoo Finance GEMI')
single('trend-ant-1220','','ANT','2026-11-19','Anthropic 上市以來股價',('','美元'),2,'Yahoo 收盤','Yahoo Finance ANT')
single('trend-torn-1220','','tornado-cash','2026-11-19','TORN 近一個月走勢（美元）',('',''),2,'美元，CoinGecko','CoinGecko tornado-cash 日資料')
single('trend-spx-1220','','spx6900','2026-09-21','SPX6900 近三個月走勢（美元）',('',''),3,'美元，CoinGecko','CoinGecko spx6900 日資料')
single('trend-wlfi-1220','','world-liberty-financial','2026-09-21','WLFI 近三個月走勢（美元）',('',''),4,'美元，CoinGecko','CoinGecko world-liberty-financial 日資料')
single('trend-gala-1220','','GALA_H','2026-12-18 13:00','GALA 被駭前後的價格（美元）',('',''),5,'美元，CoinGecko 小時資料','CoinGecko gala 小時資料（台灣時間）',end='2026-12-21 00:00',last_label='最新',labels=4)
# 多線：比特幣與黃金自 9/30
def multi(name,title,syms,start,names,note,sub):
    rows={s:dict(cut(s,start)) for s in syms}
    keys=sorted(set.intersection(*[set(r) for r in rows.values()]))
    series=[];allv=[]
    for j,s in enumerate(syms):
        b=rows[s][keys[0]];pts=[[i,round((rows[s][k]/b-1)*100,2)] for i,k in enumerate(keys)];allv+= [p[1] for p in pts]
        series.append(dict(pts=pts,hl=j==0,name=names[j],dash=(j==len(syms)-1 and len(syms)>2)))
    rg,tk=nice(min(allv)-5,max(allv)+5)
    step=max(1,(len(keys)-1)//4); xl=[[i,md(keys[i])] for i in range(0,len(keys),step)]; xl[-1]=[len(keys)-1,md(keys[-1])]
    last=[s['pts'][-1][1] for s in series]
    st=[[f"{names[j]}",f"{last[j]:+.1f}%",sub] for j in range(len(syms))][:3]
    js=f"""// 資料：{note}；{keys[0]} 到 {keys[-1]}，各自以首日收盤為 0%
const card=require('./lib-linecard.js');
POST({{caption:'{title}',theme:'ink',width:1600,height:900,
  title:'{title}',titleSize:50,titleY:100,footer:['',''],
  draw:card({{series:{json.dumps(series,ensure_ascii=False)},xl:{json.dumps(xl,ensure_ascii=False)},range:{json.dumps(rg)},ticks:{json.dumps(tk)},fmt:v=>v+'%',
  stats:{json.dumps(st,ensure_ascii=False)}}}),
}});
"""
    open(P+name+'.js','w').write(js); cards[name]=dict(cap=title,src=note,last=last,first=keys[0],end=keys[-1])
multi('trend-btc-gold-1220','9 月底以來，比特幣和黃金一起跌',['BTC','GC=F'],'2026-09-30',['比特幣','黃金'],'Coinbase BTC-USD 日線、Yahoo GC=F 收盤',f'9/30 起算')
multi('trend-cryptostocks-1220','今年加密股和標普 500 的走勢',['MSTR','COIN','^GSPC'],'2025-12-31',['Strategy','Coinbase','標普 500'],'Yahoo 收盤','年初起算')
json.dump(cards,open('/tmp/claude-0/s/250981053043/scratchpad/img1220/cards.json','w'),ensure_ascii=False,indent=0)
for k,v in cards.items(): print(k,v)
