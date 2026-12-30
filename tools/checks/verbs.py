"""The Verbs page: every verb opens in every tense, and twelve rounds of practice in each can be answered right and wrong."""
from playwright.sync_api import sync_playwright as P
import pathlib,sys
U='file://'+str(pathlib.Path(__file__).resolve().parents[2]/'index.html')
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');g=b.new_page(viewport={'width':1200,'height':900});er=[];g.on('pageerror',lambda e:er.append(str(e)));g.goto(U+'#verbs');g.wait_for_timeout(400);bad=[]
    for t in range(9):
        g.click(f'[data-a=vtense][data-i="{t}"]');print('\n##',g.inner_text('[data-a=vtense][aria-pressed=true]'))
        for v,f,en in g.evaluate("t=>VERBS.flatMap(g=>g.verbs.map(w=>[w.v,verbForms(g,w,t).map(formText),verbEnglish(w,t,0)+' / '+verbEnglish(w,t,2)]))",t):
            g.locator(f'[data-a=vpick][data-v="{v}"]').click();print(v+':',', '.join(f),'|',en);m=g.inner_text('main')
            if not all(x in m for x in f) or 'undefined' in m:bad.append((t,v))
        for n in range(12):
            s=g.evaluate("""t=>[...document.querySelectorAll('fieldset.gap')].map(f=>{const nt=f.querySelector('.note').innerText,who=t===8?nt.split('with ').pop():f.querySelector('label').innerText.trim().toLowerCase().replace(/^il faut (que |qu\\u2019)/,'').replace('\\u2019',''),v=f.querySelector('.note').innerText.split(',')[0],w0=who==='j'?'je':who,p={je:0,tu:1,il:2,elle:2,on:2,nous:3,vous:4,ils:5,elles:5}[w0],G=VERBS.find(G=>G.verbs.some(w=>w.v===v));return[who+' '+v,verbAnswers(G,G.verbs.find(w=>w.v===v),t,p,w0)[0],f.querySelector('input').id]})""",t)
            for i,(q,a,d) in enumerate(s):g.fill('#'+d,'xx' if i==0 else a)
            g.click('[data-a=vcheck]');x='5 of 6.' in g.inner_text('main') and not g.locator('main img[src*=tick]').count()
            g.click('[data-a=vagain]');g.fill('#'+s[0][2],s[0][1]);g.click('[data-a=vcheck]')
            if not(x and '6 of 6.' in g.inner_text('main') and g.locator('main img[src*=tick]').count()==1):bad.append((t,n))
            if n<2:print([q+' = '+a for q,a,_ in s])
            g.click('[data-a=vnew]')
    print('bad',bad,'ERR',er)
