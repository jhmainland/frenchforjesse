// Where names and progress are kept, so that they follow a learner from phone to laptop: a free Firebase project (Cloud Firestore).
// Both values are public by design; the database's own rules (tools/firestore.rules) decide what they allow. Never put a private or service-account key here.
// While they are empty, the site does not offer names, and progress stays on the device.
var CLOUD = window.CLOUD || { project: "", key: "" };
