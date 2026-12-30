// The Verb Tables page: three regular verbs for each ending (the page shows the first), the -er verbs that change their spelling, and 35 irregular verbs, in nine tenses and moods.
// To add a regular verb, add "infinitive|English|English with he or she|past|past participle (only if different)" to its group.
// changes: "infinitive|...the same...|present note|imparfait note|futur simple note". verbForms knows how these are spelled.
const noBreak = s => s.replace(/(^| )-(?=[a-zé])/g,"$1\u2011").replace(/iss-/g,"iss\u2011"); // keeps -er and -iss- on one line

const TENSES = [
["Présent","Present","What happens now, or what usually happens. It covers both I speak and I'm speaking."],
["Passé composé","Perfect","What happened and is finished: I spoke, or I have spoken. Use the present of avoir and the past participle. A few verbs, such as aller, venir and arriver, use être instead, and then the participle agrees with the person."],
["Imparfait","Imperfect","How things were, or what used to happen. Take the nous form of the present, remove -ons and add these endings. They are the same for every verb, and only être has a different stem."],
["Passé récent","Recent past","What has just happened. Use the present of venir, then de and the infinitive."],
["Futur proche","Near future","What is going to happen. Use the present of aller and the infinitive."],
["Futur simple","Simple future","What will happen. Regular verbs start from the infinitive, and many irregular ones have their own stem. The endings are the same for every verb."],
["Conditionnel","Conditional","What would happen, and how to ask for something politely. Take the stem of the futur simple and add the endings of the imparfait. This works for every verb."],
["Subjonctif","Subjunctive","Used after expressions of need, wish, feeling or doubt, such as il faut que, je veux que and bien que. For most verbs, take the ils form of the present, remove -ent and add these endings. With nous and vous, it usually looks like the imparfait."],
["Impératif","Imperative","For orders, advice and invitations. There are only three forms: tu, nous and vous. The nous form means let's. To say don't, put ne and pas around the verb: ne parle pas."]
].map(x=>[x[0],x[1],noBreak(typo(x[2]))]);

const SOUND_AVOIR="In nous avons, vous avez and ils ont, the s sounds like z.",SOUND_IMP="The endings -ais, -ait and -aient all sound the same.",SOUND_FUT="The endings -ons and -ont sound the same.",SOUND_SUB="The endings -e, -es and -ent are silent, so je, tu, il and ils sound the same.";
// text, sound: one line for each tense, in the order above.
const VERBS = [
{end:"er",name:"-er verbs",endings:["e","es","e","ons","ez","ent"],
text:["This is the biggest group by far. Take off -er and add the endings.","For the participle, take off -er and add -é.","Take off -er and add the endings.","The infinitive never changes. Before a vowel, de becomes d'.","The infinitive never changes.","Keep the whole infinitive and add the endings.","Keep the whole infinitive and add the endings.","Take off -er and add the endings. Only nous and vous look different from the present.","Use the present without the subject. With tu, the final s disappears: tu parles, but parle !"],
sound:["Je, tu, il and ils all sound the same: the endings -e, -es and -ent are silent. The -ez of vous sounds like é.",SOUND_AVOIR+" The -é sounds just like the -er of the infinitive.",SOUND_IMP,"Je viens, tu viens and il vient sound the same.","Tu vas and il va sound the same.",SOUND_FUT+" The e before the r is often dropped in speech: je donnerai sounds like donn'rai.",SOUND_IMP,SOUND_SUB,""],
warn:"Aller, to go, looks like one of these but is irregular. It is with the irregular verbs.",
verbs:"parler|speak|speaks|spoke|spoken;habiter|live|lives|lived;arriver|arrive|arrives|arrived",
changes:`manger|eat|eats|ate|eaten|Before -ons, keep an e so that the g stays soft: nous mangeons.|Keep an e before a, so that the g stays soft: je mangeais, but nous mangions.|
commencer|start|starts|started||Before -ons, the c needs a cedilla so that it still sounds like s: nous commençons.|Before a, the c needs a cedilla: je commençais, but nous commencions.|
acheter|buy|buys|bought||The e becomes è, except with nous and vous.||The e becomes è with every person.
préférer|prefer|prefers|preferred||The second é becomes è, except with nous and vous.||The é stays as it is. The newer spelling, je préfèrerai, is also correct.
appeler|call|calls|called||The l doubles, except with nous and vous.||The l doubles with every person.
payer|pay|pays|paid||The y becomes i, except with nous and vous. Je paye is also correct.||The y becomes i with every person. Je payerai is also correct.`},
{end:"ir",name:"-ir verbs",endings:["is","is","it","issons","issez","issent"],
text:["Take off -ir and add the endings. The plural forms all have -iss-.","For the participle, take off -ir and add -i.","Take off -ir, add -iss- and then the endings.","The infinitive never changes. Before a vowel, de becomes d'.","The infinitive never changes.","Keep the whole infinitive and add the endings.","Keep the whole infinitive and add the endings.","Take off -ir, add -iss- and then the endings.","Use the present without the subject."],
sound:["Je, tu and il sound the same, because the last s or t is silent. With ils, you hear the ss.",SOUND_AVOIR,SOUND_IMP,"","",SOUND_FUT,SOUND_IMP,SOUND_SUB,""],
warn:"Many common -ir verbs don't follow this pattern, such as partir, venir and ouvrir.",
verbs:"finir|finish|finishes|finished;choisir|choose|chooses|chose|chosen;réussir|succeed|succeeds|succeeded"},
{end:"re",name:"-re verbs",endings:["s","s","","ons","ez","ent"],
text:["Take off -re and add the endings. With il, elle and on, there is no ending at all.","For the participle, take off -re and add -u.","Take off -re and add the endings.","The infinitive never changes. Before a vowel, de becomes d'.","The infinitive never changes.","Take off only the final e and add the endings.","Take off only the final e and add the endings.","Take off -re and add the endings.","Use the present without the subject."],
sound:["Je, tu and il sound the same, because the d and s are silent. With ils, you hear the d.",SOUND_AVOIR,SOUND_IMP,"","",SOUND_FUT,SOUND_IMP,SOUND_SUB,""],
warn:"Prendre, to take, and mettre, to put, are irregular, and so are the verbs built on them, such as comprendre and permettre.",
verbs:"vendre|sell|sells|sold;attendre|wait for|waits for|waited for;descendre|go down|goes down|went down|gone down"}
].map(g=>{const T=s=>noBreak(typo(s)),one=x=>{const [v,en,en3,past,pp,n0,n2,n5]=x.trim().split("|"),soft=/^(manger|commencer)$/.test(v), // the c and g of these two only change before a and o, so not in the subjonctif
  note=[n0,"",n2,"","",n5,n5&&n5.replace(/rai\b/,"rais"),soft?"":n0&&n0.replace("Je paye","Que je paye"),n0&&n0.replace("nous mangeons","mangeons").replace("nous commençons","commençons").replace("Je paye","Paye")].map(n=>n?T(n):"");
  if(v==="arriver")note[1]=T("Arriver uses être. The participle adds -e for a woman and -s for more than one person.");
  if(v==="descendre")note[1]=T("Descendre uses être when it means go down. The participle adds -e for a woman and -s for more than one person.");
  return{v,en,en3,past,pp:pp||past,note}};
  return{...g,name:T(g.name),text:g.text.map(T),sound:g.sound.map(T),warn:[T(g.warn)],verbs:[...g.verbs.split(";"),...(g.changes||"").split("\n").filter(Boolean)].map(one)}});

// Irregular verbs. f: the present. pp: the participle. im, fu: the stems of the imparfait and the futur simple. en: [infinitive, present, he or she, past, participle];
// be and can also need I/you/he... forms. note: one for each tense, in the order of TENSES; all: shown in every tense.
// sj: the subjonctif, only where it does not follow the usual rule. ip: the tu, nous, vous forms of the impératif, only where they differ from the present ("" if it has none).
{const T=s=>s?noBreak(typo(s)):"",ET="uses être. The participle adds -e for a woman and -s for more than one person.",
I=[
{v:"être",en:["be","am","is","was","been"],pres:["am","are","is","are","are","are"],pst:["was","were","was","were","were","were"],f:"suis es est sommes êtes sont",pp:"été",im:"ét",fu:"ser",note:["","Être itself uses avoir: j'ai été.","The stem is ét-, the only one that doesn't come from the nous form."],sj:"sois sois soit soyons soyez soient",ip:"sois soyons soyez"},
{v:"avoir",en:["have","have","has","had","had"],f:"ai as a avons avez ont",pp:"eu",im:"av",fu:"aur",note:["","Eu sounds like the u of tu."],sj:"aie aies ait ayons ayez aient",ip:"aie ayons ayez"},
{v:"aller",en:["go","go","goes","went","gone"],f:"vais vas va allons allez vont",pp:"allé",im:"all",fu:"ir",note:["","Aller "+ET,"","","","","","","Before y, the s comes back: vas-y !"],sj:"aille ailles aille allions alliez aillent",ip:"va allons allez"},
{v:"venir",en:["come","come","comes","came","come"],f:"viens viens vient venons venez viennent",pp:"venu",im:"ven",fu:"viendr",all:"Revenir, to come back, and devenir, to become, work the same way.",note:["","Venir "+ET]},
{v:"faire",en:["do, make","do, make","does, makes","did, made","done, made"],f:"fais fais fait faisons faites font",pp:"fait",im:"fais",fu:"fer",note:["In nous faisons, the ai sounds like the e of je.","","The ai sounds like the e of je."],sj:"fasse fasses fasse fassions fassiez fassent"},
{v:"savoir",en:["know","know","knows","knew, found out","found out"],f:"sais sais sait savons savez savent",pp:"su",im:"sav",fu:"saur",all:"To know a fact, or how to do something.",note:["","J'ai su usually means I found out."],sj:"sache saches sache sachions sachiez sachent",ip:"sache sachons sachez"},
{v:"connaître",en:["know","know","knows","knew, met","got to know"],f:"connais connais connaît connaissons connaissez connaissent",pp:"connu",im:"connaiss",fu:"connaîtr",all:"To know a person, a place or a thing.",note:["","J'ai connu often means I met."]},
{v:"devoir",en:["have to","have to","has to","had to","had to"],f:"dois dois doit devons devez doivent",pp:"dû",im:"dev",fu:"devr",note:["It also means must.","The participle has an accent: dû. J'ai dû can also mean I must have.","","","","","Je devrais usually means I should.","","Devoir isn't used in the impératif."],ip:""},
{v:"pouvoir",en:["be able to","can","can","was able to","been able to"],pst:["was able to","were able to","was able to","were able to","were able to","were able to"],f:"peux peux peut pouvons pouvez peuvent",pp:"pu",im:"pouv",fu:"pourr",note:["","","","","","The r doubles.","The r doubles. Je pourrais often means I could.","","Pouvoir isn't used in the impératif."],sj:"puisse puisses puisse puissions puissiez puissent",ip:""},
{v:"vouloir",en:["want","want","wants","wanted","wanted"],f:"veux veux veut voulons voulez veulent",pp:"voulu",im:"voul",fu:"voudr",note:["","","","","","","Je voudrais is the polite way to ask: I would like.","","Veuillez is a formal please: veuillez patienter, please wait."],sj:"veuille veuilles veuille voulions vouliez veuillent",ip:"veuille veuillons veuillez"},
{v:"prendre",en:["take","take","takes","took","taken"],f:"prends prends prend prenons prenez prennent",pp:"pris",im:"pren",fu:"prendr",all:"Comprendre, to understand, and apprendre, to learn, work the same way.",note:[]},
{v:"mettre",en:["put","put","puts","put","put"],f:"mets mets met mettons mettez mettent",pp:"mis",im:"mett",fu:"mettr",all:"Also to put on clothes. Permettre and promettre work the same way.",note:[]},
{v:"dire",en:["say","say","says","said","said"],f:"dis dis dit disons dites disent",pp:"dit",im:"dis",fu:"dir",note:["With vous, the ending is -tes, not -ez: vous dites.","","","","","","","","With vous, the ending is -tes, not -ez: dites."]},
{v:"voir",en:["see","see","sees","saw","seen"],f:"vois vois voit voyons voyez voient",pp:"vu",im:"voy",fu:"verr",note:["","","","","","The r doubles.","The r doubles."]},
{v:"croire",en:["believe","believe","believes","believed","believed"],f:"crois crois croit croyons croyez croient",pp:"cru",im:"croy",fu:"croir",note:[]},
{v:"lire",en:["read","read","reads","read","read"],f:"lis lis lit lisons lisez lisent",pp:"lu",im:"lis",fu:"lir",note:[]},
{v:"écrire",en:["write","write","writes","wrote","written"],f:"écris écris écrit écrivons écrivez écrivent",pp:"écrit",im:"écriv",fu:"écrir",note:[]},
{v:"boire",en:["drink","drink","drinks","drank","drunk"],f:"bois bois boit buvons buvez boivent",pp:"bu",im:"buv",fu:"boir",note:[]},
{v:"partir",en:["leave","leave","leaves","left","left"],f:"pars pars part partons partez partent",pp:"parti",im:"part",fu:"partir",note:["","Partir "+ET]},
{v:"sortir",en:["go out","go out","goes out","went out","gone out"],f:"sors sors sort sortons sortez sortent",pp:"sorti",im:"sort",fu:"sortir",note:["","Sortir uses être when it means go out. The participle adds -e for a woman and -s for more than one person."]},
{v:"dormir",en:["sleep","sleep","sleeps","slept","slept"],f:"dors dors dort dormons dormez dorment",pp:"dormi",im:"dorm",fu:"dormir",note:[]},
{v:"servir",en:["serve","serve","serves","served","served"],f:"sers sers sert servons servez servent",pp:"servi",im:"serv",fu:"servir",all:"Sentir, to feel or smell, works the same way: je sens, nous sentons.",note:[]},
{v:"ouvrir",en:["open","open","opens","opened","opened"],f:"ouvre ouvres ouvre ouvrons ouvrez ouvrent",pp:"ouvert",im:"ouvr",fu:"ouvrir",note:["The endings are those of an -er verb. Offrir, to give or offer, works the same way.","Offrir works the same way: j'ai offert."]},
{v:"recevoir",en:["receive","receive","receives","received","received"],f:"reçois reçois reçoit recevons recevez reçoivent",pp:"reçu",im:"recev",fu:"recevr",note:["Before o, the c needs a cedilla so that it still sounds like s."]},
{v:"envoyer",en:["send","send","sends","sent","sent"],f:"envoie envoies envoie envoyons envoyez envoient",pp:"envoyé",im:"envoy",fu:"enverr",note:["","","","","","Only the futur simple and the conditionnel are really irregular: the stem is enverr-.","Only the futur simple and the conditionnel are really irregular: the stem is enverr-."]},
{v:"tenir",en:["hold","hold","holds","held","held"],f:"tiens tiens tient tenons tenez tiennent",pp:"tenu",im:"ten",fu:"tiendr",all:"It works just like venir, but takes avoir.",note:["","","","","","","","","It works just like venir, but takes avoir. Tiens ! also means Here you are, or Oh, look!"]},
{v:"suivre",en:["follow","follow","follows","followed","followed"],f:"suis suis suit suivons suivez suivent",pp:"suivi",im:"suiv",fu:"suivr",note:["Je suis is also I am, so the rest of the sentence tells you which it is."]},
{v:"vivre",en:["live","live","lives","lived","lived"],f:"vis vis vit vivons vivez vivent",pp:"vécu",im:"viv",fu:"vivr",note:[]},
{v:"conduire",en:["drive","drive","drives","drove","driven"],f:"conduis conduis conduit conduisons conduisez conduisent",pp:"conduit",im:"conduis",fu:"conduir",all:"Traduire, to translate, and construire, to build, work the same way.",note:[]},
{v:"courir",en:["run","run","runs","ran","run"],f:"cours cours court courons courez courent",pp:"couru",im:"cour",fu:"courr",note:["","","","","","There are two r's, and you hear them: je courrai.","There are two r's. In the imparfait there is only one: je courais."]},
{v:"mourir",en:["die","die","dies","died","died"],f:"meurs meurs meurt mourons mourez meurent",pp:"mort",im:"mour",fu:"mourr",note:["","Mourir "+ET,"","","","The r doubles.","The r doubles."]},
{v:"naître",en:["be born","am born","is born","was born","been born"],pres:["am born","are born","is born","are born","are born","are born"],pst:["was born","were born","was born","were born","were born","were born"],f:"nais nais naît naissons naissez naissent",pp:"né",im:"naiss",fu:"naîtr",note:["","Naître "+ET]},
{v:"rire",en:["laugh","laugh","laughs","laughed","laughed"],f:"ris ris rit rions riez rient",pp:"ri",im:"ri",fu:"rir",note:["","","With nous and vous, there are two i's: nous riions, vous riiez.","","","","","With nous and vous, there are two i's."]},
{v:"plaire",en:["please","please","pleases","pleased","pleased"],f:"plais plais plaît plaisons plaisez plaisent",pp:"plu",im:"plais",fu:"plair",note:["Mostly used with il and ils. Ça me plaît means I like it.","Ça m'a plu means I liked it. Plu is also the participle of pleuvoir, to rain."]},
{v:"craindre",en:["fear","fear","fears","feared","feared"],f:"crains crains craint craignons craignez craignent",pp:"craint",im:"craign",fu:"craindr",all:"Éteindre, to switch off, and peindre, to paint, work the same way.",note:[]}];
VERBS.push({end:"irr",name:"Irregular verbs",endings:[],
warn:["il faut","il a fallu","il fallait","","il va falloir","il faudra","il faudrait","qu'il faille",""].map(x=>x&&T("Falloir, to be necessary, only exists with il: "+x+".")),
text:["These don't follow a pattern, so learn each one as it is. They are among the most common verbs in French.","Each verb has its own participle.","Only être is irregular here. The others start from the nous form, as usual.","The infinitive never changes. Before a vowel, de becomes d'.","The infinitive never changes.","Most of these have their own stem. The endings never change.","The stem is the same as in the futur simple.","Most of these follow the usual rule: ils prennent, que je prenne. Seven don't: être, avoir, aller, faire, savoir, pouvoir and vouloir.","Most use the present without the subject. Être, avoir, savoir and vouloir have their own forms, which come from the subjonctif."].map(T),
sound:["Listen for the difference between ils ont, with a z sound, and ils sont, with an s.",SOUND_AVOIR,SOUND_IMP,"","",SOUND_FUT,SOUND_IMP,"",""].map(T),
verbs:I.map(x=>({...x,f:x.f.split(" "),en:x.en[0],en1:x.en[1],en3:x.en[2],past:x.en[3],pp3:x.pp,pp:x.en[4],sj:x.sj&&x.sj.split(" "),ip:x.ip===undefined?null:x.ip.split(" ").filter(Boolean),note:TENSES.map((_,i)=>T([x.note[i]&&x.note[i].startsWith(x.all)?"":x.all,x.note[i]].filter(Boolean).join(" ")))}))})}

const SUBJECTS = [["je","I"],["tu","you"],["il, elle, on","he, she, we"],["nous","we"],["vous","you"],["ils, elles","they"]];
const AVOIR=["ai","as","a","avons","avez","ont"],ETRE=["suis","es","est","sommes","êtes","sont"],VENIR=["viens","viens","vient","venons","venez","viennent"],ALLER=["vais","vas","va","allons","allez","vont"],
  IMP=["ais","ais","ait","ions","iez","aient"],FUT=["ai","as","a","ons","ez","ont"],AGREE=["(e)","(e)","(e)","(e)s","(e)(s)","(e)s"],PART={er:"é",ir:"i",re:"u"},SUBJ=["e","es","e","ions","iez","ent"],WITH_ETRE=["arriver","descendre","aller","venir","partir","sortir","mourir","naître"];
// One verb in one tense: six forms, each a list of [text, 1 if it is the part that changes]. The impératif has null where there is no form.
const verbForms = (g,w,t=0) => {const v=w.v,stem=v.slice(0,-2),vowel=/^[aeiouhéèê]/.test(v);return [0,1,2,3,4,5].map(p=>{let s=stem;
  if(t===6)return[[formText(verbForms(g,w,5)[0]).slice(0,-2),0],[IMP[p],1]];
  if(t===7){if(w.sj)return[[w.sj[p],1]];
    const nous=p===3||p===4,st=w.f?(nous?w.im:w.f[5].slice(0,-3)):g.end==="ir"?s+"iss":nous?s:formText(verbForms(g,w)[5]).slice(0,-3);return[[st,0],[SUBJ[p],1]]}
  if(t===8){const k=[1,3,4].indexOf(p);if(k<0||w.ip&&!w.ip.length)return null;
    if(w.ip)return[[w.ip[k],1]];
    const f=verbForms(g,w)[p];return p===1&&/es$/.test(formText(f))?f.map(([a,b],i)=>[i===f.length-1?a.slice(0,-1):a,b]):f}
  if(w.f&&t===1)return[[(WITH_ETRE.includes(v)?ETRE:AVOIR)[p],1],[" ",0],[w.pp3+(WITH_ETRE.includes(v)?AGREE[p]:""),1]];
  if(w.f&&t===5)return[[w.fu,0],[FUT[p],1]];
  if(t===1)return WITH_ETRE.includes(v)?[[ETRE[p],1],[" "+s,0],[PART[g.end]+AGREE[p],1]]:[[AVOIR[p],1],[" "+s,0],[PART[g.end],1]];
  if(t===3)return[[VENIR[p],1],[vowel?" d\u2019"+v:" de "+v,0]];
  if(t===4)return[[ALLER[p],1],[" "+v,0]];
  if(t===5)return[[{acheter:"achèter",appeler:"appeller",payer:"paier"}[v]||(g.end==="re"?v.slice(0,-1):v),0],[FUT[p],1]];
  if(w.f&&!t)return[[w.f[p],1]];
  if(w.f&&t===2)return[[w.im,0],[IMP[p],1]];
  const e=t===2?IMP[p]:g.endings[p],hard=/^[ao]/.test(e);
  if(t===2&&g.end==="ir")s+="iss";
  if(g.end==="er"){
    if(hard&&/g$/.test(s))s+="e";
    if(hard&&/c$/.test(s))s=s.slice(0,-1)+"ç";
    if(t===0&&![3,4].includes(p))s={acheter:"achèt","préférer":"préfèr",appeler:"appell",payer:"pai"}[v]||s;
  }
  return [[s,0],[e,1]]})};
const formText = f => f===null?"": f.map(x=>x[0]).join("");
const verbEnglish = (w,t,p) => {const I=p===2?"he":SUBJECTS[p][1];
  return typo([`${I} ${w.pres?w.pres[p]:p===2?w.en3:w.en1||w.en}`,`${I} ${w.pst?w.pst[p]:w.past}`,`${I} used to ${w.en}`,`${I} ${p===2?"has":"have"} just ${w.pp}`,`${I}${p===0?"'m":p===2?"'s":"'re"} going to ${w.en}`,`${I} will ${w.en}`,`${I} would ${w.en}`,`that ${I} ${w.pres?w.pres[p]:p===2?w.en3:w.en1||w.en}`,p===3?`let's ${w.en}`:`${w.en}!`][t])};
// Every spelling accepted for one form, the usual one first. who is the exact subject: elle and on differ from il with être.
const verbAnswers = (g,w,t,p,who) => {const a=formText(verbForms(g,w,t)[p]),v=w.v;
  if(t===1&&WITH_ETRE.includes(v)){const b=a.replace(/\(.*$/,"");return{il:[b],elle:[b+"e"],ils:[b+"s"],elles:[b+"es"],on:[b+"s",b,b+"e",b+"es"],nous:[b+"s",b+"es"],vous:[b,b+"e",b+"s",b+"es"]}[who]||[b,b+"e"]}
  if(v==="payer"&&([5,6].includes(t)||[0,7,8].includes(t)&&![3,4].includes(p)))return[a,a.replace("pai","pay")];
  if(v==="préférer"&&[5,6].includes(t))return[a,a.replace("préfér","préfèr")];
  return[a]};
// The words in front of a form: "je ", "j’", "que je ", "qu’il "... and nothing in the impératif.
const verbLead = (t,who,form) => t===8?"":(t===7?(/^[aeiou]/.test(who)?"qu\u2019":"que "):"")+(who==="je"&&/^[aeiouhéèê]/.test(form)?"j\u2019":who+" ");

/* ---------- The verb half of every drill ----------
   Only verbs and tenses already taught come up. Places in the course are written chapter * 100 + lesson: 501 is Chapter 5, Lesson 1. */
const TENSE_AT=[101,501,1001,705,404,1101,1401,1302,701]; // in the order of TENSES
const VERB_AT={"être":101,parler:102,habiter:102,avoir:105,vouloir:205,pouvoir:205,savoir:301,aller:401,faire:402,partir:406,sortir:406,dormir:406,courir:601,prendre:603,boire:603,arriver:604,finir:604,choisir:604,attendre:604,descendre:604,
  "préférer":607,acheter:607,manger:607,commencer:607,appeler:607,payer:607,servir:607,lire:608,"écrire":502,dire:502,conduire:702,venir:704,devoir:803,ouvrir:806,rire:501,"réussir":501,vendre:501,voir:502,mettre:502,recevoir:502,mourir:503,"naître":503,croire:505,
  "connaître":1005,envoyer:905,plaire:905,vivre:1401,tenir:1602,craindre:1707,suivre:1901};
// Regular verbs from the word lists that are drilled but have no table: "infinitive|English|place".
const DRILL_ONLY="travailler|work|102;écouter|listen to|102;regarder|watch|102;chercher|look for|102;aimer|like, love|106;danser|dance|106;chanter|sing|106;commander|order|205;goûter|taste|206;porter|wear, carry|303;jouer|play|402;gagner|win|402;demander|ask|403;visiter|visit|404;inviter|invite|404;rencontrer|meet|404;rester|stay|404;préparer|prepare|603;monter|go up|604;rentrer|go home|604;ranger|tidy|604;répondre|answer|604;couper|cut|607;tourner|turn|701;traverser|cross|701;réserver|book|705;oublier|forget|706;louer|rent|706;remplir|fill|708;aider|help|803;fermer|close|806;trouver|find|501;perdre|lose|501;entrer|go in|503;tomber|fall|503;raconter|tell|506;grandir|grow up|1001;entendre|hear|1004;utiliser|use|1006;donner|give|905;montrer|show|905;expliquer|explain|905;décider|decide|906;accepter|accept|1202;refuser|refuse|1202;réfléchir|think, reflect|1402;partager|share|1406;rendre|give back|1406;annoncer|announce|1503;vieillir|get older|1907;obéir|obey|2004"
  .split(";").map(x=>{const [v,en,at]=x.split("|");return{g:VERBS.find(g=>g.end===v.slice(-2)),w:{v,en},at:+at}});
WITH_ETRE.push("rester","monter","rentrer","entrer","tomber");
const DRILL_VERBS=[...VERBS.flatMap(g=>g.verbs.map(w=>{if(!VERB_AT[w.v])throw Error("Say in VERB_AT where the course teaches "+w.v);return{g,w,at:VERB_AT[w.v]}})),...DRILL_ONLY];
// Forms nobody says, such as "savoir" in the passé récent.
const ODD={3:["être","avoir","savoir","connaître","devoir","pouvoir","vouloir","préférer","aimer","plaire","naître","mourir","habiter","vivre","aller","venir","rester"],4:["aimer","vouloir","préférer","naître"],8:["savoir","connaître","vouloir","préférer","plaire","naître","mourir","réussir","aimer","grandir","vieillir","tomber","recevoir","perdre","craindre","croire","habiter","vivre","devoir","pouvoir"]};
const drillable=(x,t,now)=>{const v=x.w.v,irr=x.g.end==="irr";
  if(x.at>now||(ODD[t]||[]).includes(v)||["naître","mourir"].includes(v)&&t!==1)return false;
  if(t===1)return (now>=503||!WITH_ETRE.includes(v))&&(now>=502||!irr)&&(now>=1001||!["pouvoir","vouloir","savoir"].includes(v)); // pu, voulu and su come later
  if(t===2)return now>=1002||v!=="être";
  if(t===5)return !irr||now>=(["vouloir","savoir","envoyer","recevoir","devoir","tenir","courir","mourir"].includes(v)?1107:1102);
  if(t===7)return !x.w.sj||now>=1303;
  if(t===8)return !x.w.ip||v==="aller"||now>=805;
  return true};
// One typed question. label: the tense, when it has to be named.
const verbQ=(g,w,t,p,who,label)=>{const A=verbAnswers(g,w,t,p,who),lead=verbLead(t,who,A[0]),start=t===7?"Il faut "+lead:lead&&lead[0].toUpperCase()+lead.slice(1),tail=(t===8?`, with ${who}`:"")+(label?`, ${label}`:"");
  const q=[`${start}___${t===8?" !":""}  (${w.v}, to ${w.en}${tail})`,A[0]];q.alt=[...A,...A.map(a=>start+a),...A.map(a=>lead+a)];return q};
/* The verb questions of one lesson, as [question, key]. i counts chapters from 0 and n lessons from 1. The newest tense comes first and most often,
   then earlier ones. The lesson's own verbs are used when they can be, and every other question looks for an irregular verb. */
const verbDrill=(i,n,count=5)=>{const now=(i+1)*100+n,l=les(i,n-1),own=UNITS[i].v.slice(l.from,l.to).map(v=>noArticle(v[0])),
    T=TENSE_AT.map((a,t)=>[a,t]).filter(x=>x[0]<=now).sort((a,b)=>b[0]-a[0]).map(x=>x[1]),first=T.length===1?count:Math.floor(TENSE_AT[T[0]]/100)===i+1?3:2,rest=T.slice(1),set=[],verbs=new Set(),asked=new Set();
  for(let k=0;k<count;k++){const t=k<first?T[0]:rest[(i*3+n+k)%rest.length],all=DRILL_VERBS.filter(x=>drillable(x,t,now)),free=all.filter(x=>!verbs.has(x.w.v)),mine=free.filter(x=>own.includes(fold(x.w.v))),odd=free.filter(x=>x.g.end==="irr"),even=free.filter(x=>x.g.end!=="irr"),
      L=mine.length?mine:k%2&&odd.length?odd:even.length?even:odd.length?odd:all,x=L[(i*11+n*7+k*5)%L.length],v=x.w.v,
      P=t===8?[1,3,4]:v==="plaire"?[2,5]:v==="mourir"?(now===503?[2]:[2,5]):t===1&&now===503&&WITH_ETRE.includes(v)?[0,1,2]:[0,1,2,3,4,5],base=i+n*2+k;
    for(let j=0;j<24;j++){const b=base+j,p=P[b%P.length],r=Math.floor(b/P.length)+i,third=now<400||v==="mourir"?["il","elle"]:["il","elle","on"],who=t===1&&now===503&&p===2?"il":["je","tu",third[r%third.length],"nous","vous",["ils","elles"][r%2]][p],key=`${v}-${t}-${who}`;
      if(asked.has(key))continue;asked.add(key);verbs.add(v);set.push([verbQ(x.g,x.w,t,p,who,T.length>1?TENSES[t][0].toLowerCase():""),key]);break}}
  return set};

/* ---------- The Verb Tables page ----------
   One model verb for each regular ending, then the irregular verbs, with the -er verbs that change their spelling last. */
const ENDINGS=VERBS.slice(0,3).map(g=>({g,w:g.verbs[0]})),IRREGULAR=[...VERBS[3].verbs.map(w=>({g:VERBS[3],w})),...VERBS[0].verbs.slice(3).map(w=>({g:VERBS[0],w}))],SHOWN=[...ENDINGS,...IRREGULAR];
/* What can be ticked in the drill there: "-er", "-ir" and "-re" each stand for the regular verbs with that ending, but not those whose spelling changes (CHANGES), and an irregular verb for itself. */
const CHANGES=/([cg]|[aou]y|e[^aeiouy]|é[^aeiouy]+)er$/;
const DRILL_PICKS=[...ENDINGS.map(({g})=>["-"+g.end,[...g.verbs.slice(0,3).map(w=>({g,w})),...DRILL_ONLY.filter(x=>x.g===g&&!CHANGES.test(x.w.v))]]),...IRREGULAR.map(x=>[x.w.v,[x]])];
// One question, [verb, tense, person, subject], from the chosen tenses and picks, or null if there is none. Every pick is as likely as any other, and the last verb is avoided.
const verbPick=(tenses,picks,last)=>{const any=L=>L[Math.floor(Math.random()*L.length)],all=(sense)=>DRILL_PICKS.filter(([k])=>picks.includes(k)).map(([,L])=>L.flatMap(x=>tenses.filter(t=>verbForms(x.g,x.w,t).some(Boolean)&&!(sense&&(ODD[t]||[]).includes(x.w.v))).map(t=>[x,t]))).filter(L=>L.length);
  let P=all(true);if(!P.length)P=all(false);if(!P.length)return null;
  const Q=P.map(L=>L.filter(([x])=>x.w.v!==last?.[0])).filter(L=>L.length),[x,t]=any(any(Q.length?Q:P)),f=verbForms(x.g,x.w,t),people=[0,1,2,3,4,5].filter(p=>f[p]&&!(x.w.v===last?.[0]&&t===last[1]&&p===last[2])),p=any(people);
  return[x.w.v,t,p,any([["je"],["tu"],["il","elle","on"],["nous"],["vous"],["ils","elles"]][p])]};
