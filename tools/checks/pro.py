"""Volume VI: every lesson done with and without the AI, downloads, dictation marking, French typography, nothing sideways."""
from playwright.sync_api import sync_playwright as P
import pathlib,re,unicodedata
U='file://'+str(pathlib.Path(__file__).resolve().parents[2]/'index.html')
plain=lambda s:unicodedata.normalize('NFD',s.replace('\u2019',"'").replace('œ','oe')).encode('ascii','ignore').decode()
MOCK='''window.__p=[];const R=p=>/"r":\\[/.test(p)?{r:[1,2,3,4].map(()=>({juste:"oui",mot:"Bien vu."})),langue:[]}:{bilan:"Votre texte est clair.",ton:"Le ton convient.",langue:[{you:"etudie",better:"étudié",why:"accent"},{you:"rencontrer un délai",better:"tenir un délai",why:"calque"}]};window.claude={use:async n=>n!=="sample"?null:{json:async p=>{__p.push(p);return R(p)}}}'''
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');bad=[];er=[]
    for w,ai in((1200,1),(390,0)):
        g=b.new_context(viewport={'width':w,'height':900},reduced_motion='reduce',accept_downloads=True).new_page();g.on('pageerror',lambda e:er.append(str(e)))
        if ai:g.add_init_script(MOCK)
        g.goto(U+'#course');g.wait_for_timeout(400);g.click('a.cover[href="#volume-6"]');g.wait_for_timeout(200)
        wide=lambda t:g.evaluate('document.documentElement.scrollWidth')>w and bad.append((w,t,'sideways'));wide('list');N=g.evaluate('PD.length')
        if not ai:
            with g.expect_download() as d:g.click('[data-a=pcards]')
            T=open(d.value.path(),encoding='utf8').read().split('\n')
            if len(T)!=N*12 or any(len(x.split('\t'))!=2 or '_____' not in x for x in T):bad.append(('cards',len(T)))
            print(d.value.suggested_filename,'|',T[0])
        G=g.evaluate("PD.flatMap(d=>d.mots.map(m=>m.en))")
        if len(set(G))!=len(G) or len(set(X:=g.evaluate("PD.flatMap(d=>d.mots.map(m=>m.x))")))!=len(X):bad.append(('repeated',[x for x in G if G.count(x)>1]))
        for n in range(1,N+1):
            g.evaluate('h=>location.hash=h',f'pro-{n}');g.wait_for_timeout(150);wide(n);g.screenshot(path=f'/tmp/t/pro-{n}-{w}.png',full_page=True)
            t=g.inner_text('main')
            slips=[m.group(0) for m in re.finditer(r".{0,12}(?:[A-Za-zé]'|(?<![\s~])[?!;](?=\s|$)|\"|undefined| [?!;:»]).{0,5}",t.replace('\u00a0','~'))]
            if slips:bad.append((n,'typography',slips[:4]))
            A=g.evaluate("n=>{const Q=proQ(n);return[...Q.now,...Q.old].map(([m,id])=>[id,m.a])}",n) if False else g.evaluate("n=>[...document.querySelectorAll('.gap input')].map(e=>{const [,,k,j]=e.id.match(/p(\\d+)-([vr])-(\\d+)/)?['','',e.id.split('-')[1],+e.id.split('-')[2]]:[];const q=e.closest('label').innerText.trim();const m=PD.flatMap(d=>d.mots).find(m=>m.en===e.closest('fieldset').querySelector('.note').textContent);return[e.id,(e.id.includes('-u-')?proAgain(m):m).a]})",n)
            if len(A)!=(12 if n==1 else 15) or len({a[1][0] for a in A})!=len(A):bad.append((n,'gaps',[a[1][0] for a in A]))
            for i,(id,a) in enumerate(A):g.fill('#'+id,plain(a[-1]) if i else 'zz')
            g.click('[data-a=pcheck]')
            if f'{len(A)-1} sur {len(A)}' not in g.inner_text('main'):bad.append((n,'marking'))
            g.click('[data-a=pagain]');v=lambda:g.evaluate("[...document.querySelectorAll('.gap input')].map(e=>[e.value,e.disabled])")
            if v()[0]!=['',False] or any(not x or not d for x,d in v()[1:]):bad.append((n,'try again loses right answers',v()))
            g.fill('#'+A[0][0],plain(A[0][1][0]));g.click('[data-a=pcheck]')
            if f'{len(A)} sur {len(A)}' not in g.inner_text('main'):bad.append((n,'second try'))
            g.click('[data-a=pagain]')
            if any(x or d for x,d in v()):bad.append((n,'start again keeps answers'))
            for i,(id,a) in enumerate(A):g.fill('#'+id,plain(a[-1]) if i else 'zz')
            g.click('[data-a=pcheck]')
            if ai:
                g.click('[data-k=m][data-a=pavis]')
                if 'Écrivez d’abord' not in g.inner_text('main'):bad.append((n,'empty'))
                g.fill(f'#p{n}-w','Nous sommes prets.');g.click('[data-k=m][data-a=pavis]');g.wait_for_timeout(150)
                if 'tenir un délai' not in g.inner_text('main') or 'étudié' in g.inner_text('.pavis'):bad.append((n,'advice'))
            if g.locator(f'#p{n}-e-0').count():
                g.fill(f'#p{n}-e-0','les fichiers');g.click('[data-k=ec]')
                if g.inner_text('main').count('Réponse possible')<4 or not g.locator('.ptxt').count():bad.append((n,'compare'))
                if ai:
                    g.click('[data-k=e][data-a=pavis]');g.wait_for_timeout(150)
                    if g.inner_text('main').count('Bien vu.')!=4:bad.append((n,'listening advice'))
            else:
                D=g.evaluate('n=>PD[n-1].dictee.map(x=>x[0])',n);X=max(re.findall(r'[^\W\d_]+',D[1]),key=len)
                for j,s in enumerate(D):g.fill(f'#p{n}-d-{j}',plain(s).lower().rstrip('.') if j!=1 else plain(s).replace(plain(X),plain(X)[:-1]+'zz'))
                g.click('[data-k=dc]')
                if '4 phrases sans faute sur 5' not in g.inner_text('main') or len(g.locator('.pq u').all_inner_texts())!=1 or X not in g.locator('.pq u').first.inner_text():bad.append((n,'dictation',g.locator('.pq u').all_inner_texts()))
            if ai:
                g.fill(f'#p{n}-c','Bonjour, merci.');g.click('[data-k=c][data-a=pavis]');g.wait_for_timeout(150)
                if 'Le ton convient.' not in g.inner_text('#part-3'):bad.append((n,'email advice'))
                q=g.evaluate('__p[__p.length-1]');q=q if isinstance(q,str) else str(q)
                if 'Commentez uniquement la langue' not in q or g.evaluate('n=>PD[n-1].courriel.points[0]',n) in q:bad.append((n,'email prompt'))
            elif g.locator('[data-a=pavis]').count():bad.append((n,'advice offered without the AI'))
            g.click('[data-k=co]');wide((n,'after'))
            if g.locator('.ptxt').count():g.click('.ptxt>button')
            k=g.locator('.pen button').count();want=12+len(A)+(4+2 if g.locator('.ptxt').count() else 5)+3
            for i in range(k):
                g.locator('.pen button').nth(i).click()
            E=g.locator('.pen div').all_inner_texts();wide((n,'english'))
            if k!=want or len(E)!=k or any(not x.strip() or '"' in x or "'" in x or 'undefined' in x for x in E):bad.append((n,'english',k,want,len(E)))
            g.screenshot(path=f'/tmp/t/pro-{n}-{w}-en.png',full_page=True)
            q=g.evaluate("n=>[PD[n-1].courriel.corps,PE[n-1].corps,PD[n-1].courriel.modele,PE[n-1].modele,(PD[n-1].ecoute||{texte:''}).texte,PE[n-1].texte||''].map(x=>x.split('\\n').length)",n)
            if q[0]!=q[1] or q[2]!=q[3] or q[4]!=q[5]:bad.append((n,'paragraphs',q))
            if 'Une réponse possible' not in g.inner_text('main') and 'une réponse possible' not in g.inner_text('main').lower():bad.append((n,'model'))
            done=lambda:g.evaluate("n=>!!JSON.parse(localStorage.getItem('fr-jesse-1')).les['p'+n]",n)
            if done():bad.append((n,'finished before the quiz'))
            st=lambda:g.evaluate("k=>JSON.parse(localStorage.getItem('fr-jesse-1')).wq[k]",f'p{n}');W=g.evaluate('n=>PRO_WORDS[n-1]',n)
            for turn in(0,1):
                g.click('[data-a=wqstart]')
                g.click('[data-a=wqdunno]');g.click('[data-a=wqnext]')
                for _ in range(40):
                    q=st()
                    if not q['deck']:break
                    j,to=q['deck'][0];v=W[j];g.fill('#wq-in',v[1].split(',')[0] if to=='en' else plain(v['sp'][_%len(v['sp'])] if isinstance(v,dict) else v[0]));g.keyboard.press('Enter')
                    if len(st()['deck'])!=len(q['deck'])-1:bad.append((n,'quiz',v[0],to));g.click('[data-a=wqnext]')
                if st()['deck'] or len(st()['miss'])!=1:bad.append((n,'quiz not finished'))
                g.evaluate("document.querySelector('.bravo')?.remove()")
            wide((n,'quiz'))
            if not g.evaluate("n=>JSON.parse(localStorage.getItem('fr-jesse-1')).les['p'+n]",n):bad.append((n,'not finished'))
            g.screenshot(path=f'/tmp/t/pro-{n}-{w}-b.png',full_page=True)
        g.evaluate("location.hash='volume-6'");g.wait_for_timeout(150);wide('volume')
        if f'{N} of {N} lessons finished' not in g.locator('.cover').first.text_content():bad.append('count')
        g.screenshot(path=f'/tmp/t/vol6-{w}.png',full_page=True)
        g.click('#vall-6')
        if g.locator('.everyl .lessons a').count()!=N:bad.append('all lessons')
        for c in range(1,(N+7)//8+1):
            g.evaluate('h=>location.hash=h',f'work-{c}');g.wait_for_timeout(120);wide(f'work-{c}');g.screenshot(path=f'/tmp/t/work-{c}-{w}.png',full_page=True)
            if g.locator('.lessons a').count()!=8:bad.append(('chapter',c))
        for h in('course','flashcards'):g.evaluate('h=>location.hash=h',h);g.wait_for_timeout(150);wide(h);g.screenshot(path=f'/tmp/t/{h}-{w}.png',full_page=True)
        g.evaluate("location.hash='pro'");g.wait_for_timeout(150)
        if not g.url.endswith('#volume-6'):bad.append('old address')
    print('bad',bad,'ERR',er)
