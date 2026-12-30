"""The 13 verbs-only lessons: built, drilled, built into sentences and finished, with right, wrong and accentless answers; nothing repeated or sideways."""
from playwright.sync_api import sync_playwright as P
import pathlib,collections,unicodedata
U='file://'+str(pathlib.Path(__file__).resolve().parents[2]/'index.html')
plain=lambda s:unicodedata.normalize('NFD',s).encode('ascii','ignore').decode() if '\u2019' not in s and 'œ' not in s else s
MOCK='''window.__p=[];window.claude={use:async n=>n!=="sample"?null:{json:async p=>{__p.push(p);return{verdict:"Lovely sentence.",fixes:[]}},text:async p=>"",complete:async p=>{__p.push(p);return JSON.stringify({verdict:"Lovely sentence.",fixes:[]})}}}'''
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');bad=[];er=[]
    for w in(1200,390):
        g=b.new_context(viewport={'width':w,'height':900},reduced_motion='reduce').new_page();g.on('pageerror',lambda e:er.append(str(e)))
        if w==1200:g.add_init_script(MOCK)
        g.goto(U);g.wait_for_timeout(400);st=lambda:g.evaluate("JSON.parse(localStorage.getItem('fr-jesse-1'))")
        for k in range(13):
            t=f't{k+1}';ps=k==12
            def poses(when):
                c=collections.Counter(g.evaluate("[...document.querySelectorAll('main img[src^=\"guide/\"]')].map(e=>e.getAttribute('src'))"));d=[x for x,n in c.items() if n>1]
                if d or g.evaluate('document.documentElement.scrollWidth')>w or 'undefined' in g.inner_text('main') or 'Coming soon' in g.inner_text('main'):bad.append((w,k+1,when,d))
            g.evaluate('h=>location.hash=h',f'tense-{k+1}');g.wait_for_timeout(120);poses('first')
            if w==1200:g.screenshot(path=f'/tmp/t/bonus-{k+1}.png',full_page=True)
            elif k in(4,12):g.screenshot(path=f'/tmp/t/bonus-{k+1}-m.png',full_page=True)
            if g.locator('.forms table').count()!=(4) or len(g.query_selector_all('[data-gap]'))!=10 or (g.locator(f'#{t}-w').count()==1)==ps:bad.append((w,k+1,'parts'))
            # drill: one wrong, then all right without accents
            D=g.evaluate('k=>bonusAsk(k,0,5).map(x=>x.q[1])',k);D=g.evaluate('k=>BL[k].gaps.map(q=>q[1])',k)+D;ids=g.evaluate("[...document.querySelectorAll('[data-gap]')].map(e=>e.id)")
            for j,(d,a) in enumerate(zip(ids,D)):g.fill(f'[id="{d}"]','zz' if j==3 else plain(a) if j%2 else a)
            g.click('[data-a=bcheck]')
            if '9 of 10.' not in g.inner_text('main'):bad.append((w,k+1,'drill nine'))
            g.click('[data-a=again]');g.fill(f'[id="{ids[3]}"]',D[3]);g.click('[data-a=bcheck]');poses('drilled')
            if '10 of 10.' not in g.inner_text('main'):bad.append((w,k+1,'drill ten',D))
            # sentences
            S=g.evaluate('k=>jumbleList("t"+(k+1))',k)
            if len(S)!=5:bad.append((k+1,'five sentences',len(S)))
            for _ in range(2):
                j=st()['jum'].get(t) if t in st().get('jum',{}) else None
                n0=g.locator('#build .tray .tile').count();tp=g.evaluate("()=>0")
                en=g.inner_text('#build p.say');s=next(x for x in S if x[1]==en);words=s[0].replace('\u00a0',' ').rstrip(' .?!').replace(',','').replace('.','').split()
                for wd in words:
                    T=g.locator('#build .tray .tile');i=next(i for i in range(T.count()) if T.nth(i).inner_text().lower()==wd.lower());T.nth(i).click()
                if 'Correct.' not in g.inner_text('#build'):bad.append((w,k+1,'build',s[0]))
                g.click('#build [data-a=nextsent]')
            # writing
            if not ps:
                g.click('[data-a=bmark]')
                if 'Write something first.' not in g.inner_text('main'):bad.append((w,k+1,'empty writing'))
                if w==1200:
                    g.fill(f'#{t}-w','Je suis là.');g.click('[data-a=bmark]');g.wait_for_timeout(150)
                    q=g.evaluate('__p.at(-1)||""');q=q if isinstance(q,str) else str(q)
                    if 'practising one tense' not in q or not g.locator('.peek').count():bad.append((k+1,'feedback',q[:80]))
                    if g.locator('.peek-x').count():g.click('.peek-x');g.wait_for_timeout(350)
            # quiz, twice
            for r in range(2):
                g.locator('[data-a=vqstart]').click();A=g.evaluate('([k,r])=>bonusAsk(k,5+r*10,10)',[k,r])
                if len({a['v']+(a.get('who') or a.get('form')) for a in A})!=10:bad.append((k+1,r,'quiz repeats itself'))
                for n in range(12):
                    dq=st()['vq'][t]['deck']
                    if not dq:break
                    x=A[dq[0]];card=g.inner_text('.wq .say')
                    if card!=(x['form'] if ps else x['en']):bad.append((k+1,'card',card))
                    if n==0:
                        g.fill('#vq-in','zzz');g.keyboard.press('Enter')
                        if 'Not this time' not in g.inner_text('.wq') or x['a'][0] not in g.inner_text('.wq'):bad.append((k+1,'miss'))
                        poses('missed');g.keyboard.press('Enter');continue
                    a=x['a'][0] if n%3 else x['a'][-1];g.fill('#vq-in',a if n%2 else plain(a));g.keyboard.press('Enter')
                    if len(st()['vq'][t]['deck'])!=len(dq)-1:bad.append((k+1,'refused',a))
                if 'Lesson finished' not in g.inner_text('main') or not st()['les'].get(f'b{k+1}'):bad.append((w,k+1,r,'not finished'))
                g.wait_for_timeout(30);g.evaluate("document.querySelector('.bravo')?.remove()")
            poses('finished')
        g.evaluate("location.hash='unit-5'");g.wait_for_timeout(100)
        if '0 of 8' not in g.inner_text('main') or g.locator('.bonus .pd.todo').count():bad.append((w,'chapter page'))
    print('bad',bad[:14],len(bad),'ERR',er[:4])
