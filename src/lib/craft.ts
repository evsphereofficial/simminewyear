export function craftElement(index: number): string {
  const padded = String(((index % 28) + 28) % 28).padStart(2, "0");
  return `/assets/craft/elements/${padded}.webp`;
}

export function craftPaper(index: number): string {
  const padded = String(((index % 13) + 13) % 13).padStart(2, "0");
  return `/assets/craft/backgrounds/${padded}.webp`;
}

export const CRAFT = {
  cornerFlourish: 0,
  books: 1,
  redButton: 2,
  driedRoses: 3,
  pocketWatch: 4,
  tornNewsCaption: 5,
  streetLamp: 6,
  minaret: 7,
  tornLinedCorner: 8,
  redGingham: 9,
  blankNotepaper: 10,
  ginghamNote: 11,
  moon: 12,
  bowDoodle: 13,
  ribbonDoodle: 14,
  starCluster: 15,
  crownDoodle: 16,
  angelWings: 17,
  pinkLetterPaper: 18,
  tornNewsEdge: 19,
  redLily: 21,
  redStar: 22,
  starGarland: 23,
  sparkles: 24,
  bowRibbon: 25,
  tornLinedNote: 26,
  doubleHeart: 27,
} as const;

export const PAPER_SCAN = {
  starWallpaper: 0,
  redGinghamSwatch: 1,
  ginghamNoteCard: 2,
  blackGingham: 3,
  starredNotebook: 4,
  notepadCollage: 5,
  scriptOnBlack: 6,
  oldNewspaper: 7,
  crumpledFoil: 8,
  grungeRed: 9,
  blueShatteredStars: 10,
  printmakingGrid: 12,
} as const;
