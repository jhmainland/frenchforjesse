// The five levels, the volumes' covers and the AI Tutor's scenes. The chapters are in volume-1.js to volume-5.js.
const LEVELS = [
  { n: 1, cefr: "A1", name: "Level 1", can: "Introduce yourself, shop for food, talk about family and home, and make plans." },
  { n: 2, cefr: "A1 to A2", name: "Level 2", can: "Say what you did, describe your day, find your way and see a doctor." },
  { n: 3, cefr: "A2", name: "Level 3", can: "Compare things, talk about memories and future plans, and write letters and invitations: the skills the DELF A2 asks for." },
  { n: 4, cefr: "A2 to B1", name: "Level 4", can: "Give an opinion, imagine and regret, follow the news, and write a formal letter." },
  { n: 5, cefr: "B1", name: "Level 5", can: "Talk about working life, build an argument, tell a good story and catch the nuances: the skills the DELF B1 asks for." }
];
const VOLUMES = [
  { r: "I", cefr: "A1", title: "Getting started", stage: "A1", img: "covers/volume-1.webp", cap: "A row of old shops, one of them a perfumery" },
  { r: "II", cefr: "A1 to A2", title: "Everyday life", stage: "A1–A2", img: "covers/volume-2.webp", cap: "A village church above a river" },
  { r: "III", cefr: "A2", title: "Gaining confidence", stage: "A2", img: "covers/volume-3.webp", cap: "A château beside the water" },
  { r: "IV", cefr: "A2 to B1", title: "Heading out", stage: "A2–B1", img: "covers/volume-4.webp", cap: "A stone jetty and a church tower on the Breton coast" },
  { r: "V", cefr: "B1", title: "Speaking for yourself", stage: "B1", img: "covers/volume-5.webp", cap: "Fishing boats on the open sea" },
  // Volume VI has lessons instead of chapters. They are in pro.js.
  { r: "VI", cefr: "C1 to C2", title: "French at work", stage: "C1–C2", img: "covers/volume-6.webp", cap: "Cows by the water in front of an old Breton farm", can: "Deal with awkward emails, voicemails and meetings, and learn the words that the DALF expects. The exercises are all in French, with English when you want it." }
];
// AI Tutor scenes: [level, title, who the AI plays]. Add new scenes at the end: a saved chat remembers its scene by position.
const SCENES = [
  [1,"At the bakery","a friendly baker in a Paris boulangerie serving the learner"],
  [1,"Meeting a neighbour","a new neighbour on the stairs who wants to get to know the learner"],
  [1,"Ordering in a café","a waiter in a busy café taking the learner's order"],
  [1,"Showing your home","a friend visiting the learner's flat for the first time, asking about the rooms and the family"],
  [1,"Making weekend plans","a friend who wants to do something with the learner this weekend"],
  [2,"Asking the way","a passer-by in Lyon; the learner is looking for the station, a museum or a pharmacy"],
  [2,"At the ticket office","a railway ticket clerk selling the learner a train ticket"],
  [2,"At the pharmacy","a pharmacist asking the learner about a cold (language practice only: never give doses or medical advice)"],
  [2,"Your daily routine","a colleague at lunch comparing daily routines with the learner"],
  [2,"How was your weekend?","a colleague on Monday morning asking what the learner did at the weekend"],
  [3,"Changing a jumper","a shop assistant; the learner wants to exchange something that is the wrong size"],
  [3,"A flat to rent","a landlord showing the learner a flat and comparing it with another one"],
  [3,"A job interview","a friendly manager interviewing the learner for a simple job in a shop or an office"],
  [3,"Childhood memories","an old school friend swapping childhood memories with the learner"],
  [3,"DELF role-play: organising a party","a friend; together with the learner you must agree on the date, place, food and guests for a party, as in the last part of the DELF A2 speaking test"],
  [4,"Debating a new rule","a friend who politely disagrees with the learner about banning cars from the town centre; ask for reasons and give counter-arguments"],
  [4,"What would you do?","a friend playing a game of what-if questions with the learner (money, travel, a different life); use the conditional"],
  [4,"Complaining about a bill","a customer service agent for a phone company; the learner has been charged too much and wants a refund"],
  [4,"Talking about a film","a colleague discussing a film or a book the learner names; ask what it is about, what they liked and why"],
  [4,"DELF role-play: the noisy neighbour","a neighbour who plays music late at night; the learner must explain the problem and reach an agreement, as in the DELF B1 speaking test"],
  [5,"A performance review","the learner's manager, holding a friendly yearly review: what went well, what was hard, what they want next"],
  [5,"For or against?","a radio host who takes the opposite side from the learner on phones in schools, working from home or city cars, and asks for reasons and examples"],
  [5,"An incredible story","a friend who loves stories; the learner tells something that happened to them, and you ask what had happened before and what they felt"],
  [5,"Returning something broken","a shop manager who is reluctant to give a refund for a coffee machine that broke after a week"],
  [5,"Dinner-party conversation","a French dinner guest chatting about culture, food and life abroad, using natural everyday French with an expression or two, and explaining them if asked"]
];

/* Bonus lessons: one tense each, and nothing but verbs. What they say is in bonus.js, in the same order. A page's address counts from the top of this list (#tense-1), so add new ones at the end.
   [chapter, the lesson it comes after, French title, English name, its place in TENSES (verbs.js) or null if it has no table yet] */
const BONUS = [
[1,5,"Le présent","The present",0],
[4,4,"Le futur proche","The near future",4],
[7,1,"L\u2019impératif","The imperative",8],
[7,5,"Le passé récent","The recent past",3],
[5,5,"Le passé composé","The perfect",1],
[10,2,"L\u2019imparfait","The imperfect",2],
[11,2,"Le futur simple","The simple future",5],
[13,3,"Le subjonctif","The subjunctive",7],
[14,2,"Le conditionnel","The conditional",6],
[14,3,"Le plus-que-parfait","The pluperfect",null],
[14,4,"Le conditionnel passé","The past conditional",null],
[17,3,"Le futur antérieur","The future perfect",null],
[19,4,"Le passé simple","The past historic, for reading only",null]
];
