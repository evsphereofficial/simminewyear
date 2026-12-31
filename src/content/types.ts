export type SceneId =
  | "cover"
  | "opening"
  | "timeline"
  | "memories"
  | "universe"
  | "weather"
  | "dreams"
  | "chats"
  | "favorites"
  | "keepsakes"
  | "letter"
  | "finale";

export type ColorWorldId =
  | "white"
  | "pink"
  | "green"
  | "purple"
  | "golden"
  | "red";

export interface SceneMeta {
  id: SceneId;
  label: string;
  blurb: string;
  chapter: string;
}

export interface Palette {
  bg: string;
  bgDeep: string;
  paper: string;
  accent: string;
  accentSoft: string;
  ink: string;
  gingham: string;
  dark?: boolean;
}

export interface ColorWorld {
  id: ColorWorldId;
  name: string;
  subtitle: string;
  meaning: string;
  poeticLine: string;
  palette: Palette;
  backgroundImg: string;
  stickers: string[];
  portraitCutout: string;
  portraitCompliment: string;
}

export interface TimelineBeat {
  id: string;
  date: string;
  title: string;
  shortNote: string;
  fullNote: string;
  tag: string;
  tint: string;
  sticker: string;
  photo?: string;
}

export interface HerAlbumPhoto {
  id: string;
  src: string;
  cutout?: string;
  title: string;
  poeticCompliment: string;
  whisperNote: string;
  album: "Moonlit" | "Blooming" | "Golden Hour" | "Everyday Magic";
  rotation: number;
  tapeColor: string;
  accentSticker: string;
}

export interface Keepsake {
  id: "drawer" | "sleeve" | "polaroid" | "filmstrip" | "giftbox" | "hidden";
  title: string;
  hint: string;
  affordance: string;
  reveal: string;
  subtext?: string;
  sticker: string;
}

export interface LetterContent {
  greeting: string;
  paragraphs: string[];
  closing: string;
  signature: string;
  ps: string;
}
