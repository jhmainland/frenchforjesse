"""The front page shared with Lainim Tok Pisin (needs that repository beside this one): both links, both languages, and one username for the two courses with their progress kept apart."""
from playwright.sync_api import sync_playwright as P
import pathlib,json,re,sys
R=pathlib.Path(__file__).resolve().parents[2];T=R.parent/'lainimtokpisin';bad=[];er=[];DB={};down=[False]
def want(ok,*x):
    if not ok:bad.append(x)
want((R/'names.js').read_text()==(T/'names.js').read_text(),'names.js differs between the two repositories')
def serve(r):
    if down[0]:return r.abort()
    n=re.search(r'/learners/([^?]+)',r.request.url)[1];H={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*','Access-Control-Allow-Methods':'*'}
    if r.request.method=='OPTIONS':return r.fulfill(status=200,headers=H)
    if r.request.method=='PATCH':DB[n]={**DB.get(n,{}),**json.loads(r.request.post_data)['fields']}
    r.fulfill(status=200 if n in DB else 404,headers=H,content_type='application/json',body=json.dumps({'fields':DB.get(n)}))
F,TP,FR=[f'file://{x}' for x in(T/'pacific/index.html',T/'index.html',R/'index.html')]
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    def dev(w,on=1):
        c=b.new_context(viewport={'width':w,'height':900})
        if on:c.add_init_script("window.CLOUD={project:'test',key:'k',test:1}");c.route('https://firestore.googleapis.com/**',serve)
        g=c.new_page();g.on('pageerror',lambda e:er.append(str(e)));return g
    def go(g,u):g.goto('about:blank');g.goto(u);g.wait_for_timeout(700)
    M=lambda g:g.inner_text('main');fits=lambda g,x:want(g.evaluate('document.documentElement.scrollWidth<=innerWidth'),'wide',x);K={'fr':'fr-jesse-1','tpi':'bilum-tp-1','tpi_fr':'lainim-fr-1'}
    S=lambda g,k:g.evaluate("k=>JSON.parse(localStorage.getItem(k)||'{}')",K[k]);les=lambda n,k:json.loads(DB[n][k]['stringValue'])['les']
    def finish(g,k,l,u):g.evaluate("([k,l,v])=>{const s={...v,done:{},les:{},...JSON.parse(localStorage.getItem(k)||'{}')};s.les[l]=true;localStorage.setItem(k,JSON.stringify(s))}",[K[k],l,{'ord':2} if k=='fr' else {'v':3}]);go(g,u)
    for w in(1200,390):
        g=dev(w,0);go(g,F);fits(g,'front');want(g.locator('.lang.learn').count()==4 and not g.locator('.me').count(),'before Firebase: four courses, no usernames');g.screenshot(path=f'/tmp/t/p{w}.png',full_page=True)
        g.check('.learn input[value=fr]',force=True);g.click('#go');g.wait_for_timeout(700);want('Learn French' in g.inner_text('nav') and 'Jesse' not in g.inner_text('body') and g.title()=='Learn French','general name',g.title());g.screenshot(path=f'/tmp/t/q{w}.png')
        go(g,FR);want('French for Jesse' in g.inner_text('h1'),'her own link')
        go(g,F);g.check('.learn input[value=tp]',force=True);g.click('#go');g.wait_for_function('window.LTP?.side');g.wait_for_timeout(700);want('Lainim Tok Pisin' in g.inner_text('h1') and g.evaluate('LTP.side')=='en','tok pisin')
        go(g,F);g.check('.speak input[value=fr]',force=True);want(g.locator('.lang.learn').count()==1,'french speakers');fits(g,'front fr');g.screenshot(path=f'/tmp/t/r{w}.png',full_page=True);g.check('.learn input[value=tp]',force=True);g.click('#go');g.wait_for_timeout(1500);want(g.evaluate('LTP.side')=='fr','tok pisin in french')
        go(g,F);want('Pacifique' in g.inner_text('h1'),'remembers the language')
    a,c=dev(390),dev(1200);go(a,F);want(a.locator('#n').count() and not a.locator('.lang.learn').count(),'asks first');a.screenshot(path='/tmp/t/s390.png',full_page=True)
    def enter(g,m,n):g.click(f'#m-{m}');m=='new' and g.fill('#g','zoe');g.fill('#n',n);g.keyboard.press('Enter');g.wait_for_timeout(500)
    enter(a,'in','zoe');want('no username' in M(a),'unknown');enter(a,'new','zoe');want('Hello Zoe!' in M(a) and 'Signed in as zoe' in M(a) and a.locator('.lang.learn').count()==4,'made');a.screenshot(path='/tmp/t/u390.png',full_page=True)
    finish(a,'tpi','1-1',TP+'#course');finish(a,'fr','p1',FR+'#course');want(a.locator('#nav-out').is_visible(),'one sign-in for both');want(les('zoe','tpi')=={'1-1':True} and les('zoe','fr')=={'p1':True},'kept apart',DB['zoe'])
    go(c,FR);c.click('#mem-new');c.fill('#me-in','Zoe');c.keyboard.press('Enter');c.wait_for_timeout(200);want('first name too' in M(c),'asks for a first name');c.fill('#me-first','X');c.fill('#me-in','Zoe');c.keyboard.press('Enter');c.wait_for_timeout(500);want('already taken' in M(c),'taken in both')
    finish(c,'tpi','1-2',TP+'#course');go(c,F);enter(c,'in','zoe');want(S(c,'tpi')['les']=={'1-1':True,'1-2':True} and S(c,'fr')['les']=={'p1':True},'both arrive',S(c,'tpi'))
    go(c,TP+'#course');want(c.evaluate("document.querySelector('main').innerText.length>200"),'opens');c.evaluate("LTP.go('fr-tpi')");c.wait_for_timeout(1500);finish(c,'tpi_fr','1-3',TP+'#course');c.wait_for_timeout(1500);want(les('zoe','tpi_fr')=={'1-3':True} and les('zoe','tpi')=={'1-1':True,'1-2':True},'French side apart',list(DB['zoe']))
    go(c,TP+'#home');want('Gude' not in M(c) or 'Gude Zoe!' in M(c),'greeted');c.evaluate("LTP.go('en-tpi')");c.wait_for_timeout(300);want('Gude Zoe! Mi Kapul' in M(c) and "Hello Zoe! I'm Kapul" in M(c),'kapul',M(c)[:300]);c.evaluate("LTP.go('fr-tpi')");c.wait_for_timeout(400);want('Bonjour Zoe ! Je suis Kapul' in M(c).replace('\u00a0',' ').replace('\u202f',' '),'kapul en français',M(c)[:300])
    del DB['zoe']['name'];a.evaluate("localStorage.setItem('pacific-name','{\"me\":\"zoe\"}')");go(a,F);want(a.locator('#g').count(),'asks when missing');a.fill('#g','zoe');a.keyboard.press('Enter');a.wait_for_timeout(400);want('Hello Zoe!' in M(a) and DB['zoe']['name']['stringValue']=='Zoe','added later')
    go(a,TP+'#course');want(S(a,'tpi')['les']=={'1-1':True,'1-2':True},'back on the phone')
    go(a,F);down[0]=True;a.click('[data-out]');a.wait_for_timeout(400);want('still signed in' in M(a),'offline');down[0]=False;a.click('[data-out]');a.wait_for_timeout(500);want(a.locator('#n').count() and not S(a,'tpi').get('les') and not S(a,'fr').get('les') and 'signed out' in M(a),'clean for the next person')
    enter(a,'new','leo');go(a,TP+'#course');go(a,FR+'#course');want('fr' not in DB['leo'] and 'tpi' not in DB['leo'] and len(les('zoe','tpi'))==2,'second person starts clean')
    print('bad',bad,'ERR',er)
