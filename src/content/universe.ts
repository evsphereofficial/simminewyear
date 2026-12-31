import { colorWorldPalettes } from "./palettes";
import { POLISHED_STICKERS } from "./stickers";
import type { ColorWorld } from "./types";

export interface RichColorWorld extends ColorWorld {
  extraBackgrounds: string[];
  cutoutGallery: string[];
  sidePanelNotes: string[];
}

export const COLOR_WORLDS: RichColorWorld[] = [
  {
    id: "white",
    name: "White & Moon Silver",
    subtitle: "Your Artistic Side",
    meaning: "For the writer, the watercolor painter, and the voice humming Nani's lullabies.",
    poeticLine:
      "You paint with watercolours because you know how to guide the flow, and your novels breathe with a pulse nobody expects until they read your pages.",
    palette: colorWorldPalettes.white,
    backgroundImg: "/assets/backgrounds/white/0.jpg",
    extraBackgrounds: [
      "/assets/backgrounds/white/1.jpg",
      "/assets/backgrounds/white/2.jpg",
    ],
    stickers: [...POLISHED_STICKERS.white, ...POLISHED_STICKERS.gothic.slice(0, 3)],
    portraitCutout: "/assets/her/photos/2437538883352959.jpg",
    cutoutGallery: [
      "/assets/her/photos/2437538883352959.jpg",
      "/assets/her/photos/3860144754292679.jpg",
      "/assets/her/photos/3269911783195955.jpg",
      "/assets/her/photos/4454250041510346.png",
      "/assets/her/photos/2363913487431064.jpg",
    ],
    sidePanelNotes: [
      "Draped in ivory lace under twilight, like a quiet prayer the moon answered.",
      "Calm enough to steady any storm, bright enough to outshine midnight.",
      "Wrapped in winter white like fresh snowfall before the new year.",
      "Little stars resting near your cheeks like my favourite constellation.",
      "Soft morning light on a writer's favourite quiet hour.",
    ],
    portraitCompliment:
      "In white lace beneath an evening sky, you look like a blank page waiting for something eternal, pure art before the first brushstroke.",
  },
  {
    id: "pink",
    name: "Blush & Peony Pink",
    subtitle: "Your Gentle Nature",
    meaning: "For the soft, caring, adorable side of you that still checks if I ate and slept.",
    poeticLine:
      "Peonies over everything, cherry blossoms for the brief weeks the world turns pink, and a sweetness that softens every sharp edge of my day.",
    palette: colorWorldPalettes.pink,
    backgroundImg: "/assets/backgrounds/pink/0.jpg",
    extraBackgrounds: [
      "/assets/backgrounds/pink/1.jpg",
      "/assets/backgrounds/pink/2.jpg",
    ],
    stickers: [...POLISHED_STICKERS.pink],
    portraitCutout: "/assets/her/photos/745972721844983.jpg",
    cutoutGallery: [
      "/assets/her/photos/745972721844983.jpg",
      "/assets/her/photos/3841035542871049.jpg",
      "/assets/her/photos/3908603016114319.jpg",
      "/assets/her/photos/2344442332647025.png",
      "/assets/her/photos/1265803822111154.jpg",
    ],
    sidePanelNotes: [
      "Effortless blush pink, proving you never needed filters or grand stages.",
      "Heart on one cheek, star on the other, marked as my favorite person.",
      "Softest smile in the room, turning any ordinary day into spring.",
      "Balletcore sweetness with a gentle heart that never stopped caring.",
      "The warmth I looked forward to every single evening in 2026.",
    ],
    portraitCompliment:
      "Pink suits you because your kindness is never loud, it simply blooms wherever you stay and turns ordinary moments tender.",
  },
  {
    id: "green",
    name: "Sage & Forest Green",
    subtitle: "Your Love for Nature",
    meaning: "For the white wooden house in the trees and your sage-tiled bakery.",
    poeticLine:
      "Monsoon rain on glass, wet earth after thunder, lemon green tea, and your dream of saving lives by day and baking bread under sage-green tiles.",
    palette: colorWorldPalettes.green,
    backgroundImg: "/assets/backgrounds/green/0.jpg",
    extraBackgrounds: [
      "/assets/backgrounds/green/1.jpg",
      "/assets/backgrounds/green/2.jpg",
    ],
    stickers: [...POLISHED_STICKERS.green],
    portraitCutout: "/assets/her/photos/3777060285768411.jpg",
    cutoutGallery: [
      "/assets/her/photos/3777060285768411.jpg",
      "/assets/her/photos/26364931449857131.jpg",
      "/assets/her/photos/3689907454490466.png",
      "/assets/her/photos/3749712332002473.jpg",
      "/assets/her/photos/4214418505499611.jpg",
    ],
    sidePanelNotes: [
      "A playful peace sign, the carefree joy I pray 2027 protects forever.",
      "A sunlit yellow blossom tucked in your hair, promising spring.",
      "Fresh air, green trees, and your dream of a quiet wooden house.",
      "Grounded, calm, and deeply alive, like monsoon rain on leaves.",
      "The sage-tiled bakery future waiting patiently for you.",
    ],
    portraitCompliment:
      "Like rain-washed leaves and quiet forest light, your presence has always been the place my mind comes to breathe.",
  },
  {
    id: "purple",
    name: "Amethyst & Lavender",
    subtitle: "Your Fantasy & Mind",
    meaning: "For the Book of Fates, 3 a.m. worlds, and longing to see hundreds of moons.",
    poeticLine:
      "Amethyst winter light, painted lavender candles, Elise Whitmore and Chandra Malika, and a mind vast enough to build whole universes after midnight.",
    palette: colorWorldPalettes.purple,
    backgroundImg: "/assets/backgrounds/purple/0.jpg",
    extraBackgrounds: [
      "/assets/backgrounds/purple/1.jpg",
      "/assets/backgrounds/purple/2.jpg",
    ],
    stickers: [...POLISHED_STICKERS.purple],
    portraitCutout: "/assets/her/photos/3576828045820239.jpg",
    cutoutGallery: [
      "/assets/her/photos/3576828045820239.jpg",
      "/assets/her/photos/27942762515342648.jpg",
      "/assets/her/photos/27948953041372414.jpg",
      "/assets/her/photos/27999049589713096.jpg",
      "/assets/her/photos/4597279707260256.jpg",
    ],
    sidePanelNotes: [
      "Hand on chin in soft lilac, the thinker, the dreamer, the seer.",
      "Like a heroine stepping straight out of your Book of Fates.",
      "3 a.m. manhwas, amethyst shadows, and galaxies in your mind.",
      "Quiet lavender poise that makes time slow down around you.",
      "Romantic goth elegance worn as naturally as breathing.",
    ],
    portraitCompliment:
      "There is a quiet royalty in how you think, part dreamer and part seer, carrying galaxies in your head while staying grounded in grace.",
  },
  {
    id: "golden",
    name: "Golden Hour & 2027",
    subtitle: "Your Ambition & Grit",
    meaning: "For your NEET & MBBS discipline, your maturity, and the dawn ahead of you.",
    poeticLine:
      "Long hours with organic chemistry, an unshakeable mind that never stops aiming higher, and a golden-hour warmth that deserves every victory 2027 brings.",
    palette: colorWorldPalettes.golden,
    backgroundImg: "/assets/backgrounds/golden/0.jpg",
    extraBackgrounds: [
      "/assets/backgrounds/golden/1.jpg",
      "/assets/backgrounds/golden/2.jpg",
    ],
    stickers: [...POLISHED_STICKERS.golden],
    portraitCutout: "/assets/her/photos/2314617185734901.jpg",
    cutoutGallery: [
      "/assets/her/photos/2314617185734901.jpg",
      "/assets/her/photos/3598801476926489.jpg",
      "/assets/her/photos/26573694798921620.jpg",
      "/assets/her/photos/26865204713086454.jpg",
      "/assets/her/photos/4183264245262459.png",
    ],
    sidePanelNotes: [
      "Late-afternoon sunlight catching your hair like spun gold.",
      "Shielding your eyes from the sun, yet brighter than the frame.",
      "Painted in amber watercolors, five minutes to seven at its best.",
      "The quiet discipline of someone chasing her MBBS white coat.",
      "Golden dawn of 2027, every hard hour is about to bloom.",
    ],
    portraitCompliment:
      "Sunlight looks like it was invented just to trace your hair, and your ambition shines even brighter than the gold around you.",
  },
  {
    id: "red",
    name: "Ruby & Crimson Red",
    subtitle: "How Much I Love You",
    meaning: "For a heart that stayed, understood, and still chooses you into 2027.",
    poeticLine:
      "Gothic chandeliers, blood-red moons, stacked silver rings, and a love that survived distance, silence, and fear, still beating steady at midnight.",
    palette: colorWorldPalettes.red,
    backgroundImg: "/assets/backgrounds/red/0.jpg",
    extraBackgrounds: [
      "/assets/backgrounds/red/1.jpg",
      "/assets/backgrounds/red/2.jpg",
      "/assets/backgrounds/red/3.jpg",
    ],
    stickers: [...POLISHED_STICKERS.red, ...POLISHED_STICKERS.gothic.slice(3, 6)],
    portraitCutout: "/assets/her/photos/2088354442099496.jpg",
    cutoutGallery: [
      "/assets/her/photos/2088354442099496.jpg",
      "/assets/her/photos/1541149254061295.jpg",
      "/assets/her/photos/3220298251501064.jpg",
      "/assets/her/photos/4474356502840488.jpg",
      "/assets/her/photos/4551130258450403.jpg",
    ],
    sidePanelNotes: [
      "A purple blossom tucked behind your ear against ruby red.",
      "My favourite colour looks finest when you wear it.",
      "Fierce as crimson, tender as a peony, my whole heart in one frame.",
      "Still here, still grateful, still choosing you into 2027.",
      "Every poem I never knew how to write, living in your smile.",
    ],
    portraitCompliment:
      "In ruby red with a blossom by your ear, you are every poem I never knew how to write, and the only wish I am making for 2027.",
  },
];

export const HER_STRENGTHS_AND_FAVS = [
  {
    label: "Your MBBS Dream",
    detail: "NEET grit, late-night organic chemistry, and a mind built to heal people.",
  },
  {
    label: "Your Stories",
    detail: "Book of Fates, Elise and Chandra Malika, stories so alive they linger for days.",
  },
  {
    label: "Your Playlist",
    detail: "BTS since 2018, Aditya Rikhari, Nani's lullabies, NewJeans, Katseye and UNI5.",
  },
  {
    label: "Your Little Joys",
    detail: "Peonies, pomegranates, pickles, cold-winter chai, and every season but summer.",
  },
];
