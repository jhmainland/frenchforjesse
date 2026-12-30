// The Verb Tables page: three regular verbs for each ending, the -er verbs that change their spelling, and ten irregular verbs, in six tenses.
// To add a regular verb, add "infinitive|English|English with he or she|past|past participle (only if different)" to its group.
// changes: "infinitive|...the same...|present note|imparfait note|futur simple note". verbForms knows how these are spelled.
const noBreak = s => s.replace(/(^| )-(?=[a-zé])/g,"$1\u2011").replace(/iss-/g,"iss\u2011"); // keeps -er and -iss- on one line

const TENSES = [
["Présent","Present","What happens now, or what usually happens. It covers both I speak and I'm speaking."],
["Passé composé","Perfect","What happened and is finished: I spoke, or I have spoken. Use the present of avoir and the past participle. A few verbs, such as aller, venir and arriver, use être instead, and then the participle agrees with the person."],
["Imparfait","Imperfect","How things were, or what used to happen. Take the nous form of the present, remove -ons and add these endings. They are the same for every verb, and only être has a different stem."],
["Passé récent","Recent past","What has just happened. Use the present of venir, then de and the infinitive."],
["Futur proche","Near future","What is going to happen. Use the present of aller and the infinitive."],
["Futur simple","Simple future","What will happen. Regular verbs start from the infinitive, and many irregular ones have their own stem. The endings are the same for every verb."]
].map(x=>[x[0],x[1],noBreak(typo(x[2]))]);

const SOUND_AVOIR="In nous avons, vous avez and ils ont, the s sounds like z.",SOUND_IMP="The endings -ais, -ait and -aient all sound the same.",SOUND_FUT="The endings -ons and -ont sound the same.";
// text, sound: one line for each tense, in the order above.
const VERBS = [
{end:"er",name:"-er verbs",endings:["e","es","e","ons","ez","ent"],
text:["This is the biggest group by far. Take off -er and add the endings.","For the participle, take off -er and add -é.","Take off -er and add the endings.","The infinitive never changes. Before a vowel, de becomes d'.","The infinitive never changes.","Keep the whole infinitive and add the endings."],
sound:["Je, tu, il and ils all sound the same: the endings -e, -es and -ent are silent. The -ez of vous sounds like é.",SOUND_AVOIR+" The -é sounds just like the -er of the infinitive.",SOUND_IMP,"Je viens, tu viens and il vient sound the same.","Tu vas and il va sound the same.",SOUND_FUT+" The e before the r is often dropped in speech: je donnerai sounds like donn'rai."],
warn:"Aller, to go, looks like one of these but is irregular. It is with the irregular verbs below.",
verbs:"parler|speak|speaks|spoke|spoken;habiter|live|lives|lived;arriver|arrive|arrives|arrived",
changes:`manger|eat|eats|ate|eaten|Before -ons, keep an e so that the g stays soft: nous mangeons.|Keep an e before a, so that the g stays soft: je mangeais, but nous mangions.|
commencer|start|starts|started||Before -ons, the c needs a cedilla so that it still sounds like s: nous commençons.|Before a, the c needs a cedilla: je commençais, but nous commencions.|
acheter|buy|buys|bought||The e becomes è, except with nous and vous.||The e becomes è with every person.
préférer|prefer|prefers|preferred||The second é becomes è, except with nous and vous.||The é stays as it is. The newer spelling, je préfèrerai, is also correct.
appeler|call|calls|called||The l doubles, except with nous and vous.||The l doubles with every person.
payer|pay|pays|paid||The y becomes i, except with nous and vous. Je paye is also correct.||The y becomes i with every person. Je payerai is also correct.`},
{end:"ir",name:"-ir verbs",endings:["is","is","it","issons","issez","issent"],
text:["Take off -ir and add the endings. The plural forms all have -iss-.","For the participle, take off -ir and add -i.","Take off -ir, add -iss- and then the endings.","The infinitive never changes. Before a vowel, de becomes d'.","The infinitive never changes.","Keep the whole infinitive and add the endings."],
sound:["Je, tu and il sound the same, because the last s or t is silent. With ils, you hear the ss.",SOUND_AVOIR,SOUND_IMP,"","",SOUND_FUT],
warn:"Many common -ir verbs don't follow this pattern, such as partir, venir and ouvrir.",
verbs:"finir|finish|finishes|finished;choisir|choose|chooses|chose|chosen;réussir|succeed|succeeds|succeeded"},
{end:"re",name:"-re verbs",endings:["s","s","","ons","ez","ent"],
text:["Take off -re and add the endings. With il, elle and on, there is no ending at all.","For the participle, take off -re and add -u.","Take off -re and add the endings.","The infinitive never changes. Before a vowel, de becomes d'.","The infinitive never changes.","Take off only the final e and add the endings."],
sound:["Je, tu and il sound the same, because the d and s are silent. With ils, you hear the d.",SOUND_AVOIR,SOUND_IMP,"","",SOUND_FUT],
warn:"Prendre, to take, and mettre, to put, are irregular, and so are the verbs built on them, such as comprendre and permettre.",
verbs:"vendre|sell|sells|sold;attendre|wait for|waits for|waited for;descendre|go down|goes down|went down|gone down"}
].map(g=>{const T=s=>noBreak(typo(s)),one=x=>{const [v,en,en3,past,pp,n0,n2,n5]=x.trim().split("|"),note=[n0,"",n2,"","",n5].map(n=>n?T(n):"");
  if(v==="arriver")note[1]=T("Arriver uses être. The participle adds -e for a woman and -s for more than one person.");
  if(v==="descendre")note[1]=T("Descendre uses être when it means go down. The participle adds -e for a woman and -s for more than one person.");
  return{v,en,en3,past,pp:pp||past,note}};
  return{...g,name:T(g.name),text:g.text.map(T),sound:g.sound.map(T),warn:T(g.warn),verbs:[...g.verbs.split(";"),...(g.changes||"").split("\n").filter(Boolean)].map(one)}});

// Irregular verbs. f: the present. pp: the participle. im, fu: the stems of the imparfait and the futur simple. en: [infinitive, present, he or she, past, participle];
// be and can also need I/you/he... forms. note: one for each tense, in the order of TENSES; all: shown in every tense.
{const T=s=>s?noBreak(typo(s)):"",ET="uses être. The participle adds -e for a woman and -s for more than one person.",
I=[
{v:"être",en:["be","am","is","was","been"],pres:["am","are","is","are","are","are"],pst:["was","were","was","were","were","were"],f:"suis es est sommes êtes sont",pp:"été",im:"ét",fu:"ser",note:["","Être itself uses avoir: j'ai été.","The stem is ét-, the only one that doesn't come from the nous form."]},
{v:"avoir",en:["have","have","has","had","had"],f:"ai as a avons avez ont",pp:"eu",im:"av",fu:"aur",note:["","Eu sounds like the u of tu."]},
{v:"aller",en:["go","go","goes","went","gone"],f:"vais vas va allons allez vont",pp:"allé",im:"all",fu:"ir",note:["","Aller "+ET]},
{v:"venir",en:["come","come","comes","came","come"],f:"viens viens vient venons venez viennent",pp:"venu",im:"ven",fu:"viendr",note:["","Venir "+ET]},
{v:"faire",en:["do, make","do, make","does, makes","did, made","done, made"],f:"fais fais fait faisons faites font",pp:"fait",im:"fais",fu:"fer",note:["In nous faisons, the ai sounds like the e of je.","","The ai sounds like the e of je."]},
{v:"savoir",en:["know","know","knows","knew, found out","found out"],f:"sais sais sait savons savez savent",pp:"su",im:"sav",fu:"saur",all:"To know a fact, or how to do something.",note:["","J'ai su usually means I found out."]},
{v:"connaître",en:["know","know","knows","knew, met","got to know"],f:"connais connais connaît connaissons connaissez connaissent",pp:"connu",im:"connaiss",fu:"connaîtr",all:"To know a person, a place or a thing.",note:["","J'ai connu often means I met."]},
{v:"devoir",en:["have to","have to","has to","had to","had to"],f:"dois dois doit devons devez doivent",pp:"dû",im:"dev",fu:"devr",note:["It also means must.","The participle has an accent: dû. J'ai dû can also mean I must have."]},
{v:"pouvoir",en:["be able to","can","can","was able to","been able to"],pst:["was able to","were able to","was able to","were able to","were able to","were able to"],f:"peux peux peut pouvons pouvez peuvent",pp:"pu",im:"pouv",fu:"pourr",note:["","","","","","The r doubles."]},
{v:"vouloir",en:["want","want","wants","wanted","wanted"],f:"veux veux veut voulons voulez veulent",pp:"voulu",im:"voul",fu:"voudr",note:[]}];
VERBS.push({end:"irr",name:"Irregular verbs",endings:[],warn:"",
text:["These don't follow a pattern, so learn each one as it is. They are among the most common verbs in French.","Each verb has its own participle.","Only être is irregular here. The others start from the nous form, as usual.","The infinitive never changes. Before a vowel, de becomes d'.","The infinitive never changes.","Most of these have their own stem. The endings never change."].map(T),
sound:["Listen for the difference between ils ont, with a z sound, and ils sont, with an s.",SOUND_AVOIR,SOUND_IMP,"","",SOUND_FUT].map(T),
verbs:I.map(x=>({...x,f:x.f.split(" "),en:x.en[0],en1:x.en[1],en3:x.en[2],past:x.en[3],pp3:x.pp,pp:x.en[4],note:[0,1,2,3,4,5].map(i=>T([x.all,x.note[i]].filter(Boolean).join(" ")))}))})}

const SUBJECTS = [["je","I"],["tu","you"],["il, elle, on","he, she, we"],["nous","we"],["vous","you"],["ils, elles","they"]];
const AVOIR=["ai","as","a","avons","avez","ont"],ETRE=["suis","es","est","sommes","êtes","sont"],VENIR=["viens","viens","vient","venons","venez","viennent"],ALLER=["vais","vas","va","allons","allez","vont"],
  IMP=["ais","ais","ait","ions","iez","aient"],FUT=["ai","as","a","ons","ez","ont"],AGREE=["(e)","(e)","(e)","(e)s","(e)(s)","(e)s"],PART={er:"é",ir:"i",re:"u"},WITH_ETRE=["arriver","descendre","aller","venir"];
// One verb in one tense: six forms, each a list of [text, 1 if it is the part that changes].
const verbForms = (g,w,t=0) => {const v=w.v,stem=v.slice(0,-2),vowel=/^[aeiouhéèê]/.test(v);return [0,1,2,3,4,5].map(p=>{let s=stem;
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
const formText = f => f.map(x=>x[0]).join("");
const verbEnglish = (w,t,p) => {const I=p===2?"he":SUBJECTS[p][1];
  return typo([`${I} ${w.pres?w.pres[p]:p===2?w.en3:w.en1||w.en}`,`${I} ${w.pst?w.pst[p]:w.past}`,`${I} used to ${w.en}`,`${I} ${p===2?"has":"have"} just ${w.pp}`,`${I}${p===0?"'m":p===2?"'s":"'re"} going to ${w.en}`,`${I} will ${w.en}`][t])};
// Every spelling accepted for one form, the usual one first. who is the exact subject: elle and on differ from il with être.
const verbAnswers = (g,w,t,p,who) => {const a=formText(verbForms(g,w,t)[p]),v=w.v;
  if(t===1&&WITH_ETRE.includes(v)){const b=a.replace(/\(.*$/,"");return{il:[b],elle:[b+"e"],ils:[b+"s"],elles:[b+"es"],on:[b+"s",b,b+"e",b+"es"],nous:[b+"s",b+"es"],vous:[b,b+"e",b+"s",b+"es"]}[who]||[b,b+"e"]}
  if(v==="payer"&&(t===5||t===0&&![3,4].includes(p)))return[a,a.replace("pai","pay")];
  if(v==="préférer"&&t===5)return[a,a.replace("préfér","préfèr")];
  return[a]};
