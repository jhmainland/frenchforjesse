"""Grammar and Dictionary: nothing missing, every link lands on the lesson that shows the item, search narrows and counts, nothing sideways."""
from playwright.sync_api import sync_playwright as P
import pathlib,re
U='file://'+str(pathlib.Path(__file__).resolve().parents[2]/'index.html')
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');bad=[];er=[]
    for w in(1200,1000,940,390):
        g=b.new_page(viewport={'width':w,'height':900});g.on('pageerror',lambda e:er.append(str(e)));g.goto(U);g.wait_for_timeout(300)
        for h in('grammar','dictionary'):
            g.click(f'nav a[href="#{h}"]');g.wait_for_timeout(200)
            if g.evaluate('document.documentElement.scrollWidth')>w or g.locator('nav [aria-current]').inner_text().lower()!=h or g.evaluate("[...document.querySelectorAll('nav a')].some(a=>a.getBoundingClientRect().right>innerWidth)"):bad.append((w,h,'layout'))
            g.screenshot(path=f'/tmp/lib-{h}-{w}.png')
    g=b.new_page(viewport={'width':1200,'height':900});g.on('pageerror',lambda e:er.append(str(e)));g.goto(U+'#grammar');g.wait_for_timeout(300)
    vis=lambda:g.evaluate("[...document.querySelectorAll('.libi')].filter(x=>x.offsetParent).map(x=>x.innerText)");note=lambda:g.inner_text('#lib-n')
    n=len(vis());want=g.evaluate("UNITS.reduce((s,u)=>s+1+[u.first,...u.lessons].reduce((t,l)=>t+l.points.length+l.notes.length,0),0)+BL.reduce((s,L)=>s+L.tips.length+L.notes.length,0)");print('tips and notes',n,'of',want)
    want-=2 # François saying hello and goodbye is not grammar
    if n!=want or any('Meet your guide' in x for x in vis()):bad.append('grammar count')
    I=g.evaluate("[...document.querySelectorAll('.libi')].map(x=>[x.querySelector('a').hash,x.querySelector('.tp').textContent,x.querySelector('a').innerText])")
    g.goto(U+'#dictionary');g.wait_for_timeout(300);n=len(vis());want=g.evaluate("new Set([...UNITS.flatMap(u=>u.v),...PRO_WORDS.flat()].map(v=>v[0].toLowerCase()+'|'+v[1])).size");print('words',n,'of',want,'letters',g.evaluate("[...document.querySelectorAll('.libg h2')].map(x=>x.textContent).join('')"))
    if n!=want:bad.append('word count')
    D=g.evaluate("[...document.querySelectorAll('.libi')].map(x=>[x.querySelector('a').hash,x.querySelector('.tp').textContent,x.querySelector('a').innerText])")
    for q,has in(('pomme','la pomme'),('PÂTÉ',None),('ecole','l’école'),('vais','aller'),('apple','la pomme'),("l'eau",'l’eau'),('zzzz',None),('on',None)):
        g.fill('#lib-q',q);v=vis();t=note()
        if q!='zzzz' and has and not any(x.startswith(has) for x in v) or t!=(f'{len(v)} found' if v else 'Nothing found') or len(v)>=n:bad.append((q,len(v),t))
        print(q,t,end='; ')
        if g.evaluate("[...document.querySelectorAll('.libg')].some(x=>x.offsetParent&&![...x.querySelectorAll('.libi')].some(y=>y.offsetParent))"):bad.append((q,'empty letter'))
    g.fill('#lib-q','');print()
    if note() or len(vis())!=n:bad.append('clearing')
    g.fill('#lib-q','pomme');g.click('nav a[href="#grammar"]');g.wait_for_timeout(150)
    if g.input_value('#lib-q'):bad.append('search kept on the next page')
    g.fill('#lib-q','subjunctive');print('subjunctive',note())
    seen={}
    for h,t,l in I+D:
        if h not in seen:g.evaluate('h=>location.hash=h',h);g.wait_for_timeout(12);seen[h]=(g.evaluate("document.querySelector('main').textContent"),g.inner_text('main'))
        if t not in seen[h][0] or (f"Lesson {int(h.split('-')[2])+1} of" if h[1]=='u' else f"Leçon {(int(h[5:])-1)%8+1} sur" if h[1]=='p' else 'Bonus lesson') .lower() not in seen[h][1].lower():bad.append((h,t,'not on that lesson'))
    print('bad',bad[:12],'ERR',er)
