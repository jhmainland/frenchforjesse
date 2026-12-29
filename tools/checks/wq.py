"""Every lesson's word quiz can be finished both ways round, and answers are judged as they should be."""
from playwright.sync_api import sync_playwright as P
import re,pathlib
U='file://'+str(pathlib.Path(__file__).resolve().parents[2]/'index.html')
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');er=[];g=b.new_page(viewport={'width':1200,'height':900});g.on('pageerror',lambda e:er.append(str(e)));g.goto(U);g.wait_for_timeout(400)
    st=lambda k:g.evaluate("k=>JSON.parse(localStorage.getItem('fr-jesse-1')).wq[k]",k)
    L=g.evaluate("UNITS.flatMap((u,i)=>[u.first,...u.lessons].map(l=>[i,l.n,l.to-l.from,u.v.slice(l.from,l.to)]))");bad=[]
    for i,n,c,W in L:
        k=f'u{i+1}'+(f'-l{n}' if n else '');g.evaluate("h=>location.hash=h",f'unit-{i+1}-{n}');g.wait_for_timeout(40);g.click('[data-a=wqstart]');flipped=False
        for _ in range(90): # once each way round
            q=st(k)
            if not q['deck']:
                if flipped:break
                flipped=True;g.click('[data-a=wqstart]');continue
            j,to=q['deck'][0];v=W[j];ans=re.sub(r'\([^)]*\)','',re.split(r'[,;:?]',v[1])[0]).strip() if to=='en' else v[0]
            g.fill('#wq-in',ans);g.keyboard.press('Enter')
            if len(st(k)['deck'])!=len(q['deck'])-1:
                bad.append((k,v[0],v[1],to,ans))
                if g.locator('[data-a=wqright]').count():g.click('[data-a=wqright]')
                else:g.click('[data-a=wqdunno]');g.click('[data-a=wqnext]')
        else:bad.append(('stuck',k))
    s=g.evaluate("JSON.parse(localStorage.getItem('fr-jesse-1'))");print(len(L),'finished',len(s['done'])+len(s['les']),'bad',bad[:20],er)
    T=[('la pomme','la pomme','tp',1),('pomme','la pomme','tp',1),('une pomme','la pomme','tp',1),('le pomme','la pomme','tp',0),('un pomme','la pomme','tp',0),('eau',"l’eau",'tp',1),('une eau',"l’eau",'tp',1),('un eau',"l’eau",'tp',0),('deja','déjà','tp',1),('soeur','la sœur','tp',1),('reveiller','se réveiller','tp',1),('grande','grand','tp',1),('les cheveu','les cheveux','tp',0),('to work','travailler','en',1),('work','travailler','en',1),('appel','la pomme','en',0),('aple','la pomme','en',1),("l'hopital","l’hôpital",'tp',1)]
    for t,w,to,exp in T:
        r=g.evaluate("""([t,w,to])=>{const u=UNITS.findIndex(u=>u.v.some(v=>v[0]===w)),j=UNITS[u].v.findIndex(v=>v[0]===w),l=[UNITS[u].first,...UNITS[u].lessons].find(l=>j>=l.from&&j<l.to),k='u'+(u+1)+(l.n?'-l'+l.n:'');const s=JSON.parse(localStorage.getItem('fr-jesse-1'));s.wq[k]={dir:Array(l.to-l.from).fill("en"),miss:[],deck:[[j-l.from,to],[0,to]]};localStorage.setItem('fr-jesse-1',JSON.stringify(s));return [k,`unit-${u+1}-${l.n}`]}""",[t,w,to])
        g.goto('about:blank');g.goto(U+'#'+r[1]);g.wait_for_timeout(120);g.fill('#wq-in',t);g.keyboard.press('Enter')
        if (len(st(r[0])['deck'])==1)!=bool(exp):print('WRONG',t,w)
    print('ERR',er)
