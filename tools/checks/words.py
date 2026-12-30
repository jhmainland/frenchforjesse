"""Word Drill and the review switches in the Dictionary: only finished lessons unless switched, every word once, misses come back, new lessons join the round, volumes and direction can be chosen, and nothing is wider than the screen."""
from playwright.sync_api import sync_playwright as P
import pathlib,re,json
U='file://'+str(pathlib.Path(__file__).resolve().parents[2]/'index.html')
bad=[];er=[]
def want(ok,*x):
    if not ok:bad.append(x)
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for w in(1200,390):
        g=b.new_page(viewport={'width':w,'height':900});g.on('pageerror',lambda e:er.append(str(e)));g.goto(U+'#words');g.wait_for_timeout(400)
        S=lambda:g.evaluate("JSON.parse(localStorage.getItem('fr-jesse-1')||'{}')")
        wide=lambda t:want(g.evaluate("document.documentElement.scrollWidth<=innerWidth"),w,'wide',t)
        def put(js):
            g.evaluate("js=>{const s=JSON.parse(localStorage.getItem('fr-jesse-1')||'{}');new Function('s',js)(s);localStorage.setItem('fr-jesse-1',JSON.stringify(s))}",js);g.reload();g.wait_for_timeout(300)
        W=lambda k:g.evaluate("k=>{if(k[0]==='p')return PRO_WORDS[k.slice(1)-1].map(v=>[v[0],v[1]]);const m=k.match(/^u(\\d+)(?:-l(\\d+))?$/),u=UNITS[m[1]-1],l=m[2]?u.lessons.find(x=>x.n==m[2]):u.first;return u.v.slice(l.from,l.to)}",k)
        want('No words yet' in g.inner_text('main') and not g.locator('#wd-in').count(),w,'empty');wide('empty');g.screenshot(path=f'/tmp/t/words0-{w}.png',full_page=True)
        put("s.ord=2;s.done={0:true};s.les={'1-1':true,p2:true,p9:true,b1:true}")
        n=len({(v[0].lower(),v[1]) for k in('u1','u1-l1','p2','p9') for v in W(k)});want(f'0 of {n} words right' in g.inner_text('main'),w,'count',n);want('Volume' not in g.inner_text('.dbar .kh'),w,'x')
        def answer(good=True):
            c=S()['wd']['deck'][0];to=S().get('wt') or c[2];v=W(c[0])[c[1]]
            g.fill('#wd-in',(re.sub(r'\([^)]*\)','',re.split(r'[,;:?]',v[1])[0]).strip() if to=='en' else v[0]) if good else 'zzz');g.keyboard.press('Enter');return c
        g.fill('#wd-in','');m=answer(False);want('Not this time' in g.inner_text('.wq'),w,'miss');g.screenshot(path=f'/tmp/t/words2-{w}.png',full_page=True)
        g.reload();g.wait_for_timeout(300);want(g.locator('#wd-next').count()==1,w,'reload keeps the miss');g.click('#wd-next');want(S()['wd']['deck'][6]==m,w,'miss comes back')
        for i in range(3):answer()
        want(f'3 of {n} words right' in g.inner_text('main'),w,'three right');wide('one');g.screenshot(path=f'/tmp/t/words1-{w}.png',full_page=True)
        put("s.les['1-2']=true");n2=len({(v[0].lower(),v[1]) for k in('u1','u1-l1','u1-l2','p2','p9') for v in W(k)});want(f'3 of {n2} words right' in g.inner_text('main'),w,'new lesson joins')
        g.click('#wdpick');g.click('#wdvol-6');wide('options');g.screenshot(path=f'/tmp/t/words3-{w}.png',full_page=True);want(all(c[0][0]=='p' for c in S()['wd']['deck']),w,'volume six only');want(g.locator('[data-a=wdvol]').count()==3,w,'only volumes with finished lessons')
        g.click('#wddir-tp');want('What is this in French' in g.inner_text('.wq') and 'un or une' in g.inner_text('.wq'),w,'direction')
        for i in range(60):
            if not S()['wd']['deck']:break
            q=len(S()['wd']['deck']);c=answer()
            if len(S()['wd']['deck'])!=q-1:bad.append((w,'marked wrong',c,W(c[0])[c[1]]));g.click('[data-a=wdright]')
        want('Every word right' in g.inner_text('main'),w,'finish');wide('end');g.screenshot(path=f'/tmp/t/words4-{w}.png',full_page=True)
        g.click('[data-a=wdagain]');want('0 of 24' in g.inner_text('main'),w,'again');g.click('#wdvol-all');want(f'0 of {n2} words' in g.inner_text('main'),w,'all again')
        g.click('[data-a=wddunno]');want('No answer' in g.inner_text('.wq'),w,'dunno')
        g.evaluate("location.hash='course'");g.wait_for_timeout(100);want(f'Drill the {n2} words' in g.inner_text('main'),w,'link');wide('course');g.screenshot(path=f'/tmp/t/course-{w}.png',full_page=True)
        # switches
        g.evaluate("location.hash='dictionary'");g.wait_for_timeout(150);N=lambda:int(g.inner_text('#rv-n').split()[0]);T=lambda x:g.locator('.libi',has_text=x).first.locator('.sw')
        want(N()==n2 and g.locator('.sw[aria-checked=true]').count()==n2,w,'switches on',N(),n2);wide('dictionary');g.screenshot(path=f'/tmp/t/dict-{w}.png')
        k=g.evaluate("()=>{const x=[...document.querySelectorAll('.libi')],f=v=>x.find(e=>e.querySelector('.sw').getAttribute('aria-checked')===v).querySelector('.sw').dataset.k;return[f('true'),f('false')]}")
        g.click(f'.sw[data-k="{k[0]}"]');want(N()==n2-1,w,'off');g.click(f'.sw[data-k="{k[1]}"]');want(N()==n2,w,'on');want(g.locator('#rv-reset').is_visible(),w,'reset shown')
        g.click('[data-a=rvshow][data-k="1"]');v=g.evaluate("[...document.querySelectorAll('.libi')].filter(x=>x.offsetParent).length");want(v==n2 and f'{n2} shown' in g.inner_text('#lib-n'),w,'filter on',v)
        g.click('[data-a=rvshow][data-k="0"]');v2=g.evaluate("[...document.querySelectorAll('.libi')].filter(x=>x.offsetParent).length");want(v+v2==g.locator('.libi').count(),w,'filter off');g.click('[data-a=rvshow][data-k=all]')
        g.evaluate("window.__f=null;URL.createObjectURL=b=>{b.text().then(t=>window.__f=t);return'data:,x'};0");g.click('[data-a=rvsave]');g.wait_for_timeout(200);F=g.evaluate('window.__f') or '';L=F.split('\n');want(len(L)==n2 and all(len(x.split('\t'))==2 and 'undefined' not in x for x in L),w,'cards',len(L),L[:2]);want(f'{n2} words saved' in g.inner_text('#rv-dict'),w,'saved note')
        if w>1000:print('\n'.join(L[:2]+L[-1:]))
        g.click('.rvbar a[href="#words"]');g.wait_for_timeout(150);D=lambda:[f'{c[0]}:{c[1]}' for c in S()['wd']['deck']];want(k[0] not in D() and k[1] in D() and f'of {n2} words' in g.inner_text('main'),w,'drill follows the switches')
        g.reload();g.wait_for_timeout(300);want(f'of {n2} words' in g.inner_text('main'),w,'kept after reload')
        g.click('[data-a=wdoff]');want(f'of {n2-1} words' in g.inner_text('main') and 'is switched off' in g.inner_text('.wq'),w,'stop reviewing');wide('drill');g.screenshot(path=f'/tmp/t/words5-{w}.png',full_page=True)
        g.evaluate("location.hash='dictionary'");g.wait_for_timeout(150);g.click('#rv-reset');want(N()==n2 and not g.locator('#rv-reset').is_visible(),w,'reset')
        put("delete s.rw;s.les={};s.done={}");want(N()==0 and not g.locator('#rv-go').is_visible(),w,'none');g.click(f'.sw[data-k="{k[1]}"]');g.click('.rvbar a[href="#words"]');g.wait_for_timeout(100);want('0 of 1 words' in g.inner_text('main'),w,'one word, no lesson');g.click('[data-a=wdoff]');want('No words yet' in g.inner_text('main'),w,'back to none')
        # everything finished: still quick
        put("s.done={};s.les={};for(let i=0;i<20;i++){s.done[i]=true;for(let n=1;n<12;n++)s.les[(i+1)+'-'+n]=true}for(let n=1;n<33;n++)s.les['p'+n]=true;delete s.wd;delete s.wt;delete s.wv");g.evaluate("location.hash='words'");g.wait_for_timeout(300)
        t=g.evaluate("()=>{const t=performance.now();document.querySelector('[data-a=wddunno]').click();return performance.now()-t}");print(w,'all lessons:',g.inner_text('.dbar h2'),round(t),'ms, saved',len(json.dumps(S()))//1024,'KB')
    print('bad',bad,'ERR',er)
