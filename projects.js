// Project data shared by the start page (list of names) and project.html, in the order they are shown (newest year first).
//   de / en: the texts in both languages (type: what kind of building it is, shown above the year)
//           alts: what each photo shows, in one sentence (for Google and for people who have the page read to them)
//           services: what was made; short: (optional) the same in fewer words, for phones
//   photos: the images; the first one opens the project page. Landscape: large title above the full-width image.
//           Square or portrait: title and text on the left, image on the right. The further ones arrange themselves by format (project.html).
//   keepOrder: (optional) true: the further images stay exactly in the order given here
//   share: (optional) which part of the first photo the preview of a shared link shows, 0 top … 1 bottom (tools/make-project-pages.py)
//   ratios: width / height of each photo, so the page can reserve the space before the image has loaded
//   evening: (optional) an evening version of each photo; the project page shows a small moon / sun to switch between them
//   drawings: (optional) plans, sections, elevations with their names; with several, a click on a name shows that drawing
//             soft: true for drawings with shaded surfaces: not brightened in night mode, as pure line drawings are
window.PROJECTS = [
  {
    slug: "longhouse", year: 2026,
    de: { title: "Langhaus", type: "Wohnhaus", services: ["Außen- & Innenansichten"], short: "außen & innen",
          text: "Ein Zuhause für ein Paar, eng verbunden mit der Natur ringsum — geprägt von natürlichen Materialien, warmem Holz und weichem Tageslicht.",
          alts: ["Helle Küche mit Kochinsel aus rotbraunem Holz, darauf eine Vase mit Zweigen, unter einer Dachschräge", "Langes Holzhaus mit Satteldach im Nebel vor hohen Tannen, die Fenster leuchten warm, vorn blühen Margeriten", "Weißes Modell des Hauses auf geschichtetem Gelände, von der Giebelseite gesehen", "Weißes Modell des Hauses von oben, ringsum die Höhenschichten des Geländes"] },
    en: { title: "Longhouse", type: "Residential", services: ["Exterior & interior views"], short: "exterior & interior",
          text: "A home for a couple, closely tied to the nature around it — shaped by natural materials, warm wood and soft daylight.",
          alts: ["Bright kitchen with an island of red-brown wood and a vase of branches, under a sloping roof", "Long timber house with a pitched roof in the mist, tall firs behind it, warm light in the windows, daisies in front", "White model of the house on layered terrain, seen from the gable side", "White model of the house from above, surrounded by the contour layers of the terrain"] },
    photos: ["images/longhouse/scene-01.jpg", "images/longhouse/scene-02.jpg", "images/longhouse/scene-03.jpg", "images/longhouse/scene-04.jpg"], ratios: [0.7778, 1.5, 1.25, 1.25], // scene-02 is a test render, to be replaced by the final one
    drawings: [{ src: "images/longhouse/elevation-south.jpg", ratio: 5.2528, soft: true, de: "Ansicht Süd", en: "South elevation" },
               { src: "images/longhouse/topography.jpg", ratio: 1.1305, soft: true, de: "Topographie", en: "Topography" }] // drafts, to be replaced by the final drawings
  },
  {
    slug: "bathing-house", year: 2026,
    de: { title: "Badehaus", type: "Wellness", services: ["Außen- & Innenansichten"], short: "außen & innen",
          text: "Ein Badehaus mitten in der Natur, gebaut aus einem einzigen, monolithischen Material. Warme Quellen, eine Sauna und ein Dampfbad — Räume zum Langsamwerden, die ihr Licht nur durch schmale Öffnungen zur Landschaft bekommen.",
          alts: ["Weißes Badehaus hinter Bäumen, ein Steinweg führt durch eine blühende Wiese, vorn sitzt ein Fuchs", "Duschraum aus sandfarbenem Stein, eine Frau im Badeanzug trocknet sich im Dampf ab", "Badebecken aus sandfarbenem Stein mit einem schmalen Fensterschlitz, eine Frau mit Badekappe steht am Rand"] },
    en: { title: "Bathing House", type: "Wellness", services: ["Exterior & interior views"], short: "exterior & interior",
          text: "A bathing house set into nature, built from a single monolithic material. Warm springs, a sauna and a steam bath — rooms for slowing down, lit only through narrow openings to the landscape.",
          alts: ["White bathing house behind trees, a stone path leads through a flowering meadow, a fox sits in front", "Shower room of sand-coloured stone, a woman in a swimsuit dries herself in the steam", "Bathing pool of sand-coloured stone with a narrow window slit, a woman in a swim cap stands at the edge"] },
    photos: ["images/bathing-house/scene-01.jpg", "images/bathing-house/scene-02.jpg", "images/bathing-house/scene-03.jpg"], ratios: [1.0, 1.0, 1.0]
  },
  {
    slug: "cafe", year: 2026, share: .85,
    de: { title: "Café", type: "Gastronomie", services: ["Innenansichten"],
          text: "Ein helles Café mit Blau als Gegenpol: helles Holz, weiße Wände und eine tiefblaue Theke, die sich in einem Bogen durch den Raum zieht.",
          alts: ["Tiefblaue Theke mit Gebäck, daneben ein offenes Regal aus hellem Holz", "Geschwungene blaue Theke mit Kaffeemaschine, Zitronenschale und weißen Hockern"] },
    en: { title: "Café", type: "Hospitality", services: ["Interior views"],
          text: "A bright café with blue as its counterpoint: pale wood, white walls and a deep blue counter that curves through the room.",
          alts: ["Deep blue counter with pastries, next to it an open shelf of pale wood", "Curved blue counter with a coffee machine, a bowl of lemons and white stools"] },
    photos: ["images/cafe/scene-01.jpg", "images/cafe/scene-02.jpg"], ratios: [1.0, 1.0],
    drawings: [{ src: "images/cafe/floor-plan.jpg", ratio: 1.4935, de: "Grundriss", en: "Floor plan" }]
  },
  {
    slug: "sailing-house", year: 2026,
    de: { title: "Bootshaus", type: "Freizeit", services: ["Außenansicht"],
          text: "Ein langes, dunkles Holzhaus am Ufer eines stillen Sees, in dem die Boote liegen und von dem aus sie ablegen. Nebel, windzerzaustes Gras und ein tiefer Himmel lassen das Gebäude beinahe in der Landschaft verschwinden.",
          alts: ["Langes, dunkles Holzhaus an einem stillen See, davor hohes, braunes Gras unter hellem Himmel"] },
    en: { title: "Sailing House", type: "Leisure", services: ["Exterior view"],
          text: "A long, dark timber house on the edge of a quiet lake, where the boats are kept and set out from. Mist, wind-swept grass and a low sky let the building almost dissolve into the landscape.",
          alts: ["Long, dark timber house by a quiet lake, tall brown grass in front, under a pale sky"] },
    photos: ["images/sailing-house/scene-01.jpg"], ratios: [0.7072]
  },
  {
    slug: "corner-cafe", year: 2026,
    de: { title: "Eckcafé", type: "Gastronomie", services: ["Außenansicht, Tag & Abend"],
          text: "Ein kleines Café an einer Straßenecke in der Innenstadt, zweimal gesehen: im Trubel eines Herbstnachmittags und noch einmal am Abend, wenn es auf der Straße still geworden ist.",
          alts: ["Café in einem roten Eckhaus an einer Straße im Herbst, Menschen gehen vorbei"] },
    en: { title: "Corner Café", type: "Hospitality", services: ["Exterior view, day & evening"],
          text: "A small café on a street corner in the city centre, seen twice: in the bustle of an autumn afternoon, and again in the evening, once the street has gone quiet.",
          alts: ["Café in a red corner building on an autumn street, people walking past"] },
    photos: ["images/corner-cafe/scene-01.jpg"], ratios: [1.7778],
    evening: ["images/corner-cafe/scene-01-evening.jpg"]
  },
  {
    slug: "office", year: 2025,
    de: { title: "Arbeitszimmer", type: "Arbeiten", services: ["Innenansicht"],
          text: "Ein warmes Büro für eine einzelne Person, geprägt von Bücherstapeln, warmen Materialien und dem Nachmittagslicht, das über den Schreibtisch fällt.",
          alts: ["Blick durch eine offene Tür auf einen Schreibtisch mit Bücherstapeln, darüber eine rote Pendelleuchte"] },
    en: { title: "Office", type: "Workspace", services: ["Interior view"],
          text: "A warm office for a single person, shaped by stacks of books, warm materials and the afternoon light falling across the desk.",
          alts: ["View through an open door of a desk with stacks of books, a red pendant lamp above"] },
    photos: ["images/office/scene-01.jpg"], ratios: [0.8289]
  },
  {
    slug: "kitchen", year: 2025,
    de: { title: "Küche", type: "Wohnen", services: ["Innenansicht"],
          text: "Eine Küche aus dunklem Holz und geädertem Stein, die sich zu einer Berglandschaft öffnet. Warmes Licht fällt durch das große Fenster und nimmt den schweren Materialien ihre Strenge.",
          alts: ["Küche aus dunklem Holz mit Steintheke und roten Hockern, durch das große Fenster sieht man Berge"] },
    en: { title: "Kitchen", type: "Residential", services: ["Interior view"],
          text: "A kitchen of dark wood and veined stone, opening onto a mountain landscape. Warm light falls through the large window and softens the heavy materials.",
          alts: ["Kitchen of dark wood with a stone counter and red stools, mountains seen through the large window"] },
    photos: ["images/kitchen/scene-01.jpg"], ratios: [1.0]
  }
];

// The pages in en/ are English and lie one folder deeper; all others are German
const LANG = document.documentElement.lang === "en" ? "en" : "de";
const BASE = LANG === "en" ? "../" : "";
window.PROJECTS.forEach(p => Object.assign(p, p[LANG]));

// <img> markup for a photo (kept in one place so the format can be changed later)
// Each image also exists in smaller widths (images/sizes.js, made by tools/make-image-sizes.sh):
// the browser picks the smallest one that is still sharp on this screen, so phones load far less
// sizes: how wide the image is shown
window.picture = (src, attrs, sizes) => {
  const widths = (window.IMAGE_WIDTHS || {})[src];
  const set = widths && widths.map((w, k) => `${BASE}${k < widths.length - 1 ? src.replace(/\.jpg$/, `-${w}.jpg`) : src} ${w}w`).join(", ");
  return `<img src="${BASE}${src}"${set ? ` srcset="${set}" sizes="(max-width: 1000px) 100vw, ${sizes}"` : ""} ${attrs}>`;
};

// style for the box around a photo: a tiny soft version of it, part of images/sizes.js, so that its place is never empty
window.soft = src => (window.IMAGE_SOFT || {})[src] ? `--soft:url(data:image/jpeg;base64,${IMAGE_SOFT[src]});` : "";

// Images with class "fade" fade in once they are loaded and ready to be painted (ones already in the browser's cache simply appear)
window.fadeIn = root => root.querySelectorAll("img.fade").forEach(img => {
  const done = () => img.classList.add("loaded");
  if (img.complete && img.naturalWidth) done();
  else {
    // "loaded" alone is too early: large images still have to be unpacked, and would appear in the middle of the fade
    img.addEventListener("load", () => Promise.race([img.decode(), new Promise(go => setTimeout(go, 800))]).then(done, done), { once: true });
    img.addEventListener("error", done, { once: true });
  }
});

// fetches the first photo of a project before its page is opened (the same file the page will ask for)
window.leadSizes = p => p.ratios[0] > 1.2 ? "95vw" : `min(57vw, calc((100vh - 118px) * ${p.ratios[0]}))`;
window.fetchLead = p => {
  if (!p || p.fetched) return;
  p.fetched = true;
  document.createElement("div").innerHTML = picture(p.photos[0], 'alt=""', leadSizes(p));
};
