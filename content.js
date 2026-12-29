// The three levels, the volumes' covers and the AI Tutor's scenes. The chapters are in volume-1.js, volume-2.js and volume-3.js.
const LEVELS = [
  { n: 1, cefr: "A1", name: "Level 1", can: "Introduce yourself, shop for food, talk about family and home, and make plans." },
  { n: 2, cefr: "A1 to A2", name: "Level 2", can: "Describe your day, find your way, see a doctor and say what happened." },
  { n: 3, cefr: "A2", name: "Level 3", can: "Talk about memories and future plans, compare things, and write letters and invitations: the skills the DELF A2 asks for." }
];
const VOLUMES = [
  { r: "I", cefr: "A1", title: "Getting going", stage: "Mid A1", img: "covers/volume-1.webp", cap: "Jean-Pierre the duck walking along a mossy log" },
  { r: "II", cefr: "A1 to A2", title: "Everyday life", stage: "A1 to A2", img: "covers/volume-2.webp", cap: "Jean-Pierre the duck swimming among lily pads" },
  { r: "III", cefr: "A2", title: "Ready for the DELF", stage: "A2", img: "covers/volume-3.webp", cap: "Jean-Pierre the duck beside the French flag" }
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
  [3,"DELF role-play: organising a party","a friend; together with the learner you must agree on the date, place, food and guests for a party, as in the last part of the DELF A2 speaking test"]
];
