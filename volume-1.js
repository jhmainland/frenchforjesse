// Volume I: Getting going (mid A1). How a chapter is written is explained at the top of build.js.

CH({ lv:1, tp:"Je me présente", en:"Talking about yourself",
tip:["French has two words where English says you. Use vous with adults you don't know, and tu with friends, family and children.","Vous êtes français, monsieur ?","Are you French, sir?"],
fact:["Saying bonjour when you walk into a shop, a waiting room or a lift is ordinary good manners in France. After about six in the evening, bonsoir takes over.","Bonjour, madame !","Hello, madam!"],
talk:`Camille|Bonjour et bienvenue ! Je m'appelle Camille. Et vous ?|Hello and welcome! My name is Camille. And you?
Thomas|Enchanté, Camille. Moi, c'est Thomas.|Pleased to meet you, Camille. I'm Thomas.
Camille|Vous êtes français ?|Are you French?
Thomas|Non, je suis australien. J'habite à Paris maintenant.|No, I'm Australian. I live in Paris now.
Camille|Vous parlez bien français !|You speak French well!
Thomas|Merci, c'est gentil. Je parle un peu français.|Thank you, that's kind. I speak a little French.
Camille|À bientôt, Thomas !|See you soon, Thomas!`,
ask:[["Where is Thomas from?","Australia","France","England",3],["How well does Thomas say he speaks French?","A little","Very well","Not at all",5]],
grammar:[
["Être means to be: je suis, tu es, il or elle est, nous sommes, vous êtes, ils or elles sont.","Je suis australienne. Vous êtes français ?","I am Australian. Are you French?","Je [suis] à Paris.|I am in Paris.;Vous [êtes] anglais ?|Are you English?;Ils [sont] en vacances.|They are on holiday."],
["Most verbs end in -er. Take off -er, then add -e, -es, -e, -ons, -ez, -ent. You don't hear -e, -es or -ent, so parle, parles and parlent sound the same.","Je parle, nous parlons, elles parlent.","I speak, we speak, they speak.","Je [parle] un peu français.|I speak a little French. (parler);Nous [habitons] à Lyon.|We live in Lyon. (habiter);Vous [travaillez] ici ?|Do you work here? (travailler)"],
["Names of cities take à. Most countries are feminine and take en. Masculine countries take au, and plural ones take aux.","J'habite à Paris, en France. Elle va au Canada et aux États-Unis.","I live in Paris, in France. She is going to Canada and the United States.","Elle habite [en] Australie.|She lives in Australia.;Il travaille [au] Canada.|He works in Canada.;Nous habitons [à] Lyon.|We live in Lyon."],
["Say what someone's job is without a or an: je suis avocate. Many jobs have a feminine form.","Elle est vendeuse et il est infirmier.","She is a shop assistant and he is a nurse.","Marie est [avocate].|Marie is a lawyer. (avocat);Marie est [vendeuse].|Marie is a shop assistant. (vendeur);Marie est [infirmière].|Marie is a nurse. (infirmier)"],
["Avoir means to have: j'ai, tu as, il or elle a, nous avons, vous avez, ils or elles ont. French also uses it for age: you have your years.","J'ai trente ans.","I am thirty.","Elle [a] vingt ans.|She is twenty.;Vous [avez] des enfants ?|Do you have children?;Nous [avons] un chat.|We have a cat."],
["Aimer, adorer and détester are followed by le, la, l' or les, even when English uses no article at all.","J'aime le sport. Il déteste les légumes.","I like sport. He hates vegetables.","J'aime [la] musique.|I like music.;Elle adore [le] cinéma.|She loves the cinema.;Il déteste [les] chats.|He hates cats."],
["To say who someone is, use c'est before a noun with an article or a name, and il est or elle est before an adjective or a bare job.","C'est un ami. Il est sympathique. Il est médecin.","He's a friend. He's nice. He's a doctor.","[C'est] un bon professeur.|He's a good teacher.;[Il est] très gentil.|He is very kind.;[Elle est] infirmière.|She is a nurse."],
["For dates, say le and an ordinary number. Only the first of the month is different: le premier.","Nous sommes le trois mai. Mon anniversaire est le premier juin.","It's the third of May. My birthday is on the first of June.","C'est le [premier] janvier.|It's the first of January.;Je pars [le] dix juillet.|I'm leaving on the tenth of July.;Je suis née [en] avril.|I was born in April."]],
lessons:[
{t:"Names and greetings",g:[0],
w:`enchanté|pleased to meet you|=enchantée; s'appeler|to be called|m'appelle, my name is|m'appelle,t'appelles,s'appelle; le prénom|first name|m; le nom|surname, name|m; madame|madam, Mrs; monsieur|sir, Mr; bienvenue|welcome; comment|how; être|to be||suis,es,est,sommes,êtes,sont; le canard|duck|m; très bien|very well; à bientôt|see you soon`,
s:`Bonjour et bienvenue !|Hello and welcome!
Je m'appelle François.|My name is François.
Je suis un canard.|I am a duck.
Enchantée, monsieur.|Pleased to meet you, sir.
Comment allez-vous, madame ?|How are you, madam?
Je vais très bien, merci.|I'm very well, thank you.
Quel est votre prénom ?|What is your first name?
Mon nom est Dubois.|My surname is Dubois.
À bientôt, Camille !|See you soon, Camille!`,
n:[["wave","Meet your guide",["I am a mallard, un canard colvert, and I will turn up in every lesson with a tip or two. My full name is François de la Rochefoucauld, but friends just say François."],"Moi, c'est François.","I'm François."]]},
{t:"What I do every day",g:[1],
w:`parler|to speak; habiter|to live; travailler|to work; étudier|to study; écouter|to listen to; regarder|to watch, to look at; chercher|to look for; un peu|a little; beaucoup|a lot; ici|here; avec|with; maintenant|now`,
s:`Je parle un peu français.|I speak a little French.
Nous habitons ici.|We live here.
Elle travaille beaucoup.|She works a lot.
Ils étudient le français.|They are studying French.
Tu écoutes la radio ?|Are you listening to the radio?
Je regarde un film avec Léa.|I'm watching a film with Léa.
Vous cherchez un hôtel ?|Are you looking for a hotel?
J'habite à Paris maintenant.|I live in Paris now.`},
{t:"Countries and languages",g:[2],
w:`le pays|country|m; la ville|town, city|f; la langue|language|f; australien|Australian|=australienne; anglais|English|=anglaise; français|French|=française; l'Australie|Australia|f; la France|France|f; l'Angleterre|England|f; venir de|to come from|venir d' before a vowel|viens de,viens d',vient de,vient d',venez de,venez d'; près de|near|près d' before a vowel|près d'; loin|far`,
s:`Je viens d'Australie.|I come from Australia.
Elle est australienne.|She is Australian.
Il est anglais, il vient de Londres.|He is English, he comes from London.
Londres est en Angleterre.|London is in England.
La France est un beau pays.|France is a beautiful country.
Lyon est une grande ville.|Lyon is a big city.
Quelle langue parlez-vous ?|What language do you speak?
Mon ami est français.|My friend is French.
J'habite près de Paris.|I live near Paris.
L'Australie, c'est loin !|Australia is far away!`,
n:[["pond","Small letters",["Languages and nationalities used as adjectives take a small letter in French: je parle français, elle est anglaise. The person takes a capital: un Français, une Anglaise."],"Un Français parle français.","A Frenchman speaks French."]]},
{t:"Jobs",g:[3],
w:`le travail|work, job|m; avocat|lawyer|=avocate; étudiant|student|=étudiante; vendeur|shop assistant|=vendeuse; infirmier|nurse|=infirmière; professeur|teacher|also la professeure; médecin|doctor|same form for a woman; serveur|waiter|=serveuse; cuisinier|cook|=cuisinière; le bureau|office, desk|m; l'hôpital|hospital|m; retraité|retired|=retraitée`,
s:`Quel est votre travail ?|What is your job?
Je suis avocate.|I am a lawyer.
Paul est étudiant à Lyon.|Paul is a student in Lyon.
Ma mère est professeur.|My mother is a teacher.
Mon père est retraité.|My father is retired.
Karim est infirmier à l'hôpital.|Karim is a nurse at the hospital.
Elle est médecin.|She is a doctor.
Sophie est vendeuse et Marc est serveur.|Sophie is a shop assistant and Marc is a waiter.
Il est cuisinier dans un restaurant.|He is a cook in a restaurant.
Je travaille dans un bureau.|I work in an office.`},
{t:"Age and numbers",g:[4],
w:`avoir|to have||ai,as,a,avons,avez,ont; l'âge|age|m; l'an|year (of age)|m|ans; vingt|twenty; trente|thirty; quarante|forty; cinquante|fifty; soixante|sixty; cent|a hundred; l'anniversaire|birthday|m; le numéro|number|m; le téléphone|telephone, phone|m`,
s:`Quel âge avez-vous ?|How old are you?
J'ai trente ans.|I am thirty.
Léa a vingt ans.|Léa is twenty.
Mon oncle a quarante ans et ma tante a cinquante ans.|My uncle is forty and my aunt is fifty.
Ma mère a soixante ans.|My mother is sixty.
Aujourd'hui, c'est mon anniversaire !|Today is my birthday!
Voici mon numéro de téléphone.|Here is my phone number.
Il y a cent étudiants.|There are a hundred students.`,
n:[["lookup","Seventy, eighty, ninety",["In France, the numbers from 70 to 99 do a little arithmetic. Seventy is soixante-dix, sixty plus ten. Eighty is quatre-vingts, four twenties. Ninety is quatre-vingt-dix, four twenties plus ten.","In Belgium and Switzerland you will also hear septante and nonante."],"Mon grand-père a quatre-vingt-dix ans.","My grandfather is ninety."]]},
{t:"Likes and dislikes",g:[5],
w:`aimer|to like, to love; adorer|to love, to adore; détester|to hate; préférer|to prefer||préfère,préfères,préfèrent; la musique|music|f; la lecture|reading|f; le cinéma|cinema|m; le voyage|trip, travel|m; la plage|beach|f; danser|to dance; chanter|to sing; le chien|dog|m`,
s:`J'aime la musique.|I like music.
Elle adore les voyages.|She loves travelling.
Il déteste la plage.|He hates the beach.
Je préfère le cinéma.|I prefer the cinema.
Ma sœur aime la lecture.|My sister likes reading.
J'aime danser, mais je n'aime pas chanter.|I like dancing, but I don't like singing.
Vous aimez les chiens ?|Do you like dogs?`,
n:[["rest","One verb after another",["After aimer, adorer, détester and préférer, a second verb stays in the infinitive, the form you find in the dictionary."],"J'adore nager.","I love swimming."]]},
{t:"Who is it?",g:[6],
w:`la personne|person|f; le copain|friend, boyfriend|=copine; le bébé|baby|m; l'adulte|adult|m or f; la dame|lady|f; le monsieur|gentleman|m; sportif|sporty|=sportive; sérieux|serious, reliable|=sérieuse; amusant|amusing, fun|=amusante; bizarre|strange, odd; le chanteur|singer|=chanteuse; inconnu|unknown|=inconnue`,
s:`C'est une personne très sérieuse.|She is a very reliable person.
Qui est la dame à côté de Paul ?|Who is the lady next to Paul?
C'est ma copine Julie. Elle est amusante.|That's my friend Julie. She's fun.
Le monsieur blond est un chanteur inconnu.|The fair-haired gentleman is an unknown singer.
Il est sportif, il nage tous les jours.|He is sporty, he swims every day.
Le bébé dort.|The baby is asleep.
C'est un film pour les adultes.|It's a film for adults.
Ton ami est bizarre !|Your friend is odd!`},
{t:"Months and dates",g:[7],
w:`janvier|January; février|February; mars|March; avril|April; mai|May; juin|June; juillet|July; août|August; septembre|September; octobre|October; novembre|November; décembre|December`,
s:`En janvier et en février, il fait froid.|In January and February it's cold.
Mon anniversaire est le vingt mars.|My birthday is on the twentieth of March.
Je viens à Paris en avril ou en mai.|I'm coming to Paris in April or May.
L'été commence en juin.|Summer starts in June.
Le quatorze juillet, il y a une grande fête.|On the fourteenth of July there is a big celebration.
En août, beaucoup de magasins sont fermés.|In August many shops are closed.
L'école commence en septembre.|School starts in September.
Il y a du vent en octobre et en novembre.|It's windy in October and November.
Le vingt-cinq décembre, c'est Noël.|The twenty-fifth of December is Christmas Day.`}
]});

CH({ lv:1, tp:"Au marché", en:"Food and shopping",
tip:["Je voudrais, I would like, is the polite way to ask for something. Je veux, I want, can sound abrupt in a shop.","Je voudrais une baguette, s'il vous plaît.","I would like a baguette, please."],
fact:["In 2022, UNESCO added the craft and culture of the baguette to its list of intangible cultural heritage. The ordinary baguette has just four ingredients: flour, water, salt and yeast.","Une baguette bien cuite, s'il vous plaît.","A well-baked baguette, please."],
talk:`Vendeur|Bonjour, madame ! Vous désirez ?|Hello, madam! What would you like?
Léa|Bonjour ! Je voudrais un kilo de tomates, s'il vous plaît.|Hello! I'd like a kilo of tomatoes, please.
Vendeur|Voilà. Et avec ceci ?|Here you are. Anything else?
Léa|Vous avez des fraises ?|Do you have any strawberries?
Vendeur|Non, désolé, je n'ai pas de fraises. Mais j'ai des pommes.|No, sorry, I don't have any strawberries. But I have apples.
Léa|Alors, six pommes. C'est combien ?|Six apples, then. How much is it?
Vendeur|Cinq euros, s'il vous plaît.|Five euros, please.
Léa|Voilà. Merci, bonne journée !|Here you are. Thank you, have a good day!`,
ask:[["What does the seller not have?","Strawberries","Tomatoes","Apples",4],["How much does Léa pay?","Five euros","Six euros","One euro",6]],
grammar:[
["Every noun is masculine or feminine. A or an is un or une, and the is le or la. Before a vowel or a silent h, le and la both become l'. In the plural, use des and les.","Un marché, une banane, l'orange, les pommes.","A market, a banana, the orange, the apples.","J'achète [une] banane.|I'm buying a banana.;Le marché est [un] endroit agréable.|The market is a pleasant place.;Il mange [des] pommes.|He is eating some apples."],
["For some of a thing you can't count, use du (masculine), de la (feminine) or de l' (before a vowel or a silent h).","Du pain, de la confiture, de l'eau.","Some bread, some jam, some water.","Je mange [du] fromage.|I'm eating some cheese.;Elle boit [de l'] eau.|She is drinking some water.;Tu veux [de la] salade ?|Do you want some salad?"],
["Put ne before the verb and pas after it. Ne becomes n' before a vowel or a silent h.","Je ne mange pas de viande. Il n'aime pas le poisson.","I don't eat meat. He doesn't like fish.","Je [ne] mange pas le matin.|I don't eat in the morning.;Il n'aime [pas] le poisson.|He doesn't like fish.;Elle [n'] aime pas le café.|She doesn't like coffee."],
["After a quantity, use de on its own, whatever comes next: un kilo de, beaucoup de. After pas, un, une, du, de la and des also turn into de.","Un kilo de tomates. Je n'ai pas de sucre.","A kilo of tomatoes. I don't have any sugar.","Un kilo [de] tomates.|A kilo of tomatoes.;Une bouteille [d'] eau.|A bottle of water.;Je voudrais beaucoup de [pommes].|I'd like lots of apples."],
["Vouloir, to want, and pouvoir, to be able to, share a pattern: je veux, il veut, nous voulons, vous voulez, ils veulent; je peux, il peut, nous pouvons, vous pouvez, ils peuvent.","Je peux payer par carte ?","Can I pay by card?","Tu [veux] un café ?|Do you want a coffee? (vouloir);Nous [voulons] une table.|We want a table. (vouloir);Vous [pouvez] répéter ?|Can you repeat that? (pouvoir)"],
["Ce, cette and ces mean this, that, these and those. Ce becomes cet before a masculine word that starts with a vowel or a silent h.","Ce gâteau, cet hôtel, cette tarte, ces fruits.","This cake, this hotel, this tart, these fruits.","[Ce] pain est très bon.|This bread is very good.;[Cette] tarte est délicieuse.|This tart is delicious.;[Ces] cerises sont chères.|These cherries are expensive."],
["For prices, say ça fait for the total, c'est combien to ask, and être à for the price of something on sale.","Les pommes sont à trois euros le kilo. Ça fait six euros.","The apples are three euros a kilo. That comes to six euros.","Ça [fait] dix euros.|That comes to ten euros.;Les fraises sont [à] quatre euros.|The strawberries are four euros.;C'est [combien] ?|How much is it?"],
["For a flavour or a main ingredient, use à with the article: au chocolat, à la vanille, à l'ail, aux pommes.","Une tarte aux pommes et une glace à la vanille.","An apple tart and a vanilla ice cream.","Une glace [à la] vanille.|A vanilla ice cream.;Un gâteau [au] chocolat.|A chocolate cake.;Une tarte [aux] fraises.|A strawberry tart."]],
lessons:[
{t:"Fruit and vegetables",g:[0],
w:`le marché|market|m; la pomme|apple|f; la fraise|strawberry|f; la cerise|cherry|f; la tomate|tomato|f; la carotte|carrot|f; l'oignon|onion|m; la pomme de terre|potato|f|pommes de terre; la salade|salad, lettuce|f; les légumes|vegetables|mp; frais|fresh, cool|=fraîche; acheter|to buy||achète,achètes,achètent`,
s:`Le marché est ouvert le dimanche.|The market is open on Sundays.
J'achète des légumes frais.|I buy fresh vegetables.
Je voudrais une salade et des tomates.|I'd like a lettuce and some tomatoes.
Les fraises sont très bonnes.|The strawberries are very good.
Elle mange une pomme.|She is eating an apple.
Les cerises sont rouges.|Cherries are red.
Pour la soupe, il faut des carottes et un oignon.|For the soup, you need carrots and an onion.
Les pommes de terre sont dans le sac.|The potatoes are in the bag.`,
n:[["reach","Learn the article with the noun",["You can't always guess whether a word is masculine or feminine, so learn the two together: la pomme, not just pomme. A few endings help. Words in -tion and -té are nearly always feminine, and most words in -age and -ment are masculine."],"la station, la santé, le fromage, le moment","the station, health, cheese, the moment"]]},
{t:"Food at home",g:[1],
w:`le pain|bread|m; le fromage|cheese|m; la viande|meat|f; le poulet|chicken|m; le poisson|fish|m; l'œuf|egg|m|œufs; le lait|milk|m; le beurre|butter|m; le sucre|sugar|m; le riz|rice|m; l'eau|water|f; la confiture|jam|f`,
s:`Je mange du pain et du fromage.|I eat bread and cheese.
Elle achète du poulet et du riz.|She buys chicken and rice.
Le matin, je prends du pain, du beurre et de la confiture.|In the morning I have bread, butter and jam.
Tu veux du lait ?|Do you want some milk?
Il y a du sucre sur la table.|There is some sugar on the table.
Je voudrais de l'eau, s'il vous plaît.|I'd like some water, please.
Paul mange de la viande.|Paul eats meat.
Le vendredi, nous mangeons du poisson.|On Fridays we eat fish.
Il faut trois œufs pour ce gâteau.|You need three eggs for this cake.`},
{t:"Saying no",g:[2],
w:`ne … pas|not||pas; désolé|sorry|=désolée; ouvert|open|=ouverte; fermé|closed|=fermée; le magasin|shop|m; le supermarché|supermarket|m; la boulangerie|bakery|f; la boucherie|butcher's shop|f; la pharmacie|pharmacy, chemist's|f; comprendre|to understand||comprends,comprend,comprenons,comprenez; savoir|to know (a fact)||sais,sait,savez; pourquoi|why`,
s:`Désolé, le magasin est fermé.|Sorry, the shop is closed.
La boulangerie n'est pas ouverte le lundi.|The bakery isn't open on Mondays.
Je ne comprends pas.|I don't understand.
Je ne sais pas.|I don't know.
Pourquoi la boucherie est fermée ?|Why is the butcher's closed?
La pharmacie est à côté du supermarché.|The pharmacy is next to the supermarket.`,
n:[["pond","What you will hear",["In everyday speech, people often drop ne and keep only pas: je sais pas, c'est pas grave. You will hear it all day long. Keep the ne when you write, and in an exam."],"Je ne sais pas.","I don't know."]]},
{t:"How much, how many",g:[3],
w:`combien|how much, how many; le kilo|kilo|m; la bouteille|bottle|f; la boîte|box, tin|f; le paquet|packet|m; la tranche|slice|f; le morceau|piece|m|morceaux; assez|enough; trop|too much, too; cher|expensive|=chère; le prix|price|m; coûter|to cost`,
s:`Combien coûte ce fromage ?|How much does this cheese cost?
Je voudrais un kilo de pommes.|I'd like a kilo of apples.
Une bouteille de lait et une boîte de thon.|A bottle of milk and a tin of tuna.
Un paquet de riz, s'il vous plaît.|A packet of rice, please.
Quatre tranches de jambon.|Four slices of ham.
Je prends un morceau de fromage.|I'll have a piece of cheese.
C'est trop cher !|It's too expensive!
Le prix est sur la boîte.|The price is on the box.
Nous avons assez de pain.|We have enough bread.`},
{t:"In a café",g:[4],
w:`vouloir|to want||veux,veut,voulons,voulez,veulent,voudrais; pouvoir|to be able to, can||peux,peut,pouvons,pouvez,peuvent; l'addition|bill|f; la carte|menu, card|f; le plat|dish, main course|m; le dessert|dessert|m; la boisson|drink|f; le verre|glass|m; le jus d'orange|orange juice|m; commander|to order; payer|to pay||paie,paies,paient; boire|to drink||bois,boit,buvons,buvez,boivent`,
s:`Vous voulez un dessert ?|Do you want a dessert?
Je voudrais commander, s'il vous plaît.|I'd like to order, please.
La carte, s'il vous plaît.|The menu, please.
Le plat du jour, c'est du poulet.|The dish of the day is chicken.
Qu'est-ce que vous voulez boire ?|What do you want to drink?
Je prends un jus d'orange.|I'll have an orange juice.
Comme boisson, un verre d'eau.|To drink, a glass of water.
L'addition, s'il vous plaît !|The bill, please!
Je peux payer par carte ?|Can I pay by card?`,
n:[["walk","A few words that go a long way",["Une carafe d'eau is a jug of tap water, and it is free with a meal in a restaurant. Le plat du jour is the dish of the day, and une formule is a set meal at a set price."],"Une carafe d'eau, s'il vous plaît.","A jug of water, please."]]},
{t:"Cakes and treats",g:[5],
w:`le gâteau|cake|m|gâteaux; la tarte|tart|f; le chocolat|chocolate|m; la glace|ice cream, ice|f; la crème|cream|f; délicieux|delicious|=délicieuse; sucré|sweet|=sucrée; salé|salty, savoury|=salée; goûter|to taste, to try; la recette|recipe|f; facile|easy; ensemble|together`,
s:`Cette tarte est délicieuse.|This tart is delicious.
Tu veux goûter ce gâteau ?|Do you want to try this cake?
Cette recette est facile.|This recipe is easy.
J'adore la glace au chocolat.|I love chocolate ice cream.
C'est trop sucré pour moi.|It's too sweet for me.
Je préfère les tartes salées.|I prefer savoury tarts.
Il y a de la crème dans ce dessert.|There is cream in this dessert.
Nous mangeons ensemble ce soir.|We are eating together this evening.`},
{t:"At the till",g:[6],
w:`l'euro|euro|m; le centime|cent|m; la monnaie|change (coins)|f; la caisse|till, checkout|f; le client pressé|customer in a hurry|m; en espèces|in cash; par carte|by card; le ticket de caisse|receipt|m; moins cher|cheaper|=moins chère; la promotion du jour|today's special offer|f; peser|to weigh||pèse,pèses,pèsent; en tout|in all, altogether`,
s:`Ça fait douze euros et vingt centimes en tout.|That's twelve euros and twenty cents altogether.
Vous payez par carte ou en espèces ?|Are you paying by card or in cash?
Je n'ai pas de monnaie.|I don't have any change.
La caisse est à droite.|The till is on the right.
Voilà votre ticket de caisse.|Here is your receipt.
Le melon est moins cher aujourd'hui.|Melon is cheaper today.
La promotion du jour, c'est le poulet à cinq euros.|Today's special offer is chicken at five euros.
Il pèse les tomates pour un client pressé.|He is weighing the tomatoes for a customer in a hurry.`,
n:[["lookup","Prices out loud",["You write 2,50 € with a comma, and you say deux euros cinquante. The word centimes is usually dropped."],"Deux euros cinquante, s'il vous plaît.","Two euros fifty, please."]]},
{t:"Flavours",g:[7],
w:`la vanille|vanilla|f; le citron|lemon|m; le sel|salt|m; le poivre|pepper|m; l'huile|oil|f; la farine|flour|f; l'ail|garlic|m; le jambon|ham|m; le thon|tuna|m; le champignon|mushroom|m; épicé|spicy|=épicée; léger|light|=légère`,
s:`Je voudrais une glace à la vanille.|I'd like a vanilla ice cream.
Il adore la tarte au citron.|He loves lemon tart.
Une omelette au jambon et aux champignons.|A ham and mushroom omelette.
Tu mets du sel et du poivre ?|Do you put salt and pepper in?
Il faut de la farine, des œufs et de l'huile.|You need flour, eggs and oil.
Le poulet à l'ail est délicieux.|The garlic chicken is delicious.
Cette salade au thon est légère.|This tuna salad is light.
Je n'aime pas la cuisine épicée.|I don't like spicy food.`}
]});

CH({ lv:1, tp:"Ma famille, ma maison", en:"Family and home",
tip:["Mon, ma and mes agree with the thing that is owned, not with the owner. Son frère can be his brother or her brother.","Léa aime son frère. Paul aime sa sœur.","Léa loves her brother. Paul loves his sister."],
fact:["France is divided into 18 regions, 13 of them in Europe, counting Corsica, and five overseas: Guadeloupe, Martinique, French Guiana, Réunion and Mayotte.","Ma famille habite en Bretagne.","My family lives in Brittany."],
talk:`Paul|C'est ta famille sur cette photo ?|Is that your family in this photo?
Sophie|Oui. Voici mes parents, et là, c'est ma sœur Julie.|Yes. Here are my parents, and there, that's my sister Julie.
Paul|Elle est grande ! Elle a quel âge ?|She's tall! How old is she?
Sophie|Vingt-huit ans. Elle est mariée et elle a deux enfants.|Twenty-eight. She is married and has two children.
Paul|Et cette vieille maison ?|And this old house?
Sophie|C'est la maison de mes grands-parents, en Normandie. Il y a un beau jardin.|It's my grandparents' house, in Normandy. There's a beautiful garden.
Paul|Elle est magnifique !|It's magnificent!`,
ask:[["Who is Julie?","Sophie's sister","Sophie's mother","Paul's sister",1],["What does the house in Normandy have?","A beautiful garden","Two bathrooms","A swimming pool",5]],
grammar:[
["My is mon, ma or mes; your (tu) is ton, ta or tes; his, her and its are son, sa or ses. Use mon, ton or son before any word that starts with a vowel or a silent h.","Mon père, ma mère, mes parents, mon amie Léa.","My father, my mother, my parents, my friend Léa.","[Ma] mère est anglaise.|My mother is English.;Où habitent [tes] parents ?|Where do your parents live? (tu);C'est [mon] amie Julie.|This is my friend Julie."],
["Our, your (vous) and their only change for the plural: notre, nos; votre, vos; leur, leurs.","Notre fils et nos filles. Leur maison.","Our son and our daughters. Their house.","[Notre] fils s'appelle Hugo.|Our son is called Hugo.;[Vos] enfants sont grands !|Your children are tall! (vous);[Leur] maison est à Nice.|Their house is in Nice."],
["Adjectives agree with the noun. Add -e for feminine and -s for plural. Most of them come after the noun.","Un homme intelligent, une femme intelligente, des enfants intelligents.","A clever man, a clever woman, clever children.","Ma sœur est très [grande].|My sister is very tall. (grand);Mes frères sont [petits].|My brothers are small. (petit);Elle est [gentille].|She is kind. (gentil)"],
["Il y a means there is and there are. In the negative it is il n'y a pas de.","Il y a trois chambres. Il n'y a pas de jardin.","There are three bedrooms. There is no garden.","Il y [a] deux chambres.|There are two bedrooms.;Il n'y a pas [de] jardin.|There is no garden.;[Est-ce qu'] il y a un ascenseur ?|Is there a lift?"],
["A few short, common adjectives go before the noun: petit, grand, beau, bon, jeune, vieux, nouveau, joli. Three have special feminines: belle, vieille, nouvelle.","Une belle maison, un vieux fauteuil.","A beautiful house, an old armchair.","C'est une [belle] cuisine.|It's a beautiful kitchen. (beau);J'ai une [nouvelle] table.|I have a new table. (nouveau);C'est une [vieille] maison.|It's an old house. (vieux)"],
["To say where something is, use sur, sous, dans, devant, derrière, entre, or à côté de. De joins with le to make du, and with les to make des.","Le chat est à côté du canapé.","The cat is next to the sofa.","Le chat est à côté [du] lit.|The cat is next to the bed.;Les clés sont [sur] la table.|The keys are on the table.;Le sac est [sous] la chaise.|The bag is under the chair."],
["To put things in order, add -ième to the number: deuxième, troisième, quatrième. First is premier, or première for a feminine noun.","J'habite au quatrième étage, la première porte à gauche.","I live on the fourth floor, first door on the left.","C'est la [première] porte.|It's the first door. (premier);Il habite au [troisième] étage.|He lives on the third floor. (trois);C'est mon [deuxième] chat.|It's my second cat. (deux)"],
["Très means very, trop means too, and assez means quite or enough. They go before the adjective and never change.","La maison est assez grande, mais trop chère.","The house is quite big, but too expensive.","Ce four est [trop] petit.|This oven is too small.;Elle est [très] jolie.|She is very pretty.;C'est [assez] grand pour nous.|It's big enough for us."]],
lessons:[
{t:"Close family",g:[0],
w:`le père|father|m; la mère|mother|f; le frère|brother|m; la sœur|sister|f; le fils|son|m; la fille|daughter, girl|f; le garçon|boy|m; le mari|husband|m; la femme|wife, woman|f; l'homme|man|m; les parents|parents, relatives|mp; l'enfant|child|m or f`,
s:`Mon père et ma mère habitent à Lille.|My father and mother live in Lille.
Tu as un frère ou une sœur ?|Do you have a brother or a sister?
Leur fils a cinq ans et leur fille a deux ans.|Their son is five and their daughter is two.
Voici mon mari.|This is my husband.
Sa femme est française.|His wife is French.
Mes parents sont retraités.|My parents are retired.
Cet homme est mon professeur.|This man is my teacher.
Nous avons trois enfants : un garçon et deux filles.|We have three children: a boy and two girls.`},
{t:"The wider family",g:[1],
w:`le grand-père|grandfather|m; la grand-mère|grandmother|f; l'oncle|uncle|m; la tante|aunt|f; le cousin|cousin|=cousine; le neveu|nephew|m; la nièce|niece|f; marié|married|=mariée; célibataire|single; le fiancé|fiancé|=fiancée; la photo|photo|f; rendre visite à|to visit (a person)||rends visite à,rendons visite à,rendent visite à`,
s:`Notre grand-père s'appelle Henri.|Our grandfather is called Henri.
Ma grand-mère a quatre-vingts ans.|My grandmother is eighty.
Mon oncle est célibataire.|My uncle is single.
Votre tante est mariée ?|Is your aunt married?
Leurs cousins habitent en Belgique.|Their cousins live in Belgium.
J'ai un neveu et une nièce.|I have a nephew and a niece.
Voici ma fiancée.|This is my fiancée.
J'aime cette photo de famille.|I like this family photo.
Le dimanche, nous rendons visite à nos parents.|On Sundays we visit our parents.`,
n:[["pond","Visit whom, visit what",["You visit a place with visiter: je visite un musée. You visit a person with rendre visite à, or, more simply, aller voir."],"Je vais voir ma grand-mère.","I'm going to see my grandmother."]]},
{t:"Describing people",g:[2],
w:`grand|tall, big|=grande; petit|small, short|=petite; jeune|young; brun|dark-haired, brown|=brune; blond|fair-haired|=blonde; les cheveux|hair|mp; les yeux|eyes|mp; gentil|kind|=gentille; drôle|funny; sympathique|nice, friendly; timide|shy; porter|to wear, to carry`,
s:`Mon frère est grand et brun.|My brother is tall and dark-haired.
Julie est petite et blonde.|Julie is short and fair-haired.
Elle a les cheveux longs et les yeux verts.|She has long hair and green eyes.
Nos voisins sont très gentils.|Our neighbours are very kind.
Mon oncle est drôle.|My uncle is funny.
Votre sœur est sympathique.|Your sister is nice.
Le jeune garçon est timide.|The young boy is shy.
Il porte des lunettes.|He wears glasses.`},
{t:"Rooms of the house",g:[3],
w:`la maison|house|f; l'appartement|flat, apartment|m; la pièce|room|f; la chambre|bedroom|f; la cuisine|kitchen, cooking|f; le salon|living room|m; la salle de bains|bathroom|f; l'étage|floor, storey|m; l'ascenseur|lift|m; le jardin|garden|m; la fenêtre|window|f; la porte|door|f`,
s:`Nous habitons dans un appartement.|We live in a flat.
C'est une maison avec un jardin.|It's a house with a garden.
Il y a quatre pièces.|There are four rooms.
Les chambres sont au premier étage.|The bedrooms are on the first floor.
La cuisine est petite, mais le salon est grand.|The kitchen is small, but the living room is big.
Où est la salle de bains ?|Where is the bathroom?
Il n'y a pas d'ascenseur.|There is no lift.
Ouvre la fenêtre, s'il te plaît.|Open the window, please.
La porte est fermée.|The door is closed.`,
n:[["lookup","Counting rooms and floors",["In property adverts, un trois-pièces is a flat with a living room and two bedrooms. The kitchen and bathroom are not counted.","The ground floor is le rez-de-chaussée, so le premier étage is one flight up."],"J'habite au troisième étage.","I live on the third floor."]]},
{t:"Furniture",g:[4],
w:`beau|beautiful, handsome|=belle|bel; vieux|old|=vieille|vieil; nouveau|new|=nouvelle|nouvel; joli|pretty|=jolie; la table|table|f; la chaise|chair|f; le lit|bed|m; le canapé|sofa|m; l'armoire|wardrobe|f; la lampe|lamp|f; les meubles|furniture|mp; confortable|comfortable`,
s:`C'est un beau salon.|It's a beautiful living room.
J'ai une nouvelle lampe.|I have a new lamp.
Ce vieux canapé est très confortable.|This old sofa is very comfortable.
Il y a une table et quatre chaises.|There is a table and four chairs.
Le lit est dans la petite chambre.|The bed is in the small bedroom.
Tu as une jolie armoire.|You have a pretty wardrobe.
Je cherche des meubles pour le salon.|I'm looking for furniture for the living room.`},
{t:"Where is it?",g:[5],
w:`où|where; sur|on; sous|under; dans|in; devant|in front of; derrière|behind; à côté de|next to|à côté du, à côté de la|à côté du; entre|between; la clé|key|f; le sac|bag|m; le livre|book|m; le voisin|neighbour|=voisine`,
s:`Où sont mes clés ?|Where are my keys?
Les clés sont dans ton sac.|The keys are in your bag.
Le livre est sur la table.|The book is on the table.
Le chat dort sous le lit.|The cat is sleeping under the bed.
Il y a une voiture devant la maison.|There is a car in front of the house.
Le jardin est derrière la maison.|The garden is behind the house.
La lampe est à côté du canapé.|The lamp is next to the sofa.
La table est entre les deux fenêtres.|The table is between the two windows.
Notre voisine est très gentille.|Our neighbour is very kind.`},
{t:"Neighbours and pets",g:[6],
w:`le chat|cat|=chatte; le lapin|rabbit|m; le poisson rouge|goldfish|m; la souris|mouse|f; l'animal|animal|m|animaux; l'immeuble|block of flats|m; la cour|courtyard|f; le palier|landing|m; le gardien|caretaker|=gardienne; bruyant|noisy|=bruyante; caresser|to stroke; nourrir|to feed||nourrit,nourris,nourrissons`,
s:`Nous habitons dans un vieil immeuble avec une cour.|We live in an old block of flats with a courtyard.
Les voisins du deuxième étage sont bruyants.|The neighbours on the second floor are noisy.
Ma voisine de palier a un chat et un lapin.|The neighbour on my landing has a cat and a rabbit.
Le gardien nourrit mon poisson rouge.|The caretaker feeds my goldfish.
Les animaux sont acceptés.|Pets are allowed.
Il y a une souris dans la cuisine !|There's a mouse in the kitchen!
Je peux caresser le chien ?|Can I stroke the dog?`},
{t:"Household things",g:[7],
w:`le réfrigérateur|fridge|m, often shortened to le frigo; le four|oven|m; la machine à laver|washing machine|f; la douche|shower|f; le miroir|mirror|m; le tapis|rug|m; le rideau|curtain|m|rideaux; l'étagère|shelf|f; le mur|wall|m; le toit|roof|m; la lumière|light|f; propre et net|neat and clean`,
s:`Le réfrigérateur est trop petit pour nous.|The fridge is too small for us.
La machine à laver est assez vieille.|The washing machine is quite old.
Il y a un miroir dans la douche.|There's a mirror in the shower.
Les rideaux sont très longs.|The curtains are very long.
Le chat dort sur le tapis.|The cat is sleeping on the rug.
Mes livres sont sur l'étagère.|My books are on the shelf.
Le gâteau est dans le four.|The cake is in the oven.
Les murs sont blancs et le toit est gris.|The walls are white and the roof is grey.
Il n'y a pas assez de lumière dans cette pièce.|There isn't enough light in this room.
Chez elle, tout est propre et net.|At her place, everything is neat and clean.`}
]});

CH({ lv:1, tp:"On sort ce week-end ?", en:"Making plans",
tip:["In conversation, on is the everyday word for we. It takes the same verb form as il and elle.","On va au cinéma ce soir ?","Shall we go to the cinema this evening?"],
fact:["The Fête de la Musique takes place every year on 21 June, the summer solstice. It began in France in 1982: musicians play free of charge in the streets, and many other countries now hold it too.","On va à la Fête de la Musique ?","Shall we go to the Fête de la Musique?"],
talk:`Karim|Salut, Léa ! Tu fais quoi samedi ?|Hi, Léa! What are you doing on Saturday?
Léa|Samedi matin, je fais les courses. L'après-midi, je suis libre.|On Saturday morning I'm doing the shopping. In the afternoon I'm free.
Karim|Est-ce que tu veux aller à la piscine ?|Do you want to go to the swimming pool?
Léa|Ah non, je n'aime pas nager. On peut aller au musée ?|Oh no, I don't like swimming. Can we go to the museum?
Karim|Bonne idée ! À quelle heure ?|Good idea! What time?
Léa|À trois heures, devant le musée.|At three o'clock, in front of the museum.
Karim|D'accord. Et après, on va manger une glace !|OK. And afterwards, we'll go and have an ice cream!`,
ask:[["Why doesn't Léa want to go to the pool?","She doesn't like swimming","She has to work","The pool is closed",3],["Where are they going to meet?","In front of the museum","At the swimming pool","At Karim's flat",5]],
grammar:[
["Aller means to go: je vais, tu vas, il or elle va, nous allons, vous allez, ils vont. After it, à joins with le to make au, and with les to make aux.","Je vais au marché. Elle va à la gare.","I'm going to the market. She's going to the station.","Je [vais] au musée.|I'm going to the museum.;Nous [allons] à la plage.|We're going to the beach.;Ils [vont] au cinéma.|They're going to the cinema."],
["Faire means to do or to make: je fais, tu fais, il fait, nous faisons, vous faites, ils font. For sports, use faire de or jouer à.","Je fais du vélo et je joue au tennis.","I cycle and I play tennis.","Je [fais] du sport.|I do sport.;Vous [faites] du ski ?|Do you ski?;Elles [font] de la danse.|They do dance."],
["There are three ways to ask a question. Let your voice rise, put est-ce que in front, or, in careful French, turn the verb and subject round.","Tu viens ? Est-ce que tu viens ? Viens-tu ?","Are you coming? (three ways)","[Est-ce que] tu viens ?|Are you coming?;[Qu'est-ce que] tu fais ?|What are you doing?;[Où] est-ce que tu vas ?|Where are you going?"],
["To say what is going to happen, use aller with an infinitive. This is the futur proche, the near future.","Je vais partir demain.","I'm going to leave tomorrow.","Demain, je vais [travailler].|Tomorrow I'm going to work.;Nous allons [manger] ensemble.|We're going to eat together.;Il va [arriver] ce soir.|He's going to arrive this evening."],
["Il fait describes most weather. For rain and snow, use il pleut and il neige.","Il fait beau aujourd'hui, mais demain il va pleuvoir.","It's fine today, but tomorrow it's going to rain.","Il [fait] froid ce matin.|It's cold this morning.;Il [pleut] beaucoup en novembre.|It rains a lot in November.;Il [neige] en montagne.|It's snowing in the mountains."],
["Partir, sortir and dormir go: je pars, tu pars, il part, nous partons, vous partez, ils partent. Je sors and je dors follow the same pattern.","Nous partons à huit heures. Tu sors ce soir ?","We leave at eight o'clock. Are you going out this evening?","Je [pars] en vacances.|I'm going on holiday. (partir);Vous [sortez] ce soir ?|Are you going out tonight? (sortir);Le bébé [dort].|The baby is asleep. (dormir)"],
["Me, te, nous and vous mean me, you, us and you when they receive the action. They go just before the verb, and me and te become m' and t' before a vowel.","Je t'appelle ce soir. Tu m'entends ?","I'll call you this evening. Can you hear me?","Je [te] rappelle demain.|I'll call you back tomorrow. (tu);Tu [m'] entends ?|Can you hear me?;Il [nous] invite samedi.|He is inviting us on Saturday."],
["Lundi with no article is one Monday. Le lundi is every Monday.","Lundi, je vais au concert. Le lundi, je travaille.","On Monday I'm going to the concert. On Mondays I work.","[Le mardi], elle fait du yoga.|On Tuesdays she does yoga. (every week);[Jeudi], je vais chez le dentiste.|On Thursday I'm going to the dentist. (once);Je travaille [du] lundi au vendredi.|I work from Monday to Friday."]],
lessons:[
{t:"Places to go",g:[0],
w:`aller|to go||vais,vas,va,allons,allez,vont; le musée|museum|m; la piscine|swimming pool|f; le parc|park|m; la bibliothèque|library|f; le théâtre|theatre|m; l'église|church|f; le stade|stadium|m; la gare|railway station|f; le centre-ville|town centre|m; souvent|often; parfois|sometimes`,
s:`Je vais souvent à la piscine.|I often go to the swimming pool.
Nous allons au musée dimanche.|We're going to the museum on Sunday.
Elle va parfois au théâtre.|She sometimes goes to the theatre.
Les enfants vont au parc.|The children are going to the park.
Je vais à la bibliothèque pour étudier.|I go to the library to study.
Le stade est loin du centre-ville.|The stadium is far from the town centre.
Il y a une église à côté de la gare.|There is a church next to the station.`},
{t:"Sport and free time",g:[1],
w:`faire|to do, to make||fais,fait,faisons,faites,font; le sport|sport|m; le vélo|bicycle, cycling|m; la natation|swimming|f; la randonnée|hiking, hike|f; jouer|to play; nager|to swim; courir|to run||cours,court,courons,courez,courent; l'équipe|team|f; le match|match|m; gagner|to win, to earn; libre|free (not busy)`,
s:`Je fais du sport le samedi.|I do sport on Saturdays.
Elle fait du vélo et de la natation.|She cycles and swims.
Nous faisons une randonnée en montagne.|We are going on a hike in the mountains.
Paul joue au football.|Paul plays football.
Son équipe gagne le match !|His team is winning the match!
J'aime nager dans la mer.|I like swimming in the sea.
Il court dans le parc.|He runs in the park.
Tu es libre ce soir ?|Are you free this evening?`,
n:[["reach","Jouer à or jouer de?",["With games and sports, say jouer à: jouer au tennis, jouer aux cartes. With musical instruments, say jouer de: jouer du piano, jouer de la guitare."],"Je joue au tennis et je joue du piano.","I play tennis and I play the piano."]]},
{t:"Asking questions",g:[2],
w:`est-ce que|starts a question (no English word)|est-ce qu' before a vowel|est-ce qu'; qu'est-ce que|what|qu'est-ce qu' before a vowel|qu'est-ce qu'; quand|when; qui|who; quel|which, what|=quelle; l'heure|hour, time|f; la question|question|f; répondre|to answer||réponds,répond,répondez; demander|to ask; l'idée|idea|f; d'accord|OK, agreed; peut-être|perhaps, maybe`,
s:`Est-ce que tu viens avec nous ?|Are you coming with us?
Qu'est-ce que tu fais ce week-end ?|What are you doing this weekend?
Quand est-ce que tu pars ?|When are you leaving?
Qui est cette femme ?|Who is that woman?
Quelle heure est-il ?|What time is it?
J'ai une question.|I have a question.
Répondez, s'il vous plaît.|Please answer.
Il demande l'addition.|He is asking for the bill.
C'est une bonne idée.|It's a good idea.
D'accord, à demain !|OK, see you tomorrow!
Elle est peut-être malade.|Perhaps she is ill.`},
{t:"Plans for tomorrow",g:[3],
w:`demain|tomorrow; aujourd'hui|today; ce soir|this evening, tonight; le week-end|weekend|m; la semaine|week|f; prochain|next|=prochaine; visiter|to visit (a place); inviter|to invite; rester|to stay; rencontrer|to meet; le projet|plan, project|m; l'ami|friend|=amie`,
s:`Demain, je vais visiter le musée.|Tomorrow I'm going to visit the museum.
Aujourd'hui, je vais rester à la maison.|Today I'm going to stay at home.
Tu vas inviter tes amis ?|Are you going to invite your friends?
On va rencontrer le frère de Sophie ce soir.|We're going to meet Sophie's brother this evening.
La semaine prochaine, je vais à Lyon.|Next week I'm going to Lyon.
Quels sont tes projets pour le week-end ?|What are your plans for the weekend?`},
{t:"Weather and seasons",g:[4],
w:`le temps|weather, time|m; il fait beau|the weather is fine; il fait froid|it is cold||froid; il fait chaud|it is hot||chaud; il pleut|it is raining||pleut; il neige|it is snowing||neige; le soleil|sun|m; le vent|wind|m; le printemps|spring|m; l'été|summer|m; l'automne|autumn|m; l'hiver|winter|m`,
s:`Quel temps fait-il ?|What's the weather like?
Il fait beau, il y a du soleil.|It's fine, it's sunny.
En été, il fait chaud à Marseille.|In summer it's hot in Marseille.
En hiver, il fait froid et il neige.|In winter it's cold and it snows.
Il pleut souvent en automne.|It often rains in autumn.
Au printemps, les jardins sont jolis.|In spring the gardens are pretty.
Il y a beaucoup de vent aujourd'hui.|It's very windy today.`,
n:[["reach","En été, but au printemps",["Say en été, en automne and en hiver, but au printemps. The first three start with a vowel sound, and spring starts with a consonant."],"Au printemps, les canards sont contents.","In spring, ducks are happy."]]},
{t:"Going out",g:[5],
w:`sortir|to go out||sors,sort,sortons,sortez,sortent; partir|to leave||pars,part,partons,partez,partent; dormir|to sleep||dors,dort,dormons,dormez,dorment; la fête|party, festival|f; le concert|concert|m; le billet|ticket|m; commencer|to start; finir|to finish; tôt|early; tard|late; fatigué|tired|=fatiguée; les vacances|holidays|fp`,
s:`On sort ce soir ?|Shall we go out this evening?
Le concert commence à huit heures.|The concert starts at eight o'clock.
Le film finit tard.|The film finishes late.
J'ai deux billets pour le théâtre.|I have two tickets for the theatre.
Il y a une fête chez Karim samedi.|There's a party at Karim's on Saturday.
Nous partons tôt demain matin.|We're leaving early tomorrow morning.
Je suis fatiguée, je vais dormir.|I'm tired, I'm going to sleep.
Ils partent en vacances en août.|They're going on holiday in August.`,
n:[["walk","Chez, at someone's place",["Chez means at or to someone's home or business. Put a person after it: chez moi, chez Karim, chez le médecin. For a place, use à: à la pharmacie."],"On mange chez moi ?","Shall we eat at my place?"]]},
{t:"On the phone",g:[6],
w:`allô|hello (on the phone); rappeler|to call back||rappelle,rappelles,rappellent; ne quittez pas|hold the line; le répondeur|answering machine, voicemail|m; laisser un message|to leave a message||laisser un message,laissez un message; de la part de|from, on behalf of; c'est de la part de qui|who is calling?; épeler|to spell||épelle,épelez; le mauvais numéro|wrong number|m; répéter|to repeat||répète,répètes; plus lentement|more slowly; sonner occupé|to be engaged (a line)||sonne occupé`,
s:`Allô, bonjour, je voudrais parler à Karim.|Hello, I'd like to speak to Karim.
C'est de la part de qui ?|Who is calling?
C'est de la part de Léa Martin.|It's Léa Martin calling.
Ne quittez pas, je vous le passe.|Hold the line, I'll put him on.
Vous voulez laisser un message ?|Would you like to leave a message?
Je te rappelle dans cinq minutes.|I'll call you back in five minutes.
Vous pouvez épeler votre nom ?|Can you spell your name?
Vous pouvez répéter plus lentement ?|Can you repeat that more slowly?
Ça sonne occupé.|It's engaged.
Désolé, c'est un mauvais numéro.|Sorry, wrong number.
Il ne répond pas, c'est son répondeur.|He isn't answering, it's his voicemail.`},
{t:"The week and its hobbies",g:[7],
w:`lundi|Monday; mardi|Tuesday; mercredi|Wednesday; jeudi|Thursday; vendredi|Friday; la guitare|guitar|f; le piano|piano|m; la peinture|painting, paint|f; le dessin|drawing|m; les cartes|cards|fp; les échecs|chess|mp; le club|club|m`,
s:`Le lundi, je prends un cours de piano.|On Mondays I have a piano lesson.
Mardi, on joue aux cartes chez Paul.|On Tuesday we're playing cards at Paul's.
Le mercredi, les enfants font de la peinture et du dessin.|On Wednesdays the children do painting and drawing.
Jeudi, il y a un concert de guitare.|There is a guitar concert on Thursday.
Le vendredi soir, je vais au club d'échecs.|On Friday evenings I go to the chess club.`}
]});
