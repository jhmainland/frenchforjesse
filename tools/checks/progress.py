"""Finished lessons saved before the chapters were reordered (30 December 2026) follow their chapters, once only."""
from playwright.sync_api import sync_playwright as P
import pathlib,json
U='file://'+str(pathlib.Path(__file__).resolve().parents[2]/'index.html')
OLD={"done":{"0":True,"4":True,"7":True,"9":True},"les":{"2-3":True,"5-2":True,"6-1":True,"8-6":True,"8-7":True,"9-4":True,"10-5":True},"d":{"u8-x":"a","u1-x":"b","u11-x":"c"},"chk":{"u5-l1-dr":{"n":1}},"results":[{"id":"r","ts":1}],"vt":3}
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');er=[]
    g=b.new_page();g.on('pageerror',lambda e:er.append(str(e)));g.goto(U);g.evaluate("v=>localStorage.setItem('fr-jesse-1',v)",json.dumps(OLD));bad=[]
    for _ in range(3): # moving twice would scramble it
        g.reload();g.wait_for_timeout(300);g.goto(U+'#verbs');g.wait_for_timeout(200);g.click('.vbar [data-i="2"]');s=g.evaluate("JSON.parse(localStorage.getItem('fr-jesse-1'))")
        if sorted(s['done'])!=['0','4','5','8'] or sorted(s['les'])!=sorted(['2-3','6-2','7-1','6-8','5-7','10-4','9-5']) or 'u8-x' in s['d'] or s['d'].get('u11-x')!='c' or s['d'].get('u1-x')!='b' or 'u5-l1-dr' in s['chk'] or len(s['results'])!=1:bad.append(s)
    n=b.new_context().new_page();n.goto(U+'#verbs');n.wait_for_timeout(300);n.click('.vbar [data-i="2"]');n.evaluate("()=>{const s=JSON.parse(localStorage.getItem('fr-jesse-1'));s.les['8-2']=true;localStorage.setItem('fr-jesse-1',JSON.stringify(s))}");n.reload();n.wait_for_timeout(300);n.click('.vbar [data-i="1"]')
    if n.evaluate("Object.keys(JSON.parse(localStorage.getItem('fr-jesse-1')).les)")!=['8-2']:bad.append('new learner moved')
    print('bad',bad,'ERR',er)
