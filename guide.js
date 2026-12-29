// Pictures of the guide, Jean-Pierre: [file, width, height, description]. All cut from John's own sheets; never redraw them, only crop.
// read, write, laptop, listen = practice and pages; tick, cheer = done; point = feedback; fly = end of a lesson; the rest are for tips and notes.
const GUIDE_NAME = "Jean-Pierre", GUIDE_FULL = "Jean-Pierre de la Rochefoucault";
const GUIDE_PIC = {
 laptop: ["guide/laptop.webp", 488, 431, "Jean-Pierre the duck wearing a headset and using a laptop"],
 tick: ["guide/tick.webp", 503, 457, "Jean-Pierre the duck beside a board with a green tick"],
 listen: ["guide/listen.webp", 457, 413, "Jean-Pierre the duck listening with headphones"],
 write: ["guide/write.webp", 459, 427, "Jean-Pierre the duck writing in a book"],
 point: ["guide/point.webp", 475, 462, "Jean-Pierre the duck pointing with one wing"],
 cheer: ["guide/cheer.webp", 465, 472, "Jean-Pierre the duck celebrating with both wings up"],
 walk: ["guide/walk.webp", 539, 439, "Jean-Pierre the duck walking along a mossy log"],
 lookup: ["guide/lookup.webp", 428, 490, "Jean-Pierre the duck standing on a rock and looking up"],
 reach: ["guide/reach.webp", 500, 511, "Jean-Pierre the duck reaching for a leaf"],
 preen: ["guide/preen.webp", 481, 376, "Jean-Pierre the duck preening his feathers"],
 fly: ["guide/fly.webp", 544, 342, "Jean-Pierre the duck flying"],
 swim: ["guide/swim.webp", 493, 418, "Jean-Pierre the duck swimming among lily pads"],
 pond: ["guide/pond.webp", 473, 485, "Jean-Pierre the duck standing beside a pond"],
 flag: ["guide/flag.webp", 581, 487, "Jean-Pierre the duck beside the French flag"],
 wave: ["guide/wave.webp", 411, 457, "Jean-Pierre the duck waving a wing"],
 read: ["guide/read.webp", 484, 446, "Jean-Pierre the duck reading a French book"],
 head: ["guide/head.webp", 392, 480, "Jean-Pierre the duck in close-up"],
 rest: ["guide/rest.webp", 582, 451, "Jean-Pierre the duck resting on a mossy rock"],
 face: ["guide/face.webp", 200, 200, ""],
};
const guidePic=p=>{const [src,w,h,alt]=GUIDE_PIC[p];return `<img src="${src}" width="${w}" height="${h}" alt="${alt}"${w/h>1.25?' class="wide"':""}>`};
