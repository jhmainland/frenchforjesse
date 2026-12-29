// Three practice papers. Each follows the four parts of the DELF A2: listening, reading, writing and speaking, 25 points each.
// reading, listening: the texts. rq, lq: questions [question, right answer, wrong, wrong, the line that proves it]; the page shuffles the options.
// write: two tasks. talk: topics for the conversation. role: the role-play that ends it. open: the examiner's first line.
// Paper 1 asks its questions in English. Papers 2 and 3 ask them in French, as the real exam does. Keep each listening script under 2,000 characters.
const EXAMS = {
1:{ mins:60, wmin:40, wmax:60,
reading:`TEXT 1: UN MESSAGE

Salut Camille !
Samedi, c'est mon anniversaire. J'ai trente ans ! Je fais une petite fête chez moi à sept heures. Il y a mes cousins et deux amies du bureau. Est-ce que tu peux acheter du pain et du fromage ? Moi, je fais un gâteau au chocolat. J'habite au troisième étage et il n'y a pas d'ascenseur, désolée !
À samedi,
Léa

TEXT 2: UNE ANNONCE

À LOUER. Bel appartement à Lyon, près du parc. Trois pièces : un salon, deux chambres. Grande cuisine et salle de bains. Deuxième étage avec ascenseur. Pas de jardin. Les animaux ne sont pas acceptés. 900 euros par mois. Téléphonez à monsieur Dubois le soir, après 18 heures.

TEXT 3: AU MARCHÉ

Le marché de la place Bellevue est ouvert le mercredi et le samedi, de 8 heures à 13 heures. Vous y trouvez des fruits, des légumes, du poisson et du fromage. Le samedi, il y a aussi un musicien. En août, le marché est fermé.`,
rq:[["Text 1: How old is Léa going to be?","Thirty","Twenty","Forty","J'ai trente ans !"],
["Text 1: What should Camille bring?","Bread and cheese","A chocolate cake","Drinks","Est-ce que tu peux acheter du pain et du fromage ?"],
["Text 1: Why does Léa say sorry?","There is no lift","Her flat is small","She lives far away","Il n'y a pas d'ascenseur, désolée !"],
["Text 2: How many bedrooms does the flat have?","Two","Three","One","Trois pièces : un salon, deux chambres."],
["Text 2: What is not allowed?","Pets","Children","Music in the evening","Les animaux ne sont pas acceptés."],
["Text 2: When should you phone?","In the evening","In the morning","At noon","Téléphonez à monsieur Dubois le soir, après 18 heures."],
["Text 3: When is there music?","On Saturdays","On Wednesdays","Every day","Le samedi, il y a aussi un musicien."],
["Text 3: When is there no market?","In August","In winter","In the holidays at Christmas","En août, le marché est fermé."]],
listening:`Document un. Bonjour, bienvenue au supermarché ! Aujourd'hui, les fraises sont à trois euros le kilo. Le magasin ferme à vingt heures. Merci et bonne journée.
Document deux. Salut Paul, c'est Karim. Je ne peux pas venir à la piscine demain, je travaille. Est-ce que tu es libre dimanche ? On peut aller au musée. Appelle-moi ce soir. À bientôt !
Document trois. Je m'appelle Sophie. Je suis anglaise, mais j'habite à Nice depuis deux ans. Je suis infirmière à l'hôpital. J'ai un fils de six ans. Le week-end, nous allons à la plage et nous faisons du vélo. Je n'aime pas beaucoup le froid !
Document quatre. Voici la météo. Dans le nord, il pleut et il fait douze degrés. Dans le sud, il fait beau et chaud. Attention, il y a beaucoup de vent à Marseille.`,
lq:[["Recording 1: What costs three euros a kilo?","Strawberries","Cherries","Apples","Les fraises sont à trois euros le kilo."],
["Recording 1: When does the shop close?","At eight in the evening","At six in the evening","At noon","Le magasin ferme à vingt heures."],
["Recording 2: Why can't Karim come tomorrow?","He is working","He is ill","He doesn't like swimming","Je ne peux pas venir à la piscine demain, je travaille."],
["Recording 2: What does he suggest for Sunday?","Going to the museum","Going to the pool","Having dinner","On peut aller au musée."],
["Recording 3: What is Sophie's job?","Nurse","Teacher","Shop assistant","Je suis infirmière à l'hôpital."],
["Recording 3: What does she do at the weekend?","Goes to the beach and cycles","Works at the hospital","Goes skiing","Nous allons à la plage et nous faisons du vélo."],
["Recording 4: What is the weather like in the north?","It is raining","It is snowing","It is hot","Dans le nord, il pleut."],
["Recording 4: What should people in Marseille expect?","Wind","Rain","Cold","Il y a beaucoup de vent à Marseille."]],
write:["You have moved to a new town. Write to a friend: describe your home and say what you like and don't like in your neighbourhood.","A friend writes: \u00ab Salut ! Tu es libre samedi ? On va au cinéma et au restaurant. Tu viens ? \u00bb Answer the message: accept, ask what time and where, and suggest something for Sunday."],
talk:"family, home, work, likes and dislikes, food, sport and free time, plans for the weekend", role:"You are a seller at a market. The candidate wants to buy food for a dinner with friends.",
open:"Bonjour ! Pouvez-vous vous présenter ? Parlez-moi de vous et de votre famille." },

2:{ mins:80, wmin:50, wmax:70,
reading:`TEXTE 1 : UN COURRIEL

Bonjour Thomas,
Désolé, je ne peux pas venir à la réunion ce matin. Hier soir, je suis tombé dans l'escalier et j'ai mal au pied. Le médecin a dit que je dois rester à la maison pendant une semaine. Est-ce que tu peux annuler mon rendez-vous de jeudi avec madame Petit ? Les dossiers sont sur mon bureau, à côté du téléphone.
Merci beaucoup,
Marc

TEXTE 2 : LE MUSÉE DU TRAIN

Ouvert tous les jours, sauf le mardi, de 10 h à 18 h. Dernière entrée à 17 h 15.
Tarifs : 9 euros, 5 euros pour les étudiants, gratuit pour les enfants de moins de 8 ans.
Pour venir : prenez le bus 12 et descendez à la place de la Gare. Traversez la place : le musée est en face de la poste. Il n'y a pas de parking.
Il est interdit de manger dans les salles, mais il y a un café au premier étage.

TEXTE 3 : LE VOYAGE DE JULIE

Le week-end dernier, je suis allée à Strasbourg avec ma sœur. Nous sommes parties vendredi soir en train. Samedi matin, il a plu, alors nous avons visité la cathédrale. L'après-midi, nous nous sommes promenées dans la vieille ville et j'ai acheté un cadeau pour ma mère. Le soir, nous avons mangé une tarte flambée, c'était délicieux. Dimanche, ma sœur a perdu son téléphone dans un café. Heureusement, le serveur l'a trouvé !`,
rq:[["Texte 1 : Pourquoi est-ce que Marc ne vient pas à la réunion ?","Il a mal au pied.","Il est en vacances.","Il a manqué le train.","Je suis tombé dans l'escalier et j'ai mal au pied."],
["Texte 1 : Qu'est-ce que Thomas doit faire ?","Annuler un rendez-vous","Appeler le médecin","Apporter les dossiers à Marc","Est-ce que tu peux annuler mon rendez-vous de jeudi ?"],
["Texte 1 : Où sont les dossiers ?","Sur le bureau de Marc","Chez madame Petit","Dans la salle de réunion","Les dossiers sont sur mon bureau, à côté du téléphone."],
["Texte 2 : Quel jour est-ce que le musée est fermé ?","Le mardi","Le lundi","Le dimanche","Ouvert tous les jours, sauf le mardi."],
["Texte 2 : Combien paie un étudiant ?","5 euros","9 euros","Rien","5 euros pour les étudiants."],
["Texte 2 : Comment est-ce qu'on va au musée ?","En bus","En métro","En voiture, il y a un parking","Prenez le bus 12."],
["Texte 2 : Où est-ce qu'on peut manger ?","Au café, au premier étage","Dans les salles","Nulle part","Il y a un café au premier étage."],
["Texte 3 : Qu'est-ce que Julie a fait samedi matin ?","Elle a visité la cathédrale.","Elle s'est promenée dans la vieille ville.","Elle a acheté un cadeau.","Samedi matin, il a plu, alors nous avons visité la cathédrale."],
["Texte 3 : Pour qui est le cadeau ?","Pour sa mère","Pour sa sœur","Pour le serveur","J'ai acheté un cadeau pour ma mère."],
["Texte 3 : Qui a trouvé le téléphone ?","Le serveur","Julie","La police","Heureusement, le serveur l'a trouvé !"]],
listening:`Document un. Votre attention, s'il vous plaît. Le train numéro six mille douze pour Bordeaux, départ quatorze heures vingt, partira de la voie sept et non de la voie trois. Ce train a dix minutes de retard.
Document deux. Bonjour, vous êtes bien au cabinet du docteur Martin. Le cabinet est ouvert du lundi au vendredi, de neuf heures à midi et de quatorze heures à dix-neuf heures. Pour prendre rendez-vous, rappelez demain matin. En cas d'urgence, appelez le quinze.
Document trois. Salut Léa, c'est Sophie. Je suis arrivée à la gare, mais je ne te vois pas. Je t'attends au café, en face de l'entrée. J'ai déjà commandé un thé. Ah, et je n'ai pas oublié ton livre ! À tout de suite.
Document quatre. Le matin, je me lève à cinq heures et demie parce que je travaille dans une boulangerie. Je commence à six heures. J'y vais à pied, ce n'est pas loin. Je finis à treize heures, puis je rentre et je dors un peu. L'après-midi, je vais chercher mes enfants à l'école. Le soir, je me couche tôt, vers neuf heures. J'aime mon travail, mais le dimanche, je préfère rester au lit !`,
lq:[["Document 1 : De quelle voie part le train ?","De la voie 7","De la voie 3","De la voie 12","Il partira de la voie sept et non de la voie trois."],
["Document 1 : Quel est le problème ?","Le train est en retard.","Le train est annulé.","Le train est complet.","Ce train a dix minutes de retard."],
["Document 2 : Quand est-ce que le cabinet est ouvert ?","Du lundi au vendredi","Tous les jours","Le samedi matin","Du lundi au vendredi, de neuf heures à midi et de quatorze heures à dix-neuf heures."],
["Document 2 : Pour prendre rendez-vous, il faut...","rappeler demain matin.","appeler le 15.","envoyer un courriel.","Pour prendre rendez-vous, rappelez demain matin."],
["Document 3 : Où est Sophie ?","Au café","Sur le quai","Chez Léa","Je t'attends au café, en face de l'entrée."],
["Document 3 : Qu'est-ce qu'elle a apporté ?","Un livre","Un thé","Un cadeau","Je n'ai pas oublié ton livre !"],
["Document 4 : Où est-ce que la personne travaille ?","Dans une boulangerie","Dans une école","Dans un café","Je travaille dans une boulangerie."],
["Document 4 : Comment est-ce qu'elle va au travail ?","À pied","En bus","À vélo","J'y vais à pied."],
["Document 4 : Qu'est-ce qu'elle fait l'après-midi ?","Elle va chercher ses enfants.","Elle fait les courses.","Elle travaille.","L'après-midi, je vais chercher mes enfants à l'école."],
["Document 4 : À quelle heure est-ce qu'elle se couche ?","Vers neuf heures","Vers minuit","À cinq heures et demie","Le soir, je me couche tôt, vers neuf heures."]],
write:["Le week-end dernier, vous avez visité une ville. Racontez votre visite à un ami : le voyage, les activités, le temps et vos impressions.","Vous avez un rendez-vous avec un collègue demain, mais vous êtes malade. Écrivez-lui un courriel : excusez-vous, expliquez le problème et proposez un autre jour."],
talk:"daily routine, travel and transport, health, last weekend, the last holiday, the town where they live", role:"You work at a railway ticket office. The candidate wants to buy a ticket: ask about the destination, the day, the time and single or return.",
open:"Bonjour ! Pouvez-vous vous présenter ? Parlez-moi de votre journée : à quelle heure est-ce que vous vous levez, et qu'est-ce que vous faites ensuite ?" },

3:{ mins:100, wmin:60, wmax:90,
reading:`TEXTE 1 : UNE INVITATION

Chère Claire, cher Hugo,
Après dix ans à Paris, nous avons enfin acheté une maison à la campagne ! Nous organisons une fête pour vous la montrer, le samedi 12 juin, à partir de midi. S'il fait beau, nous mangerons dans le jardin. Vous pourrez dormir chez nous, il y a deux chambres libres. Pour venir, le plus simple est de prendre le train jusqu'à Tours : je viendrai vous chercher à la gare. N'apportez rien, mais prévenez-nous avant le 1er juin si vous venez avec les enfants.
Bises,
Nadia et Paul

TEXTE 2 : OFFRE D'EMPLOI

La boutique « Savons du Sud », à Aix-en-Provence, cherche un vendeur ou une vendeuse pour l'été, du 15 juin au 31 août. Vous travaillerez du mardi au samedi. Vous parlez bien anglais, vous êtes souriant et vous aimez le contact avec les clients. L'expérience n'est pas nécessaire : nous proposons une formation de trois jours. Envoyez votre CV et une lettre par courriel. Les entretiens auront lieu la première semaine de mai.

TEXTE 3 : AVANT, C'ÉTAIT MIEUX ?

Henri, 82 ans, habite dans le même village depuis sa naissance. « Quand j'étais petit, il y avait trois cafés, une école et une boulangerie. Tout le monde se connaissait. L'hiver, on allait à l'école à pied dans la neige ! Dans les années 80, l'école a fermé et beaucoup de jeunes sont partis. Aujourd'hui, le village est plus calme, mais il n'est pas triste. Il y a deux ans, un jeune couple a ouvert un café-librairie. On peut y lire, boire un thé et rencontrer ses voisins. Pour moi, ce n'était pas mieux avant. C'était différent. »`,
rq:[["Texte 1 : Pourquoi est-ce que Nadia et Paul organisent une fête ?","Pour montrer leur nouvelle maison","Pour fêter un anniversaire","Pour dire au revoir à leurs amis","Nous organisons une fête pour vous la montrer."],
["Texte 1 : Qu'est-ce qui se passera s'il fait beau ?","On mangera dehors.","On visitera Tours.","On dormira dans le jardin.","S'il fait beau, nous mangerons dans le jardin."],
["Texte 1 : Que doivent faire Claire et Hugo avant le 1er juin ?","Dire si les enfants viennent","Acheter les billets de train","Réserver un hôtel","Prévenez-nous avant le 1er juin si vous venez avec les enfants."],
["Texte 1 : Que doivent-ils apporter ?","Rien","Un dessert","Des boissons","N'apportez rien."],
["Texte 2 : Quand est-ce que le travail commence ?","En juin","En mai","En août","Du 15 juin au 31 août."],
["Texte 2 : Qu'est-ce qui n'est pas nécessaire ?","L'expérience","L'anglais","Une lettre","L'expérience n'est pas nécessaire."],
["Texte 2 : Quels jours est-ce qu'on ne travaille pas ?","Le dimanche et le lundi","Le samedi et le dimanche","Le mardi et le mercredi","Vous travaillerez du mardi au samedi."],
["Texte 3 : Pourquoi est-ce que des jeunes sont partis ?","L'école a fermé.","Il y avait trop de neige.","Les cafés étaient trop chers.","Dans les années 80, l'école a fermé et beaucoup de jeunes sont partis."],
["Texte 3 : Qu'est-ce qui est nouveau dans le village ?","Un café-librairie","Une école","Une boulangerie","Il y a deux ans, un jeune couple a ouvert un café-librairie."],
["Texte 3 : Que pense Henri ?","La vie d'avant était différente.","La vie d'avant était meilleure.","Le village est triste aujourd'hui.","Pour moi, ce n'était pas mieux avant. C'était différent."]],
listening:`Document un. Chers clients, c'est le premier jour des soldes ! Au deuxième étage, vous trouverez des manteaux à moins trente pour cent. Les cabines du premier étage sont fermées aujourd'hui. Vous pourrez échanger vos achats pendant quinze jours.
Document deux. Bonjour madame Leroy, ici Julien Morel, de l'agence Beau Toit. L'appartement de la rue Victor Hugo n'est plus libre, désolé. Mais j'en ai un autre, plus petit et moins cher, avec un balcon. On pourrait le visiter jeudi à dix-huit heures. Vous pouvez me rappeler avant mercredi soir ? Merci !
Document trois. Et maintenant, la météo. Demain matin, il y aura des nuages dans l'ouest et de la pluie en Bretagne. L'après-midi, le soleil reviendra. Dans l'est, il fera plus froid qu'aujourd'hui, avec un peu de neige en montagne. Ce week-end, il fera beau partout.
Document quatre. Quand j'étais enfant, je voulais être chanteuse. Mes parents préféraient les mathématiques ! Alors j'ai étudié l'économie et j'ai travaillé dans une banque pendant huit ans. Je gagnais bien ma vie, mais je n'étais pas heureuse. Un jour, j'ai rencontré une femme qui faisait des bijoux. Elle m'a tout appris. L'année dernière, j'ai quitté la banque et j'ai ouvert ma boutique. C'est plus difficile, mais je suis libre. Et le soir, je chante dans un petit groupe. Mes parents viennent nous écouter !`,
lq:[["Document 1 : Qu'est-ce qui est moins cher aujourd'hui ?","Les manteaux","Les chaussures","Les robes","Vous trouverez des manteaux à moins trente pour cent."],
["Document 1 : Qu'est-ce qui est fermé ?","Les cabines du premier étage","Le deuxième étage","Le magasin","Les cabines du premier étage sont fermées aujourd'hui."],
["Document 2 : Pourquoi est-ce que monsieur Morel téléphone ?","Pour proposer un autre appartement","Pour demander le loyer","Pour vendre une maison","J'en ai un autre, plus petit et moins cher, avec un balcon."],
["Document 2 : Comment est le nouvel appartement ?","Plus petit et moins cher","Plus grand et plus cher","Plus grand et moins cher","Plus petit et moins cher, avec un balcon."],
["Document 2 : Que doit faire madame Leroy ?","Rappeler avant mercredi soir","Venir jeudi matin","Envoyer une lettre","Vous pouvez me rappeler avant mercredi soir ?"],
["Document 3 : Quel temps fera-t-il demain matin en Bretagne ?","Il pleuvra.","Il neigera.","Il fera beau.","De la pluie en Bretagne."],
["Document 3 : Et ce week-end ?","Il fera beau.","Il fera froid.","Il y aura de l'orage.","Ce week-end, il fera beau partout."],
["Document 4 : Enfant, quel métier est-ce que la femme voulait faire ?","Chanteuse","Professeur de mathématiques","Vendeuse de bijoux","Quand j'étais enfant, je voulais être chanteuse."],
["Document 4 : Pourquoi a-t-elle quitté la banque ?","Elle n'était pas heureuse.","Elle ne gagnait pas assez.","La banque a fermé.","Je gagnais bien ma vie, mais je n'étais pas heureuse."],
["Document 4 : Que fait-elle le soir ?","Elle chante dans un groupe.","Elle fait des bijoux.","Elle dîne avec ses parents.","Le soir, je chante dans un petit groupe."]],
write:["Vous écrivez dans le journal de votre école de langue. Racontez un bon souvenir d'enfance : où étiez-vous, avec qui, que s'est-il passé, et pourquoi est-ce un bon souvenir ?","Un ami vous écrit : \u00ab Salut ! Samedi 20, je fête mes trente ans chez moi à 19 h. Tu viens ? Tu peux apporter quelque chose ? \u00bb Répondez : remerciez-le, refusez, expliquez pourquoi et proposez de le voir un autre jour."],
talk:"childhood memories, comparing life before and now, work and future plans, a favourite place, clothes and shopping", role:"You are a friend of the candidate. Together you must organise a surprise party: agree on the date, the place, the food and a present. Use tu.",
open:"Bonjour ! Pouvez-vous vous présenter ? Parlez-moi de vous, de votre travail ou de vos études, et de vos goûts." }
};
Object.values(EXAMS).forEach(x=>{["reading","open"].forEach(k=>x[k]=typoFr(x[k]));x.write=x.write.map(typoFr);["rq","lq"].forEach(k=>x[k]=x[k].map(q=>q.map(typoFr)))});
