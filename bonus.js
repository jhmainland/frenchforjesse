// The bonus lessons: verbs only, one tense each, in the order of BONUS in content.js. They have no word list.
//   tips   [rule, French example, English]       note  [picture, heading, [paragraphs], French example, English]
//   list   [heading, "form|meaning;..."]: forms worth learning by heart
//   say    "French|English" lines, also used to build sentences (3 to 9 words)
//   gaps   five drill gaps, "Sentence with [answer]|English"
//   show   the verbs in the tables. ask: the verbs in the drill and the quiz. All must be in VERBS (verbs.js).
//   start  the beginning of a sentence to write. Leave it out and the lesson has no writing.
//   kind   only for a tense that is not in TENSES: pqp, cp, fa or ps (see COMPOUND below)
const BONUS_TEXT = [
{tips:[
["The present covers both I work and I'm working. French has one form for the two.","Je travaille.","I work. I'm working."],
["For -er verbs, take off -er and add -e, -es, -e, -ons, -ez, -ent. Four of the six sound the same: je parle, tu parles, il parle and ils parlent.","Tu parles français et ils parlent anglais.","You speak French and they speak English."],
["Être and avoir follow no pattern, and you will use them every day, so learn them first.","Je suis avocate et j'ai trente ans.","I'm a lawyer and I'm thirty."]],
note:["wave","What about -ir and -re verbs?",["Verbs in -ir and -re have endings of their own. You will meet them in Chapter Six, and they are in the Verb Tables whenever you want them."],"Je finis, tu attends.","I finish, you wait."],
say:`Je parle un peu français.|I speak a little French.
Tu habites à Paris ?|Do you live in Paris?
Elle cherche un café.|She is looking for a café.
Nous travaillons à l'hôpital.|We work at the hospital.
Vous êtes professeur ?|Are you a teacher?
Ils ont vingt ans.|They are twenty.
J'écoute et je regarde.|I listen and I watch.
Nous sommes à Londres maintenant.|We are in London now.`,
gaps:"Nous [habitons] en France.|We live in France. (habiter);J'[ai] cinquante ans.|I'm fifty. (avoir);Tu [es] australien ?|Are you Australian? (être);Elles [travaillent] beaucoup.|They work a lot. (travailler);Vous [parlez] anglais ?|Do you speak English? (parler)",
show:"parler habiter être avoir",ask:"parler être habiter avoir",start:"Je suis…"},

{tips:[
["Use the present of aller, then the infinitive. Only aller changes.","Je vais chanter. Nous allons danser.","I'm going to sing. We're going to dance."],
["To say what isn't going to happen, put ne and pas around aller. The infinitive comes after.","Je ne vais pas travailler demain.","I'm not going to work tomorrow."],
["It is the everyday way to talk about the future. A time word says when.","L'année prochaine, on va habiter à Lyon.","Next year we're going to live in Lyon."]],
note:["reach","Going, or going to?",["With a place, aller is simply to go: je vais au marché. With an infinitive, it is about the future: je vais acheter du pain. It can even do both jobs at once."],"Je vais aller au marché.","I'm going to go to the market."],
say:`Je vais visiter le musée.|I'm going to visit the museum.
Tu vas inviter ta sœur ?|Are you going to invite your sister?
Il va jouer au tennis demain.|He's going to play tennis tomorrow.
On va manger ensemble.|We're going to eat together.
Nous allons rester à la maison.|We're going to stay at home.
Vous allez rencontrer ses parents.|You're going to meet his parents.
Ils vont gagner le match.|They're going to win the match.
Elle ne va pas répondre.|She isn't going to answer.`,
gaps:"Ce soir, je [vais] chanter.|This evening I'm going to sing. (aller);Tu vas [acheter] du pain ?|Are you going to buy some bread? (acheter);Nous n'[allons] pas danser.|We aren't going to dance. (aller);Elles [vont regarder] un film.|They're going to watch a film. (regarder);Vous allez [payer] par carte ?|Are you going to pay by card? (payer)",
show:"parler acheter faire être",ask:"parler faire acheter être payer avoir aller",start:"Demain, je vais…"},

{tips:[
["Take the present and drop tu, nous or vous. The nous form means let's.","Attends ! Attendons ! Attendez !","Wait! Let's wait! Wait! (to a friend, together, then politely)"],
["With -er verbs, and with aller, the tu form loses its -s.","Parle plus lentement. Va à la gare.","Speak more slowly. Go to the station."],
["To say don't, put ne and pas around the verb.","Ne tourne pas ici.","Don't turn here."],
["With reflexive verbs, the little word goes after the verb, and te becomes toi.","Lève-toi ! Levez-vous !","Get up! (to a friend, then politely)"]],
note:["lookup","Softer than an order",["An order on its own can sound abrupt. Add s'il te plaît or s'il vous plaît, or ask with pouvoir instead."],"Vous pouvez répéter, s'il vous plaît ?","Can you repeat that, please?"],
list:["Four with forms of their own","sois, soyons, soyez|être, to be;aie, ayons, ayez|avoir, to have;sache, sachons, sachez|savoir, to know;veuillez|vouloir, only in very polite requests"],
say:`Tourne à droite après l'église.|Turn right after the church.
Prenez la première rue à gauche.|Take the first street on the left.
Allons au parc !|Let's go to the park!
Attends-moi devant le musée.|Wait for me in front of the museum.
Ne mange pas ce gâteau !|Don't eat that cake!
Finis ton café.|Finish your coffee.
Sois gentil avec ta sœur.|Be nice to your sister.
N'oubliez pas vos clés.|Don't forget your keys.`,
gaps:"[Regarde] cette photo !|Look at this photo! (regarder, with tu);[Payez] à la caisse.|Pay at the till. (payer, with vous);Ne [parle] pas si vite !|Don't speak so fast! (parler, with tu);[Allons] à la plage !|Let's go to the beach! (aller);[Faites] attention !|Be careful! (faire, with vous)",
show:"parler finir prendre aller",ask:"parler finir attendre aller prendre faire choisir partir",start:"Regarde…"},

{tips:[
["Use the present of venir, then de, then the infinitive.","Je viens de manger.","I have just eaten."],
["De becomes d' before a vowel or a silent h.","Elle vient d'arriver.","She has just arrived."],
["It is the mirror of the futur proche. One looks just behind you, and the other just ahead.","Le train vient d'arriver. Il va partir.","The train has just arrived. It is about to leave."]],
note:["walk","Where from, or just done?",["With a place, venir de means to come from. With an infinitive, it means to have just done something."],"Je viens de Lyon et je viens d'arriver.","I come from Lyon and I have just arrived."],
say:`Le bus vient de partir.|The bus has just left.
Je viens de finir mon travail.|I have just finished my work.
Nous venons d'acheter les billets.|We have just bought the tickets.
Tu viens de manger ?|Have you just eaten?
Ils viennent de téléphoner.|They have just phoned.
Vous venez de tourner à gauche.|You have just turned left.
Ma sœur vient d'avoir un bébé.|My sister has just had a baby.
On vient de choisir un hôtel.|We have just chosen a hotel.`,
gaps:"Je [viens] de boire un café.|I have just had a coffee. (venir);Elles viennent [d'arriver].|They have just arrived. (arriver);Il vient [de prendre] le bus.|He has just taken the bus. (prendre);Vous [venez] de réserver ?|Have you just booked? (venir);Nous [venons de finir].|We have just finished. (finir)",
show:"parler arriver finir prendre",ask:"parler finir arriver prendre faire acheter partir manger sortir",start:"Je viens de…"},

{tips:[
["The passé composé has two parts: the present of avoir or être, then the past participle. Regular participles end in -é, -i or -u.","J'ai parlé, j'ai fini, j'ai vendu.","I spoke, I finished, I sold."],
["Verbs of coming and going take être, and then the participle agrees with the person.","Elle est partie. Ils sont restés.","She left. They stayed."],
["In the negative, ne and pas go round avoir or être. The participle comes after.","Je n'ai pas fini. Elle n'est pas venue.","I haven't finished. She didn't come."]],
note:["pond","Avoir or être?",["Only about fifteen verbs take être, such as aller, venir, arriver, partir, rester and naître, and so do the reflexive verbs of the next chapter. Everything else takes avoir, even marcher and courir."],"J'ai marché, puis je suis rentré.","I walked, then I went home."],
list:["Participles to know by heart","j'ai eu|avoir, I had;j'ai été|être, I was;j'ai fait|faire, I did, I made;j'ai vu|voir, I saw;j'ai pris|prendre, I took;j'ai mis|mettre, I put;j'ai dit|dire, I said;j'ai écrit|écrire, I wrote;j'ai lu|lire, I read;j'ai bu|boire, I drank;j'ai reçu|recevoir, I received;j'ai cru|croire, I believed"],
say:`J'ai vu Paul hier soir.|I saw Paul last night.
Nous avons fini le livre.|We finished the book.
Elle est allée au marché.|She went to the market.
Tu as pris le train ?|Did you take the train?
Ils sont arrivés très tard.|They arrived very late.
Je n'ai pas reçu ta lettre.|I didn't get your letter.
Vous avez vendu la voiture ?|Did you sell the car?
Mes sœurs sont restées à Lyon.|My sisters stayed in Lyon.`,
gaps:"Hier, j'ai [perdu] mes clés.|Yesterday I lost my keys. (perdre);Léa [est] partie à midi.|Léa left at noon. (être);Nous avons [fait] un gâteau.|We made a cake. (faire);Ma mère est [née] à Lille.|My mother was born in Lille. (naître);Je n'ai pas [lu] ce livre.|I haven't read this book. (lire)",
show:"parler finir aller faire",ask:"parler aller finir voir vendre partir faire prendre arriver mettre dire",start:"Hier, j'ai…"},

{tips:[
["Take the nous form of the present, remove -ons, and add -ais, -ais, -ait, -ions, -iez, -aient.","Nous finissons, je finissais.","We finish, I used to finish."],
["Only être has a stem of its own: ét-.","J'étais fatiguée.","I was tired."],
["Use it for how things were, for habits, and for what was going on at the time.","Je lisais tous les soirs.","I used to read every evening."]],
note:["rest","A soft g and a soft c",["Manger keeps an e before a, so that the g stays soft: je mangeais. Commencer takes a cedilla for the same reason: je commençais. With nous and vous neither is needed: nous mangions, nous commencions."],"Je mangeais quand tu as appelé.","I was eating when you called."],
say:`Il faisait froid ce matin.|It was cold this morning.
J'habitais près de la gare.|I used to live near the station.
Nous avions un petit jardin.|We had a small garden.
Tu dormais quand je suis rentré.|You were asleep when I came home.
Elle portait une robe rouge.|She was wearing a red dress.
Vous étiez en vacances ?|Were you on holiday?
Ils jouaient dehors tous les jours.|They used to play outside every day.
Mon grand-père prenait toujours le bus.|My grandfather always used to take the bus.`,
gaps:"Avant, nous [habitions] à Nice.|Before, we used to live in Nice. (habiter);La maison [était] trop petite.|The house was too small. (être);Quand j'[avais] dix ans, je jouais du piano.|When I was ten, I used to play the piano. (avoir);Elles [finissaient] à six heures.|They used to finish at six. (finir);Je [regardais] un film quand tu es arrivé.|I was watching a film when you arrived. (regarder)",
show:"parler finir être faire",ask:"parler être finir avoir attendre faire habiter aller prendre manger",start:"Quand j'étais enfant, je…"},

{tips:[
["Take the infinitive and add -ai, -as, -a, -ons, -ez, -ont. Verbs in -re drop the e first.","Je parlerai, tu finiras, ils attendront.","I will speak, you will finish, they will wait."],
["Some very common verbs have a stem of their own, but the endings never change.","Je serai là et nous irons au parc.","I'll be there and we'll go to the park."],
["Use it for forecasts, promises and plans that are further away. For something about to happen, the futur proche is more natural.","Un jour, nous habiterons au Brésil.","One day we will live in Brazil."]],
note:["reach","Acheter, appeler, payer",["A few -er verbs carry a spelling change into the future: j'achèterai, j'appellerai, je paierai."],"J'achèterai du pain et je t'appellerai.","I'll buy some bread and I'll call you."],
list:["Stems to know by heart","je serai|être, I will be;j'aurai|avoir, I will have;j'irai|aller, I will go;je ferai|faire, I will do, I will make;je viendrai|venir, I will come;je verrai|voir, I will see;je pourrai|pouvoir, I will be able to;je devrai|devoir, I will have to;je voudrai|vouloir, I will want;je saurai|savoir, I will know;je recevrai|recevoir, I will receive;j'enverrai|envoyer, I will send"],
say:`Je te téléphonerai ce soir.|I'll phone you this evening.
Nous irons en Italie cet été.|We'll go to Italy this summer.
Il pleuvra dans le nord.|It will rain in the north.
Tu seras un bon médecin.|You'll be a good doctor.
Elles prendront le premier train.|They'll take the first train.
Vous aurez une belle surprise.|You'll have a lovely surprise.
Je ne dirai rien.|I won't say anything.
On verra bien !|We'll see!`,
gaps:"Un jour, je [parlerai] bien français.|One day I will speak French well. (parler);Demain, il [fera] froid.|It will be cold tomorrow. (faire);Vous [finirez] à quelle heure ?|What time will you finish? (finir);Nous [serons] à Paris en mai.|We will be in Paris in May. (être);Ils [vendront] leur maison.|They will sell their house. (vendre)",
show:"parler vendre être aller",ask:"parler être finir aller vendre avoir faire venir voir prendre pouvoir",start:"Un jour, je…"},

{tips:[
["The subjunctive follows que after a need, a wish, a feeling or a doubt.","Il faut que tu viennes.","You have to come."],
["Take the ils form of the present, remove -ent, and add -e, -es, -e, -ions, -iez, -ent. With nous and vous it usually looks like the imparfait.","Ils finissent. Il faut que je finisse.","They finish. I have to finish."],
["When both halves have the same subject, leave out que and use the infinitive.","Je veux partir. Je veux que tu partes.","I want to leave. I want you to leave."]],
note:["pond","No subjunctive here",["After je pense que, je crois que and parce que, use an ordinary tense. What you think or know is presented as a fact."],"Je pense qu'il est malade.","I think he's ill."],
list:["Seven to know by heart","que je sois|être, to be;que j'aie|avoir, to have;que j'aille|aller, to go;que je fasse|faire, to do, to make;que je puisse|pouvoir, to be able to;que je sache|savoir, to know;que je veuille|vouloir, to want"],
say:`Il faut que je parte.|I have to go.
Je veux que tu sois heureux.|I want you to be happy.
Il faut que nous finissions ce soir.|We have to finish this evening.
Elle veut que je vienne demain.|She wants me to come tomorrow.
Il est important que vous dormiez.|It is important that you sleep.
Je suis contente qu'il soit là.|I'm glad he's here.
Il faut que tu fasses attention.|You have to be careful.
Ils veulent que nous restions ici.|They want us to stay here.`,
gaps:"Il faut que tu [finisses] ton travail.|You have to finish your work. (finir);Je veux que vous [soyez] à l'heure.|I want you to be on time. (être);Il faut qu'ils [prennent] le bus.|They have to take the bus. (prendre);Elle veut que j'[aille] chez le médecin.|She wants me to go to the doctor. (aller);Je veux [partir] maintenant.|I want to leave now. (partir)",
show:"parler finir être faire",ask:"parler être finir aller attendre faire venir avoir prendre pouvoir",start:"Il faut que…"},

{tips:[
["Take the stem of the futur simple and add the endings of the imparfait.","Je parlerai, je parlerais.","I will speak, I would speak."],
["Use it for what would happen. The half with si takes the imparfait, never the conditional.","Si j'avais le temps, je viendrais.","If I had time, I would come."],
["It also makes a request or a piece of advice more polite.","Je voudrais un café. Tu devrais dormir.","I would like a coffee. You should sleep."]],
note:["lookup","One letter apart",["Je parlerai is the future and je parlerais is the conditional. Many people say them the same way, so the rest of the sentence tells you which it is. In writing, the -s matters."],"Je viendrai demain. Je viendrais si je pouvais.","I will come tomorrow. I would come if I could."],
list:["The same stems as the future","je serais|être, I would be;j'aurais|avoir, I would have;j'irais|aller, I would go;je ferais|faire, I would do, I would make;je viendrais|venir, I would come;je verrais|voir, I would see;je pourrais|pouvoir, I could;je devrais|devoir, I should;je voudrais|vouloir, I would like;je saurais|savoir, I would know"],
say:`J'aimerais vivre à la campagne.|I would like to live in the country.
Tu pourrais m'aider ?|Could you help me?
Nous voudrions une table pour deux.|We would like a table for two.
Vous devriez voir ce film.|You should see this film.
Si j'étais riche, je voyagerais.|If I were rich, I would travel.
Elle serait contente de te voir.|She would be pleased to see you.
Ils iraient en vacances en juin.|They would go on holiday in June.
On mangerait mieux à la maison.|We would eat better at home.`,
gaps:"Si tu restais, je [serais] heureux.|If you stayed, I would be happy. (être);Si j'[avais] une voiture, j'irais à la mer.|If I had a car, I would go to the seaside. (avoir);[Pourriez]-vous répéter ?|Could you repeat that? (pouvoir);Nous [aimerions] habiter ici.|We would like to live here. (aimer);Vous [devriez] partir.|You should leave. (devoir)",
show:"parler être faire pouvoir",ask:"parler être finir aller vendre avoir faire venir voir prendre pouvoir",start:"Si j'étais riche, je…"},

{kind:"pqp",tips:[
["The plus-que-parfait is the past before the past: I had eaten. Use the imparfait of avoir or être, then the past participle.","J'avais déjà mangé.","I had already eaten."],
["The verbs that take être are the same as in the passé composé, and they agree in the same way.","Elle était partie. Ils étaient restés.","She had left. They had stayed."],
["Use it beside another past tense, to show which thing came first.","Quand je suis arrivé, il avait fini.","When I arrived, he had finished."]],
note:["walk","French says it where English doesn't",["English often says the book you gave me, although the giving came first. French marks it with the plus-que-parfait."],"J'ai perdu le livre que tu m'avais donné.","I lost the book you gave me."],
say:`Nous avions oublié les billets.|We had forgotten the tickets.
Le film avait déjà commencé.|The film had already started.
Elle était partie avant midi.|She had left before noon.
Tu avais fermé la porte ?|Had you closed the door?
Je n'avais jamais vu la mer.|I had never seen the sea.
Ils étaient déjà rentrés.|They had already gone home.
Vous aviez réservé une chambre ?|Had you booked a room?
Il avait plu toute la nuit.|It had rained all night.`,
gaps:"Quand je suis rentrée, ils [avaient] mangé.|When I got home, they had eaten. (avoir);Elle [était] déjà sortie.|She had already gone out. (être);Nous avions [pris] le mauvais bus.|We had taken the wrong bus. (prendre);Il a dit qu'il [avait fini].|He said he had finished. (finir);Je n'avais pas [vu] le panneau.|I hadn't seen the sign. (voir)",
show:"parler finir aller faire",ask:"parler aller finir voir vendre partir faire prendre arriver mettre dire",start:"J'avais…"},

{kind:"cp",tips:[
["The conditionnel passé says what would have happened, but didn't. Use the conditional of avoir or être, then the past participle.","J'aurais aimé ce film.","I would have liked that film."],
["With si, the other half takes the plus-que-parfait.","Si j'avais su, je serais venu.","If I had known, I would have come."],
["J'aurais dû means I should have, and j'aurais pu means I could have. An infinitive follows.","J'aurais dû téléphoner.","I should have phoned."]],
note:["rest","Regret and reproach",["About yourself, this is the tense of regrets. About someone else, it easily becomes a reproach, so mind your tone."],"Tu aurais pu m'appeler !","You could have called me!"],
say:`J'aurais dû prendre un manteau.|I should have taken a coat.
Tu aurais aimé ce restaurant.|You would have liked this restaurant.
Nous serions partis plus tôt.|We would have left earlier.
Elle aurait préféré le train.|She would have preferred the train.
Vous auriez pu attendre !|You could have waited!
Ils ne seraient pas venus.|They wouldn't have come.
On aurait gagné le match.|We would have won the match.
Sans toi, j'aurais tout oublié.|Without you, I would have forgotten everything.`,
gaps:"Si tu avais téléphoné, je [serais] venu.|If you had phoned, I would have come. (être);Nous [aurions] pu rester.|We could have stayed. (avoir);Si j'[avais] eu le temps, j'aurais cuisiné.|If I had had time, I would have cooked. (avoir);Elle aurait [dû] partir.|She should have left. (devoir);Ils [auraient vendu] la maison.|They would have sold the house. (vendre)",
show:"parler finir aller faire",ask:"parler venir finir voir vendre partir faire prendre arriver choisir dire",start:"J'aurais dû…"},

{kind:"fa",tips:[
["The futur antérieur says what will be finished by a certain time: I will have done. Use the futur simple of avoir or être, then the past participle.","J'aurai fini à midi.","I will have finished by noon."],
["After quand, dès que and une fois que, French uses it where English says when I have finished.","Quand j'aurai fini, je sortirai.","When I have finished, I will go out."],
["The verbs that take être keep it, and still agree.","Elles seront parties avant huit heures.","They will have left before eight."]],
note:["reach","A guess about the past",["It can also mean probably. If someone hasn't turned up, il aura oublié is a guess at the reason: he must have forgotten."],"Il aura raté son train.","He must have missed his train."],
say:`Nous aurons mangé avant midi.|We will have eaten before noon.
Dans une heure, j'aurai fini.|In an hour I will have finished.
Elle sera partie avant toi.|She will have left before you.
Tu auras bientôt tout compris.|You will soon have understood everything.
Ils seront rentrés avant la nuit.|They will have gone home before dark.
Vous aurez vu toute la ville.|You will have seen the whole town.
On aura fini le projet vendredi.|We will have finished the project by Friday.
Dès que j'aurai lu ta lettre, je répondrai.|As soon as I have read your letter, I will reply.`,
gaps:"Quand tu [auras] mangé, appelle-moi.|When you have eaten, call me. (avoir);À cinq heures, elle [sera] arrivée.|By five o'clock she will have arrived. (être);Dès que nous aurons [fini], nous partirons.|As soon as we have finished, we will leave. (finir);Ils [auront vendu] la voiture.|They will have sold the car. (vendre);J'aurai [écrit] le rapport lundi.|I will have written the report by Monday. (écrire)",
show:"parler finir aller faire",ask:"parler partir finir voir vendre aller faire prendre arriver mettre lire",start:"Quand j'aurai fini, je…"},

{kind:"ps",tips:[
["Novels and fairy tales use the passé simple for events, where speech uses the passé composé. It is a single word, with no avoir or être.","Il entra.","He came in."],
["Nearly all the ones you read go with il, elle, ils or elles. Look for -a and -èrent with -er verbs, -it and -irent with many others, and -ut and -urent with the rest.","Elle chanta, il finit, ils burent.","She sang, he finished, they drank."],
["The imparfait doesn't change. It paints the background, just as it does in speech.","La nuit tombait quand le roi arriva.","Night was falling when the king arrived."]],
note:["rest","Twins to watch for",["Il finit and il dit look the same in the present and the passé simple. Il vit can be he saw, from voir, or he lives, from vivre. The verbs around it tell you which."],"Elle ouvrit la porte et vit un loup.","She opened the door and saw a wolf."],
list:["Short ones that hide their verb","il fut|être, he was;il eut|avoir, he had;il fit|faire, he did, he made;il vit|voir, he saw;il vint|venir, he came;il prit|prendre, he took;il mit|mettre, he put;il sut|savoir, he knew, he found out;il put|pouvoir, he was able to;il dut|devoir, he had to;il mourut|mourir, he died;il naquit|naître, he was born;il vécut|vivre, he lived;il crut|croire, he believed"],
say:`Le roi entra dans la salle.|The king came into the room.
La princesse ouvrit la porte.|The princess opened the door.
Le loup mangea la grand-mère.|The wolf ate the grandmother.
Elle prit son manteau et partit.|She took her coat and left.
Les soldats arrivèrent à midi.|The soldiers arrived at noon.
Il fit froid cette nuit-là.|It was cold that night.
Napoléon naquit en 1769.|Napoleon was born in 1769.
Ils vécurent heureux.|They lived happily.`,
gaps:"Il entra. Il [est entré].|He came in. (entrer);Elle chanta. Elle [a chanté].|She sang. (chanter);Ils firent un feu. Ils [ont fait] un feu.|They made a fire. (faire);Le roi vit la mer. Le roi [a vu] la mer.|The king saw the sea. (voir);Elle mourut jeune. Elle [est morte] jeune.|She died young. (mourir)",
show:"parler finir être faire",ask:""}
];

/* The tenses that are not in the Verb Tables. The first three put another form of avoir or être in front of the participle. English: the words before the participle. */
const COMPOUND = {
pqp:{av:["avais","avais","avait","avions","aviez","avaient"],et:["étais","étais","était","étions","étiez","étaient"],en:"had"},
cp:{av:["aurais","aurais","aurait","aurions","auriez","auraient"],et:["serais","serais","serait","serions","seriez","seraient"],en:"would have"},
fa:{av:["aurai","auras","aura","aurons","aurez","auront"],et:["serai","seras","sera","serons","serez","seront"],en:"will have"}};
const PASSE_SIMPLE = {parler:"parlai parlas parla parlâmes parlâtes parlèrent",finir:"finis finis finit finîmes finîtes finirent","être":"fus fus fut fûmes fûtes furent",faire:"fis fis fit fîmes fîtes firent"};
/* For the passé simple, the drill and the quiz only ask which verb a form comes from: "form|infinitive|English". */
const PS_ASK = "il fut|être|he was;ils prirent|prendre|they took;elle chanta|chanter|she sang;il eut|avoir|he had;ils vinrent|venir|they came;elle fit|faire|she did, she made;il mourut|mourir|he died;elles mirent|mettre|they put;ils finirent|finir|they finished;elle sut|savoir|she knew, she found out;il naquit|naître|he was born;ils burent|boire|they drank;elle dut|devoir|she had to;il écrivit|écrire|he wrote;ils arrivèrent|arriver|they arrived;elle vécut|vivre|she lived;il put|pouvoir|he was able to;elles lurent|lire|they read;il crut|croire|he believed;ils virent|voir|they saw;elle reçut|recevoir|she received;il tint|tenir|he held;ils partirent|partir|they left;elle ouvrit|ouvrir|she opened;il répondit|répondre|he answered".split(";").map(x=>x.split("|"));

/* Everything the page needs for one bonus lesson. lines and notes have the same shape as an ordinary lesson's, so the same code shows them. */
const verbOf = v => {const g=VERBS.find(g=>g.verbs.some(w=>w.v===v));if(!g)throw Error("No table for "+v);return{g,w:g.verbs.find(w=>w.v===v)}};
const BL = BONUS.map((b,k)=>{const x=BONUS_TEXT[k],three=y=>[noBreak(typo(y[0])),typoFr(y[1]),typo(y[2])],[p,t,ps,fr,en]=x.note;
  return {kind:x.kind,t:b[4],title:b[2],from:0,to:0,parts:[],points:[],n:b[1],lines:pairs(x.say),tips:x.tips.map(three),notes:[[p,noBreak(typo(t)),ps.map(y=>noBreak(typo(y))),typoFr(fr),typo(en)]],
    list:x.list&&[x.list[0],x.list[1].split(";").map(y=>{const [a,m]=y.split("|");return[typoFr(a),typo(m)]})],gaps:x.gaps.split(/;(?! )/).map(drillItem),show:x.show.split(" ").map(verbOf),ask:x.ask?x.ask.split(" ").map(verbOf):[],start:x.start&&typoFr(x.start)}});
/* One form in a bonus lesson: {a: every accepted spelling, lead: the words in front, en: the English, f: the form in pieces for the table}, or null. */
const SUBJ_AT={je:0,tu:1,il:2,elle:2,on:2,nous:3,vous:4,ils:5,elles:5};
const bonusForm = (L,{g,w},who) => {const p=SUBJ_AT[who],I=p===2?(who==="elle"?"she":"he"):SUBJECTS[p][1];
  if(L.kind==="ps"){const f=PASSE_SIMPLE[w.v].split(" ")[p];return{a:[f],lead:verbLead(0,who,f),f:[[f,1]],en:`${I} ${w.pst?w.pst[p]:w.past}`}}
  if(L.kind){const C=COMPOUND[L.kind],et=WITH_ETRE.includes(w.v),aux=(et?C.et:C.av)[p],F=verbForms(g,w,1)[p];
    return{a:verbAnswers(g,w,1,p,who).map(x=>x.replace(/^\S+/,aux)),lead:verbLead(0,who,aux),f:[[aux,1],...F.slice(1)],en:`${I} ${C.en} ${w.pp}`}}
  const F=verbForms(g,w,L.t)[p];if(!F)return null;const a=verbAnswers(g,w,L.t,p,who);
  return{a,lead:verbLead(L.t,who,a[0]),f:F,en:who==="elle"?verbEnglish(w,L.t,p).replace(/^he\b/,"she").replace(/^that he\b/,"that she"):verbEnglish(w,L.t,p)}};
/* Typed questions on single forms. from: where in the round of verbs to begin, so that the drill (0) and each go at the quiz (10, 20...) differ.
   Each is {q: a drill gap, en, v, who, a: every accepted answer}. */
const bonusAsk = (k,from,count) => {const L=BL[k],out=[],used=new Set();
  if(L.kind==="ps")return Array.from({length:count},(_,j)=>{const [f,v,en]=PS_ASK[(from+j)%PS_ASK.length],q=[`${f[0].toUpperCase()+f.slice(1)} = ___  (${en}; which verb?)`,v];q.alt=[v];return{q,en,v,form:typoFr(f),a:[v]}});
  const people=L.t===8?["tu","vous","nous"]:["je","nous","tu","ils","vous","il"],P=people.length,shift=((1-L.ask.length)%P+P)%P; // the shift makes every verb meet every person before any pair comes back
  for(let j=from;out.length<count&&j<from+400;j++){const x=L.ask[j%L.ask.length],who=people[(j+Math.floor(j/L.ask.length)*shift)%people.length],key=x.w.v+who;if(used.has(key)&&used.size<L.ask.length*people.length)continue;used.add(key);const F=bonusForm(L,x,who);if(!F)continue;
    const start=L.t===7?"Il faut "+F.lead:F.lead&&F.lead[0].toUpperCase()+F.lead.slice(1),a=[...F.a,...F.a.map(y=>F.lead+y),...F.a.map(y=>start+y)],q=[`${start}___${L.t===8?" !":""}  (${x.w.v}, to ${x.w.en}${L.t===8?", with "+who:""})`,F.a[0]];q.alt=a;out.push({q,en:F.en.replace(/, .*?(?=!|$)/,""),hint:`${x.w.v}, with ${who}`,v:x.w.v,who,lead:F.lead,a})}
  return out};
