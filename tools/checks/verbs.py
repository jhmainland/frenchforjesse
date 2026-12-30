"""The Verbs page: every tense with every verb gives one table; "All" works for tenses or verbs but never both; practice can be answered right and wrong everywhere."""
from playwright.sync_api import sync_playwright as P
import pathlib
U='file://'+str(pathlib.Path(__file__).resolve().parents[2]/'index.html')
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');g=b.new_page(viewport={'width':1200,'height':900});er=[];g.on('pageerror',lambda e:er.append(str(e)));g.goto(U+'#verbs');g.wait_for_timeout(400);bad=[]
    B='.vbar ';T=lambda t:g.click(B+f'[data-a=vtense][data-i="{t}"]');V=lambda v:g.click(B+f'[data-a=vpick][data-v="{v}"]');on=lambda:g.evaluate("[...document.querySelectorAll('.vbar [aria-pressed=true]')].map(x=>x.dataset.i??x.dataset.v)")
    vs=g.evaluate("VERBS.flatMap(G=>G.verbs.map(w=>w.v))");F=g.evaluate("VERBS.flatMap(G=>G.verbs.map(w=>TENSES.map((_,t)=>verbForms(G,w,t).map(formText))))")
    def practice(tag,rounds):
        for n in range(rounds):
            s=g.evaluate("""()=>[...document.querySelectorAll('fieldset.gap')].map(f=>{const nt=f.querySelector('.note').innerText.split(', '),lab=f.querySelector('label').innerText.trim().toLowerCase(),blue=document.querySelector('.vbar .blue [aria-pressed=true]').dataset.i,v=nt[0],t=blue==='all'?TENSES.findIndex(x=>x[0].toLowerCase()===nt.at(-1)):+blue,w=nt.find(x=>x.startsWith('with ')),who0=w?w.slice(5):lab.replace(/^il faut (que |qu\\u2019)/,'').replace('\\u2019',''),who=who0==='j'?'je':who0,p={je:0,tu:1,il:2,elle:2,on:2,nous:3,vous:4,ils:5,elles:5}[who],G=VERBS.find(G=>G.verbs.some(w=>w.v===v));return[lab+' '+nt.join(', '),verbAnswers(G,G.verbs.find(w=>w.v===v),t,p,who)[0],f.querySelector('input').id]})""")
            if n<1:print(tag,[q+' = '+a for q,a,_ in s])
            for i,(q,a,d) in enumerate(s):g.fill(f'[id="{d}"]','xx' if i==0 else a)
            g.click('[data-a=vcheck]');x='5 of 6.' in g.inner_text('main') and not g.locator('main img[src*=tick]').count()
            g.click('[data-a=vagain]');g.fill(f'[id="{s[0][2]}"]',s[0][1]);g.click('[data-a=vcheck]')
            if not(x and '6 of 6.' in g.inner_text('main') and g.locator('main img[src*=tick]').count()==1):bad.append((tag,n))
            g.click('[data-a=vnew]')
    for t in range(9):
        T(t)
        for k,v in enumerate(vs):
            V(v);m=g.inner_text('#vtable')
            if g.locator('#vtable table').count()!=(0 if not any(F[k][t]) else 1) and g.locator('#vtable table').count()!=1 or not all(x in m for x in F[k][t]) or 'undefined' in m or on()!=[str(t),v]:bad.append((t,v,on()))
        practice(t,8)
    V('all');T(3);m=g.inner_text('#vtable')
    if on()!=['3','all'] or g.locator('#vtable table').count()!=1 or not all(x in m for f in F for x in f[3]):bad.append(('all verbs',on()))
    T('all');o=on()
    if o[0]!='all' or o[1]=='all':bad.append(('both all?',o))
    for k,v in enumerate(vs):
        V(v);m=g.inner_text('#vtable')
        if on()!=['all',v] or not all(x in m for f in F[k] for x in f) or 'undefined' in m:bad.append(('all tenses',v,on()))
        if k%7==0:practice('all '+v,3)
    V('all');o=on()
    if o[1]!='all' or o[0]=='all':bad.append(('both all?',o))
    print('bad',bad,'ERR',er)
