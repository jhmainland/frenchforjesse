"""A lesson from end to end, then the exams and the AI Tutor with a stand-in AI, and what happens with no AI. Should print ERR []."""
from playwright.sync_api import sync_playwright as P
import pathlib
U='file://'+str(pathlib.Path(__file__).resolve().parents[2]/'index.html')
MOCK='''window.__p=[];window.claude={use:async n=>n!=="sample"?null:{json:async p=>{__p.push(p);
 if(p.includes("You are examiner"))return {scores:p.includes("examiner 1")?[4,4,3,4]:[3,3,3,3],comment:"Clear <b>message</b>.",fixes:[{you:"je suis alle",better:"je suis allé",why:"accent"},{you:"je a",better:"j’ai",why:"avoir"}]};
 if(p.includes("DELF practice paper"))return {q:"Et votre travail ?"};
 if(p.includes("Role-play"))return {reply:"Bonjour ! Vous désirez ?",en:"Hello! What would you like?",fix:{better:"Je voudrais du pain.",why:"polite"}};
 return {verdict:"Lovely sentence.",fixes:[],next:""}}}};'''
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');er=[]
    g=b.new_page(viewport={'width':1200,'height':850});g.on('pageerror',lambda e:er.append(str(e)));g.add_init_script(MOCK);g.goto(U);g.wait_for_timeout(300)
    nav=lambda h:(g.evaluate("h=>location.hash=h",h),g.wait_for_timeout(250))
    # level quiz
    g.click('[data-a=lvq]')
    for i in range(12):g.locator('.picks button').first.click()
    print('level quiz:',g.inner_text('#lq-h'));g.click('[data-a=lvx]')
    # jumble, build the sentence, dialogue questions, sentence feedback
    nav('unit-2-0');g.click('[data-a=jumble]');n=g.locator('.slots li').count()
    for i in range(n):g.click(f'#t-w-{i}');g.click(f'#slot-{i}')
    print('jumble done:',g.locator('#build').count()==1)
    for k in range(5):
        w=g.evaluate("k=>jumbleList('u2')[k][0]",k)
        words=w.replace('\u00a0',' ').translate(str.maketrans('','','.?!,')).split()
        for x in words:
            T=g.locator('.tray[data-drop=tray] .tile');t=[T.nth(i).inner_text() for i in range(T.count())];T.nth(next(i for i,y in enumerate(t) if y.lower()==x.lower())).click()
        ok=g.locator('.build.ok').count();assert ok,w;g.click('[data-a=nextsent]')
    print('built 5 sentences')
    for i in range(2):g.check(f'#u2-lr-{i}-1')
    g.click('[data-a=rcheck]');nav('unit-2-2');g.fill('#u2-l2-w','Désolé, la boulangerie est fermée.');print('words used:',g.inner_text('#u2-l2-chips p'));g.click('[data-a=lmark]');g.wait_for_timeout(400);print('feedback:',g.inner_text('.peek-1'));g.screenshot(path='/tmp/t/peek.png');g.click('.peek-x')
    # tutor
    nav('talk');g.click('[data-a=scene]');g.wait_for_timeout(200);g.fill('#chat-in','Je veux pain');g.click('form button');g.wait_for_timeout(200);print('tutor:',g.locator('.kf').count(),'replies,',g.locator('.fix').count(),'fix')
    # exams
    for lv in(1,2,3,4,5):
        nav('exams');g.click(f'[data-a=start][data-n="{lv}"]');g.wait_for_timeout(300)
        for r in g.query_selector_all('input[type=radio][value="1"]'):g.check('#'+r.get_attribute('id'))
        g.fill('#ex-w0',"J'habite à Lyon depuis un an.");assert g.inner_text('#wc0')=='6';g.locator('#ex-w1').count() and g.fill('#ex-w1','Salut !')
        for i in range(4):g.fill('#ex-c','Je suis avocate');g.click('form button');g.wait_for_timeout(200)
        if lv==5:g.reload();g.wait_for_timeout(400);g.screenshot(path='/tmp/t/exam.png',full_page=True)
        g.click('[data-a=submit]');g.wait_for_timeout(400);print('paper',lv,g.inner_text('.big'),g.inner_text('h1'),'| fixes shown',g.locator('main s').count())
    g.screenshot(path='/tmp/t/result.png',full_page=True)
    q=b.new_context(viewport={'width':390,'height':800}).new_page();q.on('pageerror',lambda e:er.append('noai '+str(e)));q.goto(U+'#exams');q.wait_for_timeout(300);q.click('[data-a=start][data-n="3"]');q.wait_for_timeout(700);print('without AI:',q.inner_text('.peek-1'),q.evaluate('location.hash'));q.screenshot(path='/tmp/t/noai.png')
    print('ERR',er)
