"""The Verbs page: every tense with every verb gives one table; "All" works for tenses or verbs but never both; practice can be answered right and wrong everywhere."""
from playwright.sync_api import sync_playwright as P
import pathlib
U='file://'+str(pathlib.Path(__file__).resolve().parents[2]/'index.html')
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');g=b.new_page(viewport={'width':1200,'height':900});er=[];g.on('pageerror',lambda e:er.append(str(e)));g.goto(U+'#verbs');g.wait_for_timeout(400);bad=[]
    B='.vbar ';T=lambda t:g.click(B+f'[data-a=vtense][data-i="{t}"]');V=lambda v:g.click(B+f'[data-a=vpick][data-v="{v}"]');on=lambda:g.evaluate("[...document.querySelectorAll('.vbar [aria-pressed=true]')].map(x=>x.dataset.i??x.dataset.v)")
    vs=g.evaluate("SHOWN.map(x=>x.w.v)");F=g.evaluate("SHOWN.map(({g:G,w})=>TENSES.map((_,t)=>verbForms(G,w,t).map(formText)))")
    ANS="(()=>{const [v,t,p,who]=S.dq,x=DRILL_PICKS.flatMap(x=>x[1]).find(x=>x.w.v===v);return [v,t,verbAnswers(x.g,x.w,t,p,who)[0],DRILL_PICKS.find(k=>k[1].some(y=>y.w.v===v))[0]]})()"
    def ask():return g.evaluate("""()=>{const n=document.querySelector('.one .note').innerText.split(', '),lab=document.querySelector('.one label').innerText.trim().toLowerCase(),v=n[0],t=TENSES.findIndex(x=>x[0].toLowerCase()===n.at(-1)),w=n.find(x=>x.startsWith('with ')),who0=w?w.slice(5):lab.replace(/^il faut (que |qu\u2019)/,'').replace('\u2019','').split(/[ \u00a0]/)[0],p={je:0,j:0,tu:1,il:2,elle:2,on:2,nous:3,vous:4,ils:5,elles:5}[who0],K=DRILL_PICKS.find(k=>k[1].some(y=>y.w.v===v)),x=K[1].find(y=>y.w.v===v);return[v,t,verbAnswers(x.g,x.w,t,p,who0==='j'?'je':who0)[0],K[0]]}""")
    def drill(tenses,picks,n):
        """Ask n questions with exactly these toggles; every other answer is typed wrong."""
        for a,want in(('dtense',tenses),('dverb',picks)):
            if g.get_attribute(f'#{a}-all','aria-pressed')=='false':g.click(f'#{a}-all')
            if g.locator(f'.dbar [data-a={a}][aria-pressed=false]').count():bad.append(('drill all',a))
            g.click(f'#{a}-all')
            if g.locator(f'.dbar [data-a={a}][aria-pressed=true]').count() or g.locator('#vd').count():bad.append(('drill none',a))
            for k in want:g.click(f'.dbar [data-k="{k}"][data-a={a}]')
        seen=set();right=0
        for i in range(n):
            if g.locator('.gap').count()!=(1):bad.append(('one at a time',tenses,picks));break
            v,t,a,k=ask();seen.add((k,t))
            if t not in tenses or k not in picks:bad.append(('outside the choice',v,t))
            g.fill('#vd','xx' if i%2 else a);g.press('#vd','Enter');m=g.inner_text('.one');right+=1-i%2
            if ('Correct.' in m)==bool(i%2) or f'{right} of {i+1} right' not in m or (i%2 and a not in m):bad.append(('marking',v,t,a,m))
            g.keyboard.press('Enter')
            if g.evaluate('document.activeElement.id')!='vd':bad.append(('focus',v))
        return seen
    for t in range(9):
        T(t)
        for k,v in enumerate(vs):
            V(v);m=g.inner_text('#vtable')
            if g.locator('#vtable table').count()!=(0 if not any(F[k][t]) else 1) and g.locator('#vtable table').count()!=1 or not all(x in m for x in F[k][t]) or 'undefined' in m or on()!=[str(t),v]:bad.append((t,v,on()))
    V('all');T(3);m=g.inner_text('#vtable')
    if on()!=['3','all',*vs] or g.locator('#vtable table').count()!=1 or not all(x in m for f in F for x in f[3]):bad.append(('all verbs',on()))
    T('all');o=on()
    if o[:10]!=['all',*map(str,range(9))] or len(o)!=11:bad.append(('both all?',o))
    for k,v in enumerate(vs):
        V(v);m=g.inner_text('#vtable')
        if on()!=['all',*map(str,range(9)),v] or not all(x in m for f in F[k] for x in f) or 'undefined' in m:bad.append(('all tenses',v,on()))
    V('all');o=on()
    if len(o)!=2+len(vs) or o[0]=='all':bad.append(('both all?',o))
    print('-er pool',g.evaluate("DRILL_PICKS.slice(0,3).map(k=>k[1].map(x=>x.w.v).join(' '))"))
    if g.locator('.dopts').count():bad.append('open at first')
    g.click('#dpick')
    ks=g.evaluate("DRILL_PICKS.map(x=>x[0])")
    for t in range(9):drill([t],['-er','-ir','-re'],8)
    print(sorted(drill([1,2],['être','avoir'],30)));drill([0],['être'],6);drill([3],['être'],4);drill(list(range(9)),ks,60)
    drill([8],['pouvoir'],0)
    g.click('#dpick')
    if g.locator('.dopts').count() or 'Tenses: impératif. Verbs: pouvoir.' not in g.inner_text('#vdrill'):bad.append(('closing',g.inner_text('#vdrill')))
    if 'no form' not in g.inner_text('.one'):bad.append('no form')
    print('bad',bad,'ERR',er)
