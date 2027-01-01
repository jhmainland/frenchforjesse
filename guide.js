// Pictures of the guide, François: [file, width, height, description]. All cut from John's own sheets; never redraw them, only crop.
// read, write, laptop, listen = practice and pages; tick, cheer = done; point = feedback; fly = end of a lesson; the rest are for tips and notes.
const GUIDE_NAME = "François";
const GUIDE_PIC = {
 laptop: ["guide/laptop.webp", 488, 431, "François the duck wearing a headset and using a laptop"],
 tick: ["guide/tick.webp", 503, 457, "François the duck beside a board with a green tick"],
 listen: ["guide/listen.webp", 457, 413, "François the duck listening with headphones"],
 write: ["guide/write.webp", 459, 427, "François the duck writing in a book"],
 point: ["guide/point.webp", 475, 462, "François the duck pointing with one wing"],
 cheer: ["guide/cheer.webp", 465, 472, "François the duck celebrating with both wings up"],
 walk: ["guide/walk.webp", 539, 439, "François the duck walking along a mossy log"],
 lookup: ["guide/lookup.webp", 428, 490, "François the duck standing on a rock and looking up"],
 reach: ["guide/reach.webp", 500, 511, "François the duck reaching for a leaf"],
 preen: ["guide/preen.webp", 481, 376, "François the duck preening his feathers"],
 fly: ["guide/fly.webp", 544, 342, "François the duck flying"],
 swim: ["guide/swim.webp", 493, 418, "François the duck swimming among lily pads"],
 pond: ["guide/pond.webp", 473, 485, "François the duck standing beside a pond"],
 flag: ["guide/flag.webp", 581, 487, "François the duck beside the French flag"],
 wave: ["guide/wave.webp", 411, 457, "François the duck waving a wing"],
 read: ["guide/read.webp", 484, 446, "François the duck reading a French book"],
 head: ["guide/head.webp", 392, 480, "François the duck in close-up"],
 sleep: ["guide/sleep.webp", 560, 353, "François the duck asleep with his head on his wing"],
 rest: ["guide/rest.webp", 582, 451, "François the duck resting on a mossy rock"],
 face: ["guide/face.webp", 200, 200, ""],
};
const guidePic=p=>{const [src,w,h,alt]=GUIDE_PIC[p];return `<img src="${src}" width="${w}" height="${h}" alt="${alt}"${w/h>1.25?' class="wide"':""}>`};
