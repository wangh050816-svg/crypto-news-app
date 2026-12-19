import json,subprocess,os
S="\n⠀⠀\n"
NOW=subprocess.check_output(['date','-Iseconds'],env={'TZ':'Asia/Taipei'}).decode().strip()
OUT="/tmp/claude-0/s/250981053043/scratchpad/m1219/succ/out"
F="https://www.forbes.com/profile/"
C=[
dict(id="cagney-figure",person="Mike Cagney",org="SoFi、Figure",category="crypto",crypto=True,title="做完 SoFi 再創 Figure，把貸款搬上區塊鏈",
p=["Mike Cagney 從富國銀行起步，後來創過軟體公司和避險基金。","2011 年他共同創辦金融科技公司 SoFi，當了 6 年執行長，2017 年離開。2018 年他和太太 June Ou 創辦 Figure，用區塊鏈做貸款。2025 年 9 月，Figure 在那斯達克上市。","離開上一家公司後，他換了一條更新的路。","第二次創業，你會選更穩的路，還是更新的路？"],
lessons=["在傳統金融累積的經驗能帶進新技術","第二次創業可以押更前面的技術","找到能長期合作的共同創辦人"],
facts=["富國銀行起步，創辦 Finaplex、Cabezon（Figure S-1/A、Forbes）","2011 至 2017 年 SoFi 執行長兼董事長（Figure S-1/A、Forbes）","2018 年與 June Ou 創辦 Figure（Forbes；S-1/A 稱 2018 年 1 月起任執行長）","2025 年 9 月那斯達克上市（Forbes；S-1/A 2025 年 9 月申報）"],
unconf=["2017 年離開 SoFi 的原因不寫","身價依 Forbes 即時估值變動，文中不寫"],
src=[["Forbes",F+"michael-cagney/"],["SEC（Figure S-1/A）","https://www.sec.gov/Archives/edgar/data/2064124/000162828025041798/figuretechnologysolutionsi.htm"]]),
dict(id="xu-doordash",person="Tony Xu",org="DoorDash",category="平凡人翻身",crypto=False,title="在餐廳洗碗的移民小孩，創辦了 DoorDash",
p=["Tony Xu 5 歲跟著父母從中國移民美國，家裡只有 250 美元。","媽媽在中國是醫生，執照在美國不被承認，只好一天打三份工、做了 12 年，其中一份是在中餐廳當服務生，他就在那裡洗碗。2013 年，他和史丹佛同學創辦 DoorDash。","他說，做 DoorDash 是為了幫像媽媽一樣的人。","小時候看過的辛苦，後來變成他的商業模式。"],
lessons=["從自己的生活經驗找到真實需求","辛苦的起點可以變成創業動力","先做小範圍測試再擴大"],
facts=["5 歲移民、家中 250 美元、母親三份工 12 年、在中餐廳洗碗（DoorDash S-1 創辦人信，本人第一手）","母親在中國是醫生（DoorDash S-1）","2013 年共同創辦 DoorDash，與史丹佛同學（Forbes、DoorDash S-1）"],
unconf=["身價依 Forbes 即時估值變動，文中不寫"],
src=[["SEC（DoorDash S-1）","https://www.sec.gov/Archives/edgar/data/1792789/000119312520292381/d752207ds1.htm"],["Forbes",F+"tony-xu/"]]),
]
w=[]
for c in C:
    n=len(''.join(c['p']));assert 100<=n<=180,(c['id'],n)
    for t in c['p']+[c['title']]+c['lessons']: assert '不是' not in t and not any(x in t for x in '—–'),c['id']
    d=dict(person=c['person'],org=c['org'],category=c['category'],crypto=c['crypto'],title=c['title'],body=S.join(c['p']),length=n,lessons=c['lessons'],
      facts=c['facts'],unconfirmed=c['unconf'],verifyLevel="兩個以上獨立來源",sources=[{"name":a,"url":b} for a,b in c['src']],status="待審",createdAt=NOW,checkedAt=NOW,updatedAt=NOW)
    fp=f"{OUT}/{c['id']}.json";json.dump(d,open(fp,'w'),ensure_ascii=False);w.append(dict(op="set",collection="success",doc_id=c['id'],file_path=fp))
json.dump(w,open(f"{OUT}/writes.json",'w'),ensure_ascii=False)
print([(c['id'],len(''.join(c['p']))) for c in C])
